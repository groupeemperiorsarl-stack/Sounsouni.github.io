// aliexpress : pont entre Sounsouni et l'API AliExpress Dropshipping.
// - GET ?code=...  : retour d'autorisation (le compte acheteur AliExpress de Sounsouni
//                    autorise l'application) → jetons enregistrés côté serveur.
// - POST {op}      : réservé à l'Admin (auth_url, status, product).
// Les clés (ALIEXPRESS_APP_KEY / ALIEXPRESS_APP_SECRET) et les jetons ne sortent jamais du serveur.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-session-token" };
const json = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, "Content-Type": "application/json" } });
const GW = "https://api-sg.aliexpress.com";
const CALLBACK = "https://oyavnyflqnvqiysgvefl.supabase.co/functions/v1/aliexpress-callback";
const KEY = () => Deno.env.get("ALIEXPRESS_APP_KEY") || "";
const SECRET = () => Deno.env.get("ALIEXPRESS_APP_SECRET") || "";
const db = () => createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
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
async function hmac(msg: string) {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(SECRET()), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const s = new Uint8Array(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(msg)));
  return Array.from(s, (b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
}
async function call(path: string | null, params: Record<string, string>) {
  const p: Record<string, string> = { app_key: KEY(), timestamp: String(Date.now()), sign_method: "sha256", ...params };
  const base = Object.keys(p).sort().map((k) => k + p[k]).join("");
  p.sign = await hmac((path || "") + base);
  const url = GW + (path ? "/rest" + path : "/sync");
  // Interfaces « système » (/rest/auth/...) : en GET comme dans la documentation AliExpress ; les autres en POST.
  const r = path ? await fetch(url + "?" + new URLSearchParams(p).toString()) : await fetch(url, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded;charset=utf-8" }, body: new URLSearchParams(p).toString() });
  return await r.json();
}
async function getTok() { const { data } = await db().from("api_secrets").select("api_key").eq("partner_id", "aliexpress_token").maybeSingle(); try { return data ? JSON.parse(data.api_key) : null; } catch { return null; } }
async function setTok(t: unknown) { await db().from("api_secrets").upsert({ partner_id: "aliexpress_token", api_key: JSON.stringify(t), updated_at: new Date().toISOString() }); }
async function saveTokenFrom(r: any) {
  if (!r || !r.access_token) return false;
  const now = Date.now();
  await setTok({ access_token: r.access_token, refresh_token: r.refresh_token, expires_at: now + Number(r.expires_in || 0) * 1000, refresh_expires_at: now + Number(r.refresh_expires_in || 0) * 1000, account: r.account || r.user_nick || "", at: now });
  return true;
}
async function accessToken() {
  const t = await getTok(); if (!t) return null;
  if (Date.now() < t.expires_at - 3600_000) return t.access_token;
  if (t.refresh_token && Date.now() < t.refresh_expires_at) { const r = await call("/auth/token/refresh", { refresh_token: t.refresh_token }); if (await saveTokenFrom(r)) return r.access_token; }
  return null;
}
// Supabase n'affiche pas les pages HTML : on renvoie vers une page du site Sounsouni.
const page = (_t: string, msg: string, ok: boolean) => new Response(null, { status: 302, headers: { Location: "https://sounsouni.pro/aliexpress.html?ok=" + (ok ? "1" : "0") + "&msg=" + encodeURIComponent(msg) } });
function productId(v: string) { const m = String(v || "").match(/(\d{8,})/); return m ? m[1] : ""; }
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const u = new URL(req.url);
    if (req.method === "GET") {
      // Vérification des clés (sans rien révéler) : un faux code doit donner « code invalide », pas « signature invalide ».
      if (u.searchParams.get("ping")) { if (!KEY() || !SECRET()) return json({ keys: false }); const r = await call("/auth/token/create", { code: "ping" }); return json({ keys: true, answer: r && (r.code || r.error_code || "ok"), message: r && (r.message || r.error_msg || "") }); }
      const code = u.searchParams.get("code");
      if (!code) return page("Sounsouni × AliExpress", "Adresse de retour de l'autorisation AliExpress.", true);
      const r = await call("/auth/token/create", { code });
      console.log("token/create", JSON.stringify({ code: r && r.code, msg: r && (r.message || r.error_msg), keys: r ? Object.keys(r) : [], rid: r && r.request_id }));
      if (await saveTokenFrom(r)) return page("Compte AliExpress relié", "Sounsouni peut maintenant importer les produits et passer les commandes AliExpress. Vous pouvez fermer cette page.", true);
      if (await getTok()) return page("Compte AliExpress relié", "Le compte AliExpress est déjà relié à Sounsouni.", true);
      return page("Échec de la liaison", "AliExpress a répondu : " + String((r && (r.message || r.error_msg || r.code)) || "erreur inconnue") + ". Réessayez depuis l'Admin.", false);
    }
    // Accès : Admin connecté, ou clé d'exploitation serveur (tâches automatiques : import de nuit, tests).
    const opsKey = req.headers.get("X-Ops-Key") || "";
    let opsOk = false;
    if (opsKey) { const { data } = await db().from("api_secrets").select("api_key").eq("partner_id", "aliexpress_ops_key").maybeSingle(); opsOk = !!data && data.api_key === opsKey; }
    const s = opsOk ? { accountId: "ops" } : await verifySession(req);
    if (!s || !(opsOk || s.accountId === "admin_owner" || String(s.accountId).startsWith("national_admin_"))) return json({ success: false, error: "admin_only" }, 403);
    const b = await req.json().catch(() => ({}));
    if (b.op === "raw" && opsOk) { const at = await accessToken(); return json(await call(null, { ...b.params, access_token: at || "" })); }
    if (!KEY() || !SECRET()) return json({ success: false, error: "missing_keys" });
    if (b.op === "auth_url") return json({ success: true, url: GW + "/oauth/authorize?response_type=code&force_auth=true&redirect_uri=" + encodeURIComponent(CALLBACK) + "&client_id=" + KEY() });
    if (b.op === "status") { const t = await getTok(); return json({ success: true, keys: true, linked: !!t, account: t && t.account || "", expiresAt: t && t.expires_at || null }); }
    if (b.op === "product") {
      const id = productId(b.id || b.url); if (!id) return json({ success: false, error: "bad_product_id" });
      const at = await accessToken(); if (!at) return json({ success: false, error: "not_linked" });
      const r = await call(null, { method: "aliexpress.ds.product.get", access_token: at, product_id: id, ship_to_country: b.country || "CN", target_currency: "USD", target_language: "FR" });
      const res = r && r.aliexpress_ds_product_get_response && r.aliexpress_ds_product_get_response.result;
      if (!res) return json({ success: false, error: "api_error", detail: r });
      return json({ success: true, product: res });
    }
    return json({ success: false, error: "unknown_op" });
  } catch (e) { return json({ success: false, error: String(e) }, 500); }
});
