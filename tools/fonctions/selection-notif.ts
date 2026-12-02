// Fonction serveur : selection-notif — « Votre sélection du jour » (02/12/2026)
// - op "taste" (client connecté) : le téléphone envoie un petit résumé de ses goûts.
// - op "get" (client connecté) : les articles d'une sélection reçue en notification.
// - op "opened" (client connecté) : la notification a été ouverte.
// - op "run" (tâche automatique, clé X-Ops-Key) : prépare et envoie les sélections
//   du soir (≤ 3/semaine, jamais si la personne est venue aujourd'hui, ralentit si
//   elle n'ouvre pas) + les alertes « baisse de prix » sur les articles regardés.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-session-token, x-ops-key" };
const json = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, "Content-Type": "application/json" } });
const db = () => createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const b64u = (s: string) => { const b = s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4); const t = atob(b); const o = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) o[i] = t.charCodeAt(i); return o; };
async function session(req: Request) {
  const token = req.headers.get("X-Session-Token"), secret = Deno.env.get("SESSION_SECRET");
  if (!token || !secret) return null; const p = token.split("."); if (p.length !== 2) return null;
  try {
    const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
    if (!(await crypto.subtle.verify("HMAC", k, b64u(p[1]), new TextEncoder().encode(p[0])))) return null;
    const o = JSON.parse(new TextDecoder().decode(b64u(p[0])));
    return o.accountId && o.purpose === "session" && Date.now() < o.expiresAt ? o : null;
  } catch { return null; }
}
async function getDoc(c: string, id: string) { const { data } = await db().from("app_data").select("data").eq("collection", c).eq("id", id).maybeSingle(); return data ? data.data : null; }
async function putDoc(c: string, id: string, d: any) { await db().from("app_data").upsert({ collection: c, id, data: { ...d, id }, updated_at: new Date().toISOString() }, { onConflict: "collection,id" }); }
const DAY = 86400000;
const dayKey = (t: number) => new Date(t).toISOString().slice(0, 10);
async function push(userId: string, title: string, body: string, data: Record<string, string>, image?: string) {
  const nid = "sel-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  await putDoc("notifications", nid, { channel: "push", message: title + " — " + body, userId, time: Date.now(), read: false, target: data.sel ? "sel:" + data.sel : (data.product ? "product:" + data.product : "market") });
  await fetch(Deno.env.get("SUPABASE_URL") + "/functions/v1/send-push-fcm", { method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") }, body: JSON.stringify({ userId, title, body, data, image }) }).catch(() => {});
}
const money = (n: number) => Math.round(n).toLocaleString("fr-FR").replace(/ | /g, " ") + " F";

async function run() {
  const now = Date.now();
  const { data: tastes } = await db().from("app_data").select("id,data").eq("collection", "tastes").limit(5000);
  const { data: prods } = await db().from("app_data").select("id,data").eq("collection", "products").or("data->>moderationStatus.is.null,data->>moderationStatus.eq.approved").limit(20000);
  const P = (prods || []).map((r: any) => r.data).filter((p: any) => p && p.id && Number(p.price) > 0 && (p.stock == null || Number(p.stock) > 0) && p.images && p.images.length);
  const byId: Record<string, any> = {}; P.forEach((p: any) => { byId[p.id] = p; });
  let sent = 0, drops = 0;
  for (const row of tastes || []) {
    const t = row.data; if (!t || !t.userId) continue;
    let changed = false;
    // 1) Baisse de prix sur un article regardé (au plus 1 alerte par jour).
    if (t.priceDrop !== false && (!t.lastDropAt || now - t.lastDropAt > DAY)) {
      const seenP = t.seenPrices || {};
      for (const pid of Object.keys(seenP)) {
        const p = byId[pid]; if (!p) continue;
        const was = Number(seenP[pid]), nowP = Number(p.price);
        if (was > 0 && nowP > 0 && nowP <= was * 0.95) {
          await push(t.userId, "📉 Le prix a baissé !", String(p.name || "Un article").slice(0, 60) + " : " + money(was) + " → " + money(nowP), { product: pid }, p.images[0]);
          seenP[pid] = nowP; t.lastDropAt = now; drops++; changed = true; break;
        }
      }
      t.seenPrices = seenP;
    }
    // 2) Sélection du soir.
    const pref = t.pref || "3w";
    const unopened = Number(t.unopened || 0);
    const gap = pref === "never" ? Infinity : (pref === "1w" || unopened >= 3) ? 7 * DAY - 3600000 : 2 * DAY - 3600000;
    const visitedToday = t.lastVisit && dayKey(t.lastVisit) === dayKey(now);
    if (gap !== Infinity && !visitedToday && (!t.lastSelAt || now - t.lastSelAt >= gap)) {
      const cats: Record<string, number> = t.cats || {};
      const seen = new Set<string>([...(t.seen || []), ...(t.sentIds || [])]);
      const lo = Number(t.priceMin) || 0, hi = Number(t.priceMax) || 0;
      const scored = P.filter((p: any) => !seen.has(p.id) && p.sellerId !== t.userId).map((p: any) => {
        let s = (cats[p.category] || 0) * 3;
        if (hi > 0) { const pr = Number(p.price); s += (pr >= lo * 0.7 && pr <= hi * 1.3) ? 2 : pr > hi * 2 ? -2 : 0; }
        if (Number(p.price) <= 5000) s += 1;
        s += Math.random() * 1.5;
        return { p, s };
      }).filter((x: any) => x.s > 1).sort((a: any, b: any) => b.s - a.s);
      // Variété : au plus 3 articles d'une même catégorie.
      const pick: any[] = [], perCat: Record<string, number> = {};
      for (const x of scored) { const c = x.p.category || ""; if ((perCat[c] || 0) >= 3) continue; pick.push(x.p); perCat[c] = (perCat[c] || 0) + 1; if (pick.length >= 6) break; }
      if (pick.length >= 4) {
        const selId = "s" + now.toString(36) + Math.random().toString(36).slice(2, 6);
        await putDoc("selections", selId, { userId: t.userId, ids: pick.map((p: any) => p.id), at: now });
        const first = String(t.firstName || "").trim();
        const names = [...new Set(pick.map((p: any) => String(p.category || "").split(" ")[0]))].slice(0, 3).join(", ");
        const minP = Math.min(...pick.map((p: any) => Number(p.price)));
        await push(t.userId, (first ? first + ", " : "") + pick.length + " articles choisis pour vous ✨", names + " — à partir de " + money(minP) + ". Touchez pour voir.", { sel: selId }, pick[0].images[0]);
        t.lastSelAt = now; t.unopened = unopened + 1; t.sentIds = [...(t.sentIds || []), ...pick.map((p: any) => p.id)].slice(-120);
        sent++; changed = true;
      }
    }
    if (changed) await putDoc("tastes", row.id, t);
  }
  return { success: true, users: (tastes || []).length, sent, drops };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const b = await req.json().catch(() => ({}));
    if (b.op === "run") {
      const k = req.headers.get("X-Ops-Key") || "";
      const { data } = await db().from("api_secrets").select("api_key").eq("partner_id", "aliexpress_ops_key").maybeSingle();
      if (!k || !data || data.api_key !== k) return json({ success: false, error: "forbidden" }, 403);
      return json(await run());
    }
    const s = await session(req); if (!s) return json({ success: false, error: "session_required" }, 401);
    const uid = String(s.accountId);
    if (b.op === "taste") {
      const old = (await getDoc("tastes", uid)) || {};
      const cats: Record<string, number> = {};
      Object.entries(b.cats || {}).slice(0, 30).forEach(([k, v]) => { const n = Number(v); if (k && n > 0) cats[String(k).slice(0, 60)] = Math.min(100, n); });
      const seen = (Array.isArray(b.seen) ? b.seen : []).map(String).slice(0, 80);
      const seenPrices = { ...(old.seenPrices || {}) };
      Object.entries(b.seenPrices || {}).slice(0, 80).forEach(([k, v]) => { if (seenPrices[k] == null && Number(v) > 0) seenPrices[k] = Number(v); });
      const keys = Object.keys(seenPrices); if (keys.length > 120) keys.slice(0, keys.length - 120).forEach((k) => delete seenPrices[k]);
      const pref = ["3w", "1w", "never"].includes(b.pref) ? b.pref : (old.pref || "3w");
      await putDoc("tastes", uid, { ...old, userId: uid, cats, seen, seenPrices, priceMin: Number(b.priceMin) || 0, priceMax: Number(b.priceMax) || 0, pref, priceDrop: b.priceDrop !== false, firstName: String(b.firstName || "").slice(0, 30), lastVisit: Date.now(), unopened: 0 });
      return json({ success: true });
    }
    if (b.op === "get") {
      const sel = await getDoc("selections", String(b.id || ""));
      if (!sel || sel.userId !== uid) return json({ success: false, error: "not_found" });
      const t = await getDoc("tastes", uid); if (t) { t.unopened = 0; await putDoc("tastes", uid, t); }
      return json({ success: true, ids: sel.ids, at: sel.at });
    }
    return json({ success: false, error: "op" }, 400);
  } catch (e) { return json({ success: false, error: String((e as any).message || e) }, 500); }
});
