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
const ROLES: Record<string, string> = { compta: "Comptable", info: "Informaticien", colis: "Gestionnaire colis", commercial: "Commercial" };
const digits = (p: string) => String(p || "").replace(/\D/g, "").slice(-8);
const short = (id: string) => "SN-" + String(id).slice(-5).toUpperCase();
const dayStart = () => { const d = new Date(); d.setUTCHours(0, 0, 0, 0); return d.getTime(); };
async function cptJournal(st: any, kind: string, expId: string, before: any, after: any, status: string, why = "") {
  const id = "j" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  await putDoc("comptaJournal", id, { at: Date.now(), kind, expId, before, after, status, why, by: st && st.name || "" });
}
async function cptApply(e: any, after: any) {
  if (after) { delete after.pending; await putDoc("comptaExpenses", e.id, after); }
  else await db().from("app_data").delete().eq("collection", "comptaExpenses").eq("id", e.id);
}
async function log(staff: any, kind: string, ref: string, ok: boolean, note = "") {
  const id = "l" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  await putDoc("staffLogs", id, { at: Date.now(), by: staff.accountId, name: staff.name, role: staff.role, kind, ref, ok, note: String(note || "").slice(0, 400) });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const b = await req.json().catch(() => ({}));
    const op = String(b.op || "");
    // 10/12/2026 : commandes WhatsApp — réglages publics (numéro des agents, numéro Orange Money, banque).
    if (op === "wa_cfg") {
      const c = (await getDoc("settings", "whatsapp_cmd")) || {}; const cp = (await getDoc("settings", "caisse_paiement")) || {};
      return json({ success: true, phone: c.phone || "+22393010123", on: c.on !== false, omNumber: c.omNumber || "", omName: c.omName || "SOUNSOUNI", bank: { name: cp.bankName || "", holder: cp.holder || "", account: cp.account || "" } });
    }
    // Lien envoyé au client (payer / suivre sa commande) : sans compte, protégé par un jeton.
    if (op === "cmd_info") {
      const o = await getDoc("orders", String(b.id || "")); if (!o || !o.payToken || o.payToken !== String(b.token || "")) return json({ success: false, error: "not_found" });
      const d = (await getDoc("orderDetails", o.id)) || {}; const cp = await getDoc("cashPayments", o.id);
      const paid = o.paymentStatus === "paid";
      return json({ success: true, ref: short(o.id), name: o.buyerName, status: o.status, paid, payment: o.payment, agentPay: o.agentPay, cashState: cp ? cp.state : null,
        items: (d.items || []).map((it: any) => ({ name: it.name, color: it.color || "", size: it.size || "", qty: it.qty, price: it.price, ship: it.impShip || "standard" })),
        subtotal: num(d.subtotal), fee: num(o.deliveryFee), total: num(d.total), mode: o.deliveryMode, zone: o.zone || "", relais: o.relaisShopName || "",
        code: paid ? (o.codeRetrait || o.otp || null) : null, createdAt: o.createdAt });
    }
    // Version de l'appli de chaque utilisateur connecté (07/12/2026) — pour le support technique.
    if (op === "ping") {
      const s0 = await session(req); if (!s0) return json({ success: true });
      const acc = String(s0.accountId); const S = (x: unknown, n: number) => String(x || "").slice(0, n);
      await putDoc("appVersions", acc, { acc, name: S(b.name, 60), build: Number(b.build) || 0, web: S(b.web, 30), native: !!b.native, seen: Date.now() });
      return json({ success: true });
    }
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
        if (op === "adm_wa_set") {
          const cur = (await getDoc("settings", "whatsapp_cmd")) || {}; const S = (x: unknown) => String(x || "").replace(/[^\d+]/g, "").slice(0, 16);
          const n = { ...cur, phone: b.phone != null ? S(b.phone) : cur.phone, omNumber: b.omNumber != null ? S(b.omNumber) : cur.omNumber, omName: b.omName != null ? String(b.omName).slice(0, 60) : cur.omName, on: b.on != null ? !!b.on : cur.on !== false };
          await putDoc("settings", "whatsapp_cmd", n); return json({ success: true, cfg: n });
        }
        if (op === "adm_cpt_list") {
          const cfg = (await getDoc("settings", "compta")) || {};
          const { data: rq } = await db().from("app_data").select("data").eq("collection", "comptaRequests").eq("data->>state", "pending").limit(100);
          const { data: jr } = await db().from("app_data").select("data").eq("collection", "comptaJournal").order("updated_at", { ascending: false }).limit(150);
          return json({ success: true, auto: !!cfg.auto, pending: (rq || []).map((r: any) => r.data).sort((a: any, b: any) => b.at - a.at), journal: (jr || []).map((r: any) => r.data) });
        }
        if (op === "adm_cpt_auto") { await putDoc("settings", "compta", { auto: !!b.on }); return json({ success: true }); }
        if (op === "adm_cpt_decide") {
          const r = await getDoc("comptaRequests", String(b.id || "")); if (!r || r.state !== "pending") return json({ success: false, error: "not_found" });
          const e = await getDoc("comptaExpenses", r.expId); const ok = !!b.ok;
          if (e) { if (ok) await cptApply(e, r.after); else { delete e.pending; await putDoc("comptaExpenses", e.id, e); } }
          r.state = ok ? "approved" : "refused"; r.decidedAt = Date.now(); await putDoc("comptaRequests", r.id, r);
          await cptJournal({ name: "Issa (administration)" }, r.kind, r.expId, r.before, r.after, ok ? "approuvé" : "refusé", r.why);
          return json({ success: true });
        }
        if (op === "adm_cp_list") { const { data } = await db().from("app_data").select("data").eq("collection", "clientProblems").eq("data->>state", "fwd").limit(100); return json({ success: true, items: (data || []).map((r: any) => r.data) }); }
        if (op === "adm_cp_done") { const p = await getDoc("clientProblems", String(b.id || "")); if (p) { p.state = "ok"; p.upd = Date.now(); await putDoc("clientProblems", p.id, p); } return json({ success: true }); }
        if (op === "adm_cn_global") { await putDoc("settings", "shop_bot", { off: !b.on, at: Date.now() }); return json({ success: true }); }
      }
      return json({ success: false, error: "op" }, 400);
    }

    // ---------- Clients : signaler un problème de commande / colis (07/12/2026) ----------
    if (op === "prob_report") {
      const S = (x: unknown, n: number) => String(x || "").slice(0, n);
      const text = S(b.text, 1000).trim(), cat = S(b.cat, 60); if (!cat) return json({ success: false, error: "empty" });
      const a = await getDoc("accounts", uid) || {};
      let ord: any = null; const oid = S(b.orderId, 60);
      if (oid) { const o = await getDoc("orders", oid); if (o && o.buyerId === uid) ord = { id: oid, ref: short(oid), title: S(b.orderLabel, 120), status: o.status || "", paid: o.paymentStatus === "paid", pay: o.payment || "", at: num(o.createdAt), mode: o.deliveryMode || "", relais: o.relaisShopName || "", livreur: o.livreurName || "" }; }
      const now = Date.now(), id = "cp" + now.toString(36) + Math.random().toString(36).slice(2, 5);
      await putDoc("clientProblems", id, { at: now, acc: uid, name: a.name || S(b.name, 60), phone: a.phone || "", cat, order: ord, state: "new", messages: [{ from: "user", text, at: now }], upd: now });
      return json({ success: true, id });
    }
    if (op === "prob_mine") {
      const { data } = await db().from("app_data").select("data").eq("collection", "clientProblems").eq("data->>acc", uid).order("updated_at", { ascending: false }).limit(20);
      return json({ success: true, items: (data || []).map((r: any) => r.data) });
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
      // 07/12/2026 : tableau de comptabilité (entrées, sorties, solde) — sans marges ni bénéfices.
      if (op === "cpt_report") {
        const from = num(b.from), to = num(b.to) || Date.now() + 86400000;
        const inR = (t: number) => t >= from && t < to;
        const { data: os } = await db().from("app_data").select("id,data").eq("collection", "orders").limit(5000);
        const { data: ds } = await db().from("app_data").select("id,data").eq("collection", "orderDetails").limit(5000);
        const dm: Record<string, any> = {}; (ds || []).forEach((r: any) => dm[r.id] = r.data);
        const PAY: Record<string, string> = { ligdicash: "Mobile Money (Orange / Moov)", paiement_livraison: "Espèces (livraison / siège)", manuel_international: "Virement / reçu bancaire" };
        const sales: any[] = [], refunds: any[] = []; const byPay: Record<string, number> = {}; const byAcc: Record<string, number> = { "Orange Money Sounsouni": 0, "Ligdicash": 0, "Banque": 0, "Caisse espèces": 0 };
        for (const r of os || []) {
          const o = r.data || {}; const d = dm[r.id] || {};
          const amt = num(d.total || o.paidAmount || o.total); const st = String(o.status || "");
          const paid = o.paymentStatus === "paid" || ((st === "Livrée" || st === "Récupérée") && o.payment === "paiement_livraison");
          const at = num(o.paidAt || o.deliveredAt || o.createdAt);
          if (!paid || !inR(at)) continue;
          const pay = PAY[o.payment] || String(o.payment || "Autre");
          const acct = o.payment === "ligdicash" ? "Ligdicash" : o.payment === "siege_banque" ? (o.paymentOperator === "caisse_siege" ? "Caisse espèces" : o.paymentOperator === "orange_money_direct" ? "Orange Money Sounsouni" : "Banque") : o.payment === "manuel_international" ? "Banque" : "Caisse espèces";
          if (st !== "Annulée") byAcc[acct] = (byAcc[acct] || 0) + amt;
          const row = { ref: short(r.id), at, client: o.buyerName || "", amount: amt, pay, status: st, items: (d.items || []).length };
          if (st === "Annulée") { refunds.push(row); continue; }
          sales.push(row); byPay[pay] = (byPay[pay] || 0) + amt;
        }
        const out: any[] = []; const outBy: Record<string, number> = {};
        const RS: Record<string, string> = { vente: "Paiements aux vendeurs", parrainage: "Commissions de parrainage" };
        const { data: ls } = await db().from("app_data").select("data").eq("collection", "earningsLedgers").limit(500);
        for (const r of ls || []) for (const t of (r.data && r.data.transactions) || []) { const at = num(t.createdAt); if (!inR(at)) continue; const k = RS[t.reason] || "Autres versements"; outBy[k] = (outBy[k] || 0) + num(t.amount); out.push({ at, label: k, ref: t.orderId ? short(t.orderId) : "", amount: num(t.amount) }); }
        const { data: es } = await db().from("app_data").select("id,data").eq("collection", "comptaExpenses").limit(2000);
        for (const r of es || []) { const e = r.data || {}; if (!inR(num(e.at))) continue; const k = e.cat || "Dépenses"; outBy[k] = (outBy[k] || 0) + num(e.amount); out.push({ acct: e.acct || "Caisse espèces", id: r.id, at: num(e.at), label: k, cat: e.cat || "", note: e.label || "", amount: num(e.amount), by: e.name || "", manual: true, mine: e.by === uid, pending: e.pending || "" }); }
        const { data: trs } = await db().from("app_data").select("id,data").eq("collection", "comptaTransfers").limit(2000);
        const transfers: any[] = [];
        for (const r of trs || []) { const t = r.data || {}; if (!inR(num(t.at))) continue; if (byAcc[t.from] != null) byAcc[t.from] -= num(t.amount); if (byAcc[t.to] != null) byAcc[t.to] += num(t.amount); transfers.push({ ...t, id: r.id }); }
        for (const x of out) if (x.manual && x.acct && byAcc[x.acct] != null) byAcc[x.acct] -= x.amount;
        transfers.sort((a, b2) => b2.at - a.at);
        const tin = sales.reduce((a, x) => a + x.amount, 0), tref = refunds.reduce((a, x) => a + x.amount, 0), tout = out.reduce((a, x) => a + x.amount, 0);
        sales.sort((a, b) => b.at - a.at); out.sort((a, b) => b.at - a.at);
        return json({ success: true, totals: { in: tin, out: tout, refunds: tref, balance: tin - tout - tref, n: sales.length }, byPay, outBy, sales: sales.slice(0, 400), byAcc, transfers: transfers.slice(0, 50), refunds, out: out.slice(0, 400) });
      }
      // 09/12/2026 : chaque ajout / modification / suppression va au journal ; modif et suppression
      // attendent l'accord d'Issa, sauf s'il a mis le mode automatique.
      if (op === "cpt_exp_add") {
        const amount = Math.round(num(b.amount)), label = String(b.label || "").trim().slice(0, 120), cat = String(b.cat || "Dépenses").slice(0, 40);
        if (!(amount > 0) || !label) return json({ success: false, error: "empty" });
        const id = "x" + Date.now().toString(36); const ACC = ["Orange Money Sounsouni", "Ligdicash", "Banque", "Caisse espèces"]; const e = { at: num(b.at) || Date.now(), amount, label, cat, acct: ACC.includes(b.acct) ? b.acct : "Caisse espèces", by: uid, name: st.name };
        await putDoc("comptaExpenses", id, e); await cptJournal(st, "Ajout", id, null, e, "appliqué");
        await log(st, "depense", label, true, String(amount)); return json({ success: true });
      }
      if (op === "cpt_transfer_add") {
        const ACC = ["Orange Money Sounsouni", "Ligdicash", "Banque", "Caisse espèces"]; const amount = Math.round(num(b.amount));
        if (!ACC.includes(b.from) || !ACC.includes(b.to) || b.from === b.to || !(amount > 0)) return json({ success: false, error: "bad" });
        const id = "t" + Date.now().toString(36); const t = { at: Date.now(), from: b.from, to: b.to, amount, note: String(b.note || "").slice(0, 120), by: uid, name: st.name };
        await putDoc("comptaTransfers", id, t); await cptJournal(st, "Transfert", id, null, { label: b.from + " → " + b.to, amount }, "appliqué");
        return json({ success: true });
      }
      if (op === "cpt_exp_del" || op === "cpt_exp_edit") {
        const e = await getDoc("comptaExpenses", String(b.id || "")); if (!e || e.by !== uid) return json({ success: false, error: "not_allowed" });
        if (e.pending) return json({ success: false, error: "already_pending" });
        let after: any = null;
        if (op === "cpt_exp_edit") { const amount = Math.round(num(b.amount)), label = String(b.label || "").trim().slice(0, 120); if (!(amount > 0) || !label) return json({ success: false, error: "empty" }); after = { ...e, amount, label, cat: String(b.cat || e.cat).slice(0, 40) }; }
        const kind = op === "cpt_exp_del" ? "Suppression" : "Modification"; const why = String(b.why || "").slice(0, 200);
        const cfg = (await getDoc("settings", "compta")) || {};
        if (cfg.auto) { await cptApply(e, after); await cptJournal(st, kind, e.id, e, after, "appliqué (automatique)", why); return json({ success: true, applied: true }); }
        const rid = "r" + Date.now().toString(36);
        await putDoc("comptaRequests", rid, { at: Date.now(), kind, expId: e.id, before: e, after, by: uid, name: st.name, why, state: "pending" });
        e.pending = kind; await putDoc("comptaExpenses", e.id, e); await cptJournal(st, kind, e.id, e, after, "en attente", why);
        fetch(Deno.env.get("SUPABASE_URL") + "/functions/v1/send-push-fcm", { method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") }, body: JSON.stringify({ userId: "id-mskemhh7m7qd5", title: "Comptable : " + kind + " à valider", body: (e.label + " — " + e.amount + " FCFA").slice(0, 120), data: { target: "admin-staff" } }) }).catch(() => {});
        return json({ success: true, pending: true });
      }
      if (op === "ctrl_mark") {
        const id = String(b.orderId || ""); const ok = !!b.ok;
        await putDoc("staffChecks", "ord_" + id, { ok, note: String(b.note || "").slice(0, 300), by: uid, name: st.name, at: Date.now() });
        await log(st, "paiement", short(id), ok, b.note);
        return json({ success: true });
      }
    }

    if (st.role === "commercial") {
      if (op === "com_list") {
        const { data } = await db().from("app_data").select("id,data").eq("collection", "orders").eq("data->>agentId", uid).order("updated_at", { ascending: false }).limit(80);
        const out: any[] = [];
        for (const r of data || []) { const o = r.data || {}; const d = (await getDoc("orderDetails", r.id)) || {}; const cp = o.payment === "siege_banque" ? await getDoc("cashPayments", r.id) : null; const it = (d.items || [])[0] || {};
          out.push({ id: r.id, ref: short(r.id), at: o.createdAt, client: o.buyerName, phone: o.buyerPhone || "", total: num(d.total), status: o.status, paid: o.paymentStatus === "paid", agentPay: o.agentPay, cash: cp ? cp.state : null, note: cp && cp.note || "", item: (it.name || "") + (it.color ? " · " + it.color : "") + " ×" + (it.qty || 1), token: o.payToken || "" }); }
        return json({ success: true, items: out });
      }
      return json({ success: false, error: "op" }, 400);
    }

    if (st.role === "colis") {
      if (op === "cp_list") {
        const { data } = await db().from("app_data").select("data").eq("collection", "clientProblems").order("updated_at", { ascending: false }).limit(150);
        return json({ success: true, items: (data || []).map((r: any) => r.data).filter(Boolean) });
      }
      if (op === "cp_reply" || op === "cp_state") {
        const p = await getDoc("clientProblems", String(b.id || "")); if (!p) return json({ success: false, error: "not_found" });
        const now = Date.now();
        if (op === "cp_reply") {
          const msg = String(b.text || "").trim().slice(0, 1000); if (!msg) return json({ success: false, error: "empty" });
          p.messages = [...(p.messages || []), { from: "staff", name: st.name, text: msg, at: now }]; if (p.state === "new") p.state = "doing";
          const nid = "cp-" + p.id + "-" + now.toString(36), body = "📦 Service colis : " + msg;
          await db().from("app_data").upsert({ collection: "notifications", id: nid, data: { id: nid, channel: "app", message: body.slice(0, 300), userId: p.acc, time: now, read: false, target: "my-problems" }, updated_at: new Date().toISOString() }, { onConflict: "collection,id" });
          fetch(Deno.env.get("SUPABASE_URL") + "/functions/v1/send-push-fcm", { method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") }, body: JSON.stringify({ userId: p.acc, title: "Service colis Sounsouni", body: msg.slice(0, 120), data: { target: "my-problems" } }) }).catch(() => {});
        } else {
          const ns = String(b.state || ""); if (!["doing", "ok", "fwd"].includes(ns)) return json({ success: false, error: "bad_state" });
          p.state = ns; if (ns === "fwd") { p.fwdNote = String(b.note || "").slice(0, 300); fetch(Deno.env.get("SUPABASE_URL") + "/functions/v1/send-push-fcm", { method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") }, body: JSON.stringify({ userId: "id-mskemhh7m7qd5", title: "↗ Problème transmis par " + st.name, body: (p.cat + " — " + (p.name || "")).slice(0, 120), data: { target: "admin-cp" } }) }).catch(() => {}); }
        }
        p.upd = now; await putDoc("clientProblems", p.id, p); await log(st, "probleme", p.cat + " · " + (p.name || ""), true, op);
        return json({ success: true });
      }
      return json({ success: false, error: "op" }, 400);
    }

    if (st.role === "info") {
      // 07/12/2026 : l'informaticien = support technique (bugs, versions, aide). Plus de contrôle d'articles.
      if (op === "imp_list" || op === "imp_mark" || op === "prob_add") return json({ success: false, error: "not_allowed" }, 403);
      const latestBuild = async () => { try { const r = await fetch("https://sounsouni.pro/apk-version.json?t=" + Date.now()); const j = await r.json(); return Number(j.build) || 0; } catch { return 0; } };
      if (op === "bug_list") {
        const since = Date.now() - 4 * 86400000;
        const { data } = await db().from("app_data").select("data").eq("collection", "clientErrorLogs").gte("data->>at", String(since)).order("updated_at", { ascending: false }).limit(400);
        const groups: Record<string, any> = {};
        for (const r of data || []) { const e = r.data || {}; if (e.type === "test") continue;
          const key = (e.type === "stuck" ? "stuck:" + String(e.message || "").split(":").slice(0, 2).join(":") : e.type + ":" + String(e.message || "").slice(0, 80));
          const g = groups[key] = groups[key] || { key, type: e.type, message: e.type === "stuck" ? "Appuis répétés sans effet : " + String(e.message || "").replace(/^A:/, "") : String(e.message || ""), users: {}, n: 0, last: 0, items: [] };
          g.n++; if (e.acc) g.users[e.acc] = e.name || e.acc; if (e.at > g.last) g.last = e.at;
          if (g.items.length < 5) g.items.push({ at: e.at, acc: e.acc || "", name: e.name || "Visiteur", view: e.view || "", ver: e.ver || "", phone: /Android/i.test(e.ua || "") ? "Android" : /iPhone|iPad/i.test(e.ua || "") ? "iPhone" : "Ordinateur" }); }
        const keys = Object.keys(groups).map((k) => "bug_" + k.slice(0, 120));
        const { data: cks } = await db().from("app_data").select("id,data").eq("collection", "staffChecks").in("id", keys.length ? keys : ["-"]);
        const done: Record<string, any> = {}; (cks || []).forEach((c: any) => done[c.id] = c.data);
        const out = Object.values(groups).map((g: any) => ({ ...g, users: Object.values(g.users), nUsers: Object.keys(g.users).length, state: (done["bug_" + g.key.slice(0, 120)] || {}).state || "" })).sort((a: any, b: any) => (a.state ? 1 : 0) - (b.state ? 1 : 0) || b.last - a.last);
        return json({ success: true, items: out.slice(0, 60) });
      }
      if (op === "bug_mark") {
        const key = String(b.key || "").slice(0, 120), stt = b.state === "fwd" ? "fwd" : "ok";
        await putDoc("staffChecks", "bug_" + key, { state: stt, note: String(b.note || "").slice(0, 300), by: uid, name: st.name, at: Date.now() });
        await log(st, stt === "fwd" ? "bug_transmis" : "bug_regle", key.slice(0, 80), stt !== "fwd", b.note);
        return json({ success: true });
      }
      if (op === "ver_list") {
        const lb = await latestBuild();
        const { data } = await db().from("app_data").select("data").eq("collection", "appVersions").gte("data->>seen", String(Date.now() - 30 * 86400000)).limit(2000);
        const nat = (data || []).map((r: any) => r.data).filter((v: any) => v && v.native && v.build);
        const late = nat.filter((v: any) => lb && v.build < lb).sort((a: any, b: any) => b.seen - a.seen);
        return json({ success: true, latest: lb, upToDate: nat.length - late.length, late: late.length, list: late.slice(0, 80).map((v: any) => ({ acc: v.acc, name: v.name, build: v.build, seen: v.seen })) });
      }
      if (op === "ver_remind") {
        const lb = await latestBuild(); if (!lb) return json({ success: false, error: "no_version" });
        const { data } = await db().from("app_data").select("data").eq("collection", "appVersions").gte("data->>seen", String(Date.now() - 30 * 86400000)).limit(2000);
        const late = (data || []).map((r: any) => r.data).filter((v: any) => v && v.native && v.build && v.build < lb).slice(0, 300);
        const msg = "🔄 Une nouvelle version de Sounsouni est disponible. Ouvrez l'application et appuyez sur « Mettre à jour » pour en profiter.";
        for (const v of late) {
          const nid = "upd-" + v.acc.slice(-8) + "-" + lb;
          await db().from("app_data").upsert({ collection: "notifications", id: nid, data: { id: nid, channel: "app", message: msg, userId: v.acc, time: Date.now(), read: false }, updated_at: new Date().toISOString() }, { onConflict: "collection,id" });
          fetch(Deno.env.get("SUPABASE_URL") + "/functions/v1/send-push-fcm", { method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") }, body: JSON.stringify({ userId: v.acc, title: "Sounsouni", body: msg }) }).catch(() => {});
        }
        await log(st, "rappel_maj", String(late.length) + " utilisateurs", true, "");
        return json({ success: true, sent: late.length });
      }
      if (op === "user_msg") {
        const acc = String(b.acc || ""), msg = String(b.text || "").trim().slice(0, 1000); if (!acc || !msg) return json({ success: false, error: "empty" });
        const { data } = await db().from("app_data").select("id,data").eq("collection", "adminConversations").eq("data->>accountId", acc).limit(1);
        const now = Date.now(); let c = data && data[0] ? data[0].data : null;
        if (!c) { const a = await getDoc("accounts", acc); if (!a) return json({ success: false, error: "no_account" }); c = { id: "sup-" + acc, accountId: acc, accountName: a.name || "", country: a.country || "Mali", messages: [], unreadForUser: 0, unreadForAdmin: 0 }; }
        c.messages = [...(c.messages || []), { id: "m" + now.toString(36), message: msg, createdAt: now, senderRole: "admin", staffName: st.name }];
        c.lastMessage = msg; c.lastMessageTime = now; c.unreadForUser = num(c.unreadForUser) + 1;
        await putDoc("adminConversations", c.id, c);
        fetch(Deno.env.get("SUPABASE_URL") + "/functions/v1/send-push-fcm", { method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") }, body: JSON.stringify({ userId: acc, title: "Assistance Sounsouni", body: msg.slice(0, 120), data: { target: "admin-chat" } }) }).catch(() => {});
        await log(st, "aide", c.accountName || acc, true, "");
        return json({ success: true });
      }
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
        const convs = (data || []).map((r: any) => r.data).filter((c: any) => c && (c.messages || []).length);
        const accs = convs.map((c: any) => c.accountId).filter(Boolean);
        const { data: vs } = await db().from("app_data").select("data").eq("collection", "appVersions").in("id", accs.length ? accs : ["-"]);
        const vm: Record<string, any> = {}; (vs || []).forEach((r: any) => vm[r.data.acc] = r.data);
        const { data: es } = await db().from("app_data").select("data").eq("collection", "clientErrorLogs").in("data->>acc", accs.length ? accs : ["-"]).order("updated_at", { ascending: false }).limit(200);
        const em: Record<string, any> = {}; (es || []).forEach((r: any) => { const e = r.data; if (e && e.acc && !em[e.acc]) em[e.acc] = e; });
        return json({ success: true, items: convs.map((c: any) => { const v = vm[c.accountId] || {}, e = em[c.accountId]; return { id: c.id, acc: c.accountId || "", name: c.accountName || "", last: c.lastMessageTime || 0, unread: num(c.unreadForAdmin), messages: (c.messages || []).slice(-15),
          tech: { app: v.native ? "Appli Android" : (v.web ? "Site web" : ""), build: v.build || 0, ver: v.web || "", seen: v.seen || 0, err: e ? String(e.message || "").slice(0, 100) : "", errAt: e ? e.at : 0 } }; }) });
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
