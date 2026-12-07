// Fonction serveur : staff-space — « Espace Agents » (03/12/2026, décision d'Issa).
// Agents du bureau : comptable (« compta ») et informaticien (« info »). Chacun ne voit
// QUE son espace ; versements, commissions, marges, fournisseurs restent réservés à l'admin.
// Collections privées (lecture/écriture serveur seulement) : staff, staffChecks, staffLogs.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-session-token" };
const json = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, "Content-Type": "application/json" } });
const db = () => createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const num = (v: unknown) => Number(v) || 0;
const b64u = (s: string) => { const b = s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4); const t = atob(b); return Uint8Array.from(t, (c) => c.charCodeAt(0)); };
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
const isAdmin = (s: any) => !!s && (s.accountId === "admin_owner" || String(s.accountId).startsWith("national_admin_"));
async function getDoc(c: string, id: string) { const { data } = await db().from("app_data").select("data").eq("collection", c).eq("id", id).maybeSingle(); return data ? data.data : null; }
async function putDoc(c: string, id: string, d: any) { await db().from("app_data").upsert({ collection: c, id, data: { ...d, id }, updated_at: new Date().toISOString() }, { onConflict: "collection,id" }); }
const ROLES: Record<string, string> = { compta: "Comptable", info: "Informaticien" };
const digits = (p: string) => String(p || "").replace(/\D/g, "").slice(-8);
const short = (id: string) => "SN-" + String(id).slice(-5).toUpperCase();
const dayStart = () => { const d = new Date(); d.setUTCHours(0, 0, 0, 0); return d.getTime(); };
async function log(staff: any, kind: string, ref: string, ok: boolean, note = "") {
  const id = "l" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  await putDoc("staffLogs", id, { at: Date.now(), by: staff.accountId, name: staff.name, role: staff.role, kind, ref, ok, note: String(note || "").slice(0, 400) });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const b = await req.json().catch(() => ({}));
    const op = String(b.op || "");
    // Journal d'erreurs des téléphones (sans connexion) — pour diagnostiquer un écran bloqué.
    if (op === "log_err") {
      const id = "e" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); const S = (x: unknown, n: number) => String(x || "").slice(0, n);
      await putDoc("clientErrorLogs", id, { at: Date.now(), type: S(b.type, 20), message: S(b.message, 500), detail: S(b.detail, 1500), view: S(b.view, 40), cat: S(b.cat, 60), ver: S(b.ver, 30), acc: S(b.acc, 40), name: S(b.name, 60), ua: S(b.ua, 120) });
      return json({ success: true });
    }
    const s = await session(req); if (!s) return json({ success: false, error: "session_required" }, 401);
    const uid = String(s.accountId);

    // ---------- Administration (vous seul) ----------
    if (op.startsWith("adm_")) {
      if (!isAdmin(s)) return json({ success: false, error: "admin_only" }, 403);
      if (op === "adm_list") {
        const { data } = await db().from("app_data").select("data").eq("collection", "staff").limit(50);
        return json({ success: true, items: (data || []).map((r: any) => r.data).filter((x: any) => x && x.active) });
      }
      if (op === "adm_add") {
        const role = String(b.role || ""); if (!ROLES[role]) return json({ success: false, error: "bad_role" });
        const want = digits(b.phone); if (want.length < 8) return json({ success: false, error: "bad_phone" });
        const { data } = await db().from("app_data").select("id,data").eq("collection", "accounts").ilike("data->>phone", "%" + want.slice(-6) + "%").limit(50);
        const acc = (data || []).map((r: any) => r.data).find((a: any) => a && digits(a.phone) === want);
        if (!acc) return json({ success: false, error: "no_account" });
        const name = String(acc.name || [acc.firstName, acc.lastName].filter(Boolean).join(" ") || acc.phone);
        await putDoc("staff", String(acc.id), { accountId: String(acc.id), name, phone: acc.phone, role, active: true, since: Date.now() });
        return json({ success: true, name });
      }
      if (op === "adm_remove") {
        const st = await getDoc("staff", String(b.accountId || "")); if (st) { st.active = false; st.removedAt = Date.now(); await putDoc("staff", st.accountId, st); }
        return json({ success: true });
      }
      if (op === "adm_report") {
        const since = Date.now() - 7 * 86400000;
        const { data } = await db().from("app_data").select("data").eq("collection", "staffLogs").gte("data->>at", String(since)).order("updated_at", { ascending: false }).limit(500);
        const logs = (data || []).map((r: any) => r.data);
        const t0 = dayStart(), per: Record<string, any> = {};
        logs.filter((l: any) => l.at >= t0).forEach((l: any) => { const k = l.by; per[k] = per[k] || { name: l.name, role: l.role, n: 0, flagged: 0 }; per[k].n++; if (!l.ok) per[k].flagged++; });
        const alerts = logs.filter((l: any) => !l.ok).slice(0, 40);
        return json({ success: true, today: Object.values(per), alerts });
      }
      // ----- Boutiques Chine (06/12/2026) : conversations des clients avec les boutiques chinoises -----
      if (op.startsWith("adm_cn_")) {
        const BOT = "sounsouni-officiel", isImp = (p: string) => /^(cj_|ae_)/.test(String(p || ""));
        if (op === "adm_cn_list") {
          const { data } = await db().from("app_data").select("id,data,updated_at").eq("collection", "conversations").eq("data->>sellerId", BOT).order("updated_at", { ascending: false }).limit(120);
          const rows = (data || []).filter((r: any) => r.data && isImp(r.data.productId));
          const pids = [...new Set(rows.map((r: any) => r.data.productId))];
          const { data: ps } = await db().from("app_data").select("id,data->>shopName,data->>name").eq("collection", "products").in("id", pids.length ? pids : ["-"]);
          const pm: Record<string, any> = {}; (ps || []).forEach((p: any) => pm[p.id] = p);
          const ids = rows.map((r: any) => r.id);
          const { data: ms } = await db().from("app_data").select("id,data").eq("collection", "conversationMessages").in("id", ids.length ? ids : ["-"]);
          const mm: Record<string, any[]> = {}; (ms || []).forEach((m: any) => mm[m.id] = (m.data && m.data.messages) || []);
          const g = await getDoc("settings", "shop_bot");
          const items = rows.map((r: any) => { const c = r.data, msgs = mm[r.id] || [], last = msgs[msgs.length - 1] || {}, p = pm[c.productId] || {};
            const buyer = [...msgs].reverse().find((m: any) => m.senderId !== BOT);
            return { id: r.id, shop: p.shopName || "Boutique", product: p.name || "", buyer: (buyer && buyer.senderName) || c.buyerName || "Client", last: last.message ? String(last.message).replace(/^\[\[p:[^\]]*\]\]\s*/, "").slice(0, 90) : (last.isVoice ? "🎤 Message vocal" : ""), lastBot: !!last.bot, lastShop: last.senderId === BOT, at: last.createdAt || Date.parse(r.updated_at), alert: c.aiAlert || "", aiOff: !!c.aiOff, closed: !!(c.botClosedUntil && Date.now() < c.botClosedUntil) }; });
          return json({ success: true, items, botOff: !!(g && g.off) });
        }
        if (op === "adm_cn_get") {
          const c = await getDoc("conversations", String(b.id || "")); if (!c || c.sellerId !== BOT) return json({ success: false, error: "not_found" });
          const md = await getDoc("conversationMessages", c.id); const p = c.productId ? await getDoc("products", c.productId) : null;
          return json({ success: true, conv: { id: c.id, alert: c.aiAlert || "", aiOff: !!c.aiOff, closed: !!(c.botClosedUntil && Date.now() < c.botClosedUntil) }, shop: (p && p.shopName) || "Boutique", product: p ? { id: p.id, name: p.name, image: (p.images || [])[0] || "", price: p.price } : null, messages: ((md && md.messages) || []).slice(-60).map((m: any) => ({ me: m.senderId === BOT, bot: !!m.bot, text: String(m.message || "").replace(/^\[\[p:[^\]]*\]\]\s*/, ""), tr: m.translation || "", voice: !!m.isVoice, at: m.createdAt || 0, name: m.senderName || "" })) });
        }
        if (op === "adm_cn_reply") {
          const c = await getDoc("conversations", String(b.id || "")); const text = String(b.text || "").trim().slice(0, 2000);
          if (!c || c.sellerId !== BOT || !text) return json({ success: false, error: "not_found" });
          const p = c.productId ? await getDoc("products", c.productId) : null; const shop = (p && p.shopName) || "Sounsouni Officiel";
          const md = (await getDoc("conversationMessages", c.id)) || { messages: [] }; const now = Date.now();
          md.messages = [...(md.messages || []), { id: crypto.randomUUID(), senderId: BOT, senderName: shop, message: text, createdAt: now, manual: 1 }];
          await putDoc("conversationMessages", c.id, md);
          c.unreadForBuyer = num(c.unreadForBuyer) + 1; c.lastMessage = text; c.lastMessageTime = now; c.aiAlert = ""; delete c.botClosedUntil;
          await putDoc("conversations", c.id, c);
          fetch(Deno.env.get("SUPABASE_URL") + "/functions/v1/send-push-fcm", { method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") }, body: JSON.stringify({ userId: c.buyerId, title: shop, body: text.slice(0, 120), data: { target: "chat:" + c.id } }) }).catch(() => {});
          return json({ success: true });
        }
        if (op === "adm_cn_bot") {
          const c = await getDoc("conversations", String(b.id || "")); if (!c || c.sellerId !== BOT) return json({ success: false, error: "not_found" });
          c.aiOff = !b.on; if (b.on) { c.aiAlert = ""; delete c.botClosedUntil; }
          await putDoc("conversations", c.id, c);
          if (b.on) await db().from("app_data").delete().eq("collection", "shopBot").eq("id", c.id); // le robot repart du dernier message
          return json({ success: true });
        }
        if (op === "adm_cn_clear") { const c = await getDoc("conversations", String(b.id || "")); if (c) { c.aiAlert = ""; await putDoc("conversations", c.id, c); } return json({ success: true }); }
        if (op === "adm_cn_global") { await putDoc("settings", "shop_bot", { off: !b.on, at: Date.now() }); return json({ success: true }); }
      }
      return json({ success: false, error: "op" }, 400);
    }

    // ---------- Agents ----------
    const st = await getDoc("staff", uid);
    if (op === "me") return json({ success: true, role: st && st.active ? st.role : null, name: st ? st.name : "" });
    if (!st || !st.active) return json({ success: false, error: "not_staff" }, 403);

    if (st.role === "compta") {
      if (op === "ctrl_list") {
        const since = Date.now() - 3 * 86400000;
        const { data } = await db().from("app_data").select("id,data").eq("collection", "orders").eq("data->>paymentStatus", "paid").gte("data->>paidAt", String(since)).order("updated_at", { ascending: false }).limit(150);
        const out: any[] = [];
        for (const r of data || []) {
          const o = r.data; if (!o) continue;
          const ck = await getDoc("staffChecks", "ord_" + r.id);
          out.push({ orderId: r.id, ref: short(r.id), buyerName: o.buyerName || "", paid: num(o.paidAmount || o.total), method: o.paymentOperator || o.payment || "", payRef: o.paymentRef || "", paidAt: num(o.paidAt), status: o.status || "", check: ck ? { ok: ck.ok, note: ck.note, name: ck.name } : null });
        }
        return json({ success: true, items: out });
      }
      if (op === "ctrl_mark") {
        const id = String(b.orderId || ""); const ok = !!b.ok;
        await putDoc("staffChecks", "ord_" + id, { ok, note: String(b.note || "").slice(0, 300), by: uid, name: st.name, at: Date.now() });
        await log(st, "paiement", short(id), ok, b.note);
        return json({ success: true });
      }
    }

    if (st.role === "info") {
      // 07/12/2026 : l'informaticien ne fait que l'aide aux utilisateurs (contrôle des articles et signalements retirés).
      if (op === "imp_list" || op === "imp_mark" || op === "prob_add") return json({ success: false, error: "not_allowed" }, 403);
      if (op === "imp_list") {
        const { data } = await db().from("app_data").select("id,data").eq("collection", "products").like("id", "cj_%").order("updated_at", { ascending: false }).range(num(b.offset), num(b.offset) + 149);
        const out: any[] = [];
        const ids = (data || []).map((r: any) => "imp_" + r.id);
        const { data: cks } = await db().from("app_data").select("id").eq("collection", "staffChecks").in("id", ids);
        const done = new Set((cks || []).map((r: any) => r.id));
        for (const r of data || []) {
          if (done.has("imp_" + r.id)) continue; const p = r.data || {};
          out.push({ id: r.id, name: p.name || "", image: (p.images || [])[0] || "", price: num(p.price), category: p.category || "" });
          if (out.length >= 30) break;
        }
        return json({ success: true, items: out });
      }
      if (op === "imp_mark") {
        const id = String(b.id || ""); const ok = !!b.ok;
        await putDoc("staffChecks", "imp_" + id, { ok, note: String(b.note || "").slice(0, 300), by: uid, name: st.name, at: Date.now() });
        await log(st, "article", id, ok, b.note);
        return json({ success: true });
      }
      if (op === "prob_add") {
        const text = String(b.text || "").trim(); if (text.length < 3) return json({ success: false, error: "empty" });
        await log(st, "probleme", "app", false, text);
        return json({ success: true });
      }
      if (op === "aide_list") {
        const { data } = await db().from("app_data").select("id,data").eq("collection", "adminConversations").eq("data->>country", "Mali").order("updated_at", { ascending: false }).limit(40);
        return json({ success: true, items: (data || []).map((r: any) => r.data).filter((c: any) => c && (c.messages || []).length).map((c: any) => ({ id: c.id, name: c.accountName || "", last: c.lastMessageTime || 0, unread: num(c.unreadForAdmin), messages: (c.messages || []).slice(-15) })) });
      }
      if (op === "aide_reply") {
        const c = await getDoc("adminConversations", String(b.id || "")); const msg = String(b.text || "").trim().slice(0, 1000);
        if (!c || c.country !== "Mali" || !msg) return json({ success: false, error: "not_found" });
        const now = Date.now(); c.messages = [...(c.messages || []), { id: "m" + now.toString(36), message: msg, createdAt: now, senderRole: "admin", staffName: st.name }];
        c.lastMessage = msg; c.lastMessageTime = now; c.unreadForUser = num(c.unreadForUser) + 1; c.unreadForAdmin = 0;
        await putDoc("adminConversations", c.id, c);
        await log(st, "aide", c.accountName || c.id, true, "");
        return json({ success: true });
      }
    }
    return json({ success: false, error: "op" }, 400);
  } catch (e) { return json({ success: false, error: String((e as any).message || e) }, 500); }
});
