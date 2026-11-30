// Écrans clients moins fréquents de Sounsouni, chargés après l'ouverture. Généré par tools/split-plus.mjs.
window.__lzPlus = window.__lzPlus || {};
__lzPlus.renderExternalParcelFormSection = function renderExternalParcelFormSection() {
  var approvedRelais = state.accounts.filter(function(a) { return a.relaisApplicationStatus === "approved"; });
  var html = '<div class="glass-card" style="padding:14px;margin-bottom:16px;">';
  if (!state.adminExternalParcelForm) {
    html += '<button class="btn-primary" style="width:100%;" data-action="open-admin-parcel-form"><i class="fa-solid fa-plus"></i> ' + (state.adminExternalParcelEditId ? "Continuer la modification" : "Créer un colis externe") + '</button>';
    html += '</div>';
    return html;
  }
  var d = state.externalParcelDraft || { trackingNumber: "", platform: "Alibaba", recipientName: "", recipientPhone: "", description: "", relaisShopId: "" };
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:10px;">' + (state.adminExternalParcelEditId ? "Modifier le colis" : "Nouveau colis externe") + '</div>';
  html += '<label class="field-label" style="margin-top:0;">Numéro de suivi</label>';
  html += '<div style="display:flex;gap:8px;">';
  html += '<input class="input" id="admin-parcel-tracking-input" value="' + esc(d.trackingNumber) + '" placeholder="Ex : LP123456789CN" data-bind="externalParcelDraft.trackingNumber" style="flex:1;" />';
  html += '<button class="btn-secondary" style="flex:0;padding:8px 12px;" data-action="open-scanner" data-target="admin-parcel-tracking-input"><i class="fa-solid fa-qrcode"></i></button>';
  html += '</div>';
  html += '<label class="field-label">Plateforme d\'origine</label>';
  html += '<div style="display:flex;gap:6px;flex-wrap:wrap;">';
  ["Alibaba", "Amazon", "Autre"].forEach(function(pf) {
    html += '<button class="chip ' + (d.platform === pf ? 'active' : '') + '" data-action="set-parcel-platform" data-value="' + pf + '">' + pf + '</button>';
  });
  html += '</div>';
  html += '<label class="field-label">Point de Retrait de destination</label>';
  html += '<select class="input" data-bind="externalParcelDraft.relaisShopId">';
  html += '<option value="">Choisir…</option>';
  approvedRelais.forEach(function(r) {
    html += '<option value="' + r.id + '" ' + (d.relaisShopId === r.id ? 'selected' : '') + '>' + esc(r.shopName || r.name) + '</option>';
  });
  html += '</select>';
  if (approvedRelais.length === 0) html += '<div style="font-size:10.5px;color:var(--danger);margin-top:4px;">Aucun Point de Retrait approuvé pour l\'instant.</div>';
  html += '<label class="field-label">Nom du destinataire</label>';
  html += '<input class="input" value="' + esc(d.recipientName) + '" placeholder="Ex : Aïcha Coulibaly" data-bind="externalParcelDraft.recipientName" />';
  html += '<label class="field-label">Téléphone du destinataire</label>';
  html += '<input class="input" value="' + esc(d.recipientPhone) + '" placeholder="Ex : 70000000" data-bind="externalParcelDraft.recipientPhone" />';
  html += '<label class="field-label">Description (optionnel)</label>';
  html += '<input class="input" value="' + esc(d.description || '') + '" placeholder="Ex : Vêtements" data-bind="externalParcelDraft.description" />';
  html += '<button class="btn-primary" style="margin-top:14px;" data-action="submit-admin-external-parcel">' + (state.adminExternalParcelEditId ? "Enregistrer les modifications" : "Créer le colis") + '</button>';
  html += '<button class="link-btn" style="margin-top:8px;width:100%;text-align:center;" data-action="cancel-admin-parcel-form">' + t("cancel_generic") + '</button>';
  html += '</div>';
  return html;
};
__lzPlus.renderExternalParcelCard = function renderExternalParcelCard(p) {
  var html = '<div class="glass-card" style="padding:12px;margin-bottom:10px;">';
  html += '<div style="display:flex;justify-content:space-between;font-weight:800;font-size:12.5px;"><span>' + esc(p.trackingNumber) + '</span><span class="status-pill">' + esc(transitStatusLabel(p)) + '</span></div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-top:2px;">' + esc(p.transitaireId ? 'Transitaire ' + (p.transitaireName || '') : p.platform) + ' · ' + esc(p.recipientName) + ' · ' + esc(p.recipientPhone) + '</div>';
  var commissionAmt = getParcelCommissionAmount(p.platform);
  if (commissionAmt) {
    html += '<div style="font-size:11.5px;font-weight:700;color:#2e9e4f;margin-top:4px;"><i class="fa-solid fa-sack-dollar"></i> ' + esc(p.platform) + ' — ' + t("ext_you_earn") + ' ' + money(commissionAmt) + ' ' + t("ext_on_parcel") + '</div>';
  }
  if (p.transitaireId && parcelToCollectXof(p) && p.status !== "Retiré") html += '<div style="font-size:12px;font-weight:800;color:var(--accent);margin-top:4px;"><i class="fa-solid fa-money-bill"></i> À encaisser au retrait : ' + money(parcelToCollectXof(p)) + '</div>';
  if (p.status === "Pris en charge par le livreur") {
    html += '<div style="font-size:10.5px;color:var(--text-dim);margin-top:4px;">' + t("ext_delivery_person") + ' : ' + esc(p.livreurName || '') + '</div>';
    html += '<div style="display:flex;gap:8px;margin-top:8px;">';
    html += '<input class="input" id="ext-parcel-depot-input-' + p.id + '" placeholder="0000" maxlength="4" style="flex:1;text-align:center;letter-spacing:4px;" />';
    html += '<button class="btn-secondary" style="flex:0;padding:8px 10px;" data-action="open-scanner" data-target="ext-parcel-depot-input-' + p.id + '" data-confirm-action="confirm-external-parcel-depot" data-confirm-value="' + p.id + '"><i class="fa-solid fa-qrcode"></i></button>';
    html += '<button class="btn-primary" style="flex:0;padding:8px 14px;font-size:12px;" data-action="confirm-external-parcel-depot" data-value="' + p.id + '">' + t("livreur_validate") + '</button>';
    html += '</div>';
  } else if (p.status === "Reçu au point de retrait") {
    html += '<button class="btn-secondary" style="width:100%;margin-top:8px;font-size:12px;padding:6px;" data-action="mark-parcel-available" data-value="' + p.id + '">' + t("ext_mark_available") + '</button>';
  } else if (p.status === "Disponible pour retrait") {
    html += '<div style="display:flex;gap:8px;margin-top:8px;">';
    html += '<input class="input" id="parcel-retrait-input-' + p.id + '" placeholder="0000" maxlength="4" style="flex:1;text-align:center;letter-spacing:4px;" />';
    html += '<button class="btn-secondary" style="flex:0;padding:8px 10px;" data-action="open-scanner" data-target="parcel-retrait-input-' + p.id + '" data-confirm-action="confirm-external-parcel-retrieval" data-confirm-value="' + p.id + '"><i class="fa-solid fa-qrcode"></i></button>';
    html += '<button class="btn-primary" style="flex:0;padding:8px 14px;font-size:12px;" data-action="confirm-external-parcel-retrieval" data-value="' + p.id + '">' + t("livreur_validate") + '</button>';
    html += '</div>';
  }
  if (p.lastRecipientMessage) {
    html += '<div style="font-size:10.5px;color:var(--text-dim);background:var(--bg-body);border-radius:8px;padding:8px;margin-top:8px;"><i class="fa-solid fa-message"></i> ' + t("ext_message_to_recipient") + ' : « ' + esc(p.lastRecipientMessage) + ' »</div>';
  }
  html += '</div>';
  return html;
};
__lzPlus.renderExternalParcelsScreen = function renderExternalParcelsScreen() {
  var shopId = state.profile.id;
  var myParcels = state.externalParcels.filter(function(p) { return p.relaisShopId === shopId; });
  var pending = myParcels.filter(function(p) { return p.status !== "Retiré" && p.status !== "Retour à l'expéditeur" && p.status !== "Annulé"; });
  var done = myParcels.filter(function(p) { return p.status === "Retiré" || p.status === "Retour à l'expéditeur"; });

  var html = '<button class="link-btn" style="margin-bottom:14px;" data-action="close-external-parcels"><i class="fa-solid fa-arrow-left"></i> ' + t("ext_back") + '</button>';
  html += '<div class="section-title" style="margin-bottom:14px;">' + t("ext_title") + '</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:14px;">' + t("ext_explainer") + '</div>';

  if (pending.length === 0 && done.length === 0) {
    html += '<div class="empty-state"><i class="fa-solid fa-box-open"></i><div class="title">' + t("ext_none") + '</div></div>';
    return html;
  }

  if (pending.length > 0) {
    html += '<div style="font-weight:800;font-size:13px;margin-bottom:8px;">' + t("ext_ongoing") + ' (' + pending.length + ')</div>';
    for (var i = 0; i < pending.length; i++) {
      html += renderExternalParcelCard(pending[i]);
    }
  }
  if (done.length > 0) {
    html += '<div style="font-weight:800;font-size:13px;margin:16px 0 8px;">' + t("ext_done") + ' (' + done.length + ')</div>';
    for (var j = 0; j < done.length; j++) {
      html += renderExternalParcelCard(done[j]);
    }
  }
  return html;
};
__lzPlus.renderLessonsProgramme = function renderLessonsProgramme(p, paid) {
  var L = p.lessonsInfo || [], pr = lessonProgress(p.id), own = state.profile && p.sellerId === state.profile.id;
  var seen = L.filter(function(x, i) { return pr[i]; }).length, tot = L.reduce(function(a, x) { return a + (Number(x.dur) || 0); }, 0);
  var h = '<div class="glass-card" style="padding:12px;margin:10px 0;">';
  h += '<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;"><i class="fa-solid fa-chalkboard-user" style="color:var(--accent);"></i><b style="flex:1;font-size:14px;">' + lt("programme") + '</b><span style="font-size:11.5px;color:var(--text-dim);">' + L.length + ' ' + lt("lessons") + (tot ? ' · ' + Math.round(tot / 60) + ' min' : '') + '</span></div>';
  if (paid && L.length) h += '<div style="height:6px;border-radius:3px;background:var(--bg-body);overflow:hidden;margin-bottom:4px;"><div style="height:100%;width:' + Math.round(seen * 100 / L.length) + '%;background:var(--success);"></div></div><div style="font-size:11px;color:var(--text-dim);margin-bottom:8px;">' + seen + '/' + L.length + ' ' + lt("done") + '</div>';
  L.forEach(function(l, i) {
    var open = l.free || paid || own;
    h += '<button type="button" ' + (open ? 'data-action="lesson-play" data-value="' + p.id + '" data-idx="' + i + '"' + (paid ? ' data-order="' + paid.id + '"' : '') : 'disabled') + ' style="display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:9px 4px;border:0;border-top:1px solid var(--border-color);background:none;color:inherit;cursor:' + (open ? 'pointer' : 'default') + ';">';
    h += '<span style="flex:none;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;background:' + (pr[i] ? 'var(--success)' : 'var(--bg-body)') + ';color:' + (pr[i] ? '#fff' : 'inherit') + ';">' + (pr[i] ? '<i class="fa-solid fa-check"></i>' : (i + 1)) + '</span>';
    h += '<span style="flex:1;min-width:0;"><span style="display:block;font-size:13px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(l.t) + '</span><span style="font-size:11px;color:var(--text-dim);">' + (l.v ? '<i class="fa-solid fa-video"></i> ' + (fmtDur(l.dur) || lt("video")) : '') + (l.pdf ? ' · <i class="fa-solid fa-file-pdf"></i> PDF' : '') + '</span></span>';
    h += l.free && !paid ? '<span style="flex:none;font-size:10.5px;font-weight:800;color:#fff;background:var(--success);padding:3px 8px;border-radius:999px;">' + lt("free_badge") + '</span>' : (open ? '<i class="fa-solid fa-circle-play" style="color:var(--accent);font-size:20px;"></i>' : '<i class="fa-solid fa-lock" style="color:var(--text-dim);"></i>');
    h += '</button>';
  });
  h += '</div>';
  return h;
};
__lzPlus.renderBuyerBookings = function renderBuyerBookings() {
  if (!state.profile) return "";
  var mine = (state.bookings || []).filter(function(b) { return b && b.buyerId === state.profile.id && b.status !== "Terminée"; });
  if (!mine.length) return "";
  mine.sort(function(a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
  var canPay = ligdicashEnabled("Mali");
  var html = '<div class="section-title" style="font-size:14px;margin:4px 0 8px;"><i class="fa-solid fa-calendar-check"></i> ' + t("bk_my_title") + '</div>';
  for (var i = 0; i < mine.length; i++) {
    var b = mine[i];
    var sp = findProductById(b.productId);
    var price = sp && sp.price != null ? sp.price : b.price;
    html += '<div class="card-row" style="flex-direction:column;align-items:stretch;">';
    html += '<div style="display:flex;justify-content:space-between;gap:8px;font-size:12.5px;margin-bottom:6px;"><span style="font-weight:700;min-width:0;word-break:break-word;">' + esc(b.productName || "") + '</span><span class="status-pill" style="flex-shrink:0;"><i class="fa-solid ' + (BOOKING_STATUS_ICONS[b.status] || 'fa-circle') + '"></i> ' + translateStatus(b.status) + '</span></div>';
    html += '<div style="font-size:12px;color:var(--text-dim);">' + esc(b.sellerName || "") + ' · <b style="color:var(--text-primary);">' + money(price) + '</b></div>';
    if (b.paymentStatus === "paid") {
      html += '<div style="margin-top:8px;font-size:11.5px;color:var(--success);"><i class="fa-solid fa-circle-check"></i> ' + t("bk_paid") + '</div>';
    } else if (b.status === "Confirmée" && canPay) {
      html += '<div style="margin-top:8px;font-size:11.5px;line-height:1.45;">' + t("bk_confirmed_pay") + '</div>';
      html += '<button class="btn-primary" style="width:100%;margin-top:8px;padding:10px 8px;font-size:13px;" data-action="pay-booking" data-value="' + esc(b.id) + '"><i class="fa-solid fa-mobile-screen"></i> ' + t("bk_pay_btn") + ' — ' + money(price) + '</button>';
    } else if (b.status === "Nouvelle" || b.status === "Contactée") {
      html += '<div style="margin-top:8px;font-size:11.5px;color:var(--text-dim);"><i class="fa-solid fa-hourglass-half"></i> ' + t("bk_waiting_seller") + '</div>';
    }
    html += '</div>';
  }
  return html;
};
__lzPlus.renderInternationalCheckout = function renderInternationalCheckout() {
  var items = checkoutItems();
  var subtotalInr = checkoutSubtotal();
  var availableModes = checkoutAvailableShippingModes();
  if (!state.checkoutForm.internationalShippingMode || availableModes.indexOf(state.checkoutForm.internationalShippingMode) === -1) {
    state.checkoutForm.internationalShippingMode = availableModes[0] || "maritime";
  }
  var mode = state.checkoutForm.internationalShippingMode;
  var wv = checkoutInternationalWeightVolume();
  var billableKg = checkoutInternationalBillableWeight();
  var shippingCostInr = computeInternationalShippingCostInr(mode);
  var totalInr = subtotalInr + shippingCostInr;
  var rate = getInrToXofRate();
  var totalXof = Math.round(totalInr * rate);

  var html = '<button class="link-btn" style="margin-bottom:14px" data-action="checkout-back"><i class="fa-solid fa-arrow-left"></i> ' + t(state.quickBuyItem ? "checkout_back_product" : "checkout_back_cart") + '</button>';
  html += '<div class="section-title" style="margin-bottom:4px;"><i class="fa-solid fa-earth-asia"></i> ' + t("intlco_title") + '</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:16px;">' + t("intlco_explainer") + '</div>';

  for (var i = 0; i < items.length; i++) {
    var it = items[i];
    html += '<div style="display:flex;justify-content:space-between;font-size:12.5px;padding:4px 0;"><span>' + it.qty + '× ' + esc(orderItemName(it)) + itemVariant(it) + '</span><span style="flex-shrink:0;">' + money(Math.round(getTieredTotal(it, it.qty) * getInrToXofRate())) + '</span></div>';
  }
  html += '<div class="divider-dashed"></div>';

  if (!availableModes.length) {
    html += '<div style="font-size:12.5px;background:rgba(255,170,0,0.12);border-radius:10px;padding:10px 12px;margin-bottom:14px;">' + t("intlco_no_mode") + '</div>';
    html += '<a class="btn-secondary" style="display:block;text-align:center;" href="https://wa.me/22393010123">' + t("intlco_contact_us") + '</a>';
    return html;
  }
  var bdAir = availableModes.indexOf("aerien") !== -1 ? computeAirShippingBreakdown() : null;
  var bdSea = availableModes.indexOf("maritime") !== -1 ? computeSeaShippingBreakdown() : null;
  var bd = mode === "maritime" ? bdSea : bdAir;
  var line = function(label, val, strong) { return '<div style="display:flex;justify-content:space-between;gap:8px;font-size:' + (strong ? '16px;font-weight:800;color:var(--accent)' : '13px;color:var(--text-secondary)') + ';margin-bottom:5px;"><span style="min-width:0;">' + label + '</span><span style="flex-shrink:0;">' + Number(val).toLocaleString("fr-FR") + ' FCFA</span></div>'; };
  // Choix du transport : le client voit les deux prix et choisit lui-même.
  if (bdAir && bdSea) {
    html += '<div style="font-size:12.5px;font-weight:700;margin-bottom:6px;">' + t("intlco_choose_mode") + '</div>';
    html += '<div style="display:flex;gap:8px;margin-bottom:14px;">';
    [["aerien", bdAir, "fa-plane", t("intlco_mode_air"), bdAir.cfg.delayText || "6 à 12 jours"], ["maritime", bdSea, "fa-ship", t("intlco_mode_sea"), bdSea.cfg.seaDelayText || "6 à 10 semaines"]].forEach(function(o) {
      var on = mode === o[0];
      html += '<button data-action="set-international-shipping-mode" data-value="' + o[0] + '" style="flex:1 1 0;min-width:0;text-align:left;padding:10px;border-radius:12px;cursor:pointer;background:' + (on ? 'rgba(46,204,113,0.10)' : 'var(--bg-body)') + ';border:2px solid ' + (on ? 'var(--accent)' : 'var(--border-color)') + ';color:var(--text-primary);">';
      html += '<div style="font-weight:800;font-size:13px;"><i class="fa-solid ' + o[2] + '"></i> ' + o[3] + (on ? ' <i class="fa-solid fa-circle-check" style="color:var(--accent);"></i>' : '') + '</div>';
      html += '<div style="font-size:11px;color:var(--text-dim);margin:2px 0 4px;">' + esc(o[4]) + '</div>';
      html += '<div style="font-weight:800;font-size:13.5px;">' + Number(o[1].totalXof).toLocaleString("fr-FR") + ' F</div>';
      html += '</button>';
    });
    html += '</div>';
    // Explication en rouge quand le bateau revient plus cher que l'avion à
    // cause de son minimum (petite commande) — pour que le client comprenne.
    var seaMinM3 = Number(bdSea.cfg.seaMinM3) || 0;
    if (bdSea.totalXof > bdAir.totalXof && seaMinM3 > 0 && bdSea.realM3 < seaMinM3 && (bdSea.realKg / (Number(bdSea.cfg.seaKgPerM3) || 1000)) < seaMinM3) {
      html += '<div style="font-size:12px;line-height:1.5;color:var(--danger,#d93025);background:rgba(217,48,37,0.08);border:1px solid rgba(217,48,37,0.35);border-radius:10px;padding:9px 11px;margin:-6px 0 14px;">';
      html += '<i class="fa-solid fa-circle-exclamation"></i> <strong>' + t("intlco_sea_dearer_title") + '</strong><br>' + t("intlco_sea_dearer_text").replace("{min}", String(seaMinM3).replace(".", ",")).replace("{cartons}", String(Math.max(1, Math.round(seaMinM3 * 16))));
      html += '</div>';
    }
  }
  // Détail simple du transport choisi : articles, livraison, douane.
  // Le détail interne (taxe indienne, frais Sounsouni, colis) reste pour
  // l'administration, enregistré dans la commande.
  if (mode === "maritime") {
    html += '<div style="font-size:12px;color:var(--text-dim);margin-bottom:10px;line-height:1.5;"><i class="fa-solid fa-ship"></i> ' + t("intlco_by_sea") + '<br><i class="fa-solid fa-clock"></i> ' + t("intlco_delay") + ' : <strong>' + esc(bd.cfg.seaDelayText || "6 à 10 semaines") + '</strong><br><i class="fa-solid fa-cube"></i> ' + t("intlco_volume_billed") + ' : <strong>' + String(bd.billableM3).replace(".", ",") + ' m³</strong>' + (bd.billableM3 > bd.realM3 + 0.005 && bd.billableM3 <= (Number(bd.cfg.seaMinM3) || 0) + 1e-9 ? ' (' + t("intlco_sea_min") + ')' : '') + '</div>';
  } else {
    html += '<div style="font-size:12px;color:var(--text-dim);margin-bottom:10px;line-height:1.5;"><i class="fa-solid fa-plane"></i> ' + t("intlco_by_air") + '<br><i class="fa-solid fa-clock"></i> ' + t("intlco_delay") + ' : <strong>' + esc(bd.cfg.delayText || "6 à 12 jours") + '</strong><br><i class="fa-solid fa-weight-hanging"></i> ' + t("intlco_weight_billed") + ' : <strong>' + String(bd.billableKg).replace(".", ",") + ' kg</strong></div>';
  }
  // Prix d'achat seul sur la ligne « Articles » (le plus bas possible) ;
  // transport, douane, TVA et livraison à domicile regroupés sur une ligne.
  html += line(t("intlco_goods"), bd.goodsXof);
  html += line(t("intlco_delivery_line"), bd.transportXof + bd.marginXof + bd.customsXof + bd.homeXof);
  html += '<div class="divider-dashed"></div>';
  html += line(t("orders_total"), bd.totalXof, true);
  html += '<div style="font-size:11px;color:var(--text-dim);margin-bottom:14px;line-height:1.5;"><i class="fa-solid fa-circle-check" style="color:var(--success,#2a9d5c);"></i> ' + t("intlco_all_included") + '</div>';
  if (ligdicashEnabled("Mali")) html += '<div style="font-size:11.5px;margin-bottom:14px;padding:8px 10px;border-radius:10px;background:var(--bg-body);"><i class="fa-solid fa-mobile-screen"></i> ' + t("ligdi_option") + ' — <i class="fa-solid fa-lock"></i> ' + t("ligdi_secured") + '</div>';
  // Adresse de livraison à Bamako
  var fA = state.checkoutForm;
  html += '<div style="font-weight:700;font-size:13px;margin-bottom:2px;"><i class="fa-solid fa-house"></i> ' + t("intlco_home_title") + '</div>';
  html += '<div style="font-size:11px;color:var(--text-dim);margin-bottom:4px;">' + t("intlco_home_hint") + '</div>';
  html += '<label class="field-label">' + t("shop_customize_commune") + ' *</label>';
  html += '<select class="input" data-bind="checkoutForm.expressCommune" data-action-change="express-commune-changed">' + communeSelectOptionsHtml(fA.expressCommune, fA.expressCommuneProche, "Choisir\u2026") + '</select>';
  html += '<label class="field-label">' + t("shop_customize_quartier") + ' *</label>';
  html += renderQuartierFieldWithToggle(fA.expressCommune, fA.expressCommuneProche, fA.expressQuartier, "checkoutForm.expressQuartier", "express", "Choisir\u2026");
  html += '<label class="field-label">' + t("addr_landmark_known") + ' *</label>';
  html += '<input class="input" placeholder="' + t("repere_placeholder") + '" value="' + esc(fA.repere || '') + '" data-bind="checkoutForm.repere" />';
  html += '<label class="field-label">' + t("co_alt_phone") + '</label>';
  html += '<input class="input" placeholder="Ex : 70 00 00 00" value="' + esc(fA.contactPhone != null ? fA.contactPhone : (state.profile && state.profile.phone || '')) + '" data-bind="checkoutForm.contactPhone" />';

  html += '<label class="field-label">' + t("co_special_instructions") + '</label>';
  html += '<textarea class="input" rows="2" placeholder="' + t("co_special_placeholder") + '" data-bind="checkoutForm.specialInstructions">' + esc(state.checkoutForm.specialInstructions || '') + '</textarea>';

  html += '<button class="btn-primary" style="margin-top:16px;" data-action="place-international-order">' + t("intlco_confirm") + ' <i class="fa-solid fa-arrow-right"></i></button>';
  return html;
};
__lzPlus.renderAffiliateProgramModal = function renderAffiliateProgramModal() {
  var stats = getAffiliateStats();
  var link = PUBLIC_SITE_URL + '/?ref=' + stats.code;
  var html = '<div class="modal-overlay" id="affiliate-overlay" data-action="close-affiliate-program">';
  html += '<div class="modal-sheet">';
  html += '<button class="modal-close" data-action="close-affiliate-program"><i class="fa-solid fa-xmark"></i></button>';
  html += '<div class="section-title" style="margin-bottom:6px;"><i class="fa-solid fa-hand-holding-dollar"></i> ' + t("aff_title") + '</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:16px;">' + t("aff_explainer") + ' ' + (stats.commissionRate * 100).toFixed(1) + '% ' + t("aff_of_order") + '</div>';

  html += '<div class="referral-link-box" data-action="copy-referral-link" style="cursor:pointer;"><input class="input" readonly value="' + esc(link) + '" data-real-link="' + esc(link) + '" style="pointer-events:none;" /></div>';
  html += '<div style="display:flex;justify-content:center;margin:14px 0;">';
  html += '<div class="qr-code-slot" data-qr-value="' + esc(link) + '" style="width:170px;height:170px;background:var(--bg-body);border-radius:14px;padding:10px;"></div>';
  html += '</div>';
  html += '<div style="display:flex;gap:8px;margin-top:10px;">';
  html += '<button class="btn-secondary" style="flex:1;" data-action="copy-referral"><i class="fa-solid fa-copy"></i> ' + t("aff_copy_link") + '</button>';
  html += '<button class="btn-primary" style="flex:1;" data-action="share-referral"><i class="fa-solid fa-share-nodes"></i> ' + t("aff_share") + '</button>';
  html += '</div>';

  html += '<div class="stats-row" style="margin-top:18px;">';
  html += '<div class="stat-card"><div class="stat-value">' + stats.referrals + '</div><div class="stat-label">' + t("aff_referrals") + '</div></div>';
  html += '<div class="stat-card"><div class="stat-value">' + money(stats.balance) + '</div><div class="stat-label">' + t("aff_total_earnings") + '</div></div>';
  html += '</div>';

  html += '<div class="section-title" style="margin-top:18px;margin-bottom:10px;font-size:14px;">' + t("aff_history") + '</div>';
  if (!stats.earnings || stats.earnings.length === 0) {
    html += '<div class="empty-state"><i class="fa-solid fa-hand-holding-dollar"></i><div class="title">' + t("aff_none") + '</div>' + t("aff_none_hint") + '</div>';
  } else {
    var sortedEarnings = stats.earnings.slice().reverse();
    for (var i = 0; i < sortedEarnings.length; i++) {
      var e = sortedEarnings[i];
      var dateStr = new Date(e.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" });
      html += '<div style="display:flex;justify-content:space-between;font-size:12.5px;padding:8px 0;border-bottom:1px solid var(--border-color);">';
      html += '<span style="color:var(--text-dim);">' + t("aff_order_label") + ' #' + e.orderId.slice(-5).toUpperCase() + ' · ' + esc(dateStr) + '</span>';
      html += '<span style="font-weight:700;color:var(--accent);">+' + money(e.amount) + '</span>';
      html += '</div>';
    }
  }
  html += '</div></div>';
  return html;
};
__lzPlus.renderForgotPasswordModal = function renderForgotPasswordModal() {
  var isFreshOpen = !forgotPasswordWasOpen;
  forgotPasswordWasOpen = true;
  var html = '<div class="modal-overlay ' + (isFreshOpen ? '' : 'no-anim') + '" id="forgot-password-overlay" data-action="close-forgot-password">';
  html += '<div class="modal-sheet ' + (isFreshOpen ? '' : 'no-anim') + '">';
  html += '<button class="modal-close" data-action="close-forgot-password"><i class="fa-solid fa-xmark"></i></button>';
  html += '<div class="section-title" style="margin-bottom:6px;"><i class="fa-solid fa-key"></i> ' + t("fp_title") + '</div>';
  if (!state.forgotPasswordLostCode) {
    var fd = state.forgotPasswordDraft;
    var countryOptions = '';
    for (var k = 0; k < COUNTRY_CODES.length; k++) {
      var c = COUNTRY_CODES[k];
      countryOptions += '<option value="' + c.code + '" ' + (fd.countryCode === c.code ? 'selected' : '') + '>' + c.label + '</option>';
    }
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:16px;">' + t("fp_explainer") + '</div>';
    html += '<label class="field-label" style="margin-top:0;">' + t("full_name") + '</label>';
    html += '<input class="input" id="fp-name" placeholder="' + t("name_placeholder_generic") + '" value="' + esc(fd.name) + '" data-bind="forgotPasswordDraft.name" />';
    html += '<label class="field-label">' + t("phone") + '</label>';
    html += '<div class="phone-group">';
    html += '<select class="input" id="fp-country" data-bind="forgotPasswordDraft.countryCode" style="width:100px;flex-shrink:0;">' + countryOptions + '</select>';
    html += '<input class="input" id="fp-phone" placeholder="' + t("phone_placeholder_generic") + '" value="' + esc(fd.phone) + '" data-bind="forgotPasswordDraft.phone" />';
    html += '</div>';
    html += '<label class="field-label">' + t("fp_birthdate") + '</label>';
    html += '<input class="input" id="fp-birthdate" type="date" value="' + esc(fd.birthDate) + '" data-bind="forgotPasswordDraft.birthDate" />';
    html += '<label class="field-label">' + t("fp_secret_code") + '</label>';
    html += '<input class="input" id="fp-code" placeholder="' + t("secret_code_placeholder") + '" value="' + esc(fd.recoveryCode) + '" data-bind="forgotPasswordDraft.recoveryCode" />';
    html += '<button class="btn-primary" style="margin-top:18px;width:100%;" data-action="submit-forgot-password">' + t("fp_recover") + '</button>';
    html += '<button class="link-btn" style="width:100%;text-align:center;margin-top:12px;" data-action="toggle-lost-code"><i class="fa-solid fa-triangle-exclamation"></i> ' + t("fp_lost_code") + '</button>';
  } else {
    var ld = state.lostCodeDraft;
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:16px;">' + t("fp_lost_explainer") + '</div>';
    html += '<label class="field-label" style="margin-top:0;">' + t("full_name") + '</label>';
    html += '<input class="input" id="lc-name" placeholder="' + t("name_placeholder_generic") + '" value="' + esc(ld.name) + '" data-bind="lostCodeDraft.name" />';
    html += '<label class="field-label">' + t("pw_gate_email_label") + '</label>';
    html += '<input class="input" id="lc-email" type="text" inputmode="email" autocomplete="email" placeholder="exemple@email.com" value="' + esc(ld.email) + '" data-bind="lostCodeDraft.email" />';
    html += '<label class="field-label">' + t("fp_birthdate") + '</label>';
    html += '<input class="input" id="lc-birthdate" type="date" value="' + esc(ld.birthDate) + '" data-bind="lostCodeDraft.birthDate" />';
    html += '<button class="btn-primary" style="margin-top:18px;width:100%;" data-action="submit-lost-code-request">' + t("fp_send_to_admin") + '</button>';
    html += '<button class="link-btn" style="width:100%;text-align:center;margin-top:12px;" data-action="toggle-lost-code"><i class="fa-solid fa-arrow-left"></i> ' + t("fp_found_code") + '</button>';
  }
  html += '</div></div>';
  return html;
};
__lzPlus.renderAppDownloadContactModal = function renderAppDownloadContactModal() {
  var isNativeApp = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) || /SounsouniDesktop/.test(navigator.userAgent);
  var html = '<div class="modal-overlay" data-action="close-app-download-contact">';
  html += '<div class="modal-sheet">';

  if (state.showInstallGuide) {
    // Étape intermédiaire avant le vrai téléchargement — on rassure la
    // personne d'abord, elle peut fermer directement si elle est pressée
    // et connaît déjà la manipulation.
    html += '<div class="section-title" style="margin-bottom:6px;"><i class="fa-brands fa-android" style="color:#3ddc84;"></i> Avant d\'installer</div>';
    html += '<div style="font-size:12px;color:var(--text-dim);margin-bottom:16px;"><i class="fa-solid fa-shield-halved"></i> C\'est normal et sans danger — votre téléphone affiche ce message pour toute application qui n\'arrive pas du Play Store, même les plus sûres.</div>';
    var installSteps = [
      { text: "Une fois le fichier téléchargé, appuyez dessus pour l\'ouvrir." },
      { text: "Un message apparaît : \"Installation bloquée\" ou \"Source inconnue\". Appuyez sur <b>Paramètres</b>." },
      { text: "Activez l\'interrupteur <b>\"Autoriser depuis cette source\"</b> (uniquement pour cette fois, pour votre navigateur)." },
      { text: "Revenez en arrière et appuyez de nouveau sur <b>Installer</b> — ça se termine normalement." }
    ];
    for (var isi = 0; isi < installSteps.length; isi++) {
      html += '<div style="display:flex;gap:10px;align-items:flex-start;margin-bottom:14px;">';
      html += '<div style="flex-shrink:0;width:26px;height:26px;border-radius:50%;background:var(--accent-glow);color:var(--accent);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:12px;">' + (isi + 1) + '</div>';
      html += '<div style="font-size:13px;line-height:1.5;padding-top:3px;">' + installSteps[isi].text + '</div>';
      html += '</div>';
    }
    html += '<button class="btn-primary" style="width:100%;margin-top:6px;" data-action="close-install-guide-and-download"><i class="fa-solid fa-download"></i> J\'ai compris, télécharger</button>';
    html += '<button class="link-btn" style="width:100%;text-align:center;margin-top:10px;font-size:12.5px;" data-action="close-install-guide-and-download">Je suis pressé(e), continuer directement</button>';
    html += '</div></div>';
    return html;
  }

  html += '<div class="section-title" style="margin-bottom:14px;"><i class="fa-solid fa-circle-info"></i> Informations</div>';

  if (!isNativeApp) {
    html += '<div style="margin-bottom:20px;">';
    html += '<div style="font-weight:700;font-size:14px;margin-bottom:8px;"><i class="fa-brands fa-android" style="color:#3ddc84;"></i> Télécharger l\'application</div>';
    html += '<div style="font-size:12.5px;color:var(--text-dim);margin-bottom:10px;">Installez l\'app Android pour une meilleure expérience — plus rapide, notifications, et fonctionne même hors ligne.</div>';
    html += '<button class="btn-primary" style="width:100%;" data-action="show-install-guide"><i class="fa-solid fa-download"></i> Télécharger l\'app Android</button>';
    if (!/SounsouniDesktop/.test(navigator.userAgent)) html += '<a class="btn-secondary" style="width:100%;display:flex;align-items:center;justify-content:center;gap:8px;margin-top:10px;text-decoration:none;" href="https://github.com/groupeemperiorsarl-stack/Sounsouni.github.io/releases/latest/download/Sounsouni-Setup.exe"><i class="fa-brands fa-windows"></i> ' + t("gx_desktop") + '</a>';
    html += '<div style="display:flex;align-items:center;gap:6px;margin-top:10px;font-size:12px;color:var(--text-dim);"><i class="fa-brands fa-apple"></i> iOS — bientôt disponible</div>';
    html += '</div>';
    html += '<div style="border-top:1px solid var(--border-color);margin-bottom:16px;"></div>';
  }

  html += '<div>';
  html += '<div style="font-weight:700;font-size:14px;margin-bottom:10px;"><i class="fa-solid fa-headset"></i> Contactez-nous</div>';
  html += '<div style="display:flex;align-items:flex-start;gap:10px;margin-bottom:12px;"><i class="fa-solid fa-location-dot" style="color:var(--accent);width:18px;margin-top:2px;"></i><div style="font-size:13px;">Bamako, Soterco en face de Bougouba<br>Immeuble MH Logistique</div></div>';
  html += '<a href="https://wa.me/22393010123" target="_blank" style="display:flex;align-items:center;gap:10px;margin-bottom:12px;text-decoration:none;color:inherit;"><i class="fa-brands fa-whatsapp" style="color:#25D366;width:18px;font-size:16px;"></i><div style="font-size:13px;">Cliquez ici pour nous contacter sur <span style="color:#25D366;font-weight:600;">WhatsApp</span></div></a>';
  html += '<a href="mailto:contact@sounsouni.pro" style="display:flex;align-items:center;gap:10px;text-decoration:none;color:inherit;"><i class="fa-solid fa-envelope" style="color:var(--accent);width:18px;"></i><div style="font-size:13px;">contact@sounsouni.pro</div></a>';
  html += '</div>';

  html += '<button class="btn-secondary" style="width:100%;margin-top:20px;" data-action="close-app-download-contact">Fermer</button>';
  html += '</div></div>';
  return html;
};
__lzPlus.renderUserGuideModal = function renderUserGuideModal() {
  var html = '<div class="modal-overlay" id="user-guide-overlay" data-action="close-user-guide">';
  html += '<div class="modal-sheet">';
  html += '<button class="modal-close" data-action="close-user-guide"><i class="fa-solid fa-xmark"></i></button>';
  html += '<div class="section-title" style="margin-bottom:6px;"><i class="fa-solid fa-book-open"></i> ' + t("guide_modal_title") + '</div>';
  html += '<div style="font-size:12px;color:var(--text-dim);margin-bottom:14px;">' + t("guide_modal_subtitle") + '</div>';
  html += '<div style="display:flex;gap:8px;margin-bottom:14px;">';
  html += '<div style="position:relative;flex:1;"><i class="fa-solid fa-magnifying-glass" style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--text-dim);font-size:13px;"></i>';
  html += '<input class="input" id="user-guide-search-input" style="padding-left:34px;" placeholder="' + t("guide_search_placeholder") + '" value="' + esc(state.userGuideSearch || "") + '" data-bind="userGuideSearch" data-enter-action="submit-guide-search" /></div>';
  html += '<button class="btn-primary" style="flex:0;padding:0 16px;" data-action="submit-guide-search"><i class="fa-solid fa-magnifying-glass"></i></button>';
  html += '</div>';
  html += '<button class="btn-secondary" style="margin-bottom:16px;" data-action="download-user-guide"><i class="fa-solid fa-download"></i> ' + t("guide_download_button") + '</button>';

  var searchQuery = (state.userGuideSearch || "").trim();
  if (!searchQuery) {
    html += '<div style="font-weight:800;font-size:14px;margin-bottom:8px;"><i class="fa-solid fa-photo-film"></i> ' + t("guide_steps_title") + '</div>';
    html += '<div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px;">';
    var taskKeys = Object.keys(TASK_GUIDES);
    for (var tgi = 0; tgi < taskKeys.length; tgi++) {
      var tg = TASK_GUIDES[taskKeys[tgi]];
      if (tg.spaceOnly) continue; // guides réservés à leur espace (transitaire, Pôle)
      html += '<button class="card-row" style="width:100%;text-align:left;" data-action="guide-replay-tour" data-value="' + taskKeys[tgi] + '"><i class="fa-solid ' + tg.icon + '" style="color:var(--accent);font-size:16px;"></i><div style="flex:1;"><div style="font-weight:700;font-size:12.5px;">' + esc(tg.label) + '</div><div style="font-size:10.5px;color:var(--text-dim);">' + tg.slides.length + ' ' + t("guide_steps_suffix") + '</div></div><i class="fa-solid fa-chevron-right" style="color:var(--text-dim);"></i></button>';
      if (tg.video) html += '<button class="link-btn" style="display:flex;align-items:center;gap:6px;font-size:12px;margin:-2px 0 8px 6px;color:var(--accent);font-weight:700;" data-action="open-guide-video" data-value="' + taskKeys[tgi] + '"><i class="fa-solid fa-circle-play"></i> ' + t("guide_watch_video") + '</button>';
    }
    html += '</div>';
  }
  if (searchQuery) {
    var results = searchUserGuide(searchQuery);
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:10px;">' + results.length + ' résultat(s) pour "' + esc(searchQuery) + '"</div>';
    if (results.length === 0) {
      html += '<div class="empty-state"><i class="fa-solid fa-magnifying-glass"></i><div class="title">' + t("guide_nothing_found") + '</div>' + t("guide_nothing_found_hint") + '</div>';
    }
    for (var ri = 0; ri < results.length; ri++) {
      var r = results[ri];
      var rKey = r.si + "-" + r.qi;
      var rOpen = state.userGuideOpenItem === rKey;
      html += '<div class="card-row" style="flex-direction:column;align-items:stretch;cursor:pointer;margin-bottom:6px;" data-guide-item="' + rKey + '" data-action="toggle-user-guide-item" data-value="' + rKey + '">';
      html += '<div style="display:flex;justify-content:space-between;align-items:center;"><div><span style="font-weight:700;font-size:13px;">' + esc(r.item.q) + '</span><div style="font-size:10px;color:var(--text-dim);margin-top:2px;"><i class="fa-solid ' + r.section.icon + '"></i> ' + esc(r.section.role) + '</div></div><i class="fa-solid ' + (rOpen ? 'fa-chevron-up' : 'fa-chevron-down') + '" style="color:var(--text-dim);font-size:11px;flex-shrink:0;margin-left:8px;"></i></div>';
      if (rOpen) html += '<div style="font-size:12.5px;color:var(--text-secondary);margin-top:8px;line-height:1.5;">' + esc(faqAnswerText(r.item.a)) + '</div>';
      html += '</div>';
    }
    html += '</div></div>';
    return html;
  }

  var USER_GUIDE_SECTIONS = getUserGuideSections();
  for (var si = 0; si < USER_GUIDE_SECTIONS.length; si++) {
    var section = USER_GUIDE_SECTIONS[si];
    html += '<div style="font-weight:800;font-size:14px;margin:16px 0 8px;"><i class="fa-solid ' + section.icon + '"></i> ' + esc(section.role) + '</div>';
    for (var qi = 0; qi < section.items.length; qi++) {
      var itemKey = si + "-" + qi;
      var isOpen = state.userGuideOpenItem === itemKey;
      html += '<div class="card-row" style="flex-direction:column;align-items:stretch;cursor:pointer;margin-bottom:6px;" data-guide-item="' + itemKey + '" data-action="toggle-user-guide-item" data-value="' + itemKey + '">';
      html += '<div style="display:flex;justify-content:space-between;align-items:center;"><span style="font-weight:700;font-size:13px;">' + esc(section.items[qi].q) + '</span><i class="fa-solid ' + (isOpen ? 'fa-chevron-up' : 'fa-chevron-down') + '" style="color:var(--text-dim);font-size:11px;flex-shrink:0;margin-left:8px;"></i></div>';
      if (isOpen) html += '<div style="font-size:12.5px;color:var(--text-secondary);margin-top:8px;line-height:1.5;">' + esc(faqAnswerText(section.items[qi].a)) + '</div>';
      html += '</div>';
    }
  }
  html += '</div></div>';
  return html;
};
__lzPlus.renderTourOverlay = function renderTourOverlay() {
  var tour = state.activeTour;
  var slides = TASK_GUIDES[tour.tourKey] ? TASK_GUIDES[tour.tourKey].slides : (TOUR_CONTENT[tour.tourKey] || []);
  var slide = slides[tour.index];
  if (!slide) return "";
  var isLast = tour.index >= slides.length - 1;
  var isFirst = tour.index === 0;
  var html = '<div class="modal-overlay" style="z-index:9999;">';
  html += '<div class="modal-sheet" style="max-width:340px;margin:auto;border-radius:20px;padding:24px 20px;position:relative;">';
  html += '<button class="modal-close" data-action="tour-close" style="position:absolute;top:14px;right:14px;"><i class="fa-solid fa-xmark"></i></button>';
  if (!tour.single) {
    html += '<div style="display:flex;justify-content:center;gap:6px;margin-bottom:16px;">';
    for (var d = 0; d < slides.length; d++) {
      html += '<div style="width:' + (d === tour.index ? '18px' : '6px') + ';height:6px;border-radius:3px;background:' + (d === tour.index ? 'var(--accent)' : 'var(--border-color)') + ';transition:width .2s;"></div>';
    }
    html += '</div>';
  }
  html += '<div class="tour-mockup" style="width:fit-content;max-width:100%;margin:0 auto 14px;">';
  html += '<img loading="lazy" src="' + slide.img + '" style="display:block;max-width:100%;max-height:50vh;width:auto;height:auto;border-radius:14px;box-shadow:0 4px 18px rgba(0,0,0,.12);" alt="" />';
  if (slide.tapPos) {
    html += '<div class="tour-tap-point" style="top:' + slide.tapPos.top + ';left:' + slide.tapPos.left + ';"><div class="tour-ripple"></div><div class="tour-finger"><i class="fa-solid fa-hand-pointer"></i></div></div>';
  }
  html += '</div>';
  html += '<div style="font-weight:800;font-size:15.5px;margin-bottom:6px;text-align:center;">' + esc(slide.title) + '</div>';
  html += '<div style="font-size:12.5px;color:var(--text-dim);line-height:1.5;margin-bottom:' + (TASK_GUIDES[tour.tourKey] ? '12' : '20') + 'px;text-align:center;">' + esc(slide.text) + '</div>';
  if (TASK_GUIDES[tour.tourKey] && TASK_GUIDES[tour.tourKey].video) {
    html += '<button class="btn-secondary" style="width:100%;margin-bottom:10px;" data-action="open-guide-video" data-value="' + tour.tourKey + '" data-step="' + (tour.index + 1) + '"><i class="fa-solid fa-circle-play"></i> ' + t("guide_step_video") + '</button>';
  }
  if (tour.single) {
    html += '<button class="btn-primary" style="width:100%;" data-action="tour-close">' + t("tour_got_it") + '</button>';
  } else {
    html += '<button class="btn-primary" style="width:100%;margin-bottom:10px;" data-action="tour-next">' + (isLast ? t("tour_finish") : t("tour_next")) + '</button>';
    html += '<div style="display:flex;justify-content:space-between;">';
    html += isFirst ? '<span></span>' : '<button class="link-btn" data-action="tour-prev"><i class="fa-solid fa-arrow-left"></i> ' + t("tour_prev") + '</button>';
    html += '<button class="link-btn" style="color:var(--text-dim);" data-action="tour-close">' + t("tour_close_guide") + '</button>';
    html += '</div>';
  }
  html += '</div></div>';
  return html;
};
__lzPlus.renderWalletModal = function renderWalletModal() {
  var wallet = getWallet(state.profile.phone);
  var html = '<div class="modal-overlay" id="wallet-overlay" data-action="close-wallet">';
  html += '<div class="modal-sheet">';
  html += '<button class="modal-close" data-action="close-wallet"><i class="fa-solid fa-xmark"></i></button>';
  html += '<button class="link-btn wallet-back-btn" style="margin-bottom:10px;" data-action="close-wallet"><i class="fa-solid fa-arrow-left"></i> ' + t("wallet_back") + '</button>';
  html += '<div class="section-title" style="margin-bottom:14px;"><i class="fa-solid fa-wallet"></i> ' + t("wallet_title") + '</div>';
  html += '<div class="glass-card" style="padding:20px;text-align:center;margin-bottom:16px;background:linear-gradient(135deg,var(--primary),var(--accent));">';
  html += '<div style="font-size:12px;color:rgba(255,255,255,0.85);">' + t("wallet_balance") + '</div>';
  html += '<div style="font-size:30px;font-weight:800;color:white;margin-top:4px;">' + money(wallet.balance) + '</div>';
  html += '<div style="font-size:10.5px;color:rgba(255,255,255,0.75);margin-top:6px;">' + t("wallet_balance_hint") + '</div>';
  html += '</div>';
  if (ligdicashEnabled("Mali")) html += '<button class="btn-primary" style="margin-bottom:10px;background:#ff7900;border-color:#ff7900;" data-action="open-wallet-topup"><i class="fa-solid fa-mobile-screen"></i> ' + t("wallet_topup_btn") + '</button>';
  html += '<button class="btn-primary" style="margin-bottom:10px;" data-action="open-wallet-transfer"><i class="fa-solid fa-paper-plane"></i> ' + t("wallet_send_money") + '</button>';
  html += '<button class="btn-secondary" style="margin-bottom:16px;" data-action="open-payment-code"><i class="fa-solid fa-qrcode"></i> Payer en boutique</button>';
  html += '<button class="btn-secondary" style="margin-bottom:16px;" data-action="open-cagnottes-list"><i class="fa-solid fa-hand-holding-heart"></i> ' + t("wallet_pots") + '</button>';
  html += '<button class="btn-secondary" style="margin-bottom:16px;" data-action="open-giftcard"><i class="fa-solid fa-gift"></i> ' + t("wallet_gift_card") + '</button>';
  html += '<button class="btn-secondary" style="margin-bottom:16px;" data-action="open-diaspora"><i class="fa-solid fa-earth-africa"></i> ' + t("wallet_from_abroad") + '</button>';
  html += '<div class="section-title" style="font-size:14px;margin-bottom:10px;">' + t("wallet_history") + '</div>';
  var txns = (wallet.transactions || []).slice().reverse();
  if (txns.length === 0) {
    html += '<div class="empty-state"><i class="fa-solid fa-receipt"></i><div class="title">' + t("wallet_no_movement") + '</div></div>';
  } else {
    for (var i = 0; i < txns.length; i++) {
      var wtxn = txns[i];
      html += '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--border-color);">';
      html += '<div><div style="font-weight:700;font-size:13px;">' + esc(walletReasonLabel(wtxn)) + '</div><div style="font-size:11px;color:var(--text-dim);">' + fmtDateTime(wtxn.createdAt) + (wtxn.message ? ' — "' + esc(wtxn.message) + '"' : '') + '</div></div>';
      html += '<div style="font-weight:800;font-size:14px;color:' + (wtxn.type === "credit" ? 'var(--success)' : 'var(--danger)') + ';">' + (wtxn.type === "credit" ? '+' : '−') + money(wtxn.amount) + '</div>';
      html += '</div>';
    }
  }
  html += '</div></div>';
  return html;
};
__lzPlus.renderWalletTransferModal = function renderWalletTransferModal() {
  var wallet = getWallet(state.profile.phone);
  var html = '<div class="modal-overlay" id="wallet-transfer-overlay" data-action="close-wallet-transfer">';
  html += '<div class="modal-sheet">';
  html += '<button class="modal-close" data-action="close-wallet-transfer"><i class="fa-solid fa-xmark"></i></button>';
  html += '<button class="link-btn wallet-back-btn" style="margin-bottom:10px;" data-action="close-wallet-transfer"><i class="fa-solid fa-arrow-left"></i> ' + t("wallet_back") + '</button>';
  html += '<div class="section-title" style="margin-bottom:6px;"><i class="fa-solid fa-paper-plane"></i> ' + t("transfer_title") + '</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:16px;">' + t("transfer_balance") + ' : <strong>' + money(wallet.balance) + '</strong></div>';
  html += '<label class="field-label" style="margin-top:0;">' + t("transfer_phone") + '</label>';
  html += '<input class="input" id="wallet-transfer-phone" placeholder="Ex : 70 00 00 00" data-format="phone" />';
  html += '<label class="field-label">' + t("transfer_amount") + '</label>';
  html += '<input class="input" type="number" id="wallet-transfer-amount" placeholder="Ex : 5000" />';
  html += '<label class="field-label">' + t("transfer_message") + '</label>';
  html += '<input class="input" id="wallet-transfer-message" placeholder="Ex : pour le taxi" />';
  html += '<button class="btn-primary" style="margin-top:16px;" data-action="confirm-wallet-transfer"><i class="fa-solid fa-check"></i> ' + t("transfer_send") + '</button>';
  html += '</div></div>';
  return html;
};
__lzPlus.renderDiasporaModal = function renderDiasporaModal() {
  var html = '<div class="modal-overlay" id="diaspora-overlay" data-action="close-diaspora">';
  html += '<div class="modal-sheet">';
  html += '<button class="modal-close" data-action="close-diaspora"><i class="fa-solid fa-xmark"></i></button>';
  html += '<button class="link-btn wallet-back-btn" style="margin-bottom:10px;" data-action="close-diaspora"><i class="fa-solid fa-arrow-left"></i> ' + t("wallet_back") + '</button>';
  html += '<div class="section-title" style="margin-bottom:6px;"><i class="fa-solid fa-earth-africa"></i> ' + t("diaspora_title") + '</div>';
  html += '<div style="font-size:12px;color:var(--text-dim);margin-bottom:16px;line-height:1.5;">' + t("diaspora_explainer") + '</div>';
  html += '<label class="field-label" style="margin-top:0;">' + t("diaspora_your_name") + '</label>';
  html += '<input class="input" id="diaspora-sender-name" placeholder="' + t("diaspora_your_name_placeholder") + '" />';
  html += '<label class="field-label">' + t("diaspora_recipient_phone") + '</label>';
  html += '<input class="input" id="diaspora-phone" placeholder="Ex : 70 00 00 00" data-format="phone" />';
  html += '<label class="field-label">' + t("transfer_amount") + '</label>';
  html += '<input class="input" type="number" id="diaspora-amount" placeholder="Ex : 50000" />';
  html += '<label class="field-label">' + t("transfer_message") + '</label>';
  html += '<input class="input" id="diaspora-message" placeholder="Ex : Pour les fournitures des enfants" />';
  html += '<label class="field-label">' + t("diaspora_intl_payment") + '</label>';
  html += '<div style="display:flex;flex-direction:column;gap:8px;margin-top:4px;margin-bottom:6px;">';
  html += diasporaPaymentOption("carte_internationale", "Carte bancaire internationale", "fa-credit-card");
  html += diasporaPaymentOption("paypal", "PayPal", "fa-brands fa-paypal");
  html += diasporaPaymentOption("virement", "Virement international", "fa-building-columns");
  html += '</div>';
  html += '<div style="font-size:10.5px;color:var(--text-dim);margin-bottom:16px;">' + t("diaspora_note") + '</div>';
  html += '<button class="btn-primary" data-action="confirm-diaspora"><i class="fa-solid fa-check"></i> ' + t("diaspora_send_sim") + '</button>';
  html += '</div></div>';
  return html;
};
__lzPlus.renderChargePaymentModal = function renderChargePaymentModal() {
  var html = '<div class="modal-overlay" id="charge-payment-overlay" data-action="close-charge-payment">';
  html += '<div class="modal-sheet">';
  html += '<button class="modal-close" data-action="close-charge-payment"><i class="fa-solid fa-xmark"></i></button>';
  html += '<button class="link-btn wallet-back-btn" style="margin-bottom:10px;" data-action="close-charge-payment"><i class="fa-solid fa-arrow-left"></i> ' + t("wallet_back") + '</button>';
  html += '<div class="section-title" style="margin-bottom:14px;"><i class="fa-solid fa-cash-register"></i> ' + t("charge_title") + '</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:10px;">Demandez au client d\'ouvrir "Payer en boutique" dans son Portefeuille et de vous montrer son code — ce code prouve que c\'est bien lui qui autorise ce paiement.</div>';
  html += '<label class="field-label" style="margin-top:0;">Code du client</label>';
  html += '<div style="display:flex;gap:8px;">';
  html += '<input class="input" id="charge-payment-code" style="flex:1;" placeholder="Ex : 123456" maxlength="6" inputmode="numeric" />';
  html += '<button class="btn-secondary" style="flex:0;padding:10px 12px;" data-action="open-scanner" data-target="charge-payment-code"><i class="fa-solid fa-qrcode"></i></button>';
  html += '</div>';
  html += '<label class="field-label">' + t("charge_amount") + '</label>';
  html += '<input class="input" type="number" id="charge-payment-amount" placeholder="Ex : 3000" />';
  html += '<button class="btn-primary" style="margin-top:16px;" data-action="confirm-charge-payment"><i class="fa-solid fa-check"></i> ' + t("charge_submit") + '</button>';
  html += '</div></div>';
  return html;
};
__lzPlus.renderGiftCardModal = function renderGiftCardModal() {
  var html = '<div class="modal-overlay" id="giftcard-overlay" data-action="close-giftcard">';
  html += '<div class="modal-sheet">';
  html += '<button class="modal-close" data-action="close-giftcard"><i class="fa-solid fa-xmark"></i></button>';
  html += '<button class="link-btn wallet-back-btn" style="margin-bottom:10px;" data-action="close-giftcard"><i class="fa-solid fa-arrow-left"></i> ' + t("wallet_back") + '</button>';
  html += '<div class="section-title" style="margin-bottom:6px;"><i class="fa-solid fa-gift"></i> ' + t("gift_title") + '</div>';
  html += '<div style="font-size:12px;color:var(--text-dim);margin-bottom:16px;line-height:1.5;">' + t("gift_explainer") + '</div>';
  html += '<label class="field-label" style="margin-top:0;">' + t("transfer_phone") + '</label>';
  html += '<input class="input" id="giftcard-phone" placeholder="Ex : 70 00 00 00" data-format="phone" />';
  html += '<label class="field-label">' + t("transfer_amount") + '</label>';
  html += '<div style="display:flex;gap:8px;margin-bottom:6px;">';
  var presets = [2000, 5000, 10000, 25000];
  for (var pi = 0; pi < presets.length; pi++) {
    html += '<button type="button" class="btn-secondary" style="flex:1;padding:8px 4px;font-size:12px;" data-action="set-giftcard-amount" data-value="' + presets[pi] + '">' + money(presets[pi]) + '</button>';
  }
  html += '</div>';
  html += '<input class="input" type="number" id="giftcard-amount" placeholder="' + t("gift_amount_other") + '" value="' + (state.giftCardAmount || '') + '" />';
  html += '<label class="field-label">' + t("transfer_message") + '</label>';
  html += '<input class="input" id="giftcard-message" placeholder="Ex : Joyeux anniversaire !" />';
  html += '<label class="field-label">' + t("gift_payment_mode") + '</label>';
  html += '<div style="display:flex;flex-direction:column;gap:8px;margin-top:4px;margin-bottom:6px;">';
  html += giftCardPaymentOption("paiement_livraison", "Paiement à la livraison", "fa-money-bill-wave");
  html += giftCardPaymentOption("orange_money", "Orange Money", "fa-mobile-screen");
  html += giftCardPaymentOption("moov_money", "Moov Money", "fa-mobile-screen");
  html += '</div>';
  html += '<div style="font-size:10.5px;color:var(--text-dim);margin-bottom:16px;">' + t("gift_payment_note") + '</div>';
  html += '<button class="btn-primary" data-action="confirm-giftcard"><i class="fa-solid fa-check"></i> ' + t("gift_submit") + '</button>';
  html += '</div></div>';
  return html;
};
__lzPlus.renderCagnotteContributeModal = function renderCagnotteContributeModal() {
  var c = getCagnotte(state.cagnotteContributeId);
  if (!c) return '';
  var wallet = getWallet(state.profile ? state.profile.phone : null);
  var html = '<div class="modal-overlay" id="cagnotte-contribute-overlay" data-action="close-cagnotte-contribute">';
  html += '<div class="modal-sheet">';
  html += '<button class="modal-close" data-action="close-cagnotte-contribute"><i class="fa-solid fa-xmark"></i></button>';
  html += '<button class="link-btn wallet-back-btn" style="margin-bottom:10px;" data-action="close-cagnotte-contribute"><i class="fa-solid fa-arrow-left"></i> ' + t("wallet_back") + '</button>';
  html += '<div class="section-title" style="margin-bottom:6px;"><i class="fa-solid fa-hand-holding-dollar"></i> ' + t("pot_contribute_to") + ' "' + esc(c.title) + '"</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:16px;">' + t("pot_your_balance") + ' : <strong>' + money(wallet.balance) + '</strong></div>';
  html += '<label class="field-label" style="margin-top:0;">' + t("transfer_amount") + '</label>';
  html += '<input class="input" type="number" id="cagnotte-contribute-amount" placeholder="Ex : 2000" />';
  html += '<label class="field-label">' + t("transfer_message") + '</label>';
  html += '<input class="input" id="cagnotte-contribute-message" placeholder="Ex : Félicitations !" />';
  html += '<button class="btn-primary" style="margin-top:16px;" data-action="confirm-cagnotte-contribute"><i class="fa-solid fa-check"></i> ' + t("pot_contribute") + '</button>';
  html += '</div></div>';
  return html;
};
__lzPlus.renderCagnotteDetailModal = function renderCagnotteDetailModal() {
  var c = getCagnotte(state.cagnotteDetailId);
  if (!c) return '';
  var pct = c.targetAmount ? Math.min(100, Math.round((c.balance / c.targetAmount) * 100)) : null;
  var isCreator = state.profile && c.creatorId === state.profile.id;
  var html = '<div class="modal-overlay" id="cagnotte-detail-overlay" data-action="close-cagnotte-detail">';
  html += '<div class="modal-sheet">';
  html += '<button class="modal-close" data-action="close-cagnotte-detail"><i class="fa-solid fa-xmark"></i></button>';
  html += '<button class="link-btn wallet-back-btn" style="margin-bottom:10px;" data-action="close-cagnotte-detail"><i class="fa-solid fa-arrow-left"></i> ' + t("wallet_back") + '</button>';
  html += '<div class="section-title" style="margin-bottom:4px;"><i class="fa-solid fa-hand-holding-heart"></i> ' + esc(c.title) + '</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:14px;">' + t("pot_by") + ' ' + esc(c.creatorName) + (c.status === "closed" ? ' · ' + t("pot_closed_label") : '') + '</div>';
  if (c.description) html += '<div style="font-size:13px;color:var(--text-secondary);margin-bottom:14px;line-height:1.5;">' + esc(c.description) + '</div>';
  html += '<div class="glass-card" style="padding:16px;text-align:center;margin-bottom:16px;background:linear-gradient(135deg,var(--primary),var(--accent));">';
  html += '<div style="font-size:26px;font-weight:800;color:white;">' + money(c.balance) + (c.targetAmount ? '<span style="font-size:14px;font-weight:600;"> / ' + money(c.targetAmount) + '</span>' : '') + '</div>';
  if (pct != null) {
    html += '<div style="height:8px;background:rgba(255,255,255,0.3);border-radius:99px;margin-top:10px;overflow:hidden;"><div style="height:100%;width:' + pct + '%;background:white;border-radius:99px;"></div></div>';
    html += '<div style="font-size:11px;color:rgba(255,255,255,0.85);margin-top:6px;">' + pct + t("pot_reached") + '</div>';
  }
  html += '</div>';
  if (c.status === "active") {
    html += '<button class="btn-primary" style="margin-bottom:10px;" data-action="open-cagnotte-contribute" data-value="' + c.id + '"><i class="fa-solid fa-hand-holding-dollar"></i> ' + t("pot_contribute") + '</button>';
    html += '<button class="btn-secondary" style="margin-bottom:16px;" data-action="share-cagnotte" data-value="' + c.id + '"><i class="fa-solid fa-share-nodes"></i> ' + t("pot_share_link") + '</button>';
    if (isCreator) {
      html += '<button class="btn-secondary" style="margin-bottom:16px;color:var(--danger);" data-action="confirm-close-cagnotte" data-value="' + c.id + '"><i class="fa-solid fa-flag-checkered"></i> ' + t("pot_close_and_collect") + '</button>';
    }
  }
  html += '<div class="section-title" style="font-size:14px;margin-bottom:10px;">' + t("pot_contributions_title") + ' (' + c.contributions.length + ')</div>';
  if (c.contributions.length === 0) {
    html += '<div style="font-size:12px;color:var(--text-dim);">' + t("pot_no_contributions") + '</div>';
  } else {
    var sorted = c.contributions.slice().reverse();
    for (var i = 0; i < sorted.length; i++) {
      var ct = sorted[i];
      html += '<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border-color);font-size:12.5px;">';
      html += '<div><div style="font-weight:700;">' + esc(ct.contributorName) + '</div>' + (ct.message ? '<div style="font-size:11px;color:var(--text-dim);">"' + esc(ct.message) + '"</div>' : '') + '</div>';
      html += '<div style="font-weight:800;color:var(--accent);">' + money(ct.amount) + '</div>';
      html += '</div>';
    }
  }
  html += '</div></div>';
  return html;
};
__lzPlus.renderCreateCagnotteModal = function renderCreateCagnotteModal() {
  var html = '<div class="modal-overlay" id="create-cagnotte-overlay" data-action="close-create-cagnotte">';
  html += '<div class="modal-sheet">';
  html += '<button class="modal-close" data-action="close-create-cagnotte"><i class="fa-solid fa-xmark"></i></button>';
  html += '<button class="link-btn wallet-back-btn" style="margin-bottom:10px;" data-action="close-create-cagnotte"><i class="fa-solid fa-arrow-left"></i> ' + t("wallet_back") + '</button>';
  html += '<div class="section-title" style="margin-bottom:14px;"><i class="fa-solid fa-hand-holding-heart"></i> ' + t("pots_create_title") + '</div>';
  html += '<label class="field-label" style="margin-top:0;">' + t("pots_create_title_label") + '</label>';
  html += '<input class="input" id="cagnotte-title" placeholder="' + t("pots_create_title_placeholder") + '" />';
  html += '<label class="field-label">' + t("pots_description") + '</label>';
  html += '<textarea class="input" id="cagnotte-description" rows="3" placeholder="' + t("pots_description_placeholder") + '"></textarea>';
  html += '<label class="field-label">' + t("pots_target") + '</label>';
  html += '<input class="input" type="number" id="cagnotte-target" placeholder="Ex : 100000" />';
  html += '<button class="btn-primary" style="margin-top:16px;" data-action="confirm-create-cagnotte"><i class="fa-solid fa-check"></i> ' + t("pots_create_submit") + '</button>';
  html += '</div></div>';
  return html;
};
__lzPlus.renderCagnottesListModal = function renderCagnottesListModal() {
  var mine = state.cagnottes.filter(function(c) { return c.creatorId === state.profile.id; });
  var html = '<div class="modal-overlay" id="cagnottes-list-overlay" data-action="close-cagnottes-list">';
  html += '<div class="modal-sheet">';
  html += '<button class="modal-close" data-action="close-cagnottes-list"><i class="fa-solid fa-xmark"></i></button>';
  html += '<button class="link-btn wallet-back-btn" style="margin-bottom:10px;" data-action="close-cagnottes-list"><i class="fa-solid fa-arrow-left"></i> ' + t("wallet_back") + '</button>';
  html += '<div class="section-title" style="margin-bottom:14px;"><i class="fa-solid fa-hand-holding-heart"></i> ' + t("pots_title") + '</div>';
  html += '<button class="btn-primary" style="margin-bottom:16px;" data-action="open-create-cagnotte"><i class="fa-solid fa-plus"></i> ' + t("pots_create") + '</button>';
  if (mine.length === 0) {
    html += '<div class="empty-state"><i class="fa-solid fa-hand-holding-heart"></i><div class="title">' + t("pots_none") + '</div>' + t("pots_none_hint") + '</div>';
  } else {
    for (var i = 0; i < mine.length; i++) {
      var c = mine[i];
      var pct = c.targetAmount ? Math.min(100, Math.round((c.balance / c.targetAmount) * 100)) : null;
      html += '<div class="card-row" style="flex-direction:column;align-items:stretch;cursor:pointer;margin-bottom:8px;" data-action="open-cagnotte-detail" data-value="' + c.id + '">';
      html += '<div style="display:flex;justify-content:space-between;align-items:center;">';
      html += '<div style="font-weight:700;font-size:13.5px;">' + esc(c.title) + (c.status === "closed" ? ' <span style="font-size:10.5px;color:var(--text-dim);">' + t("pots_closed") + '</span>' : '') + '</div>';
      html += '<div style="font-weight:800;font-size:14px;color:var(--accent);">' + money(c.balance) + (c.targetAmount ? ' / ' + money(c.targetAmount) : '') + '</div>';
      html += '</div>';
      if (pct != null) {
        html += '<div style="height:6px;background:var(--bg-body);border-radius:99px;margin-top:8px;overflow:hidden;"><div style="height:100%;width:' + pct + '%;background:var(--accent);border-radius:99px;"></div></div>';
      }
      html += '<div style="font-size:11px;color:var(--text-dim);margin-top:4px;">' + c.contributions.length + ' ' + t("pots_contributions") + '</div>';
      html += '</div>';
    }
  }
  html += '</div></div>';
  return html;
};
__lzPlus.renderOnboardStepInternational = function renderOnboardStepInternational(d) {
  var detectedCountry = countryForCode(d.countryCode || "+223");
  var agents = sourcingAgentsForCountry(detectedCountry);
  // Un compte hors Afrique ne voit QUE cette option à l'étape précédente
  // (voir renderOnboardStepVendorType) — y revenir en arrière n'aurait
  // aucun intérêt (une seule carte à re-choisir) et prêterait à
  // confusion. On retourne donc directement au menu "Changer de rôle".
  var isForeignAccount = !isAfricanCountryCode(d.countryCode);
  var backAction = isForeignAccount
    ? ' data-action="cancel-onboard-to-role-menu"'
    : ' data-action="onboard-back-step" data-value="vendorType"';
  var html = '<button class="link-btn" style="margin-bottom:14px"' + backAction + '><i class="fa-solid fa-arrow-left"></i> ' + t("relais_apply_back") + '</button>';
  // Fond blanc opaque autour du texte de cette étape : contrairement à
  // l'étape précédente (des cartes blanches par nature), ce texte était
  // affiché à même la photo de fond de la carte d'inscription — illisible
  // par endroits selon la photo choisie. Renforcé en gras là où c'est le
  // plus important (titre, adresse à donner à l'agent).
  html += '<div style="background:rgba(255,255,255,0.94);border-radius:14px;padding:14px 16px;">';
  html += '<div class="section-title" style="margin-bottom:4px;font-weight:800;"><i class="fa-solid fa-earth-asia"></i> ' + t("intl_title") + '</div>';
  html += '<div style="font-size:11.5px;color:var(--text-primary);margin-bottom:16px;">' + t("intl_explainer") + '</div>';
  html += '<label class="field-label">' + t("intl_company_name") + '</label>';
  // Fond blanc pur + bordure plus marquée sur les champs eux-mêmes : sans
  // ça, ils se confondaient presque avec le fond blanc cassé ajouté
  // ci-dessus (à peine 2-3 nuances d'écart), rendant les champs difficiles
  // à distinguer du texte autour.
  html += '<input class="input" style="background:#ffffff;border-color:var(--text-dim);" placeholder="' + t("intl_company_placeholder") + '" value="' + esc(d.shopName || '') + '" data-bind="onboardDraft.shopName" />';
  html += '<div style="font-size:11px;color:var(--text-primary);margin-top:8px;"><i class="fa-solid fa-circle-info"></i> ' + t("intl_country_note") + '<strong>' + esc(detectedCountry) + '</strong></div>';
  html += '<label class="field-label">' + t("intl_shop_address_label") + '</label>';
  html += '<textarea class="input" style="background:#ffffff;border-color:var(--text-dim);" rows="2" placeholder="' + t("intl_shop_address_placeholder") + '" data-bind="onboardDraft.shopAddress">' + esc(d.shopAddress || '') + '</textarea>';
  html += '<div style="font-size:10.5px;color:var(--text-primary);font-weight:700;margin-top:4px;margin-bottom:14px;">' + t("intl_shop_address_hint") + '</div>';
  // Chaque vendeur choisit lui-même son agent — c'est cette personne qui
  // vérifiera ses paiements et lui enverra l'argent. Un agent ne gère
  // jamais un vendeur qu'un autre agent gère déjà, pour éviter toute
  // confusion sur le terrain (voir renderAgentSourcing, filtré par ce lien).
  if (agents.length === 0) {
    html += '<div style="font-size:11.5px;color:var(--danger);background:rgba(255,85,102,0.08);padding:10px 12px;border-radius:10px;margin-top:14px;font-weight:700;"><i class="fa-solid fa-triangle-exclamation"></i> ' + t("intl_no_agent_yet") + '</div>';
  } else {
    html += '<label class="field-label">' + t("intl_choose_agent") + '</label>';
    html += '<select class="input" style="background:#ffffff;border-color:var(--text-dim);" data-bind="onboardDraft.sourcingAgentId">';
    html += '<option value="">' + t("intl_choose_agent_placeholder") + '</option>';
    for (var ai = 0; ai < agents.length; ai++) {
      html += '<option value="' + agents[ai].id + '" ' + (d.sourcingAgentId === agents[ai].id ? 'selected' : '') + '>' + esc(agents[ai].name) + '</option>';
    }
    html += '</select>';
    html += '<div style="font-size:10.5px;color:var(--text-primary);margin-top:4px;">' + t("intl_choose_agent_hint") + '</div>';
  }
  html += '</div>';
  // Le bouton reste désactivé tant qu'aucun agent valide n'est choisi —
  // que ce soit parce qu'il n'en existe encore aucun (rien à choisir), ou
  // parce qu'il y en a mais que le vendeur n'a pas encore cliqué dessus.
  // Sans agent assigné, personne ne pourrait jamais vérifier ses
  // paiements ni suivre sa commande une fois publiée.
  var canCreateIntlAccount = agents.length > 0 && !!d.sourcingAgentId;
  // Toujours cliquable (jamais "disabled" au sens HTML) même quand la
  // condition n'est pas remplie — un bouton vraiment désactivé ne déclenche
  // aucun clic du tout, donc aucun message ne peut s'afficher pour
  // expliquer pourquoi. On simule juste l'apparence grisée, et le clic
  // montre un message clair au lieu de ne rien faire.
  html += '<button class="btn-primary" style="margin-top:22px;' + (canCreateIntlAccount ? '' : 'opacity:0.5;') + '" data-action="' + (canCreateIntlAccount ? 'complete-onboarding' : 'agent-required-hint') + '">' + t("vo_create_account") + ' <i class="fa-solid fa-arrow-right"></i></button>';
  return html;
};
__lzPlus.renderFindAccountModal = function renderFindAccountModal() {
  markFormShown("connexion");
  var d = state.findAccountDraft;
  var countryOptions = '';
  for (var k = 0; k < COUNTRY_CODES.length; k++) {
    var c = COUNTRY_CODES[k];
    countryOptions += '<option value="' + c.code + '" ' + (d.countryCode === c.code ? 'selected' : '') + '>' + c.label + '</option>';
  }
  var html = '<div class="modal-overlay" id="find-account-overlay" data-action="close-find-account">';
  html += '<div class="modal-sheet">';
  html += '<button class="modal-close" data-action="close-find-account"><i class="fa-solid fa-xmark"></i></button>';
  html += '<div class="section-title" style="margin-bottom:6px;"><i class="fa-solid fa-user-check"></i> ' + t("fa_title") + '</div>';
  html += googleButtonHtml("g_login");
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:14px;">' + t("fa_explainer") + '</div>';
  html += '<label class="field-label" style="margin-top:0;">' + t("full_name") + '</label>';
  html += '<input class="input" placeholder="' + t("name_placeholder_generic") + '" value="' + esc(d.name) + '" data-bind="findAccountDraft.name" />';
  html += '<label class="field-label">' + t("phone") + '</label>';
  html += '<div class="phone-group">';
  html += '<select class="input" data-bind="findAccountDraft.countryCode" style="width:100px;flex-shrink:0;">' + countryOptions + '</select>';
  html += '<input class="input" placeholder="' + t("phone_placeholder_generic") + '" value="' + esc(d.phone) + '" data-bind="findAccountDraft.phone" />';
  html += '</div>';
  html += '<label class="field-label">' + t("fa_password_optional") + '</label>';
  html += '<div style="position:relative;"><input class="input" id="fa-password" type="password" style="padding-right:44px;" value="' + esc(d.password || '') + '" data-bind="findAccountDraft.password" /><button type="button" class="pw-eye-btn" data-action="toggle-pw-visibility" style="position:absolute;right:6px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--text-dim);padding:8px;"><i class="fa-solid fa-eye"></i></button></div>';
  html += '<button class="btn-primary" style="margin-top:18px;" data-action="attempt-find-account">' + t("find_my_account") + '</button>';
  html += '<button class="link-btn" style="width:100%;text-align:center;margin-top:12px;" data-action="open-forgot-password"><i class="fa-solid fa-circle-question"></i> ' + t("forgot_password") + '</button>';
  html += '</div></div>';
  html = honeypotFieldHtml("findAccountDraft") + html;
  return html;
};
__lzPlus.renderPrivacyModal = function renderPrivacyModal() {
  var html = '<div class="modal-overlay" id="privacy-modal-overlay" data-action="close-privacy-modal">';
  html += '<div class="modal-sheet" style="max-height:85vh;overflow-y:auto;">';
  html += '<button class="modal-close" data-action="close-privacy-modal"><i class="fa-solid fa-xmark"></i></button>';
  html += '<div class="section-title" style="margin-bottom:2px;"><i class="fa-solid fa-shield-halved"></i> ' + t("profile_privacy_policy") + '</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:12px;">' + t("privacy_modal_updated") + '</div>';
  html += '<div style="font-size:13px;line-height:1.5;margin-bottom:16px;">' + esc(t("privacy_modal_intro")) + '</div>';

  function section(titleKey, itemsHtml) {
    var s = '<div style="font-size:14px;font-weight:700;color:var(--primary);margin-top:16px;margin-bottom:6px;">' + esc(t(titleKey)) + '</div>';
    s += itemsHtml;
    return s;
  }
  function listItems(keys) {
    var s = '<ul style="margin:0;padding-left:18px;font-size:12.5px;line-height:1.5;">';
    keys.forEach(function(k) { s += '<li style="margin-bottom:6px;">' + esc(t(k)) + '</li>'; });
    s += '</ul>';
    return s;
  }

  html += section("privacy_s1_title", listItems(["privacy_s1_i1","privacy_s1_i2","privacy_s1_i3","privacy_s1_i4","privacy_s1_i5","privacy_s1_i6","privacy_s1_i7","privacy_s1_i8"]));
  html += section("privacy_s2_title", listItems(["privacy_s2_i1","privacy_s2_i2","privacy_s2_i3","privacy_s2_i4","privacy_s2_i5","privacy_s2_i6"]));
  html += section("privacy_s3_title", '<div style="font-size:12.5px;margin-bottom:6px;">' + esc(t("privacy_s3_intro")) + '</div>' + listItems(["privacy_s3_i1","privacy_s3_i2","privacy_s3_i3"]));
  html += section("privacy_s4_title", '<div style="font-size:12.5px;line-height:1.5;">' + esc(t("privacy_s4_text")) + '</div>');
  html += section("privacy_s5_title", listItems(["privacy_s5_i1","privacy_s5_i2","privacy_s5_i3"]) + '<div style="font-size:12.5px;margin-top:6px;">' + esc(t("privacy_s5_contact")) + '</div>');
  html += section("privacy_s6_title", '<div style="font-size:12.5px;line-height:1.5;">' + esc(t("privacy_s6_text")) + '</div>');
  html += section("privacy_s7_title", '<div style="font-size:12.5px;line-height:1.5;">' + esc(t("privacy_s7_text")) + '</div>');
  html += section("privacy_s8_title", '<div style="font-size:12.5px;line-height:1.5;">' + esc(t("privacy_s8_text")) + '</div>');

  var langCode = (state.language || "fr");
  html += '<a href="https://sounsouni.pro/privacy.html?lang=' + langCode + '" target="_blank" class="link-btn" style="display:block;text-align:center;margin-top:20px;font-size:12.5px;"><i class="fa-solid fa-arrow-up-right-from-square"></i> ' + t("privacy_view_online") + '</a>';

  html += '</div></div>';
  return html;
};
__lzPlus.renderLigdiResultModal = function renderLigdiResultModal() {
  var r = state.ligdiResult; if (!r) return "";
  var wk = r.kind === "wallet", bkr = r.kind === "booking";
  if (r.kind === "gestion") { wk = false; bkr = false; }
  var map = { completed: ["fa-circle-check", "var(--success)", t("ligdi_ok_title"), wk ? t("ligdi_ok_wallet") : bkr ? t("ligdi_ok_booking") : r.kind === "boost" ? t("ligdi_ok_boost") : t("ligdi_ok_order")],
    notcompleted: ["fa-circle-xmark", "var(--danger)", t("ligdi_fail_title"), wk ? t("ligdi_fail_wallet") : bkr ? t("ligdi_fail_booking") : r.kind === "boost" ? t("ligdi_fail_boost") : t("ligdi_fail_order")],
    pending: ["fa-hourglass-half", "var(--accent)", t("ligdi_wait_title"), t("ligdi_wait_text")],
    cancelled: ["fa-circle-pause", "var(--accent)", t("ligdi_cancel_title"), wk ? t("ligdi_fail_wallet") : bkr ? t("ligdi_fail_booking") : r.kind === "boost" ? t("ligdi_cancel_boost") : t("ligdi_cancel_order")],
    amount_mismatch: ["fa-triangle-exclamation", "var(--danger)", t("ligdi_mismatch_title"), t("ligdi_mismatch_text")],
    unknown: ["fa-wifi", "var(--text-dim)", t("ligdi_wait_title"), t("ligdi_unknown_text")] };
  if (r.kind === "gestion") { map.completed[3] = t("gx_paid_ok"); map.notcompleted[3] = t("gx_paid_fail"); map.cancelled[3] = t("gx_paid_fail"); }
  var v = map[r.status] || map.unknown;
  var html = '<div class="modal-overlay" style="z-index:9998;"><div class="modal-sheet" style="text-align:center;padding:26px 20px;">';
  if (r.status === "completed") html += '<div class="sns-success-3d" id="sns-success-3d" data-sns3d="success"><div class="sns-success-glow"></div><img src="img/3d/success.webp" alt="" width="440" height="441" decoding="async" /></div>';
  else html += '<div style="font-size:46px;color:' + v[1] + ';margin-bottom:10px;"><i class="fa-solid ' + v[0] + '"></i></div>';
  html += '<div style="font-weight:800;font-size:17px;margin-bottom:6px;">' + v[2] + '</div>';
  html += '<div style="font-size:13px;color:var(--text-dim);line-height:1.5;margin-bottom:18px;">' + v[3] + (r.refId && r.kind === "order" ? ' <b>#' + esc(String(r.refId).slice(-5).toUpperCase()) + '</b>' : '') + '</div>';
  var rdo = r.kind === "order" && r.status === "completed" ? (state.orders || []).find(function(x) { return x.id === r.refId; }) : null;
  if (rdo && rdo.isDigital && rdo.items && rdo.items[0]) html += '<button class="btn-primary" style="width:100%;margin-bottom:8px;" data-action="ligdi-digital-open" data-order="' + esc(rdo.id) + '" data-value="' + esc(rdo.items[0].productId) + '"><i class="fa-solid fa-download"></i> ' + t("dig_get_now") + '</button>';
  if (r.status === "cancelled" && r.kind === "order") html += '<button class="btn-primary" style="width:100%;margin-bottom:8px;" data-action="ligdi-pay-again" data-value="' + esc(r.refId || "") + '"><i class="fa-solid fa-mobile-screen"></i> ' + t("ligdi_pay_now") + '</button>';
  if (r.status === "pending" || r.status === "unknown") html += '<button class="btn-primary" style="width:100%;margin-bottom:8px;" data-action="ligdi-recheck" data-value="' + esc(r.txn || "") + '"><i class="fa-solid fa-rotate"></i> ' + t("ligdi_recheck") + '</button>';
  html += '<button class="' + (r.status === "pending" || r.status === "unknown" || r.status === "cancelled" ? 'link-btn' : 'btn-primary') + '" style="width:100%;" data-action="ligdi-result-close">' + (r.kind !== "order" ? t("ligdi_btn_ok") : t("ligdi_btn_orders")) + '</button>';
  html += ligdiBrandLine();
  html += '</div></div>';
  return html;
};
window.__lzPlusReady = true;
