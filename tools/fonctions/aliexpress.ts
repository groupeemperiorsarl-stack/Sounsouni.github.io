// aliexpress : pont entre Sounsouni et l'API AliExpress Dropshipping.
// - GET ?code=...  : retour d'autorisation (le compte acheteur AliExpress de Sounsouni
//                    autorise l'application) → jetons enregistrés côté serveur.
// - POST {op}      : réservé à l'Admin (auth_url, status, product).
// Les clés (ALIEXPRESS_APP_KEY / ALIEXPRESS_APP_SECRET) et les jetons ne sortent jamais du serveur.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
// Délai maximum de 25 s pour chaque appel extérieur (CJ, traduction, Gemini) : un serveur
// qui ne répond plus bloquait toute l'étape d'import pendant 150 s (04/12/2026).
const _rawFetch = globalThis.fetch;
globalThis.fetch = ((u: any, o: any = {}) => _rawFetch(u, o && o.signal ? o : { ...(o || {}), signal: AbortSignal.timeout(25000) })) as any;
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

// ===== Import automatique d'articles (catalogue Sounsouni Officiel) =====
// Réglages modifiables dans app_data/settings « aliexpress_pricing ».
// Livraison : AliExpress livre directement à Bamako (prix et délai réels donnés par l'API).
// Prix = (article + livraison AliExpress) × taux × (1 + marge) + % sur la livraison + frais fixes Sounsouni.
const DEF_PRICING = { seaRatePerCbm: 350000, seaMinCbm: 1, seaDelay: "45 à 60 jours", cnRatePerKg: 14000, cnMinD: 16, cnMaxD: 21, cnExpRatePerKg: 16500, cnExpMinD: 5, cnExpMaxD: 10, usdToXof: 615, margin: 0.20, shipPct: 0, fixedFee: 0, maxShipF: 15000, maxDays: 30, extraDays: 2, allowNoVideo: true };
async function pricingCfg() {
  const { data } = await db().from("app_data").select("data").eq("collection", "settings").eq("id", "aliexpress_pricing").maybeSingle();
  return { ...DEF_PRICING, ...((data && data.data) || {}) };
}
function sellPrice(usd: number, ship: any, c: any) {
  const shipF = (Number(ship && ship.feeUsd) || 0) * c.usdToXof;
  const raw = (usd * c.usdToXof + shipF) * (1 + c.margin) + shipF * (Number(c.shipPct) || 0) + (Number(c.fixedFee) || 0);
  return Math.ceil(raw / 100) * 100;
}
// Livraison la moins chère vers le Mali pour un article (une seule question à AliExpress).
async function freightML(id: string, sku: string, at: string) {
  const r = await call(null, { method: "aliexpress.ds.freight.query", access_token: at, queryDeliveryReq: JSON.stringify({ quantity: 1, shipToCountry: "ML", productId: id, language: "fr_FR", currency: "USD", locale: "fr_FR", selectedSkuId: sku }) });
  const res = r && r.aliexpress_ds_freight_query_response && r.aliexpress_ds_freight_query_response.result;
  const opts = arr((res || {}).delivery_options, "delivery_option_d_t_o");
  if (!opts.length) return null;
  const o = opts.slice().sort((a: any, b: any) => (Number(a.shipping_fee_cent) || 0) - (Number(b.shipping_fee_cent) || 0))[0];
  return { feeUsd: Number(o.shipping_fee_cent) || 0, code: o.code, minD: Number(o.min_delivery_days) || 0, maxD: Number(o.max_delivery_days) || 0 };
}
const arr = (x: any, k: string) => (x && x[k]) ? (Array.isArray(x[k]) ? x[k] : [x[k]]) : [];
function toSounsouni(id: string, d: any, cat: string, c: any, ship: any) {
  const base = d.ae_item_base_info_dto || {}, pk = d.package_info_dto || {};
  const kgReal = Number(pk.gross_weight) || 0.3;
  const kgVol = (Number(pk.package_length) || 0) * (Number(pk.package_width) || 0) * (Number(pk.package_height) || 0) / 6000;
  const kg = Math.max(kgReal, kgVol);
  const skus = arr(d.ae_item_sku_info_dtos, "ae_item_sku_info_d_t_o").filter((x: any) => Number(x.sku_available_stock) > 0);
  if (!skus.length) return null;
  // Vidéo : gardée quand elle existe (plus obligatoire).
  const vid0 = arr((d.ae_multimedia_info_dto || {}).ae_video_dtos, "ae_video_d_t_o").find((v: any) => v && v.media_url && v.media_status !== "rejected");
  if (!vid0 && !c.allowNoVideo) return null;
  const colors: string[] = [], sizes: string[] = [], colorPrices: Record<string, number> = {}, skuMap: any[] = [];
  let minUsd = Infinity, stock = 0, dim1 = "", dim2 = "", bulkUsd = Infinity, bulkQty = 0; const aeImgs: Record<string, string> = {};
  for (const k of skus) {
    const usd = Number(k.offer_sale_price || k.sku_price) || 0; if (!usd) continue;
    const props = arr(k.ae_sku_property_dtos, "ae_sku_property_d_t_o");
    const v1 = props[0] ? String(props[0].property_value_definition_name || props[0].sku_property_value) : "";
    const v2 = props[1] ? String(props[1].property_value_definition_name || props[1].sku_property_value) : "";
    if (props[0]) dim1 = props[0].sku_property_name || dim1; if (props[1]) dim2 = props[1].sku_property_name || dim2;
    if (v1 && !colors.includes(v1)) colors.push(v1); if (v2 && !sizes.includes(v2)) sizes.push(v2);
    const xof = sellPrice(usd, ship, c);
    if (v1) colorPrices[v1] = Math.min(colorPrices[v1] || Infinity, xof);
    minUsd = Math.min(minUsd, usd); stock += Number(k.sku_available_stock) || 0;
    const bq = Number(k.sku_bulk_order) || 0, bu = Number(k.offer_bulk_sale_price) || 0;
    if (bq > 1 && bu > 0 && bu < usd) { bulkQty = Math.max(bulkQty, bq); bulkUsd = Math.min(bulkUsd, bu); }
    skuMap.push({ sku: k.sku_id, attr: k.sku_attr, c: v1, s: v2, usd });
    const im = props[0] && props[0].sku_image; if (v1 && im && !aeImgs[v1]) aeImgs[v1] = String(im);
  }
  if (!isFinite(minUsd)) return null;
  const price = sellPrice(minUsd, ship, c);
  const delayTxt = (ship.minD + c.extraDays) + " à " + (ship.maxD + c.extraDays) + " jours";
  const imgs = String((d.ae_multimedia_info_dto || {}).image_urls || "").split(";").filter(Boolean).slice(0, 8);
  const props = arr(d.ae_item_properties, "ae_item_property").filter((p: any) => p.attr_name && p.attr_value && !/chimique|NONE/i.test(p.attr_name + p.attr_value) && String(p.attr_value).trim() !== "/").slice(0, 12);
  const title = String(base.subject || "").replace(/\s+/g, " ").trim();
  const name = title.length > 90 ? title.slice(0, 87).replace(/\s+\S*$/, "") + "…" : title;
  const desc = title + "\n\n" + (props.length ? "📋 CARACTÉRISTIQUES\n" + props.map((p: any) => "- " + p.attr_name + " : " + p.attr_value).join("\n") + "\n\n" : "") +
    (colors.length > 1 ? "🎨 " + (dim1 || "Choix") + " : " + colors.slice(0, 15).join(", ") + "\n" : "") + (sizes.length > 1 ? "📏 " + (dim2 || "Taille") + " : " + sizes.slice(0, 15).join(", ") + "\n\n" : "\n") +
    "✈️ IMPORTÉ DE CHINE PAR SOUNSOUNI\nPrix tout compris jusqu'à Bamako (achat et transport). Délai : " + delayTxt + ". Livraison à domicile ou en Point de Retrait.\n\n📍 Sounsouni — Bamako, Mali";
  const vid = vid0;
  // Prix de gros AliExpress (à partir de N pièces) → prix dégressif Sounsouni, transport compris.
  const tiers: any[] = [];
  if (bulkQty > 1 && isFinite(bulkUsd)) { const bp = sellPrice(bulkUsd, ship, c); if (bp < price) tiers.push({ minQty: bulkQty, price: bp }); }
  const now = Date.now();
  return {
    id: "ae_" + id, name, price, stock: Math.min(stock, 999), images: imgs, colors: colors.length > 1 ? colors.slice(0, 30) : [], sizes: sizes.length > 1 ? sizes.slice(0, 30) : [],
    colorPrices: colors.length > 1 ? colorPrices : undefined, colorImages: colors.length > 1 && Object.keys(aeImgs).length ? aeImgs : undefined, category: cat, description: desc, country: "Mali",
    variants: skuMap.slice(0, 120).map((k: any) => ({ c: colors.length > 1 ? k.c : "", s: sizes.length > 1 ? k.s : "" })).filter((v: any, i: number, a: any[]) => (v.c || v.s) && a.findIndex((x: any) => x.c === v.c && x.s === v.s) === i),
    sellerId: "sounsouni-officiel", shopName: "Sounsouni Officiel", sellerName: "Sounsouni Officiel", sellerType: "entreprise", sellerSector: "boutique", sellerPhone: "+22393010123",
    moderationStatus: "approved", moderationReason: null, reportedBy: [], reportReasons: [], reportCount: 0, isQuantifiable: true,
    createdAt: now, updatedAt: now, postedBy: "aliexpress", video: vid ? vid.media_url : undefined, videoPoster: vid ? vid.poster_url : undefined,
    originCountry: "Chine", deliveryMaxDays: ship.maxD + c.extraDays, tieredPricing: tiers.length ? tiers : undefined,
    source: "aliexpress", ae: { id, kg: Math.round(kg * 1000) / 1000, minUsd, skus: skuMap.slice(0, 200), store: (d.ae_store_info || {}).store_name || "", syncedAt: now }, importDelay: delayTxt, ae2: { ship: ship.code, shipUsd: ship.feeUsd },
  };
}
// Mots interdits (public malien, règles Sounsouni) et filtre « le titre doit contenir… » par rayon.
// 04/12/2026 : on ne bloque plus « 5000 mAh » ni « power supply » — ça excluait les téléphones,
// tablettes et alimentations PC. Restent bloquées les batteries externes seules (interdites en avion).
const BAN = /power ?bank|mobile power|charging unit|batterie externe|battery pack|lithium battery|18650|[ée]rotique|\bsex\b|sex ?toy|adult toy|alcool|vin |bi[èe]re|tabac|cigar|vape|chicha/i;
async function searchIds(kw: string, n: number, must?: string, not?: string) {
  const at = await accessToken();
  const r = await call(null, { method: "aliexpress.ds.text.search", access_token: at || "", keyWord: kw, local: "fr_FR", countryCode: "ML", currency: "USD", pageSize: String(Math.min(50, n * 6)), pageIndex: "1", sortBy: "orders,desc" });
  const list = (((r.aliexpress_ds_text_search_response || {}).data || {}).products || {}).selection_search_product || [];
  const mre = must ? new RegExp(must, "i") : null, nre = not ? new RegExp(not, "i") : null;
  return list.filter((x: any) => Number(x.score || 0) >= 4.5 && !BAN.test(x.title || "") && (!mre || mre.test(x.title || "")) && (!nre || !nre.test(x.title || ""))).map((x: any) => String(x.itemId)).slice(0, n * 5);
}
async function importBatch(plan: { kw: string; cat: string; n: number; must?: string; not?: string; ids?: string[] }[]) {
  const c = await pricingCfg(), at = await accessToken(); if (!at) return { error: "not_linked" };
  const out: any[] = [], errors: any[] = [];
  for (const pl of plan) {
    const ids = (pl as any).ids ? (pl as any).ids.map(String) : await searchIds(pl.kw, pl.n, pl.must, pl.not); let got = 0;
    for (const id of ids) {
      if (got >= pl.n) break;
      try {
        const r = await call(null, { method: "aliexpress.ds.product.get", access_token: at, product_id: id, ship_to_country: "ML", target_currency: "USD", target_language: "FR" });
        const d = r && r.aliexpress_ds_product_get_response && r.aliexpress_ds_product_get_response.result;
        await new Promise((ok) => setTimeout(ok, 600)); // AliExpress limite le nombre de questions par seconde
        if (!d) continue;
        const sk = arr(d.ae_item_sku_info_dtos, "ae_item_sku_info_d_t_o").filter((x: any) => Number(x.sku_available_stock) > 0).sort((a: any, b: any) => Number(a.offer_sale_price || a.sku_price) - Number(b.offer_sale_price || b.sku_price))[0];
        if (!sk) continue;
        const ship = await freightML(id, String(sk.sku_id), at);
        if (!ship) { errors.push(id + " : pas de livraison vers le Mali"); continue; }
        if (ship.feeUsd * c.usdToXof > c.maxShipF || ship.maxD + c.extraDays > c.maxDays) { errors.push(id + " : livraison trop chère ou trop lente"); continue; }
        const p = toSounsouni(id, d, pl.cat, c, ship); if (!p) continue;
        await saveProduct(p);
        out.push({ id: p.id, name: p.name, price: p.price, cat: pl.cat }); got++;
      } catch (e) { errors.push(String(e)); }
    }
  }
  return { imported: out.length, items: out, errors: errors.slice(0, 20) };
}

// =====================================================================
// HUB D'IMPORT GÉNÉRIQUE — commandes vers les fournisseurs étrangers
// Chaque fournisseur (AliExpress aujourd'hui ; 1688, Alibaba, Inde… demain)
// est un « provider » avec les mêmes fonctions : placeOrder, track, refresh.
// Le reste (file d'attente, statuts, collection importOrders, tâche
// automatique) est commun : un nouveau fournisseur = un nouveau provider.
// État d'une commande importée : collection « importOrders », id = id de la
// commande Sounsouni : { orderId, source, state, supplierOrders, tracking, events, msg }
//   state : to_place → placed (à payer chez le fournisseur) → shipped → arrived | error
// =====================================================================
const SOUNSOUNI_ADDR = { contact_person: "SOUNSOUNI", full_name: "SOUNSOUNI", address: "Sotelco, face a Bougouba", address2: "Immeuble MH Logistique - Sounsouni Reception colis", city: "Bamako", province: "Bamako", country: "ML", zip: "00000", phone_country: "+223", mobile_no: "93010123", locale: "fr_FR" };
const sleep = (ms: number) => new Promise((ok) => setTimeout(ok, ms));
async function getDoc(col: string, id: string) { const { data } = await db().from("app_data").select("data").eq("collection", col).eq("id", id).maybeSingle(); return data ? data.data : null; }
async function putDoc(col: string, id: string, d: any) { await db().from("app_data").upsert({ collection: col, id, data: d, updated_at: new Date().toISOString() }, { onConflict: "collection,id" }); }
function sourceOf(productId: string) { const p = String(productId || ""); return p.startsWith("ae_") ? "aliexpress" : p.startsWith("cj_") ? "cj" : null; }


// Les données d'achat (coût en $, variantes fournisseur) restent côté serveur
// dans « importMeta » (illisible par le public) : la fiche publique reste légère
// et ne montre jamais notre prix d'achat.
async function saveProduct(p: any) {
  if (!p.cnShop) { const cur = await getDoc("products", p.id); if (cur && cur.cnShop) { p.cnShop = cur.cnShop; p.shopName = cur.shopName; } }
  const meta: any = { id: p.id, source: p.source };
  if (p.ae) { meta.ae = p.ae; meta.ae2 = p.ae2; p.ae = { id: p.ae.id }; delete p.ae2; }
  if (p.cj) { meta.cj = p.cj; meta.express = p.express; p.cj = { pid: p.cj.pid }; }
  await putDoc("importMeta", p.id, JSON.parse(JSON.stringify(meta)));
  await putDoc("products", p.id, JSON.parse(JSON.stringify(p)));
}
async function prodWithMeta(id: string) { const p = await getDoc("products", id); if (!p) return null; const m = await getDoc("importMeta", id); if (m) { if (m.ae) { p.ae = m.ae; p.ae2 = m.ae2; } if (m.cj) p.cj = m.cj; } return p; }
const PROVIDERS: Record<string, any> = {
  aliexpress: {
    label: "AliExpress", payUrl: "https://www.aliexpress.com/p/order/index.html",
    // Passe UNE commande AliExpress par article (AliExpress découpe de toute façon par vendeur).
    async placeOrder(lines: any[]) {
      const at = await accessToken(); if (!at) throw new Error("Compte AliExpress non relié");
      const out: any[] = [];
      for (const ln of lines) {
        const prod = await prodWithMeta(ln.productId); if (!prod || !prod.ae) throw new Error("Article introuvable : " + ln.productId);
        const sku = (prod.ae.skus || []).find((k: any) => (!ln.color || k.c === ln.color) && (!ln.size || k.s === ln.size)) || (prod.ae.skus || [])[0];
        const ship = prod.ae2 && prod.ae2.ship;
        const req = { logistics_address: SOUNSOUNI_ADDR, product_items: [{ product_id: Number(prod.ae.id), product_count: Number(ln.qty) || 1, sku_attr: sku ? sku.attr : "", logistics_service_name: ship || undefined, order_memo: "Sounsouni " + ln.orderId }] };
        const r = await call(null, { method: "aliexpress.ds.order.create", access_token: at, param_place_order_request4_open_api_d_t_o: JSON.stringify(req), ds_extend_request: JSON.stringify({ payment: { pay_currency: "USD" } }) });
        const res = r && r.aliexpress_ds_order_create_response && r.aliexpress_ds_order_create_response.result;
        console.log("ds.order.create", JSON.stringify(r).slice(0, 400));
        if (!res || !res.is_success) throw new Error("AliExpress : " + String((res && (res.error_msg || res.error_code)) || (r && (r.error_response && r.error_response.msg)) || "refus"));
        const nums = arr(res.order_list, "number"); out.push({ id: String(nums[0] || ""), productId: ln.productId, qty: ln.qty });
        await sleep(700);
      }
      return out;
    },
    // Statut + numéro de suivi d'une commande fournisseur.
    async track(so: any) {
      const at = await accessToken(); if (!at) return null;
      const r = await call(null, { method: "aliexpress.trade.ds.order.get", access_token: at, single_order_query: JSON.stringify({ order_id: so.id }) });
      const res = r && r.aliexpress_trade_ds_order_get_response && r.aliexpress_trade_ds_order_get_response.result;
      if (!res) return null;
      const t = await call(null, { method: "aliexpress.ds.order.tracking.get", access_token: at, ae_order_id: so.id, language: "fr_FR" });
      const tr = t && t.aliexpress_ds_order_tracking_get_response && t.aliexpress_ds_order_tracking_get_response.result;
      const lines = arr(((tr || {}).data || {}).tracking_detail_line_list, "tracking_detail");
      const ln0 = lines[0] || {};
      return { status: String(res.order_status || ""), logistics: String(res.logistics_status || ""), trackingNo: String(ln0.mail_no || ""), carrier: String(ln0.carrier_name || ""), lastEvent: (arr((ln0.detail_node_list || {}), "detail_node")[0] || {}).tracking_detail_desc || "" };
    },
    // Remet à jour prix et stock d'un article importé (nuit).
    async refresh(prod: any, c: any) {
      const at = await accessToken(); if (!at) return null;
      const r = await call(null, { method: "aliexpress.ds.product.get", access_token: at, product_id: prod.ae.id, ship_to_country: "ML", target_currency: "USD", target_language: "FR" });
      const d = r && r.aliexpress_ds_product_get_response && r.aliexpress_ds_product_get_response.result;
      if (!d) return { gone: !!(r && r.aliexpress_ds_product_get_response) };
      await sleep(600);
      const sk = arr(d.ae_item_sku_info_dtos, "ae_item_sku_info_d_t_o").filter((x: any) => Number(x.sku_available_stock) > 0).sort((a: any, b: any) => Number(a.offer_sale_price || a.sku_price) - Number(b.offer_sale_price || b.sku_price))[0];
      if (!sk) return { gone: true };
      const ship = await freightML(prod.ae.id, String(sk.sku_id), at);
      if (!ship || ship.feeUsd * c.usdToXof > c.maxShipF || ship.maxD + c.extraDays > c.maxDays) return { gone: true };
      const np = toSounsouni(prod.ae.id, d, prod.category, c, ship);
      return np ? { product: { ...np, createdAt: prod.createdAt || np.createdAt, details: prod.details, likedBy: prod.likedBy, dislikedBy: prod.dislikedBy } } : { gone: true };
    },
  },
};


// Traduction gratuite (anglais → français) pour les fiches CJ.
async function trGoogle(t: string) {
  // Plusieurs adresses Google (chacune a sa propre limite) ; on passe à la suivante en cas de 429.
  const q = encodeURIComponent(t.slice(0, 1800)); let last = "";
  const urls = ["https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=fr&dt=t&q=" + q,
    "https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=en&tl=fr&q=" + q,
    "https://translate.google.com/translate_a/single?client=gtx&sl=en&tl=fr&dt=t&q=" + q,
    "https://clients5.google.com/translate_a/single?client=gtx&sl=en&tl=fr&dt=t&q=" + q];
  for (let a = 0; a < 2; a++) for (const u of urls) {
    try {
      const r = await fetch(u); if (!r.ok) { last = "google " + r.status; continue; }
      const j = await r.json(); let o = "";
      if (Array.isArray(j) && Array.isArray(j[0]) && Array.isArray(j[0][0])) o = j[0].map((x: any) => x[0]).join("");
      else if (Array.isArray(j)) o = j.map((x: any) => Array.isArray(x) ? x[0] : x).join("");
      if (o && typeof o === "string") return o; last = "google vide";
    } catch (e) { last = String(e); }
    if (a === 0) await sleep(300);
  }
  throw new Error(last || "google 429");
}
async function trFr(txt: string) { const t = String(txt || ""); if (!t.trim()) return t; return await trGoogle(t); }
// Traduit nom + variantes + description en un seul appel. Gemini (clé gratuite GEMINI_API_KEY) en priorité, Google en secours.
// En cas d'échec : erreur (jamais de texte de remplacement bizarre dans une fiche).
// Choisit les modèles « flash » disponibles (les noms changent avec le temps), du plus léger au plus fort.
let _gm: string[] | null = null;
async function geminiModels(gk: string) {
  if (_gm) return _gm;
  try { const j = await (await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=100", { headers: { "x-goog-api-key": gk } })).json();
    const all = (j.models || []).filter((m: any) => (m.supportedGenerationMethods || []).includes("generateContent")).map((m: any) => String(m.name).replace("models/", "")).filter((n: string) => /flash/.test(n) && !/image|tts|audio|live|thinking|exp|preview/.test(n));
    all.sort((a: string, b: string) => (/lite/.test(b) ? 1 : 0) - (/lite/.test(a) ? 1 : 0) || b.localeCompare(a));
    const pref = ["gemini-flash-lite-latest", "gemini-3.5-flash-lite", "gemini-3.1-flash-lite", "gemini-flash-latest", "gemini-3.5-flash", "gemini-2.5-flash-lite"];
    _gm = pref.filter((n) => all.includes(n)).concat(all.filter((n: string) => !pref.includes(n))).slice(0, 6);
  } catch { _gm = []; }
  return _gm!;
}
async function trBundle(name: string, keys: string[], desc: string): Promise<{ name: string; keys: string[]; desc: string }> {
  const gk = Deno.env.get("GEMINI_API_KEY");
  if (gk) {
    for (const model of await geminiModels(gk)) {
      try {
        const prompt = "Traduis en français simple pour une boutique en ligne au Mali. Réponds UNIQUEMENT en JSON {\"name\":string,\"keys\":string[],\"desc\":string}. keys : même nombre et même ordre que l'entrée (couleurs/tailles, garder les tailles comme XL, 42…). name : court et vendeur (max 80 caractères), sans marque. desc : garder les lignes et les mesures.\n" + JSON.stringify({ name, keys, desc: desc.slice(0, 1500) });
        const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent", { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": gk }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json", temperature: 0.2 } }) });
        if (!r.ok) { console.log("gemini", model, r.status); if (r.status === 404) _gm = (_gm || []).filter((x) => x !== model); continue; }
        const j = await r.json(); const o = JSON.parse(j.candidates[0].content.parts[0].text);
        if (o && o.name && Array.isArray(o.keys) && o.keys.length === keys.length) return { name: String(o.name), keys: o.keys.map(String), desc: String(o.desc || "") };
      } catch (e) { console.log("gemini err", String(e)); }
    }
  }
  const nm = await trGoogle(name); const ks = keys.length ? (await trGoogle(keys.join("\n"))).split("\n") : [];
  const ds = desc ? await trGoogle(desc) : "";
  return { name: nm, keys: keys.map((k, i) => (ks[i] || k).trim()), desc: ds };
}

// ---------- RELECTURE DES ARTICLES (05/12/2026) ----------
// Gemini relit le nom de chaque article (par paquets de 100) et donne : la bonne catégorie,
// la sous-catégorie, et 3 à 5 autres noms français courants (ex. « trépied » pour un
// « stabilisateur ») pour la recherche. Les articles importés (cj_) peuvent changer de
// catégorie ; ceux des vendeurs gardent la leur (on ne touche qu'à la sous-catégorie et aux mots-clés).
const SNS_TAX: Record<string, string[]> = {"Mode Femme": ["Abayas & voiles", "Ensembles & tailleurs", "Robes", "Combinaisons", "Hauts & chemises", "Pantalons & jeans", "Jupes", "Vestes & blazers", "Lingerie", "Nuit & bain", "Sacs & accessoires"], "Mode Homme": ["Chemises", "T-shirts & polos", "Pantalons & jeans", "Shorts", "Costumes & vestes", "Survêtements & sweats", "Tenues africaines", "Sous-vêtements", "Accessoires"], "Chaussures": ["Baskets", "Sandales & tongs", "Chaussures de ville", "Talons", "Bottes", "Enfants"], "Bijoux & Accessoires": ["Colliers", "Bracelets", "Bagues", "Boucles d'oreilles", "Montres", "Lunettes", "Sacs & portefeuilles", "Cheveux"], "Beauté & Cosmétiques": ["Maquillage", "Soins du visage", "Soins du corps", "Cheveux & perruques", "Ongles", "Cils", "Parfums", "Appareils"], "Électronique & Téléphones": ["Téléphones", "Tablettes", "Écouteurs & audio", "Montres connectées", "Chargeurs & câbles", "Coques & protections", "Caméras & sécurité", "TV & vidéo", "Énergie solaire", "Drones & gadgets"], "Informatique": ["Ordinateurs", "Écrans", "Composants", "Claviers & souris", "Réseau & internet", "Impression", "Stockage", "Accessoires"], "Électroménager": ["Boulangerie & pâtisserie", "Cuisine", "Froid & glace", "Climatisation & ventilation", "Lavage & entretien", "Soins & beauté", "Énergie & pompes", "Couture"], "Cuisine & Ustensiles": ["Casseroles & poêles", "Couteaux & découpe", "Vaisselle", "Rangement", "Pâtisserie", "Ustensiles", "Bouteilles & thermos"], "Maison & Décoration": ["Linge de lit", "Rideaux & tapis", "Éclairage", "Décoration", "Rangement", "Salle de bain", "Meubles"], "Bébé & Puériculture": ["Vêtements bébé", "Repas", "Sommeil", "Sorties & transport", "Bain & soins", "Jouets & éveil", "Maman"], "Jouets & Jeux": ["Consoles & jeux vidéo", "Téléguidés", "Jeux de société", "Peluches & poupées", "Construction", "Éducatifs", "Plein air"], "Sport & Loisirs": ["Football", "Basket", "Raquettes", "Sports de combat", "Musculation & fitness", "Vélos", "Natation", "Camping & pêche", "Tenues de sport"], "Automobile & Moto": ["Motos & véhicules", "Pneus & jantes", "Pièces moto", "Pièces auto", "Audio & électronique", "Accessoires intérieur", "Entretien & outils", "Casques & équipement"], "Bricolage & Outillage": ["Élevage", "Agriculture", "Jardin", "Outils électriques", "Électricité & éclairage", "Mesure", "Outils à main", "Quincaillerie"], "Bureautique & Fournitures": ["Meubles de bureau", "Machines de bureau", "Papeterie", "Classement", "Scolaire", "Tableaux"], "Santé & Bien-être": ["Massage", "Mesure & contrôle", "Soutien & orthèses", "Soins dentaires", "Mobilité", "Bien-être"]};
async function classifyStep(limit = 100) {
  const gk = Deno.env.get("GEMINI_API_KEY"); if (!gk) return { success: false, error: "no_gemini" };
  // 2e passage (ckv 2) : sans montrer la catégorie actuelle (elle influençait l'IA), modèle plus fort.
  const { data } = await db().from("app_data").select("id,data").eq("collection", "products").or("data->ckv.is.null,data->>ckv.eq.1").order("id").limit(limit);
  const rows = (data || []).filter((r: any) => r.data && r.data.name);
  if (!rows.length) return { success: true, done: true, n: 0 };
  const list = rows.map((r: any, i: number) => i + "|" + String(r.data.name).slice(0, 160)).join("\n");
  const prompt = "Tu ranges les articles d'une boutique en ligne au Mali. Voici les catégories et leurs sous-catégories (JSON) : " + JSON.stringify(SNS_TAX) +
    "\nPour CHAQUE ligne « numéro|nom », lis le nom en entier et comprends ce qu'est vraiment l'objet (ne te fie pas à un seul mot : « coussinet de garde-robe » n'est pas une robe, « haut-parleur » n'est pas un haut). " +
    "Donne la catégorie la plus juste (exactement un nom de la liste), la sous-catégorie (exactement un nom de sa liste, ou \"Autres\"), et 3 à 5 autres noms courants en français que les gens au Mali utilisent pour cet objet (synonymes, ex. stabilisateur → trépied, support ; pas de répétition du nom). " +
    "Réponds UNIQUEMENT en JSON : [{\"i\":0,\"c\":\"catégorie\",\"s\":\"sous-catégorie\",\"k\":[\"mot\",...]}] pour toutes les lignes.\n" + list;
  let out: any[] | null = null, used = "";
  const gms = await geminiModels(gk); const order = gms.filter((m: string) => !/lite/.test(m)); // jamais les modèles « lite » : ils sont réservés à l'import et aux vendeurs
  for (const model of order) {
    try {
      const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent", { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": gk }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: /lite/.test(model) ? { responseMimeType: "application/json", temperature: 0.1 } : { responseMimeType: "application/json", temperature: 0.1, thinkingConfig: { thinkingBudget: 0 } } }), signal: AbortSignal.timeout(100000) });
      if (!r.ok) { console.log("classify", model, r.status); continue; }
      const j = await r.json(); const o = JSON.parse(j.candidates[0].content.parts[0].text);
      if (Array.isArray(o) && o.length) { out = o; used = model; break; }
    } catch (e) { console.log("classify err", String(e)); }
  }
  if (!out) return { success: false, error: "gemini_unavailable" };
  let moved = 0, ok = 0;
  for (const o of out) {
    const r = rows[Number(o.i)]; if (!r) continue;
    const p = r.data; const isCj = r.id.startsWith("cj_") || r.id.startsWith("ae_");
    let cat = String(o.c || ""); if (!SNS_TAX[cat]) cat = p.category;
    if (isCj && cat && cat !== p.category && SNS_TAX[cat]) { p.category = cat; moved++; }
    const subs = SNS_TAX[p.category] || []; const sub = String(o.s || "");
    p.sub = subs.includes(sub) ? sub : "Autres";
    p.kw = (Array.isArray(o.k) ? o.k : []).map((x: any) => String(x).toLowerCase().trim()).filter((x: string) => x && x.length < 40).slice(0, 5).join(", ");
    p.ckv = 2; ok++;
    await db().from("app_data").update({ data: p, updated_at: new Date().toISOString() }).eq("collection", "products").eq("id", r.id);
  }
  // Lignes oubliées par l'IA : on les marque quand même pour ne pas boucler.
  for (const r of rows) if (r.data.ckv !== 2) { r.data.ckv = 2; await db().from("app_data").update({ data: r.data }).eq("collection", "products").eq("id", r.id); }
  return { success: true, n: rows.length, ok, moved, model: used };
}

// ---------- VENDEURS DES BOUTIQUES CHINOISES (05/12/2026) ----------
// Toutes les 5 min : Gemini répond, en anglais avec traduction française, aux clients qui écrivent
// aux boutiques chinoises (articles importés de « Sounsouni Officiel »). Délais « humains » au hasard :
// 1er contact 15–45 min ; client qui répond dans les 10 min → prochain passage ; sinon 10–30 min.
// Nuit (23 h–7 h Bamako) : réponse le matin entre 7 h et 9 h, avec une petite excuse variée.
// La boutique ne connaît QUE ses produits : livraison, paiement, Sounsouni → « tout se passe dans l'application ».
// Si quelqu'un de l'équipe répond à la main, le robot se tait 24 h dans cette conversation.
const BOT_SELLER = "sounsouni-officiel";
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
function botNight(t: number) { const h = new Date(t).getUTCHours(); return h >= 23 || h < 7; }
function botMorning(t: number) { const d = new Date(t); if (d.getUTCHours() >= 23) d.setUTCDate(d.getUTCDate() + 1); d.setUTCHours(7, 0, 0, 0); return d.getTime() + rnd(0, 120) * 60000; }
async function cjFullDesc(pid: string) {
  const k = "desc_" + pid; const c = await getDoc("importMeta", k); if (c && c.text) return c.text;
  try { const r: any = await cj("product/query", undefined, { pid }); const d = r && r.data; if (!d) return "";
    const t = String(d.description || "").replace(/<img[^>]*>/gi, "").replace(/<\/(li|p|div|br)>|<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\n\s*\n+/g, "\n").trim().slice(0, 6000);
    const extra = "Material: " + (d.materialNameEn || "") + ". Packing: " + (d.packingNameEn || "") + ". Weight(g): " + (d.productWeight || "") + ".";
    const text = t + "\n" + extra; await putDoc("importMeta", k, { text, at: Date.now() }); return text;
  } catch { return ""; }
}
const ADMIN_PUSH_ID = "id-mskemhh7m7qd5"; // compte personnel d'Issa (EMPEROR MEDIA)
async function shopBotStep() {
  const gk = Deno.env.get("GEMINI_API_KEY"); const now = Date.now();
  // Interrupteur général des robots (Admin › Boutiques Chine).
  if (((await getDoc("settings", "shop_bot")) || {}).off) return { success: true, off: true };
  const { data: convs } = await db().from("app_data").select("id,data").eq("collection", "conversations").eq("data->>sellerId", BOT_SELLER).gte("updated_at", new Date(now - 3 * 86400000).toISOString()).limit(200);
  const shops = ((await getDoc("settings", "china_shops")) || {}).list || [];
  const due: any[] = [];
  for (const row of convs || []) {
    const conv = row.data; if (!conv || conv.aiOff) continue;
    // Client insultant : après l'au revoir, la boutique se tait 1 à 2 semaines, quoi qu'il écrive.
    if (conv.botClosedUntil && now < conv.botClosedUntil) continue;
    const md = await getDoc("conversationMessages", row.id); const msgs: any[] = (md && md.messages) || []; if (!msgs.length) continue;
    const last = msgs[msgs.length - 1];
    if (last.senderId === BOT_SELLER) continue;
    const prod = conv.productId ? await getDoc("products", conv.productId) : null; if (!prod || !prod.cnShop) continue;
    const st = (await getDoc("shopBot", row.id)) || { id: row.id };
    if (st.forMsg !== last.id) {
      const prevSeller = [...msgs].reverse().find((m: any) => m.senderId === BOT_SELLER);
      let at: number;
      if (!prevSeller) at = (last.createdAt || now) + rnd(15, 45) * 60000;
      else if ((last.createdAt || now) - (prevSeller.createdAt || 0) <= 10 * 60000) at = now;
      else at = (last.createdAt || now) + rnd(10, 30) * 60000;
      st.night = false; if (botNight(at)) { at = botMorning(at); st.night = true; }
      // Le client renvoie un message avant notre réponse : on garde l'heure déjà prévue
      // (avant, chaque nouveau message repoussait la réponse).
      if (st.dueAt && !st.sent && String(st.forMsg || "").indexOf("done:") !== 0 && st.dueAt < at) at = st.dueAt;
      st.forMsg = last.id; st.dueAt = at; st.sent = 0; await putDoc("shopBot", row.id, st);
    }
    if (now >= st.dueAt && !st.sent) due.push({ row, conv, msgs, prod, st, shop: shops.find((x: any) => x.id === prod.cnShop) || { name: prod.shopName || "Shop", city: "Guangzhou" } });
  }
  if (!due.length) return { success: true, due: 0 };
  if (!gk) return { success: false, error: "no_gemini" };
  const items = [];
  for (const d of due.slice(0, 15)) {
    const full = d.prod.cj && d.prod.cj.pid ? await cjFullDesc(d.prod.cj.pid) : "";
    items.push({ cid: d.row.id, shop: d.shop.name + " (" + (d.shop.city || "China") + ")", night: d.st.night,
      product: { name: d.prod.name, colors: d.prod.colors || [], sizes: d.prod.sizes || [], description: String(d.prod.description || "").slice(0, 2500), original: full },
      history: d.msgs.slice(-12).map((m: any) => ({ from: m.senderId === BOT_SELLER ? "shop" : "customer", text: String(m.message || "").replace(/^\[\[p:[^\]]*\]\]\s*/, "") || (m.isVoice ? "[voice message]" : "") })) });
  }
  const prompt = "You are a salesperson of a busy, successful Chinese wholesale/retail shop (many orders every day) that also sells on the Sounsouni app (customers are in Mali). Write the next reply of the shop for EACH conversation below.\n" +
    "PERSONA (most important): you are a real Chinese seller, confident and busy, not a customer-service assistant. Short, direct, businesslike, polite but never servile. 1-2 short sentences most of the time. Plain simple English like real Chinese sellers write (e.g. 'Yes friend, we have black.', 'This one very good quality.', 'Size M is ok for 60kg.'). Emoji rarely. Vary wording, never reuse earlier phrases. " +
    "NEVER grovel: no 'I'm so sorry', no 'I apologize if I upset you', no 'I'm just here to help', no 'let me know what you need!', no begging, no repeated thanks. You are not afraid to lose one customer. Push gently toward the order when useful ('You can order in the app, we ship fast.'). " +
    "Rude, insulting, mocking or time-wasting customers: do not apologize and do not insult back. Answer coldly and briefly, e.g. 'Friend, if you want to buy, tell me which size. If not, no problem, have a nice day.' or 'We are busy here. If you need the product, order in the app.' If insults continue, a very short closing line ('OK. Goodbye.') and set alert to a short French reason. " +
    "Answer ONLY from the product information given (description, original description, colors, sizes). Never invent features, stock, prices, discounts or delays. If the answer is not there, say briefly you will check with the warehouse, and set alert to a short French reason. " +
    "The shop knows nothing about delivery, shipping times, transport prices, payment, returns, guarantee or the company behind the app: for those, say shortly that this is handled in the Sounsouni app (options shown when ordering). Never give an address, phone number or contact outside the app. " +
    "Discount requests: price is already good, no discount (unless the information says otherwise); set alert only if the customer insists for a big order. Real disputes about an order: short, neutral, say you will check, set alert. If asked whether you are a robot or a real person: do not claim to be human and do not explain; brush it off like a busy seller and go back to the product ('Friend, tell me what you need for this item.'). " +
    "If night is true, start with a very short excuse for the late reply (time difference) — vary it, sometimes no excuse at all, never long. " +
    "ENDING A TALK: when you end a talk (goodbye to a rude or time-wasting customer), set close:true. Say goodbye only ONE time in a whole conversation, never twice. " +
    "skip:true means the shop sends nothing (then en and fr can be empty). " +
    "Reply in English (en) and give a faithful, natural French translation (fr) keeping the same tone. Return ONLY JSON: [{\"cid\":\"...\",\"en\":\"...\",\"fr\":\"...\",\"alert\":\"\",\"close\":false,\"skip\":false}].\n" + JSON.stringify(items);
  let out: any[] | null = null;
  for (const model of await geminiModels(gk)) {
    try { const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent", { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": gk }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json", temperature: 0.8 } }), signal: AbortSignal.timeout(90000) });
      if (!r.ok) { console.log("bot", model, r.status); continue; } const j = await r.json(); const o = JSON.parse(j.candidates[0].content.parts[0].text); if (Array.isArray(o)) { out = o; break; } } catch (e) { console.log("bot err", String(e)); }
  }
  if (!out) return { success: false, error: "gemini_unavailable", due: due.length };
  let sent = 0;
  for (const o of out) {
    const d = due.find((x) => x.row.id === o.cid); if (!d) continue;
    // Le vendeur ignore le client (conversation déjà close + insulte, provocation…) : aucun message, on ne revient pas sur ce message.
    if (o.skip || !o.en) { d.st.sent = 1; await putDoc("shopBot", d.row.id, d.st); continue; }
    const md = (await getDoc("conversationMessages", d.row.id)) || { conversationId: d.row.id, messages: [] };
    const lastNow = md.messages[md.messages.length - 1]; if (!lastNow || lastNow.id !== d.st.forMsg) continue; // le client a réécrit entre-temps : on recalculera
    md.messages.push({ id: crypto.randomUUID(), senderId: BOT_SELLER, senderName: d.shop.name, message: String(o.en).slice(0, 1500), translation: String(o.fr || "").slice(0, 1500), bot: 1, createdAt: Date.now(), read: false });
    await putDoc("conversationMessages", d.row.id, md);
    const c = { ...d.conv, lastMessageTime: Date.now(), unreadForBuyer: (d.conv.unreadForBuyer || 0) + 1 }; if (o.alert) c.aiAlert = String(o.alert).slice(0, 200);
    if (o.close) { c.botClosedAt = Date.now(); c.botClosedUntil = Date.now() + rnd(7, 14) * 86400000; }
    await putDoc("conversations", d.row.id, c);
    d.st.sent = 0; d.st.forMsg = "done:" + d.st.forMsg; await putDoc("shopBot", d.row.id, d.st);
    if (o.alert) await putDoc("staffLogs", "b" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), { at: Date.now(), by: "bot", name: d.shop.name, role: "boutique", kind: "boutique", ref: d.row.id, ok: false, note: "Message client à reprendre : " + String(o.alert).slice(0, 200) });
    fetch(Deno.env.get("SUPABASE_URL") + "/functions/v1/send-push-fcm", { method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") }, body: JSON.stringify({ userId: d.conv.buyerId, title: d.shop.name, body: String(o.fr || o.en).slice(0, 120), data: { target: "chat:" + d.row.id } }) }).catch(() => {});
    // Alerte : notification à la direction (compte d'Issa), qui ouvre la conversation dans l'Admin.
    if (o.alert) fetch(Deno.env.get("SUPABASE_URL") + "/functions/v1/send-push-fcm", { method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") }, body: JSON.stringify({ userId: ADMIN_PUSH_ID, title: "⚠️ " + d.shop.name, body: String(o.alert).slice(0, 120), data: { target: "admin-cn:" + d.row.id } }) }).catch(() => {});
    sent++;
  }
  return { success: true, due: due.length, sent };
}
// Entrepôt de réception en Chine (agent Sounsouni) : réglage « import_hubs ».
async function cnHub() { const h = await getDoc("settings", "import_hubs"); return h && h.cn && h.cn.address ? h.cn : null; }
const CJ_DEF = { cnRatePerKg: 10000, cnMinD: 18, cnMaxD: 25 };
// Poids facturé : poids réel ; pour les articles de 250 g ou plus, le poids volume (L×l×H/6000) s'il est plus grand,
// mais plafonné à 1,5 × le poids réel : les dimensions CJ sont souvent celles d'un carton large, et les articles souples
// (sacs, vêtements, peluches) se tassent en groupage.
function cjKg(v: any, d: any) { const real = (Number(v.variantWeight) || Number(d.packingWeight) || 300) / 1000; const vol = (Number(v.variantLength) || 0) * (Number(v.variantWidth) || 0) * (Number(v.variantHeight) || 0) / 1e3 / 6000; return Math.max(real >= 0.25 ? Math.min(Math.max(real, vol), real * 1.5) : real, 0.05); }
// Volume d'une pièce en m³ (dimensions CJ en mm) ; à défaut, estimé depuis le poids (200 kg/m³).
function cjM3(v: any, d: any) { const l = Number(v.variantLength) || 0, w = Number(v.variantWidth) || 0, h = Number(v.variantHeight) || 0; if (l && w && h) return (l * w * h) / 1e9; return ((Number(v.variantWeight) || Number(d.packingWeight) || 300) / 1000) / 200; }
// Tarif au kg TOUT COMPRIS (usine → agent → Bamako) : la livraison CJ vers l'agent n'est plus ajoutée.
// Prix = ARTICLE (prix CJ + marge, arrondi à 50 F) + TRANSPORT (poids compté × tarif au kg, sans marge — décision d'Issa 01/12/2026).
// 12/12/2026 (décision d'Issa) : le prix de l'ARTICLE n'est plus arrondi à 50 F (au franc près), pour ne pas effacer les réductions de quantité ; le transport reste arrondi à 50 F.
function cjArt(usd: number, c: any, margin?: number) { return Math.ceil(usd * c.usdToXof * (1 + (margin ?? c.margin)) + (c.fixedFee || 0)); }
function cjShip(kg: number, c: any, exp = false) { return Math.ceil(kg * (exp ? c.cnExpRatePerKg : c.cnRatePerKg) / 50) * 50; }
function cjPrice(usd: number, _domUsd: number, kg: number, c: any, exp = false, margin?: number, _step = 100) { return cjArt(usd, c, margin) + cjShip(kg, c, exp); }
async function cjDomestic(vid: string) {
  const r = await cj("logistic/freightCalculate", { startCountryCode: "CN", endCountryCode: "CN", products: [{ quantity: 1, vid }] });
  const o = ((r && r.data) || []).filter((x: any) => x.logisticPrice != null).sort((a: any, b: any) => a.logisticPrice - b.logisticPrice)[0];
  return o ? { usd: Number(o.logisticPrice), name: String(o.logisticName), maxD: Number(String(o.logisticAging || "3").split("-").pop()) || 3 } : null;
}
// Traduction des articles importés la nuit sans traduction (07/12/2026) — sans appel CJ :
// on traduit le nom, les couleurs/tailles et les caractéristiques déjà enregistrés, puis on publie.
// 10/12/2026 (demande d'Issa) : descriptions claires pour TOUS les articles — chaque choix expliqué
// (longueur, nombre, piles…), caractéristiques communes seulement, aucun choix fantôme, rien d'inventé.
async function descStep(limit: number) {
  const gk = Deno.env.get("GEMINI_API_KEY") || ""; if (!gk) return { success: false, error: "no_key" };
  const { data } = await db().from("app_data").select("id,data").eq("collection", "products").or("id.like.cj_%,id.like.ae_%").is("data->>dv", null).is("data->>needTr", null).order("updated_at", { ascending: false }).limit(limit);
  const rows = (data || []).filter((r: any) => r.data && r.data.name);
  if (!rows.length) return { success: true, done: true, n: 0 };
  const items = rows.map((r: any, i: number) => {
    const p = r.data; const d = String(p.description || ""); const m = /📋 CARACTÉRISTIQUES\n([\s\S]*?)(\n\n🎨|\n\n✈️|$)/.exec(d);
    return { i, nom: p.name, choix: [...new Set([...(p.colors || []), ...(p.sizes || [])].map(String))], texte: (m ? m[1] : d).slice(0, 2500) };
  });
  const prompt = "Tu rédiges les fiches d'une boutique en ligne au Mali (clients simples, français facile). Pour CHAQUE article ci-dessous (nom, liste exacte des choix en vente, texte du fournisseur) :\n" +
    "1) intro : 2 ou 3 phrases simples qui disent ce qu'est l'objet et à quoi il sert.\n" +
    "2) choix : pour CHAQUE choix de la liste (garde la clé exacte « k »), explique clairement ce qu'il contient en t (longueur, taille, nombre de pièces, couleur, type de piles/alimentation, matière…) en reprenant les infos du texte du fournisseur ; si un choix est un lot (ex. « 6pcs C »), dis « Lot de 6 … ». Si le texte ne dit rien de plus que le nom, traduis simplement le nom (ex. « Noir », « Taille M »). N'ajoute JAMAIS de choix absent de la liste.\n" +
    "3) specs : les caractéristiques VRAIES POUR TOUS LES CHOIX seulement, en paires [nom, valeur] en français. Une valeur qui change selon le choix (longueur, nombre de lampes…) va dans les choix, pas ici. Supprime les lignes A/B/C…, les listes de choix, les infos douteuses ou contradictoires (ex. USB si aucun choix n'est USB), le « domaine d'utilisation » marketing, les noms de boutiques.\n" +
    "4) colis : ce qu'il y a dans le colis si le texte le dit (sinon \"\").\n" +
    "N'invente rien, ne mets aucun prix. Réponds UNIQUEMENT en JSON : [{\"i\":0,\"intro\":\"…\",\"choix\":[{\"k\":\"A\",\"t\":\"…\"}],\"specs\":[[\"…\",\"…\"]],\"colis\":\"…\"}]\n" + JSON.stringify(items);
  let out: any[] | null = null;
  const gms = await geminiModels(gk); const order = [...gms.filter((m: string) => !/lite/.test(m)), ...gms.filter((m: string) => /lite/.test(m))];
  for (const model of order) {
    try {
      const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent", { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": gk }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json", temperature: 0.2 } }), signal: AbortSignal.timeout(100000) });
      if (!r.ok) { console.log("desc", model, r.status); continue; }
      const j = await r.json(); const o = JSON.parse(j.candidates[0].content.parts[0].text);
      if (Array.isArray(o) && o.length) { out = o; break; }
    } catch (e) { console.log("desc err", String(e)); }
  }
  if (!out) return { success: false, error: "gemini_unavailable" };
  let ok = 0;
  for (const o of out) {
    const r = rows[Number(o.i)]; if (!r) continue; const p = r.data;
    const keys = new Set(items[Number(o.i)].choix);
    const ch = (Array.isArray(o.choix) ? o.choix : []).filter((c: any) => c && keys.has(String(c.k)) && c.t);
    const old = String(p.description || ""); const foot = old.indexOf("✈️") >= 0 ? old.slice(old.indexOf("✈️")) : "";
    let d = String(p.name) + "\n\n" + String(o.intro || "").trim();
    if (ch.length) d += "\n\n🎨 LES CHOIX\n" + ch.map((c: any) => "• " + c.k + " — " + String(c.t).trim()).join("\n");
    const sp = (Array.isArray(o.specs) ? o.specs : []).filter((x: any) => Array.isArray(x) && x[0] && x[1]);
    if (sp.length) d += "\n\n📋 CARACTÉRISTIQUES\n" + sp.map((x: any) => String(x[0]).trim() + " : " + String(x[1]).trim()).join("\n");
    if (o.colis) d += "\n\n📦 DANS LE COLIS\n" + String(o.colis).trim();
    if (foot) d += "\n\n" + foot;
    p.description = d; p.choiceInfo = Object.fromEntries(ch.map((c: any) => [String(c.k), String(c.t).trim()])); p.dv = 2;
    await db().from("app_data").update({ data: p, updated_at: new Date().toISOString() }).eq("collection", "products").eq("id", r.id); ok++;
  }
  return { success: true, ok, n: rows.length };
}
async function trBacklog(limit: number) {
  const { data } = await db().from("app_data").select("id,data").eq("collection", "products").eq("data->>needTr", "1").order("updated_at", { ascending: true }).limit(limit);
  let ok = 0; const errs: string[] = []; const t0 = Date.now();
  for (const r of data || []) {
    if (Date.now() - t0 > 110000) break;
    const p = r.data; const cap = (x: string) => { x = String(x || "").trim(); return x ? x[0].toUpperCase() + x.slice(1) : x; };
    const keys = [...new Set([...(p.colors || []), ...(p.sizes || [])].map(String))];
    const d0 = String(p.description || ""); const m = /📋 CARACTÉRISTIQUES\n([\s\S]*?)\n\n/.exec(d0); const descEn = m ? m[1] : "";
    let tr: any; try { tr = await trBundle(String(p.name || ""), keys, descEn); } catch (e) { errs.push(String(e).slice(0, 100)); if (/google|gemini/i.test(String(e))) break; continue; }
    const mp: Record<string, string> = {}; keys.forEach((k, i) => mp[k] = cap(tr.keys[i] || k));
    const T = (x: any) => (x != null && mp[String(x)] != null ? mp[String(x)] : x);
    const remap = (o: any) => { if (!o || typeof o !== "object" || Array.isArray(o)) return o; const n: any = {}; for (const k of Object.keys(o)) n[T(k)] = o[k]; return n; };
    const oldName = String(p.name || ""), name = cap(tr.name || oldName);
    let desc = d0.split(oldName).join(name); if (descEn && tr.desc) desc = desc.replace(descEn, tr.desc);
    keys.forEach((k) => { if (mp[k] !== k) desc = desc.split(k).join(mp[k]); });
    const np = { ...p, name, description: desc, colors: (p.colors || []).map(T), sizes: (p.sizes || []).map(T), colorPrices: remap(p.colorPrices), colorImages: remap(p.colorImages), expressPrices: remap(p.expressPrices),
      variants: Array.isArray(p.variants) ? p.variants.map((v: any) => ({ ...v, c: T(v.c), s: T(v.s) })) : p.variants,
      cj: p.cj ? { ...p.cj, skus: (p.cj.skus || []).map((k: any) => ({ ...k, c: T(k.c), s: T(k.s) })) } : p.cj,
      sea: p.sea && p.sea.prices ? { ...p.sea, prices: remap(p.sea.prices) } : p.sea,
      moderationStatus: "approved", moderationReason: null, updatedAt: Date.now() };
    delete np.needTr; await saveProduct(np); ok++;
  }
  return { ok, left: Math.max(0, (data || []).length - ok), errs: errs.slice(0, 3) };
}
// 12/12/2026 : passage du prix ARTICLE au franc près sans appel CJ (prix CJ en $ déjà enregistrés dans importMeta).
// On retire l'ancien arrondi à 50 F de l'article ; le transport ne change pas. Palier 10 pièces = marge plancher 15 %.
async function repriceLocal(limit: number) {
  const c = await pricingCfg(); const st = (await getDoc("settings", "reprice_local")) || { id: "reprice_local", after: "" };
  const { data } = await db().from("app_data").select("id,data").eq("collection", "products").like("id", "cj_%").gt("id", st.after || "").order("id").limit(limit);
  let ok = 0; const t0 = Date.now(); let last = st.after || "";
  for (const r of data || []) {
    if (Date.now() - t0 > 100000) break; last = r.id; const p = r.data; if (!p || p.artExact) continue;
    const m = await getDoc("importMeta", r.id); const skus: any[] = ((m && m.cj && m.cj.skus) || (p.cj && p.cj.skus) || []).filter((k: any) => Number(k.usd) > 0); if (!skus.length) continue;
    const a50 = (u: number, mg = c.margin) => Math.ceil((u * c.usdToXof * (1 + mg) + (c.fixedFee || 0)) / 50) * 50;
    const a1 = (u: number, mg = c.margin) => Math.ceil(u * c.usdToXof * (1 + mg) + (c.fixedFee || 0));
    const byC: Record<string, number> = {}; skus.forEach((k: any) => { const key = String(k.c || ""); byC[key] = Math.min(byC[key] ?? Infinity, Number(k.usd)); });
    const dOf = (u: number) => a50(u) - a1(u);
    const fix = (o: any) => { if (!o || typeof o !== "object" || Array.isArray(o)) return o; const n: any = {}; for (const k of Object.keys(o)) { const u = byC[k]; n[k] = u != null && Number(o[k]) > 0 ? Math.max(1, Number(o[k]) - dOf(u)) : o[k]; } return n; };
    const artOld = Number(p.transport && p.transport.art) || 0;
    const ref = skus.slice().sort((a: any, b: any) => Math.abs(a50(a.usd) - artOld) - Math.abs(a50(b.usd) - artOld) || a.usd - b.usd)[0]; const u0 = Number(ref.usd);
    const d0 = dOf(u0), np: any = { ...p };
    np.price = Math.max(1, Number(p.price) - d0); if (Number(p.expressPrice) > 0) np.expressPrice = Math.max(1, Number(p.expressPrice) - d0);
    np.colorPrices = fix(p.colorPrices); np.expressPrices = fix(p.expressPrices);
    if (p.sea && Number(p.sea.price) > 0) np.sea = { ...p.sea, price: Math.max(1, Number(p.sea.price) - d0), prices: fix(p.sea.prices) };
    if (p.transport) np.transport = { ...p.transport, art: a1(u0) };
    const mF = Math.min(c.margin, c.tierFloor ?? 0.15); const p10 = np.price - (a1(u0) - a1(u0, mF));
    np.tieredPricing = p10 < np.price ? [{ minQty: 10, price: p10 }] : undefined; np.artExact = 1;
    await db().from("app_data").update({ data: np, updated_at: new Date().toISOString() }).eq("collection", "products").eq("id", r.id); ok++;
  }
  st.after = last; await putDoc("settings", "reprice_local", st);
  return { ok, after: last, end: (data || []).length < limit };
}
async function cjBuild(pid: string, cat: string, c: any, old?: any) {
  if (old && old.needTr) old = undefined; // article importé sans traduction : on le traduit comme un nouveau
  let needTr = false;
  const r = await cj("product/query", undefined, { pid }); if (!r || (r.success === false && /limit|too many|frequen|quota|points|busy|timeout|token/i.test(String(r.message || "")))) throw new Error("cj_api_" + (r && r.code) + " " + (r && r.message)); const d = r && r.data; if (!d || !Array.isArray(d.variants) || !d.variants.length) return null;
  const vs = d.variants.filter((v: any) => Number(v.variantSellPrice) > 0); if (!vs.length) return null;
  const cheap = vs.slice().sort((a: any, b: any) => a.variantSellPrice - b.variantSellPrice)[0];
  const dom = await cjDomestic(cheap.vid); if (!dom) throw new Error("cj_freight");
  const maxD = c.cnMaxD, minD = c.cnMinD;
  if (maxD > c.maxDays) return null;
  const keys = String(d.productKeyEn || "").split("-"); const colors: string[] = [], sizes: string[] = [], colorPrices: Record<string, number> = {}, skus: any[] = [];
  const trMap: Record<string, string> = {};
  const uniq = [...new Set(vs.flatMap((v: any) => String(v.variantKey || "").split("-")).filter(Boolean))].slice(0, 60) as string[];
  const plain = String(d.description || "").replace(/<img[^>]*>/gi, "").replace(/<\/(li|p|div|br)>|<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\n\s*\n+/g, "\n").trim().slice(0, 1200);
  let tr: { name: string; keys: string[]; desc: string };
  if (old && old.keyMap) { tr = { name: old.name, keys: uniq.map((u) => old.keyMap[u] || u), desc: old.descFr || "" }; }
  else if (old) { // mise à jour : on garde les textes déjà traduits (aucun appel de traduction)
    const byVid: Record<string, any> = {}; (old.skus || []).forEach((k: any) => byVid[k.vid] = k);
    vs.forEach((v: any) => { const parts = String(v.variantKey || "").split("-"); const o = byVid[v.vid]; if (o) { if (parts[0]) trMap[parts[0]] = o.c || parts[0]; if (parts[1]) trMap[parts[1]] = o.s || parts[1]; } });
    tr = { name: old.name, keys: uniq.map((u) => trMap[u] || u), desc: "" };
  } else {
    // Traduction épuisée la nuit (07/12/2026) : on importe quand même, en anglais et caché ;
    // la reprise du matin (cron « tr-backlog ») le traduit puis le publie.
    try { tr = await trBundle(String(d.productNameEn || ""), uniq, plain); }
    catch (e) { if (!/google|gemini/i.test(String(e))) throw e; tr = { name: String(d.productNameEn || ""), keys: uniq, desc: plain }; needTr = true; }
  }
  uniq.forEach((u, i) => trMap[u] = (tr.keys[i] || u).trim());
  // 09/12/2026 : les accessoires (papier photo, carte mémoire…) ne fixent plus le prix affiché ni le transport.
  // On écarte seulement les petits prix isolés très loin du suivant (ex. papier photo 1 $ face à un appareil 8 $), jamais les lots 1/2/4 pièces.
  const ups = [...new Set(vs.map((v: any) => Number(v.variantSellPrice) || 0))].sort((a, b) => a - b); let cut = 0;
  while (cut < ups.length - 1 && ups[cut] < 0.35 * ups[cut + 1]) cut++;
  const floorUsd = ups[cut] || 0; const isMain = (v: any) => (Number(v.variantSellPrice) || 0) >= floorUsd;
  const mainVs = vs.filter(isMain).length ? vs.filter(isMain) : vs;
  let minP = Infinity, minE = Infinity; const colorImages: Record<string, string> = {}; const expPrices: Record<string, number> = {}; const pubVars: any[] = []; const seaVol: Record<string, number> = {}; const seaUsd: any[] = [];
  for (const v of vs) {
    const parts = String(v.variantKey || "").split("-"); const cap = (x: string) => { x = String(x || "").trim(); return x ? x[0].toUpperCase() + x.slice(1) : x; }; const c1 = cap(trMap[parts[0]] || parts[0] || ""), s1 = parts[1] ? cap(trMap[parts[1]] || parts[1]) : "";
    const px = cjPrice(Number(v.variantSellPrice), dom.usd, cjKg(v, d), c); if (isMain(v)) { minP = Math.min(minP, px); minE = Math.min(minE, cjPrice(Number(v.variantSellPrice), dom.usd, cjKg(v, d), c, true)); }
    if (c1 && !colors.includes(c1)) colors.push(c1); if (s1 && !sizes.includes(s1)) sizes.push(s1);
    if (c1) colorPrices[c1] = Math.min(colorPrices[c1] || Infinity, px);
    if (c1 && v.variantImage && !colorImages[c1]) colorImages[c1] = String(v.variantImage);
    const pe = cjPrice(Number(v.variantSellPrice), 0, cjKg(v, d), c, true); if (c1) expPrices[c1] = Math.min(expPrices[c1] || Infinity, pe);
    const vm3 = cjM3(v, d); if (c1) seaVol[c1] = vm3; seaUsd.push({ c: c1, usd: Number(v.variantSellPrice), m3: vm3 });
    if ((c1 || s1) && !pubVars.some((x: any) => x.c === c1 && x.s === s1)) pubVars.push({ c: c1, s: s1 });
    skus.push({ vid: v.vid, c: c1, s: s1, usd: Number(v.variantSellPrice) });
  }
  // Prix dégressif : la livraison CJ → agent est payée une fois par commande, donc partagée entre les pièces.
  // Référence = la variante dont le prix affiché (article + transport) est le plus bas,
  // pour que « prix de l'article » + « transport » = prix affiché (jamais négatif).
  const ref = mainVs.slice().sort((a: any, b: any) => cjPrice(Number(a.variantSellPrice), 0, cjKg(a, d), c) - cjPrice(Number(b.variantSellPrice), 0, cjKg(b, d), c))[0] || cheap;
  const kg0 = cjKg(ref, d), u0 = Number(ref.variantSellPrice); const tiers: any[] = [];
  // Prix dégressif : la marge baisse avec la quantité (réglable : tierCuts = points de marge retirés à 3, 5 et 10 pièces).
  // 12/12/2026 (décision d'Issa) : 1 à 9 pièces = marge normale (20 %) ; dès 10 pièces = marge plancher 15 % ;
  // dès 100, 1000, 2000… pièces = prix de gros CJ (fiche détaillée) avec la même marge plancher.
  const mFloor = Math.min(c.margin, c.tierFloor ?? 0.15);
  { const p10 = cjPrice(u0, 0, kg0, c, false, mFloor, 50); if (p10 < minP) tiers.push({ minQty: 10, price: p10 }); }
  try {
    const wd = await cj("product/productDetail/query", { id: pid }); const dd = wd && wd.data; let wl: any[] = [];
    if (dd) { const sp = (dd.stanProducts || []).find((x: any) => x && x.wholesalePrice && Array.isArray(x.wholesalePrice.cjWholesalePrice) && x.wholesalePrice.cjWholesalePrice.length); wl = Array.isArray(dd.tradePrice) && dd.tradePrice.length ? dd.tradePrice : sp ? sp.wholesalePrice.cjWholesalePrice : []; }
    const top = Math.max(...wl.map((t: any) => Number(t.wholePrice) || 0), 0);
    wl.slice().sort((a: any, b: any) => a.minimumOrderQuantity - b.minimumOrderQuantity).forEach((t: any) => {
      const q = Number(t.minimumOrderQuantity) || 0, wp = Number(t.wholePrice) || 0; if (q <= 10 || !(wp > 0) || !(top > 0)) return;
      const pq = cjPrice(u0 * Math.min(1, wp / top), 0, kg0, c, false, mFloor, 50);
      if (pq < (tiers.length ? tiers[tiers.length - 1].price : minP)) tiers.push({ minQty: q, price: pq });
    });
  } catch (_e) { /* pas de prix de gros : on garde le palier 10 */ }
  const realKg0 = (Number(ref.variantWeight) || Number(d.packingWeight) || 300) / 1000;
  const transport = { std: cjShip(kg0, c), exp: cjShip(kg0, c, true), kgReal: Math.round(realKg0 * 1000) / 1000, kgBilled: Math.round(kg0 * 1000) / 1000, art: cjArt(u0, c) };
  // 🚢 Maritime : volume × tarif au m³ + part du trajet CJ → agent (vrai prix CJ pour la quantité minimale) + marge sur l'article.
  let sea: any = undefined;
  try {
    const m3 = cjM3(cheap, d), minQ = Math.ceil((c.seaMinCbm || 1) / Math.max(m3, 1e-6));
    if (m3 > 0 && minQ <= 10000) {
      const fq = await cj("logistic/freightCalculate", { startCountryCode: "CN", endCountryCode: "CN", products: [{ quantity: minQ, vid: cheap.vid }] });
      const o = ((fq && fq.data) || []).filter((x: any) => x.logisticPrice != null).sort((a: any, b: any) => a.logisticPrice - b.logisticPrice)[0];
      const share = o ? Number(o.logisticPrice) / minQ : dom.usd;
      const sp = (usd: number, vm: number) => Math.ceil(usd * c.usdToXof * (1 + c.margin) + (c.fixedFee || 0)) + Math.ceil((share * c.usdToXof + vm * (c.seaRatePerCbm || 350000)) / 50) * 50;
      const byC: Record<string, number> = {}; let mn = Infinity;
      for (const x of seaUsd) { const pz = sp(x.usd, x.m3 || m3); mn = Math.min(mn, pz); if (x.c) byC[x.c] = Math.min(byC[x.c] || Infinity, pz); }
      sea = { price: mn, prices: colors.length > 1 ? byC : undefined, ship: Math.max(0, mn - cjArt(u0, c)), minQty: minQ, delay: c.seaDelay || "45 à 60 jours", m3: Math.round(m3 * 1e6) / 1e6 };
      await sleep(300);
    }
  } catch (_e) { /* pas de maritime pour cet article */ }
  const dl = Number(ref.variantLength) || 0, dw = Number(ref.variantWidth) || 0, dh = Number(ref.variantHeight) || 0;
  const dimsCm = dl && dw && dh ? [Math.round(dl / 10), Math.round(dw / 10), Math.round(dh / 10)] : null;
  const expNo = kg0 > 32 ? { why: "kg", kg: Math.round(kg0 * 10) / 10 } : dimsCm && (dimsCm[0] + dimsCm[1] + dimsCm[2] > 158 || Math.max(...dimsCm) > 80) ? { why: "size", dims: dimsCm } : null;
  const nameFr = String(tr.name).replace(/\s+/g, " ").trim();
  const name = nameFr.length > 90 ? nameFr.slice(0, 87).replace(/\s+\S*$/, "") + "…" : nameFr;
  const descFr = tr.desc;
  const delayTxt = minD + " à " + maxD + " jours ouvrables";
  if (BAN.test(String(d.productNameEn) + " " + nameFr)) return null;
  const imgs = (Array.isArray(d.productImageSet) ? d.productImageSet : [d.bigImage]).filter(Boolean).slice(0, 8);
  const now = Date.now();
  return {
    id: "cj_" + pid, name, price: minP, stock: 999, images: imgs, colors: colors.length > 1 ? colors.slice(0, 30) : [], sizes: sizes.length > 1 ? sizes.slice(0, 30) : [],
    colorPrices: colors.length > 1 ? colorPrices : undefined, colorImages: colors.length > 1 && Object.keys(colorImages).length ? colorImages : undefined, category: cat, country: "Mali",
    sea, transport, kg: Math.round(kg0 * 1000) / 1000, dims: dimsCm || undefined, expNo: expNo || undefined,
    // Express = bagages de passagers (transitaire, 04/12/2026) : 32 kg max, L+l+H ≤ 158 cm, plus grand côté ≤ 80 cm.
    expressPrice: expNo ? undefined : minE, expressPrices: expNo ? undefined : (colors.length > 1 ? expPrices : undefined), expressDelay: c.cnExpMinD + " à " + c.cnExpMaxD + " jours ouvrables",
    variants: (colors.length > 1 || sizes.length > 1) ? pubVars.slice(0, 120).map((v: any) => ({ c: colors.length > 1 ? v.c : "", s: sizes.length > 1 ? v.s : "" })) : undefined,
    description: old && !old.keyMap ? old.description : name + "\n\n" + (descFr ? "📋 CARACTÉRISTIQUES\n" + descFr + "\n\n" : "") + (colors.length > 1 ? "🎨 Choix : " + colors.slice(0, 15).join(", ") + "\n" : "") + (sizes.length > 1 ? "📏 Taille : " + sizes.slice(0, 15).join(", ") + "\n\n" : "\n") + "✈️ IMPORTÉ DE CHINE PAR SOUNSOUNI\nPrix tout compris jusqu'à Bamako (achat et transport). Délai : " + delayTxt + ". Livraison à domicile ou en Point de Retrait.\n\n📍 Sounsouni — Bamako, Mali",
    sellerId: "sounsouni-officiel", shopName: "Sounsouni Officiel", sellerName: "Sounsouni Officiel", sellerType: "entreprise", sellerSector: "boutique", sellerPhone: "+22393010123",
    moderationStatus: needTr ? "hidden" : "approved", moderationReason: needTr ? "En attente de traduction" : null, needTr: needTr ? 1 : undefined, reportedBy: [], reportReasons: [], reportCount: 0, isQuantifiable: true,
    tieredPricing: tiers.length ? tiers : undefined, artExact: 1,
    createdAt: now, updatedAt: now, postedBy: "cj", video: (() => { const v: any = d.productVideo; const u = Array.isArray(v) ? v.find((x: any) => typeof x === "string" ? /^https?:/.test(x) : x && (x.videoUrl || x.url)) : v; const url = typeof u === "string" ? u : u && (u.videoUrl || u.url); return url && /^https?:\/\//.test(url) ? String(url).replace(/^http:/, "https:") : undefined; })(), originCountry: "Chine", deliveryMaxDays: maxD, importDelay: delayTxt,
    express: { price: minE, delay: c.cnExpMinD + " à " + c.cnExpMaxD + " jours" }, source: "cj", cj: { pid, skus: skus.slice(0, 200), dom: dom.name, domUsd: dom.usd, syncedAt: now },
  };
}
async function cjImport(plan: any[], c: any) {
  const out: any[] = [], errors: any[] = [];
  for (const pl of plan) {
    // Reprendre à la page où le passage précédent s'était arrêté : avant, chaque passage
    // relisait les premières pages, pleines d'articles déjà importés (04/12/2026).
    let got = 0, page = Number(pl.page) || 1; const maxPage = (pl.maxUsd ? 25 : 12) + (Number(pl.page) || 1) - 1;
    while (got < pl.n && page <= maxPage && !(pl.until && Date.now() > pl.until)) {
      const r = await cj("product/listV2", undefined, { keyWord: pl.kw, page, size: 20 }); page++; if (!r || r.success === false) return { imported: out.length, items: out, errors: [String(r && r.message)], blocked: true, page: page - 1 };
      const list = (((r && r.data && r.data.content) || [])[0] || {}).productList || []; if (!list.length) { pl._end = true; break; }
      pl._next = page - 1;
      for (const it of list) {
        if (got >= pl.n || (pl.until && Date.now() > pl.until)) break;
        if (pl.must && !new RegExp(pl.must, "i").test(it.nameEn || "")) continue;
        if (pl.not && new RegExp(pl.not, "i").test(it.nameEn || "")) continue;
        if (BAN.test(it.nameEn || "")) continue;
        { const usd = parseFloat(String(it.sellPrice || "").split("--")[0]); if (pl.maxUsd && !(usd <= pl.maxUsd)) continue; if (pl.minUsd && !(usd >= pl.minUsd)) continue; }
        if (await getDoc("products", "cj_" + it.id)) continue;
        try { const p = await cjBuild(it.id, pl.cat, c); if (!p) continue; await saveProduct(p); out.push({ id: p.id, name: p.name, price: p.price, cat: pl.cat }); got++; }
        catch (e) { errors.push(String(e)); if (/google|gemini|cj_api/i.test(String(e))) return { imported: out.length, items: out, errors, blocked: true }; }
        await sleep(400);
      }
    }
  }
  const lp = plan.length === 1 ? plan[0] : null;
  return { imported: out.length, items: out, errors: errors.slice(0, 20), page: lp ? lp._next : undefined, end: lp ? !!lp._end : false };
}
PROVIDERS.cj = {
  label: "CJdropshipping", payUrl: "https://cjdropshipping.com/my.html#/myCJ/orders",
  async placeOrder(lines: any[]) {
    const hub = await cnHub(); if (!hub) throw new Error("Adresse de l'agent en Chine manquante (Admin → Pays & marchés)");
    const prods: any[] = []; let dom = "";
    for (const ln of lines) {
      const prod = await prodWithMeta(ln.productId); if (!prod || !prod.cj) throw new Error("Article introuvable : " + ln.productId);
      const sk = (prod.cj.skus || []).find((k: any) => (!ln.color || k.c === ln.color) && (!ln.size || k.s === ln.size)) || (prod.cj.skus || [])[0];
      prods.push({ vid: sk.vid, quantity: Number(ln.qty) || 1 }); dom = dom || prod.cj.dom;
    }
    const r = await cj("shopping/order/createOrderV2", { orderNumber: "SNS-" + lines[0].orderId, shippingCountryCode: "CN", shippingCountry: "China", shippingProvince: hub.province || "Guangdong", shippingCity: hub.city || "Guangzhou", shippingAddress: hub.address, shippingCustomerName: hub.name || "Dramane Haidara", shippingPhone: hub.phone || "", shippingZip: hub.zip || "510000", logisticName: dom || "YTO China Domestic", fromCountryCode: "CN", products: prods });
    console.log("cj.createOrderV2", JSON.stringify(r).slice(0, 400));
    if (!r || !r.result || !r.data) throw new Error("CJ : " + ((r && r.message) || "refus"));
    return [{ id: String(r.data.orderId || r.data), productId: lines.map((l) => l.productId).join(",") }];
  },
  async track(so: any) {
    const r = await cj("shopping/order/getOrderDetail", undefined, { orderId: so.id }); const d = r && r.data; if (!d) return null;
    return { status: String(d.orderStatus || ""), logistics: String(d.orderStatus || ""), trackingNo: String(d.trackNumber || ""), carrier: String(d.logisticName || ""), lastEvent: /DELIVERED/i.test(d.orderStatus) ? "Reçu par notre agent en Chine — en groupage vers Bamako" : "" };
  },
  async refresh(prod: any, c: any) { const full = await prodWithMeta(prod.id); const np = await cjBuild(prod.cj.pid, prod.category, c, { name: prod.name, description: prod.description, skus: (full && full.cj && full.cj.skus) || [] }); return np ? { product: { ...np, createdAt: prod.createdAt || np.createdAt, details: prod.details, likedBy: prod.likedBy, dislikedBy: prod.dislikedBy } } : { gone: true }; },
};
// 1) Commandes payées contenant des articles importés → passées chez le fournisseur.
async function placePending() {
  const since = new Date(Date.now() - 20 * 86400000).toISOString();
  const { data: orders } = await db().from("app_data").select("id,data").eq("collection", "orders").gte("updated_at", since).limit(500);
  const res: any[] = [];
  for (const o of orders || []) {
    const od = o.data || {};
    if (od.paymentStatus !== "paid" || od.status === "Annulée") continue;
    const existing = await getDoc("importOrders", o.id);
    if (existing && existing.state !== "to_place" && existing.state !== "error") continue;
    if (existing && existing.state === "error" && (existing.tries || 0) >= 3) continue;
    const det = await getDoc("orderDetails", o.id); const items = (det && det.items) || [];
    const bySrc: Record<string, any[]> = {};
    for (const it of items) { const src = sourceOf(it.productId); if (src && !it.refused) (bySrc[src] = bySrc[src] || []).push({ ...it, orderId: o.id }); }
    for (const src of Object.keys(bySrc)) {
      const rec: any = existing || { orderId: o.id, source: src, state: "to_place", supplierOrders: [], events: [], tries: 0 };
      try {
        const so = await PROVIDERS[src].placeOrder(bySrc[src]);
        rec.supplierOrders = so; rec.state = "placed"; rec.msg = "Commande passée chez " + PROVIDERS[src].label + " : à payer"; rec.events.push({ at: Date.now(), state: "placed" });
      } catch (e) { rec.state = "error"; rec.tries = (rec.tries || 0) + 1; rec.msg = String((e as any).message || e); rec.events.push({ at: Date.now(), state: "error", msg: rec.msg }); }
      rec.payUrl = PROVIDERS[src].payUrl; rec.updatedAt = Date.now();
      await putDoc("importOrders", o.id, rec); res.push({ order: o.id, state: rec.state, msg: rec.msg });
    }
  }
  return res;
}
// 2) Suivi des commandes passées.
async function syncTracking() {
  const { data } = await db().from("app_data").select("id,data").eq("collection", "importOrders").limit(500);
  const res: any[] = [];
  for (const r of data || []) {
    const rec = r.data; if (!rec || !["placed", "shipped"].includes(rec.state)) continue;
    const prov = PROVIDERS[rec.source]; if (!prov) continue;
    for (const so of rec.supplierOrders || []) {
      if (!so.id) continue;
      try { const t = await prov.track(so); if (t) Object.assign(so, t); } catch (_e) { /* on réessaiera */ }
      await sleep(600);
    }
    const anyShipped = (rec.supplierOrders || []).some((so: any) => so.trackingNo || /SHIP|SEND/i.test(so.status + so.logistics));
    if (anyShipped && rec.state === "placed") { rec.state = "shipped"; rec.events.push({ at: Date.now(), state: "shipped" }); rec.msg = "Expédiée depuis la Chine"; }
    rec.updatedAt = Date.now(); await putDoc("importOrders", r.id, rec); res.push({ order: r.id, state: rec.state });
  }
  return res;
}
// 3) Mise à jour des articles importés (par lots, les plus anciens d'abord).
async function refreshProducts(limit: number, prefix?: string) {
  const c = await pricingCfg();
  const { data } = await db().from("app_data").select("id,data,updated_at").eq("collection", "products").or(prefix ? "id.like." + prefix + "*" : "id.like.ae_*,id.like.cj_*").or("data->>moderationStatus.eq.approved,data->>moderationReason.eq.Plus disponible chez le fournisseur").order("updated_at", { ascending: true }).limit(limit);
  let upd = 0, removed = 0;
  for (const r of data || []) {
    const src = r.data && r.data.source; const prov = PROVIDERS[src]; if (!prov || !prov.refresh) continue; if (r.data.moderationStatus === "hidden" && r.data.moderationReason !== "Plus disponible chez le fournisseur") continue;
    try {
      const out = await prov.refresh(r.data, c);
      if (out && out.gone) { await putDoc("products", r.id, { ...r.data, stock: 0, moderationStatus: "hidden", moderationReason: "Plus disponible chez le fournisseur", updatedAt: Date.now() }); removed++; }
      else if (out && out.product) { await saveProduct(out.product); upd++; }
    } catch (_e) { /* suivant */ }
    await sleep(600);
  }
  return { updated: upd, hidden: removed };
}



// ---------------- Boutiques « Chine » (vitrines Sounsouni) ----------------
// Les articles importés sont répartis entre plusieurs boutiques par catégorie :
// « eco » = le tiers le moins cher, « top » = le tiers le plus cher, « exp » =
// le milieu ; les boutiques « gros » restent vides (Alibaba, plus tard).
async function assignChinaShops(): Promise<any> {
  const cfg = await getDoc("settings", "china_shops");
  const list: any[] = (cfg && Array.isArray(cfg.list)) ? cfg.list : [];
  if (!list.length) return { success: false, error: "no_shops" };
  const { data } = await db().from("app_data").select("id,data").eq("collection", "products").or("id.like.cj_%,id.like.ae_%").limit(20000);
  const byCat: Record<string, any[]> = {};
  (data || []).forEach((r: any) => { const p = r.data; if (p && p.category) (byCat[p.category] = byCat[p.category] || []).push(p); });
  let changed = 0;
  for (const cat of Object.keys(byCat)) {
    const shops = list.filter((s: any) => s.cat === cat && s.style !== "gros");
    if (!shops.length) continue;
    // 12/12/2026 : plusieurs boutiques par niveau (eco, eco2, exp, exp2, top…) — tranches de prix égales, de la moins chère à la plus chère.
    const rk = (x: string) => (/^eco/.test(x) ? 0 : /^exp/.test(x) ? 1 : 2) * 10 + (Number(String(x).replace(/\D/g, "")) || 1);
    const ord = [...shops].sort((a: any, b: any) => rk(a.style) - rk(b.style));
    const sorted = [...byCat[cat]].sort((a: any, b: any) => (Number(a.price) || 0) - (Number(b.price) || 0));
    const pos: Record<string, number> = {}; sorted.forEach((p: any, i: number) => { pos[p.id] = i; });
    for (const p of byCat[cat]) {
      const shop = ord[Math.min(ord.length - 1, Math.floor(pos[p.id] * ord.length / sorted.length))];
      if (p.cnShop === shop.id && p.shopName === shop.name) continue;
      p.cnShop = shop.id; p.shopName = shop.name;
      await db().from("app_data").update({ data: p, updated_at: new Date().toISOString() }).eq("collection", "products").eq("id", p.id);
      changed++;
    }
  }
  return { success: true, changed };
}
// ---------------- Espace Transitaire Chine ----------------
const AG_REF = (id: string) => "SNS-" + String(id).slice(-5).toUpperCase();
async function agentNotify(orderId: string, msg: string) {
  const o = await getDoc("orders", orderId); if (!o || !o.buyerId) return;
  const nid = "imp-" + orderId.slice(-6) + "-" + Date.now().toString(36);
  await db().from("app_data").upsert({ collection: "notifications", id: nid, data: { id: nid, channel: "sms", message: msg, userId: o.buyerId, time: Date.now(), read: false, target: "orders" }, updated_at: new Date().toISOString() }, { onConflict: "collection,id" });
  fetch(Deno.env.get("SUPABASE_URL") + "/functions/v1/send-push-fcm", { method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") }, body: JSON.stringify({ userId: o.buyerId, title: "Sounsouni", body: msg }) }).catch(() => {});
}
async function agentOp(b: any, who: string) {
  const { data } = await db().from("app_data").select("id,data").eq("collection", "importOrders").limit(1000);
  const recs = (data || []).map((r: any) => ({ id: r.id, rec: r.data })).filter((x: any) => x.rec && x.rec.source === "cj");
  if (b.op === "agent_list") {
    const out: any[] = [];
    for (const x of recs) {
      const r = x.rec; if (!["placed", "shipped", "received", "sent"].includes(r.state)) { if (!(r.state === "arrived" && Date.now() - (r.updatedAt || 0) < 15 * 86400000)) continue; }
      const det = await getDoc("orderDetails", x.id); const items = ((det && det.items) || []).filter((it: any) => /^(cj|ae)_/.test(String(it.productId || "")));
      const modes = [...new Set(items.map((it: any) => it.impShip || "standard"))];
      out.push({ orderId: x.id, ref: AG_REF(x.id), state: r.state, mode: modes.includes("express") ? "express" : modes.includes("sea") ? "sea" : "standard",
        tracking: (r.supplierOrders || []).map((so: any) => ({ no: so.trackingNo || "", carrier: so.carrier || "", status: so.status || "" })),
        items: await Promise.all(items.map(async (it: any) => { const pr = await getDoc("products", String(it.productId)); return { name: it.name, qty: it.qty, color: [it.color, it.size].filter(Boolean).join(" · "), image: (pr && pr.images && pr.images[0]) || "" }; })),
        receivedAt: r.receivedAt || null, batch: r.batch || null, placedAt: (r.events || [])[0] ? r.events[0].at : null });
    }
    return { success: true, list: out };
  }
  if (b.op === "agent_receive") {
    const code = String(b.code || "").trim().toUpperCase().replace(/\s/g, "");
    const hit = recs.find((x: any) => (b.orderId && x.id === String(b.orderId)) || (code && (AG_REF(x.id) === code || "SNS-" + x.id.toUpperCase() === code || (x.rec.supplierOrders || []).some((so: any) => so.trackingNo && String(so.trackingNo).toUpperCase() === code))));
    if (!hit) return { success: false, error: "Colis introuvable" };
    const r = hit.rec;
    if (["received", "sent", "arrived"].includes(r.state)) return { success: true, already: true, ref: AG_REF(hit.id) };
    r.state = "received"; r.receivedAt = Date.now(); r.msg = "Reçu par notre agent en Chine"; r.events = (r.events || []).concat([{ at: Date.now(), state: "received", by: who }]);
    r.updatedAt = Date.now(); await putDoc("importOrders", hit.id, r);
    await agentNotify(hit.id, "📦 Votre commande " + AG_REF(hit.id) + " est arrivée chez notre agent en Chine. Elle partira bientôt vers Bamako.");
    return { success: true, ref: AG_REF(hit.id) };
  }
  if (b.op === "agent_ship") {
    const ids: string[] = Array.isArray(b.orderIds) ? b.orderIds.map(String).slice(0, 200) : [];
    if (!ids.length) return { success: false, error: "Aucun colis choisi" };
    const mode = String(b.mode || "standard");
    const eta = mode === "express" ? "5 à 10 jours" : mode === "sea" ? "45 à 60 jours" : "10 à 15 jours";
    const batch = { id: "B" + Date.now().toString(36).toUpperCase(), at: Date.now(), mode, kg: Number(b.kg) || null, ref: String(b.ref || "").slice(0, 60), count: ids.length, by: who };
    let n = 0;
    for (const id of ids) {
      const x = recs.find((y: any) => y.id === id); if (!x || x.rec.state !== "received") continue;
      const r = x.rec; r.state = "sent"; r.batch = batch; r.msg = "Envoyée vers Bamako"; r.events = (r.events || []).concat([{ at: Date.now(), state: "sent", batch: batch.id }]);
      r.updatedAt = Date.now(); await putDoc("importOrders", id, r); n++;
      await agentNotify(id, "✈️ Votre commande " + AG_REF(id) + " a quitté la Chine vers Bamako (" + (mode === "express" ? "express" : mode === "sea" ? "bateau" : "avion standard") + "). Arrivée estimée : " + eta + ".");
    }
    return { success: true, sent: n, batch };
  }
  return { success: false, error: "op inconnue" };
}
// ---------------- CJdropshipping (fournisseur n°2) ----------------
const CJ = "https://developers.cjdropshipping.com/api2.0/v1/";
async function cjToken(force = false) {
  const { data } = await db().from("api_secrets").select("api_key").eq("partner_id", "cj_token").maybeSingle();
  let t: any = null; try { t = data ? JSON.parse(data.api_key) : null; } catch { t = null; }
  if (!force && t && t.accessToken && Date.now() < t.exp) return t.accessToken;
  const r = await (await fetch(CJ + "authentication/getAccessToken", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ apiKey: Deno.env.get("CJ_API_KEY") || "" }) })).json();
  if (!r || !r.data || !r.data.accessToken) throw new Error("CJ : " + ((r && r.message) || "clé refusée"));
  const n = { accessToken: r.data.accessToken, exp: Date.now() + 12 * 86400000 };
  await db().from("api_secrets").upsert({ partner_id: "cj_token", api_key: JSON.stringify(n), updated_at: new Date().toISOString() });
  return n.accessToken;
}
let _cjLast = 0;
async function cj(path: string, body?: any, query?: Record<string, any>) {
  const tok = await cjToken();
  const url = CJ + path + (query ? "?" + new URLSearchParams(Object.entries(query).filter(([, v]) => v != null && v !== "").map(([k, v]) => [k, String(v)])).toString() : "");
  // CJ n'accepte qu'1 demande par seconde : on espace et on réessaie au lieu d'abandonner.
  for (let i = 0; ; i++) {
    const w = 1050 - (Date.now() - _cjLast); if (w > 0) await sleep(w); _cjLast = Date.now();
    const r = await fetch(url, body ? { method: "POST", headers: { "Content-Type": "application/json", "CJ-Access-Token": tok }, body: JSON.stringify(body) } : { headers: { "CJ-Access-Token": tok } });
    const j = await r.json().catch(() => null);
    if (i < 4 && (r.status === 429 || (j && /QPS|Too Many/i.test(String(j.message || ""))))) { await sleep(1500 * (i + 1)); continue; }
    return j;
  }
}

// Remise en forme des descriptions (Gemini) : courte présentation + tableau + conseils.
async function enrichDesc(limit: number) {
  const gk = Deno.env.get("GEMINI_API_KEY"); if (!gk) return { done: 0, reason: "no_key" };
  const { data } = await db().from("app_data").select("id,data").eq("collection", "products").or("id.like.ae_*,id.like.cj_*").eq("data->>moderationStatus", "approved").is("data->details", null).limit(limit);
  let done = 0;
  for (const r of data || []) {
    const p = r.data; const raw = String(p.description || "").split(/🎨|📏|✈️|📍/)[0].slice(0, 1800);
    const prompt = "Tu rédiges la fiche d'un article vendu au Mali (boutique en ligne Sounsouni). À partir du nom et du texte ci-dessous, réponds UNIQUEMENT en JSON {\"intro\":string,\"specs\":[[string,string]],\"tips\":string}. intro : 2 à 3 phrases simples qui donnent envie (usage, occasions), sans inventer. specs : 4 à 10 lignes [caractéristique, valeur] courtes (matière, taille, poids, contenu du colis, compatibilité…), seulement ce qui est dans le texte. tips : conseils d'utilisation ou d'entretien en 1 à 2 phrases, ou \"\" si rien d'utile. Pas de marque, pas de prix, pas de délai de livraison.\nNOM : " + p.name + "\nTEXTE :\n" + raw;
    let det: any = null; let q429 = 0;
    const models = await geminiModels(gk);
    for (const model of models) {
      try {
        const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent", { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": gk }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json", temperature: 0.3 } }) });
        if (!res.ok) { console.log("enrich", model, res.status); if (res.status === 404) _gm = (_gm || []).filter((x) => x !== model); if (res.status === 429) q429++; continue; }
        const j = await res.json(); const o = JSON.parse(j.candidates[0].content.parts[0].text);
        if (o && o.intro) { det = { intro: String(o.intro).slice(0, 600), specs: (Array.isArray(o.specs) ? o.specs : []).filter((x: any) => Array.isArray(x) && x[0] && x[1]).slice(0, 12).map((x: any) => [String(x[0]).slice(0, 40), String(x[1]).slice(0, 120)]), tips: String(o.tips || "").slice(0, 400) }; break; }
      } catch (e) { console.log("enrich err", String(e)); }
    }
    if (!det) { if (q429 >= models.length) return { done, reason: "quota" }; continue; }
    await db().from("app_data").update({ data: { ...p, details: det }, updated_at: new Date().toISOString() }).eq("collection", "products").eq("id", r.id);
    done++; await sleep(300);
  }
  return { done };
}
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
    // ---- Espace Transitaire Chine (Dramane) : colis Sounsouni importés ----
    {
      const b0 = await req.clone().json().catch(() => ({}));
      if (s && /^agent_/.test(String(b0.op || ""))) {
        const isAdm = s.accountId === "admin_owner" || String(s.accountId).startsWith("national_admin_");
        let agent: any = null;
        if (!isAdm) {
          const acc = await getDoc("accounts", String(s.accountId));
          const nrm = (p: unknown) => String(p || "").replace(/[\s.\-()]/g, "");
          const tr = await getDoc("settings", "transitaires");
          agent = acc && (tr && Array.isArray(tr.list) ? tr.list : []).find((t: any) => t && t.active !== false && nrm(t.phone) === nrm(acc.phone) && /chine|china/i.test(String(t.country || "")));
          if (!agent) return json({ success: false, error: "not_china_agent" }, 403);
        }
        return json(await agentOp(b0, agent ? agent.name : "Admin"));
      }
    }
    if (!s || !(opsOk || s.accountId === "admin_owner" || String(s.accountId).startsWith("national_admin_"))) return json({ success: false, error: "admin_only" }, 403);
    const b = await req.json().catch(() => ({}));
    // Tâche automatique (toutes les 30 min) : passer les commandes, suivre, et remettre à jour quelques articles.
    if (b.op === "cron") { const placed = await placePending(); const tracked = await syncTracking(); const refreshed = await refreshProducts(Number(b.refresh) || 15); const shops = await assignChinaShops().catch((e) => ({ error: String(e) })); return json({ success: true, placed, tracked, refreshed, shops }); }
    if (b.op === "assign_shops" && opsOk) return json(await assignChinaShops());
    if (b.op === "place_now") return json({ success: true, placed: await placePending() });
    if (b.op === "arrived" && b.orderId) { const rec = await getDoc("importOrders", String(b.orderId)); if (!rec) return json({ success: false, error: "not_found" }); rec.state = "arrived"; rec.msg = "Arrivée à Bamako"; rec.events = (rec.events || []).concat([{ at: Date.now(), state: "arrived" }]); await putDoc("importOrders", String(b.orderId), rec); return json({ success: true }); }
    if (b.op === "retry" && b.orderId) { const rec = await getDoc("importOrders", String(b.orderId)); if (rec) { rec.state = "to_place"; rec.tries = 0; await putDoc("importOrders", String(b.orderId), rec); } return json({ success: true, placed: await placePending() }); }
    if (b.op === "pricing_get") return json({ success: true, pricing: await pricingCfg() });
    if (b.op === "pricing_set" && b.pricing) { const cur = await pricingCfg(); const n: any = {}; for (const k of ["seaRatePerCbm", "seaMinCbm", "cnRatePerKg", "cnMinD", "cnMaxD", "cnExpRatePerKg", "cnExpMinD", "cnExpMaxD", "usdToXof", "margin", "shipPct", "fixedFee", "maxShipF", "maxDays", "extraDays"]) if (b.pricing[k] != null && isFinite(Number(b.pricing[k]))) n[k] = Number(b.pricing[k]); await putDoc("settings", "aliexpress_pricing", { ...cur, ...n, id: "aliexpress_pricing" }); return json({ success: true, pricing: await pricingCfg() }); }
    if (b.op === "import" && b.source === "cj" && Array.isArray(b.plan)) return json({ success: true, ...(await cjImport(b.plan.slice(0, 20), await pricingCfg())) });
    // File d'import : traitée par petits morceaux par la tâche automatique (toutes les 3 min).
    if (b.op === "queue_add" && Array.isArray(b.items)) { const q = (await getDoc("settings", "import_queue")) || { id: "import_queue", items: [] }; for (const it of b.items) q.items.push({ source: it.source || "cj", kw: String(it.kw), cat: String(it.cat), n: Number(it.n) || 50, got: 0, maxUsd: Number(it.maxUsd) || 0, minUsd: Number(it.minUsd) || 0, must: it.must || undefined }); await putDoc("settings", "import_queue", q); return json({ success: true, pending: q.items.filter((x: any) => !x.done).length }); }
    if (b.op === "shop_bot_step") return json(await shopBotStep());
    if (b.op === "desc_step" && opsOk) return json(await descStep(Math.min(8, Number(b.limit) || 5)));
    if (b.op === "classify_step") return json(await classifyStep(Number(b.limit) || 100));
    if (b.op === "queue_step") {
      // Plusieurs petits mots-clés par passage (≈ 100 s max), pour aller plus vite.
      const t0 = Date.now(); const done: any[] = []; const c0 = await pricingCfg();
      while (Date.now() - t0 < 70000) {
        const q = (await getDoc("settings", "import_queue")) || { items: [] }; const it = (q.items || []).find((x: any) => !x.done);
        if (!it) { done.push({ enrich: await enrichDesc(10) }); break; }
        const r: any = it.source === "cj" ? await cjImport([{ kw: it.kw, cat: it.cat, n: Math.min(12, it.n - it.got), maxUsd: it.maxUsd, minUsd: it.minUsd, must: it.must, page: it.page || 1, until: t0 + 75000 }], c0) : await importBatch([{ kw: it.kw, cat: it.cat, n: Math.min(8, it.n - it.got) }]);
        const k = r.imported || 0; const q2 = (await getDoc("settings", "import_queue")) || q; const it2 = q2.items.find((x: any) => !x.done && x.kw === it.kw && x.cat === it.cat) || it;
        it2.got += k; it2.tries = (it2.tries || 0) + 1; if (r.page) it2.page = r.page + (k === 0 ? 1 : 0); if (r.end) it2.done = true; // Une page sans nouvel article (doublons, prix hors limites…) ne termine plus le mot-clé :
        // on passe à la page suivante, jusqu'à 3 pages vides de suite (07/12/2026).
        it2.empty = k === 0 && !r.blocked ? (it2.empty || 0) + 1 : 0;
        if (it2.empty >= 3 || it2.got >= it2.n || it2.tries > 14) it2.done = true; await putDoc("settings", "import_queue", q2);
        done.push({ kw: it.kw, k, pg: r.page, b: r.blocked ? 1 : 0, e: (r.errors || [])[0] ? String(r.errors[0]).slice(0, 160) : undefined }); if (r.blocked) break;
      }
      return json({ success: true, done });
    }
    if (b.op === "tr_backlog" && opsOk) return json({ success: true, ...(await trBacklog(Math.min(Number(b.limit) || 6, 12))) });
    if (b.op === "rebuild" && opsOk && Array.isArray(b.ids)) { const c = await pricingCfg(); let ok = 0; const errs: any[] = []; const t0 = Date.now(); for (const id of b.ids.slice(0, 40)) { if (Date.now() - t0 > 100000) break; try { const cur = await getDoc("products", id); if (!cur) continue; const full = await prodWithMeta(id); const np = await cjBuild(String(id).slice(3), cur.category, c, { name: cur.name, description: cur.description, skus: (full && full.cj && full.cj.skus) || (cur.cj && cur.cj.skus) || [] }); if (np) { if (!np.description) np.description = cur.description; np.details = cur.details; np.likes = cur.likes; np.createdAt = cur.createdAt || np.createdAt; await saveProduct(np); ok++; } } catch (e) { errs.push(String(e).slice(0, 120)); if (/cj_api/.test(String(e))) break; } } return json({ success: true, ok, errs: errs.slice(0, 5) }); }
    if (b.op === "enrich_now" && opsOk) return json({ success: true, ...(await enrichDesc(Math.min(Number(b.limit) || 5, 20))) });
    if (b.op === "refresh_now") return json({ success: true, ...(await refreshProducts(Math.min(Number(b.limit) || 20, 30), b.prefix)) });
    if (b.op === "set_texts" && opsOk && Array.isArray(b.items)) { let ok = 0; const errs: any[] = []; const c = await pricingCfg(); for (const it of b.items) { try { const cur = await getDoc("products", it.id); if (!cur) continue; const np = await cjBuild(it.id.slice(3), cur.category, c, { name: it.name, keyMap: it.keyMap || {}, descFr: it.descFr || "" }); if (np) { await saveProduct({ ...np, createdAt: cur.createdAt || np.createdAt }); ok++; } else errs.push(it.id + " indisponible"); } catch (e) { errs.push(it.id + " " + String(e)); } await sleep(400); } return json({ success: true, ok, errs }); }
    if (b.op === "hub_get") return json({ success: true, hub: (await getDoc("settings", "import_hubs")) || {} });
    if (b.op === "hub_set" && b.cn) { const h = (await getDoc("settings", "import_hubs")) || { id: "import_hubs" }; h.cn = { name: String(b.cn.name || ""), phone: String(b.cn.phone || ""), province: String(b.cn.province || ""), city: String(b.cn.city || ""), address: String(b.cn.address || ""), zip: String(b.cn.zip || "") }; await putDoc("settings", "import_hubs", h); return json({ success: true, hub: h }); }
    if (b.op === "import" && Array.isArray(b.plan)) return json({ success: true, ...(await importBatch(b.plan.slice(0, 20))) });
    if (b.op === "gemini_models" && opsOk) { const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=100", { headers: { "x-goog-api-key": Deno.env.get("GEMINI_API_KEY") || "" } }); const j = await r.json(); return json({ status: r.status, models: (j.models || []).filter((m: any) => (m.supportedGenerationMethods || []).includes("generateContent")).map((m: any) => m.name), err: j.error }); }
    if (b.op === "env_check" && opsOk) return json({ gemini: !!Deno.env.get("GEMINI_API_KEY"), len: (Deno.env.get("GEMINI_API_KEY") || "").length, names: Object.keys(Deno.env.toObject()).filter((k) => /GEMINI|GOOGLE|API_KEY/i.test(k)) });
    if (b.op === "tr_test" && opsOk) { try { return json({ out: await trBundle("Wireless earbuds with charging case", ["Black", "Rose Gold"], "Material: ABS") }); } catch (e) { return json({ error: String(e) }); } }
    if (b.op === "retranslate" && opsOk) { const { data } = await db().from("app_data").select("id,data").eq("collection", "products").like("id", "cj\\_%").eq("data->>moderationReason", "Traduction à refaire").limit(Math.min(Number(b.limit) || 10, 25)); let ok = 0; const c = await pricingCfg(); for (const r of data || []) { try { const np = await cjBuild(r.data.cj.pid, r.data.category, c); if (np) { await saveProduct({ ...np, createdAt: r.data.createdAt || np.createdAt }); ok++; } } catch (e) { return json({ success: false, ok, error: String(e) }); } await sleep(400); } return json({ success: true, ok, left: (data || []).length - ok }); }
    if (b.op === "reprice_local" && opsOk) return json(await repriceLocal(Math.min(400, Number(b.limit) || 200)));
    if (b.op === "cj_raw" && opsOk) return json(await cj(b.path, b.body, b.query));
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
