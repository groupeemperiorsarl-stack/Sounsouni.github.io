// ============================================================
// Fonction serveur : caisse-paiement — « Paiement au siège ou par banque »
// (décision d'Issa, 01/12/2026). Le client paie à la caisse du siège, par
// dépôt bancaire ou par virement, puis envoie la photo de son reçu.
// L'admin vérifie : ✅ approuver (commande payée) ou ❌ refuser (client
// prévenu, peut renvoyer un reçu). Sans paiement sous 24 h : commande annulée.
// Opérations : settings_get, settings_set (admin), submit_receipt (client),
// my_status (client), admin_list, admin_decide (admin), expire (tâche auto).
// Les reçus sont dans un espace PRIVÉ (bucket « receipts ») ; l'admin les voit
// par des liens temporaires.
// ============================================================
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-session-token, x-ops-key" };
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...cors, "Content-Type": "application/json" } });
const db = () => createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const num = (v: unknown) => (typeof v === "number" && isFinite(v) ? v : Number(v) || 0);
const DEF = { bankName: "", holder: "SOUNSOUNI", account: "", hours: "Lundi à jeudi 8 h – 17 h · vendredi et samedi 8 h – 12 h", address: "Immeuble MH Logistique, Sotelco, face à Bougouba, Bamako", minAmount: 25000, holdHours: 24, transferNote: "Virement possible tous les jours" };
function b64u(s: string) { const b = s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4); const t = atob(b); return Uint8Array.from(t, (c) => c.charCodeAt(0)); }
async function verifySession(req: Request) {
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
async function putDoc(c: string, id: string, d: any) { await db().from("app_data").upsert({ collection: c, id, data: d, updated_at: new Date().toISOString() }, { onConflict: "collection,id" }); }
async function patchOrder(id: string, patch: any) { await db().rpc("sns_doc_patch", { p_collection: "orders", p_id: id, p_patch: patch, p_expect: null }); }
async function settings() { const s = await getDoc("settings", "caisse_paiement"); return { ...DEF, ...(s || {}) }; }
async function notify(id: string, userId: string | null, message: string, target: string) {
  await db().from("app_data").upsert({ collection: "notifications", id, data: { id, channel: "sms", message, userId, time: Date.now(), read: false, target }, updated_at: new Date().toISOString() }, { onConflict: "collection,id" });
  if (userId) fetch(Deno.env.get("SUPABASE_URL") + "/functions/v1/send-push-fcm", { method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") }, body: JSON.stringify({ userId, title: "Sounsouni", body: message }) }).catch(() => {});
}
const short = (id: string) => "#" + String(id).slice(-5).toUpperCase();
// Annulation (stock remis) — même logique que pour un paiement mobile non abouti.
async function cancelOrder(o: any, note: string) {
  const now = Date.now(), ref = String(o.id), hist = Array.isArray(o.statusHistory) ? o.statusHistory : [];
  const det = await getDoc("orderDetails", ref); const released: string[] = Array.isArray(o.stockReleased) ? o.stockReleased : []; const back: any[] = [];
  (det && Array.isArray(det.items) ? det.items : []).forEach((it: any, i: number) => { if (it && !it.refused && !released.includes(String(i))) back.push({ it, key: String(i) }); });
  await patchOrder(ref, { status: "Annulée", paymentStatus: "failed", cancelledAt: now, statusHistory: [...hist, { status: "Annulée", at: now, note }], stockReleased: [...released, ...back.map((b) => b.key)] });
  for (const { it } of back) {
    for (let a = 0; a < 3; a++) {
      const p = await getDoc("products", String(it.productId || "")); if (!p || typeof p.stock !== "number") break;
      const { data: ok } = await db().rpc("sns_doc_patch", { p_collection: "products", p_id: p.id, p_patch: { stock: p.stock + Math.max(0, Math.round(num(it.qty))) }, p_expect: { stock: p.stock } });
      if (ok) break;
    }
  }
  await notify("ntf_cp_cancel_" + ref, o.buyerId, "❌ Commande " + short(ref) + " : aucun paiement reçu dans le délai, la commande est annulée. Vous pouvez recommander quand vous voulez.", "orders");
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  let b: any = {}; try { b = await req.json(); } catch { b = {}; }
  const op = String(b.op || "");
  try {
    if (op === "settings_get") { const s = await settings(); return json({ success: true, settings: s }); }

    // Tâche automatique : annule les commandes non payées après le délai (sauf si un reçu attend la vérification).
    if (op === "expire") {
      const ops = req.headers.get("X-Ops-Key"); const { data: k } = await db().from("api_secrets").select("api_key").eq("partner_id", "aliexpress_ops_key").maybeSingle();
      if (!ops || !k || k.api_key !== ops) return json({ success: false, error: "forbidden" }, 403);
      const s = await settings(); const limit = Date.now() - num(s.holdHours || 24) * 3600000;
      const { data } = await db().from("app_data").select("id,data").eq("collection", "orders").eq("data->>payment", "siege_banque").eq("data->>paymentStatus", "pending_verification").limit(200);
      let n = 0;
      for (const r of data || []) {
        const o = r.data; if (!o || o.status === "Annulée" || num(o.createdAt) > limit) continue;
        const cp = await getDoc("cashPayments", r.id); if (cp && cp.state === "submitted") continue;
        await cancelOrder({ ...o, id: r.id }, "Paiement au siège / banque non reçu dans le délai"); n++;
      }
      return json({ success: true, cancelled: n });
    }

    const s = await verifySession(req);
    if (!s) return json({ success: false, error: "not_logged_in" }, 401);

    if (op === "settings_set") {
      if (!isAdmin(s)) return json({ success: false, error: "admin_only" }, 403);
      const cur = await settings(), n: any = { ...cur, id: "caisse_paiement" };
      for (const k of ["bankName", "holder", "account", "hours", "address", "transferNote"]) if (b.settings && b.settings[k] != null) n[k] = String(b.settings[k]).slice(0, 300);
      for (const k of ["minAmount", "holdHours"]) if (b.settings && b.settings[k] != null && isFinite(Number(b.settings[k]))) n[k] = Math.max(0, Number(b.settings[k]));
      await putDoc("settings", "caisse_paiement", n); return json({ success: true, settings: n });
    }

    if (op === "submit_receipt" || op === "my_status") {
      const orderId = String(b.orderId || ""); const o = await getDoc("orders", orderId);
      if (!o) return json({ success: false, error: "order_not_found" }, 404);
      const acc = await getDoc("accounts", s.accountId); const ids = [s.accountId, acc && acc.phone].filter(Boolean);
      if (!ids.includes(o.buyerId) && !isAdmin(s) && !(o.agentId && o.agentId === s.accountId)) return json({ success: false, error: "not_your_order" }, 403);
      let cp = (await getDoc("cashPayments", orderId)) || { id: orderId, orderId, buyerId: o.buyerId, receipts: [], state: "waiting", createdAt: Date.now() };
      if (op === "my_status") return json({ success: true, state: cp.state, receipts: (cp.receipts || []).length, lastAt: cp.lastReceiptAt || null, note: cp.note || "", paymentStatus: o.paymentStatus, status: o.status });
      if (o.payment !== "siege_banque" || o.paymentStatus === "paid" || o.status === "Annulée") return json({ success: false, error: "not_waiting_payment" }, 409);
      const m = String(b.data || "").match(/^data:([a-z]+\/[a-z0-9.+-]+);base64,(.+)$/i);
      if (!m) return json({ success: false, error: "bad_file" }, 400);
      const type = m[1].toLowerCase(); if (!/^image\/|^application\/pdf$/.test(type)) return json({ success: false, error: "bad_type" }, 400);
      const bytes = Uint8Array.from(atob(m[2]), (c) => c.charCodeAt(0)); if (bytes.length > 6 * 1024 * 1024) return json({ success: false, error: "too_big" }, 413);
      const path = orderId + "/" + Date.now() + (type === "application/pdf" ? ".pdf" : type === "image/png" ? ".png" : ".jpg");
      const up = await db().storage.from("receipts").upload(path, bytes, { contentType: type, upsert: false });
      if (up.error) return json({ success: false, error: "upload_failed" }, 500);
      cp.receipts = [...(cp.receipts || []), { path, at: Date.now(), type }].slice(-10); cp.state = "submitted"; cp.lastReceiptAt = Date.now(); const dt0 = await getDoc("orderDetails", orderId); cp.amount = num(dt0 && dt0.total); cp.note = "";
      await putDoc("cashPayments", orderId, cp);
      await patchOrder(orderId, { cashReceiptAt: Date.now() });
      await notify("ntf_cp_adm_" + orderId + "_" + cp.receipts.length, null, "🏦 Reçu de paiement envoyé pour la commande " + short(orderId) + " : à vérifier.", "admin");
      return json({ success: true, state: cp.state });
    }

    // Le comptable (Espace Agents) peut aussi vérifier les reçus.
    let okStaff = false; if (!isAdmin(s) && s) { const sf = await getDoc("staff", String(s.accountId)); okStaff = !!(sf && sf.active && sf.role === "compta"); }
    if (!isAdmin(s) && !okStaff) return json({ success: false, error: "admin_only" }, 403);

    if (op === "admin_list") {
      const { data } = await db().from("app_data").select("id,data").eq("collection", "orders").eq("data->>payment", "siege_banque").in("data->>paymentStatus", ["pending_verification"]).order("updated_at", { ascending: false }).limit(100);
      const out: any[] = []; const st = await settings();
      for (const r of data || []) {
        const o = r.data; if (!o || o.status === "Annulée") continue;
        const cp = await getDoc("cashPayments", r.id); const ct = await getDoc("orderContacts", r.id); const dt = await getDoc("orderDetails", r.id);
        const rec = cp && cp.receipts && cp.receipts.length ? cp.receipts[cp.receipts.length - 1] : null;
        let url = null; if (rec) { const sg = await db().storage.from("receipts").createSignedUrl(rec.path, 3600); url = sg.data ? sg.data.signedUrl : null; }
        out.push({ agentName: o.agentName || "", agentPay: o.agentPay || "", payRef: o.payRef || "", orderId: r.id, total: num(dt && dt.total), buyerName: o.buyerName || "", phone: (ct && (ct.contactPhone || ct.buyerPhone)) || "", createdAt: o.createdAt, deadline: num(o.createdAt) + num(st.holdHours) * 3600000, state: cp ? cp.state : "waiting", receiptAt: rec ? rec.at : null, receiptType: rec ? rec.type : null, receiptUrl: url, receipts: cp && cp.receipts ? cp.receipts.length : 0 });
      }
      out.sort((a, b2) => (b2.state === "submitted" ? 1 : 0) - (a.state === "submitted" ? 1 : 0));
      return json({ success: true, items: out });
    }

    if (op === "admin_decide") {
      const orderId = String(b.orderId || ""); const o = await getDoc("orders", orderId);
      if (!o || o.payment !== "siege_banque") return json({ success: false, error: "order_not_found" }, 404);
      const cp = (await getDoc("cashPayments", orderId)) || { id: orderId, orderId, buyerId: o.buyerId, receipts: [] };
      const now = Date.now();
      if (b.decision === "approve") {
        if (o.paymentStatus === "paid") return json({ success: true, already: true });
        const dtA = await getDoc("orderDetails", orderId);
        await patchOrder(orderId, { paymentStatus: "paid", paidAt: now, paymentOperator: b.channel === "caisse" ? "caisse_siege" : b.channel === "om" ? "orange_money_direct" : "banque", paymentRef: "SB-" + orderId.slice(-6).toUpperCase(), paidAmount: num(dtA && dtA.total), verifiedBy: s.accountId });
        cp.state = "approved"; cp.decidedAt = now; cp.decidedBy = s.accountId; cp.decidedByName = isAdmin(s) ? "Administration" : "Comptable"; await putDoc("cashPayments", orderId, cp);
        await notify("ntf_cp_ok_" + orderId, o.buyerId, "✅ Paiement confirmé pour la commande " + short(orderId) + ". Merci ! Nous lançons votre commande.", "orders");
        return json({ success: true });
      }
      if (b.decision === "reject") {
        cp.state = "rejected"; cp.decidedAt = now; cp.decidedBy = s.accountId; cp.note = String(b.note || "").slice(0, 300); await putDoc("cashPayments", orderId, cp);
        await notify("ntf_cp_ko_" + orderId + "_" + now, o.buyerId, "⚠️ Commande " + short(orderId) + " : nous n'avons pas pu valider votre reçu" + (cp.note ? " (" + cp.note + ")" : "") + ". Nous allons vous appeler ; vous pouvez aussi envoyer un autre reçu.", "orders");
        return json({ success: true });
      }
      return json({ success: false, error: "bad_decision" }, 400);
    }
    return json({ success: false, error: "unknown_op" }, 400);
  } catch (e) { return json({ success: false, error: String(e) }, 500); }
});
