// Partie « pro » de Sounsouni (Admin, Vendeur, Livreur, Transitaire, Agent, Relais)
// chargée seulement quand on ouvre ces espaces. Généré par tools/split-pro.mjs.
window.__lzPro = window.__lzPro || {};
__lzPro.renderAdminIntlCountryPicker = function renderAdminIntlCountryPicker() {
  var list = intlCountryList(), cur = adminIntlCountry();
  var html = '<div style="font-size:10.5px;color:var(--text-dim);text-transform:uppercase;letter-spacing:0.5px;font-weight:700;margin-bottom:6px;">Pays partenaire</div>';
  html += '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">';
  list.forEach(function(cc) { html += '<button class="chip ' + (cc === cur ? 'active' : '') + '" style="max-width:100%;" data-action="set-admin-intl-country" data-value="' + esc(cc) + '">' + esc(intlFlagLabel(cc)) + '</button>'; });
  html += '<button class="chip" data-action="toggle-add-intl-country"><i class="fa-solid fa-plus"></i> Pays</button>';
  html += '</div>';
  if (state.showAddIntlCountry) {
    var seen = {};
    var opts = COUNTRY_CODES.filter(function(c) { if (seen[c.country] || list.indexOf(c.country) !== -1 || INTL_SUPPORTED_COUNTRIES.indexOf(c.country) === -1) return false; seen[c.country] = 1; return true; });
    if (!opts.length) return html + '<div style="font-size:11px;color:var(--text-dim);margin-bottom:8px;">Tous les pays gérés sont déjà ajoutés.</div>';
    html += '<div style="display:flex;gap:6px;margin-bottom:8px;min-width:0;"><select class="input" id="add-intl-country-select" style="flex:1;min-width:0;">';
    opts.forEach(function(c) { html += '<option value="' + esc(c.country) + '">' + esc(c.label.replace(/\s*\/.*$/, "")) + ' — ' + esc(c.currency) + '</option>'; });
    html += '</select><button class="btn-primary" style="flex:0 0 auto;width:auto;padding:0 14px;" data-action="add-intl-country">Ajouter</button></div>';
  }
  if (cur !== INTL_DEFAULT_COUNTRY) html += '<button class="link-btn" style="font-size:11px;color:var(--danger);margin-bottom:8px;" data-action="remove-intl-country" data-value="' + esc(cur) + '"><i class="fa-solid fa-trash"></i> Retirer ' + esc(cur) + ' de la liste</button>';
  return html;
};
__lzPro.renderRelaisPolicy = function renderRelaisPolicy() {
  var html = '<button class="link-btn" style="margin-bottom:14px" data-action="close-become-relais"><i class="fa-solid fa-arrow-left"></i> ' + t("relais_apply_back") + '</button>';
  html += '<div class="section-title" style="margin-bottom:14px;">📋 Politique d\'utilisation — Point de Retrait</div>';
  html += '<div class="glass-card" id="relaisPolicyBox" style="padding:16px;font-size:13px;line-height:1.6;max-height:55vh;overflow-y:auto;" onscroll="onPolicyScroll(this,\'relaisAcceptBtn\')">';
  html += relaisPolicyBodyHtml();
  html += '</div>'; // fin glass-card scrollable

  html += '<p style="font-size:12px;color:var(--text-primary);background:rgba(255,255,255,0.94);border-radius:10px;padding:10px 12px;margin:14px 0;">En appuyant sur "J\'accepte", vous confirmez avoir compris ce document, et votre demande partira vers l\'administration Sounsouni pour être examinée.</p>';

  html += '<div style="font-size:11px;color:var(--text-primary);font-weight:700;text-align:center;background:rgba(255,255,255,0.94);border-radius:10px;padding:6px;margin-bottom:6px;"><i class="fa-solid fa-arrow-down"></i> Faites défiler le document jusqu\'en bas</div>';
  html += '<button class="btn-primary" id="relaisAcceptBtn" style="width:100%;margin-bottom:10px;opacity:0.55;" data-action="accept-relais-policy"><i class="fa-solid fa-check"></i> J\'accepte</button>';
  html += '<button class="btn-secondary" style="width:100%;" data-action="close-become-relais">Je n\'accepte pas</button>';

  return html;
};
__lzPro.renderRelaisPolicyStandalone = function renderRelaisPolicyStandalone() {
  var html = '<button class="link-btn" style="margin-bottom:14px" data-action="close-relais-policy-view"><i class="fa-solid fa-arrow-left"></i> ' + t("relais_apply_back") + '</button>';
  html += '<div class="section-title" style="margin-bottom:14px;">📋 Politique d\'utilisation — Point de Retrait</div>';
  html += '<div class="glass-card" style="padding:16px;font-size:13px;line-height:1.6;">';
  html += relaisPolicyBodyHtml();
  html += '</div>';
  html += '<button class="btn-secondary" style="width:100%;margin-top:14px;" data-action="download-relais-policy"><i class="fa-solid fa-file-pdf"></i> Télécharger ce document (PDF)</button>';
  return html;
};
__lzPro.renderRelaisApplyDocsFields = function renderRelaisApplyDocsFields(docs) {
  var html = '<div>';
  for (var i = 0; i < docs.length; i++) {
    html += '<div style="position:relative;width:100%;height:110px;border-radius:10px;overflow:hidden;margin-top:8px;"><img loading="lazy" src="' + verifSrc(docs[i]) + '" style="width:100%;height:100%;object-fit:cover;" /><button type="button" data-action="remove-relais-apply-doc" data-value="' + i + '" style="position:absolute;top:4px;right:4px;width:22px;height:22px;border-radius:50%;background:rgba(0,0,0,0.6);color:white;border:none;font-size:10px;"><i class="fa-solid fa-xmark"></i></button></div>';
  }
  html += '<div style="position:relative;margin-top:8px;"><div class="file-upload-btn" style="display:flex;align-items:center;justify-content:center;gap:8px;border:1.5px dashed var(--border-color);background:var(--bg-body);color:var(--text-secondary);font-size:13px;font-weight:700;padding:12px;border-radius:12px;"><i class="fa-solid fa-plus"></i> ' + (docs.length === 0 ? t("relais_apply_add_doc") : t("relais_apply_add_another_doc")) + '</div><input type="file" accept="image/*" data-action-file="relais-apply-doc-add" style="position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;" /></div>';
  html += '</div>';
  return html;
};
__lzPro.renderSellerPolicyStandalone = function renderSellerPolicyStandalone() {
  var html = '<button class="link-btn" style="margin-bottom:14px" data-action="close-seller-policy-view"><i class="fa-solid fa-arrow-left"></i> Retour</button>';
  html += '<div class="section-title" style="margin-bottom:14px;">📋 Politique d\'utilisation — Vendeur</div>';
  html += '<div class="glass-card" style="padding:16px;font-size:13px;line-height:1.6;">';
  html += sellerPolicyBodyHtml();
  html += '</div>';
  html += '<button class="btn-secondary" style="width:100%;margin-top:14px;" data-action="download-seller-policy"><i class="fa-solid fa-file-pdf"></i> Télécharger ce document (PDF)</button>';
  return html;
};
__lzPro.renderSellerTypeModal = function renderSellerTypeModal() {
  var target = state.sellerTypeModalTarget; // "onboard" | "profile"
  var current = target === "profile" ? (state.profile ? state.profile.sellerType : null) : state.onboardDraft.sellerType;
  var keys = Object.keys(SELLER_TYPES);
  var html = '<div class="modal-overlay" id="seller-type-modal-overlay" data-action="close-seller-type-modal">';
  html += '<div class="modal-sheet" style="max-height:70vh;">';
  html += '<button class="modal-close" data-action="close-seller-type-modal"><i class="fa-solid fa-xmark"></i></button>';
  html += '<div class="section-title" style="margin-bottom:4px;">' + t("seller_type_title") + '</div>';
  html += '<div style="font-size:12px;color:var(--text-dim);margin-bottom:16px;">' + t("seller_type_sub") + '</div>';
  html += '<div class="type-modal-grid">';
  for (var i = 0; i < keys.length; i++) {
    var key = keys[i];
    var sellerTypeInfo = SELLER_TYPES[key];
    html += '<button class="type-modal-card ' + (current === key ? 'active' : '') + '" data-action="pick-seller-type" data-value="' + key + '">';
    html += '<i class="fa-solid ' + sellerTypeInfo.icon + '"></i><span>' + sellerTypeInfo.label + '</span>';
    html += '</button>';
  }
  html += '</div></div></div>';
  return html;
};
__lzPro.renderSellerSectorModal = function renderSellerSectorModal() {
  var target = state.sellerTypeModalTarget;
  var current = target === "profile" ? (state.profile ? state.profile.sellerSector : null) : state.onboardDraft.sellerSector;
  var keys = Object.keys(SECTOR_TYPES);
  var html = '<div class="modal-overlay" id="seller-sector-modal-overlay" data-action="close-seller-sector-modal">';
  html += '<div class="modal-sheet" style="max-height:75vh;">';
  html += '<button class="modal-close" data-action="close-seller-sector-modal"><i class="fa-solid fa-xmark"></i></button>';
  html += '<div class="section-title" style="margin-bottom:4px;">' + t("seller_sector_title") + '</div>';
  html += '<div style="font-size:12px;color:var(--text-dim);margin-bottom:16px;">' + t("seller_sector_sub") + '</div>';
  html += '<div class="type-modal-grid">';
  for (var i = 0; i < keys.length; i++) {
    var key = keys[i];
    var sectorTypeInfo = SECTOR_TYPES[key];
    html += '<button class="type-modal-card ' + (current === key ? 'active' : '') + '" data-action="pick-seller-sector" data-value="' + key + '">';
    html += '<i class="fa-solid ' + sectorTypeInfo.icon + '"></i><span>' + translateSectorLabel(key) + '</span>';
    if (sectorTypeInfo.isService) html += '<span class="type-modal-badge">' + t("seller_sector_service_badge") + '</span>';
    html += '</button>';
  }
  html += '</div></div></div>';
  return html;
};
__lzPro.renderAdminConversationViewModal = function renderAdminConversationViewModal() {
  var convId = state.adminViewingConversationId;
  var conv = null;
  for (var i = 0; i < state.conversations.length; i++) {
    if (state.conversations[i].id === convId) { conv = state.conversations[i]; break; }
  }
  if (!conv) return '';

  var buyerAcc = null, sellerAcc = null, prod = null;
  for (var a = 0; a < state.accounts.length; a++) {
    if (state.accounts[a].id === conv.buyerId) buyerAcc = state.accounts[a];
    if (state.accounts[a].id === conv.sellerId) sellerAcc = state.accounts[a];
  }
  for (var p = 0; p < state.products.length; p++) { if (state.products[p].id === conv.productId) { prod = state.products[p]; break; } }

  var html = '<div class="modal-overlay" id="admin-conversation-view-overlay" data-action="close-admin-conversation-view">';
  html += '<div class="modal-sheet">';
  html += '<button class="modal-close" data-action="close-admin-conversation-view"><i class="fa-solid fa-xmark"></i></button>';
  html += '<div class="section-title" style="margin-bottom:4px;"><i class="fa-solid fa-eye"></i> Lecture (Admin)</div>';
  html += '<div style="font-size:12px;color:var(--text-dim);margin-bottom:4px;">' + esc(prod ? prod.name : 'Produit supprimé') + '</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:14px;"><i class="fa-solid fa-user"></i> ' + esc(buyerAcc ? buyerAcc.name : 'Acheteur') + ' <i class="fa-solid fa-arrow-right-arrow-left" style="margin:0 4px;"></i> ' + esc(sellerAcc ? sellerAcc.name : 'Vendeur') + '</div>';

  var msgs = conv.messages || [];
  if (msgs.length === 0) {
    html += '<div style="font-size:12px;color:var(--text-dim);text-align:center;padding:20px 0;">Aucun message échangé.</div>';
  } else {
    html += '<div style="max-height:340px;overflow-y:auto;background:var(--bg-body);border-radius:12px;padding:10px;">';
    for (var m = 0; m < msgs.length; m++) {
      var msg = msgs[m];
      var fromBuyer = msg.senderId === conv.buyerId;
      html += '<div style="margin-bottom:8px;text-align:' + (fromBuyer ? 'left' : 'right') + ';">';
      html += '<div style="font-size:9.5px;color:var(--text-dim);margin-bottom:2px;">' + esc(msg.senderName) + '</div>';
      html += '<div style="display:inline-block;max-width:82%;padding:6px 10px;border-radius:10px;font-size:12px;background:' + (fromBuyer ? 'var(--bg-card)' : 'var(--accent)') + ';color:' + (fromBuyer ? 'var(--text-primary)' : '#fff') + ';">' + (function (sp) { return (sp.pid ? snsChatProductCard(sp.pid) : '') + esc(sp.text); })(snsSplitProductMsg(msg.message)) + (msg.hasPhoneNumber ? '<div style="font-size:10px;margin-top:2px;">🔒 Numéro masqué</div>' : '') + '</div>';
      html += '<div style="font-size:9px;color:var(--text-dim);margin-top:2px;">' + fmtDateTime(msg.createdAt) + '</div>';
      html += '</div>';
    }
    html += '</div>';
  }
  html += '<div style="font-size:10px;color:var(--text-dim);margin-top:12px;text-align:center;"><i class="fa-solid fa-lock"></i> Lecture seule — l\'administration ne peut pas envoyer de message dans cette conversation.</div>';
  html += '</div></div>';
  return html;
};
__lzPro.renderLivreurRefuseModal = function renderLivreurRefuseModal() {
  var html = '<div class="modal-overlay" id="livreur-refuse-overlay" data-action="close-livreur-refuse">';
  html += '<div class="modal-sheet">';
  html += '<button class="modal-close" data-action="close-livreur-refuse"><i class="fa-solid fa-xmark"></i></button>';
  html += '<div class="section-title" style="margin-bottom:4px;"><i class="fa-solid fa-triangle-exclamation"></i> ' + t("refuse_pickup_title") + '</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:12px;">' + t("refuse_pickup_explainer1") + esc(state.livreurRefuseShopName || t("refuse_pickup_this_shop")) + t("refuse_pickup_explainer2") + '</div>';
  html += '<textarea class="input" id="livreur-refuse-reason" rows="3" placeholder="' + t("refuse_pickup_placeholder") + '"></textarea>';
  html += '<button class="btn-primary" style="margin-top:14px;background:var(--danger);" data-action="confirm-livreur-refuse" data-order="' + state.livreurRefuseOrderId + '" data-value="' + state.livreurRefuseSellerId + '">' + t("refuse_pickup_confirm") + '</button>';
  html += '</div></div>';
  return html;
};
__lzPro.renderAdminProductsListModal = function renderAdminProductsListModal() {
  var products = state.products.filter(inAdminScope).sort(function(a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
  var html = '<div class="modal-overlay" id="admin-products-list-overlay" data-action="close-admin-products-list">';
  html += '<div class="modal-sheet" style="max-height:85vh;">';
  html += '<button class="modal-close" data-action="close-admin-products-list"><i class="fa-solid fa-xmark"></i></button>';
  html += '<div class="section-title" style="margin-bottom:4px;">Tous les produits</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:14px;">' + products.length + ' produit(s)</div>';
  for (var i = 0; i < products.length && i < 150; i++) {
    var p = products[i];
    html += '<div class="card-row">';
    if (p.images && p.images.length > 0) {
      html += '<img loading="lazy" ' + snsThumbSrc(p.images[0]) + ' style="width:38px;height:38px;border-radius:8px;object-fit:cover;object-position:' + imagePositionCss(p.imagePositions, 0) + ';flex-shrink:0;" />';
    } else {
      html += '<div class="emoji-thumb" style="width:38px;height:38px;font-size:16px;flex-shrink:0;">' + (p.emoji || '📦') + '</div>';
    }
    html += '<div style="flex:1;min-width:0;">';
    html += '<div style="font-weight:700;font-size:12.5px;">' + esc(p.name) + '</div>';
    html += '<div style="font-size:10.5px;color:var(--text-dim);">' + esc(p.sellerName || '—') + ' · ' + money(p.price) + ' · stock ' + p.stock + '</div>';
    html += '</div>';
    html += '<button class="link-btn" data-action="admin-edit-product" data-value="' + p.id + '"><i class="fa-solid fa-pen"></i></button>';
    html += '<button class="link-btn" style="color:var(--danger);" data-action="admin-delete-product" data-value="' + p.id + '"><i class="fa-solid fa-trash"></i></button>';
    html += '</div>';
  }
  html += '</div></div>';
  return html;
};
__lzPro.renderAdminOrderContacts = function renderAdminOrderContacts(o) {
  var tel = function(p) { return p ? ' — <a href="tel:' + esc(p) + '" style="color:var(--accent);font-weight:700;">' + esc(p) + '</a>' : ' — <span style="color:var(--text-dim);">numéro inconnu</span>'; };
  var buyer = (state.accounts || []).find(function(a) { return a.id === o.buyerId; });
  var html = '<div style="background:var(--bg-body);border-radius:10px;padding:8px 10px;margin:8px 0;">';
  html += '<div style="font-size:11.5px;font-weight:700;color:var(--text-dim);margin-bottom:4px;"><i class="fa-solid fa-address-book"></i> ' + t("livreur_contacts") + '</div>';
  html += '<div style="font-size:12px;margin-bottom:4px;"><i class="fa-solid fa-user"></i> ' + esc(o.buyerName || "") + tel(o.contactPhone || o.buyerPhone || (buyer && buyer.phone)) + '</div>';
  var ids = [];
  (o.items || []).forEach(function(x) { if (x && x.sellerId && ids.indexOf(x.sellerId) === -1) ids.push(x.sellerId); });
  Object.keys(o.vendorStatuses || {}).forEach(function(k) { if (ids.indexOf(k) === -1) ids.push(k); });
  (o.sellerIds || []).forEach(function(k) { if (ids.indexOf(k) === -1) ids.push(k); });
  var closed = ["Livrée", "Annulée", "Non livrable", "Refusée au retrait"].indexOf(o.status) !== -1;
  ids.forEach(function(sid) {
    var acc = (state.accounts || []).find(function(a) { return a.id === sid; }) || {};
    var it = (o.items || []).find(function(x) { return x && x.sellerId === sid; }) || {};
    var st = (o.vendorStatuses || {})[sid] || (o.status === "Nouvelle" ? "Nouvelle" : "Prête");
    var badge = st === "Prête" ? '<span style="color:var(--success);font-weight:700;">✓ ' + t("livreur_shop_ready") + '</span>' : (st === "Refusée" || st === "Annulée" ? '<span style="color:var(--danger);font-weight:700;">✗ indisponible</span>' : '<span style="color:var(--text-dim);">⏳ ' + t("livreur_shop_preparing") + '</span>');
    html += '<div style="font-size:12px;margin-top:2px;"><i class="fa-solid fa-store"></i> ' + esc(acc.shopName || it.sellerName || acc.name || "?") + tel(acc.shopPhone || acc.phone) + ' ' + badge + '</div>';
    if (acc.shopAddress) html += '<div style="font-size:11px;color:var(--text-dim);margin:0 0 2px 20px;"><i class="fa-solid fa-location-dot"></i> ' + esc(acc.shopAddress) + (acc.shopLat && acc.shopLng ? ' · <a href="https://www.google.com/maps?q=' + acc.shopLat + ',' + acc.shopLng + '" target="_blank" style="color:var(--accent);font-weight:700;">' + t("livreur_map_short") + '</a>' : '') + '</div>';
    if (!closed && st !== "Refusée" && st !== "Annulée") html += '<button class="link-btn" style="color:var(--danger);font-size:11px;margin:0 0 4px 20px;" data-action="admin-shop-unavailable" data-order="' + o.id + '" data-value="' + sid + '"><i class="fa-solid fa-store-slash"></i> Boutique indisponible — retirer ses articles</button>';
  });
  if (o.livreurName) html += '<div style="font-size:12px;margin-top:4px;"><i class="fa-solid fa-truck-fast"></i> ' + esc(o.livreurName) + ' (livreur)' + tel(o.livreurPhone) + '</div>';
  html += '</div>';
  return html;
};
__lzPro.renderAdminOrdersListModal = function renderAdminOrdersListModal() {
  var filterKey = state.adminOrdersListFilter || "all";
  var orders = state.orders.filter(inAdminScope).sort(function(a, b) { return b.createdAt - a.createdAt; });
  var title = t("aol_all_orders");
  if (filterKey === "delivered") { orders = orders.filter(function(o) { return o.status === "Livrée"; }); title = t("aol_delivered_orders"); }
  var ordersSearch = (state.adminOrdersSearch || "").toLowerCase().trim();
  if (ordersSearch) {
    orders = orders.filter(function(o) {
      return o.id.slice(-5).toLowerCase().indexOf(ordersSearch) !== -1 ||
        (o.buyerName || "").toLowerCase().indexOf(ordersSearch) !== -1 ||
        (o.status || "").toLowerCase().indexOf(ordersSearch) !== -1;
    });
  }
  var ordersCollapsed = !!state.collapsedAdminSections.ordersList;

  var html = '<div class="modal-overlay" id="admin-orders-list-overlay" data-action="close-admin-orders-list">';
  html += '<div class="modal-sheet" style="max-height:85vh;">';
  html += '<button class="modal-close" data-action="close-admin-orders-list"><i class="fa-solid fa-xmark"></i></button>';
  html += '<div class="section-title" style="margin-bottom:4px;">' + title + '</div>';
  if (!state.adminOrderDetailId) {
    html += '<div style="display:flex;align-items:center;gap:8px;margin:10px 0;">';
    html += '<input class="input" placeholder="' + t("aol_search_placeholder") + '" value="' + esc(state.adminOrdersSearch || "") + '" data-action-input="admin-orders-search" style="flex:1;" />';
    html += '<button class="link-btn" style="flex:0;padding:8px;" data-action="toggle-admin-section" data-value="ordersList"><i class="fa-solid ' + (ordersCollapsed ? 'fa-chevron-down' : 'fa-chevron-up') + '"></i></button>';
    html += '</div>';
  }
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:14px;">' + orders.length + t("aol_orders_count") + '</div>';
  if (state.adminOrderDetailId) {
    var o = null;
    for (var i = 0; i < state.orders.length; i++) { if (state.orders[i].id === state.adminOrderDetailId) { o = state.orders[i]; break; } }
    if (o) {
      html += '<button class="link-btn" style="margin-bottom:10px;" data-action="admin-order-back-to-list"><i class="fa-solid fa-arrow-left"></i> ' + t("aol_back_to_list") + '</button>';
      html += '<div class="glass-card" style="padding:14px;">';
      html += '<div style="display:flex;justify-content:space-between;font-weight:800;font-size:14px;margin-bottom:8px;"><span>#' + o.id.slice(-5).toUpperCase() + '</span><span class="status-pill">' + translateStatus(o.status) + '</span></div>';
      if (o.paymentStatus === "pending_payment") html += '<div style="font-size:11px;color:var(--danger);margin-bottom:6px;"><i class="fa-solid fa-hourglass-half"></i> ' + t("aol_payment_pending") + '</div>';
      else if (o.paymentStatus === "failed") html += '<div style="font-size:11px;color:var(--danger);margin-bottom:6px;"><i class="fa-solid fa-circle-xmark"></i> ' + t("aol_payment_failed") + '</div>';
      html += '<div style="font-size:12px;color:var(--text-dim);margin-bottom:8px;">' + fmtDateTime(o.createdAt) + '</div>';
      html += '<button class="link-btn" style="font-size:11.5px;margin-bottom:10px;" data-action="open-account-from-order" data-value="' + o.buyerId + '"><i class="fa-solid fa-user"></i> ' + esc(o.buyerName) + t("aol_view_account") + '</button>';
      html += renderAdminOrderContacts(o);
      html += renderOrderStatusHistory(o);
      for (var it = 0; it < o.items.length; it++) {
        var item = o.items[it];
        html += '<div style="display:flex;justify-content:space-between;font-size:12.5px;padding:3px 0;"><span>' + item.qty + '× ' + esc(item.name) + itemVariant(item) + '</span><span>' + (o.isInternational && o.exchangeRate ? money(Math.round(item.price * item.qty * o.exchangeRate)) : money(item.price * item.qty, o.country)) + '</span></div>';
      }
      html += '<div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-dim);padding-top:6px;margin-top:6px;border-top:1px solid var(--border-color);"><span>' + t("aol_delivery") + '</span><span>' + orderMoney(o.deliveryFee, o) + '</span></div>';
      html += '<div style="display:flex;justify-content:space-between;font-weight:800;font-size:13.5px;"><span>' + t("co_total") + '</span><span style="color:var(--accent);">' + orderMoney(o.total, o) + '</span></div>';
      html += '<div style="display:flex;gap:8px;margin-top:14px;">';
      html += '<select class="input" id="admin-order-status-select" style="flex:1;padding:8px;font-size:12px;">';
      for (var st = 0; st < STATUS_FLOW.length; st++) {
        html += '<option value="' + STATUS_FLOW[st] + '" ' + (o.status === STATUS_FLOW[st] ? 'selected' : '') + '>' + translateStatus(STATUS_FLOW[st]) + '</option>';
      }
      html += '<option value="Annulée" ' + (o.status === "Annulée" ? 'selected' : '') + '>' + translateStatus("Annulée") + '</option>';
      html += '</select>';
      html += '<button class="btn-secondary" style="flex:0;width:auto;padding:0 14px;" data-action="admin-force-order-status" data-value="' + o.id + '">' + t("aol_apply") + '</button>';
      html += '</div>';
      html += '<button class="link-btn" style="color:var(--danger);margin-top:10px;" data-action="admin-delete-order" data-value="' + o.id + '"><i class="fa-solid fa-trash"></i> ' + t("aol_delete_order") + '</button>';
      html += '</div>';
    }
  } else if (!ordersCollapsed) {
    for (var j = 0; j < orders.length && j < 100; j++) {
      var o2 = orders[j];
      html += '<div class="card-row" style="cursor:pointer;" data-action="open-admin-order-detail" data-value="' + o2.id + '">';
      html += '<div style="flex:1;min-width:0;">';
      html += '<div style="font-weight:700;font-size:12.5px;">#' + o2.id.slice(-5).toUpperCase() + ' — ' + esc(o2.buyerName) + '</div>';
      html += '<div style="font-size:10.5px;color:var(--text-dim);">' + translateStatus(o2.status) + ' · ' + fmtDateTime(o2.createdAt) + '</div>';
      html += '</div>';
      html += '<div style="font-weight:700;font-size:12.5px;">' + money(o2.total) + '</div>';
      html += '</div>';
    }
  }
  html += '</div></div>';
  return html;
};
__lzPro.renderAdminProductEditModal = function renderAdminProductEditModal() {
  var d = state.adminProductEditDraft;
  if (!d) return '';
  var html = '<div class="modal-overlay" id="admin-product-edit-overlay" data-action="close-admin-product-edit">';
  html += '<div class="modal-sheet">';
  html += '<button class="modal-close" data-action="close-admin-product-edit"><i class="fa-solid fa-xmark"></i></button>';
  html += '<div class="section-title" style="margin-bottom:4px;"><i class="fa-solid fa-pen"></i> Modifier (Admin)</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:14px;">Modification directe des champs essentiels et des photos. Les options avancées restent dans l\'espace du vendeur.</div>';
  var aImgs = d.images || [];
  html += '<label class="field-label" style="margin-top:0;">Photos (' + aImgs.length + '/' + MAX_IMAGES_COUNT + ')</label>';
  if (aImgs.length) {
    html += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:6px;">';
    for (var ai = 0; ai < aImgs.length; ai++) {
      html += '<div style="position:relative;width:70px;height:70px;border-radius:10px;overflow:hidden;background:var(--bg-body);border:' + (ai === 0 ? '2px solid var(--accent)' : '1.5px solid var(--border-color)') + ';flex-shrink:0;">';
      html += '<img loading="lazy" ' + snsThumbSrc(aImgs[ai]) + ' alt="" style="width:100%;height:100%;object-fit:cover;object-position:' + imagePositionCss(d.imagePositions, ai) + ';" />';
      html += '<button data-action="admin-remove-product-image" data-value="' + ai + '" title="Supprimer" style="position:absolute;top:3px;right:3px;width:22px;height:22px;border-radius:50%;background:rgba(0,0,0,0.65);color:white;border:none;font-size:10px;display:flex;align-items:center;justify-content:center;"><i class="fa-solid fa-xmark"></i></button>';
      if (ai > 0) html += '<button data-action="admin-main-product-image" data-value="' + ai + '" title="Mettre en photo principale" style="position:absolute;bottom:3px;left:3px;width:22px;height:22px;border-radius:50%;background:rgba(0,0,0,0.65);color:#ffd54f;border:none;font-size:10px;display:flex;align-items:center;justify-content:center;"><i class="fa-solid fa-star"></i></button>';
      else html += '<span style="position:absolute;bottom:0;left:0;right:0;background:var(--accent);color:white;font-size:9px;font-weight:700;text-align:center;padding:1px 0;">Principale</span>';
      html += '</div>';
    }
    html += '</div>';
    html += '<div style="font-size:10.5px;color:var(--text-dim);margin-bottom:8px;"><i class="fa-solid fa-xmark"></i> supprimer · <i class="fa-solid fa-star"></i> mettre en photo principale</div>';
  } else {
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:8px;">Aucune photo.</div>';
  }
  if (aImgs.length < MAX_IMAGES_COUNT) {
    html += '<div style="position:relative;margin-bottom:6px;">';
    html += '<div class="file-upload-btn" style="display:flex;align-items:center;justify-content:center;gap:8px;border:1.5px dashed var(--border-color);background:var(--bg-body);color:var(--text-secondary);font-size:13px;font-weight:700;padding:11px;border-radius:12px;"><i class="fa-solid fa-camera"></i> Ajouter des photos</div>';
    html += '<input type="file" accept="image/*" multiple data-action-file="admin-product-images" style="position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;" />';
    html += '</div>';
  }
  html += '<label class="field-label" style="margin-top:0;">Nom</label>';
  html += '<input class="input" value="' + esc(d.name) + '" data-bind="adminProductEditDraft.name" />';
  html += '<label class="field-label">Prix (FCFA)</label>';
  html += '<input class="input" type="number" value="' + d.price + '" data-bind="adminProductEditDraft.price" />';
  html += '<label class="field-label">Stock</label>';
  html += '<input class="input" type="number" value="' + d.stock + '" data-bind="adminProductEditDraft.stock" />';
  html += '<label class="field-label">Description</label>';
  html += '<textarea class="input" rows="3" data-bind="adminProductEditDraft.description">' + esc(d.description || '') + '</textarea>';
  html += '<button class="btn-primary" style="margin-top:14px;" data-action="save-admin-product-edit">Enregistrer</button>';
  html += '</div></div>';
  return html;
};
__lzPro.renderRelaisShopPicker = function renderRelaisShopPicker() {
  var f = state.checkoutForm;
  var savedAddrsRel = getSavedAddresses();
  var selectedRelAddr = f.relaisSavedAddressId ? savedAddrsRel.find(function(a) { return a.id === f.relaisSavedAddressId; }) : null;
  // Même resynchronisation en direct côté Point de Retrait.
  if (selectedRelAddr) {
    f.relaisCommune = selectedRelAddr.commune;
    f.relaisQuartier = selectedRelAddr.quartier;
    f.buyerLat = selectedRelAddr.lat;
    f.buyerLng = selectedRelAddr.lng;
  }
  var quartierFilter = f.relaisQuartier || null;
  var ranked = nearestRelaisShops(f.buyerLat, f.buyerLng, quartierFilter);

  var quartiersData2 = getQuartiersData();
  var communeOptions = communeSelectOptionsHtml(f.relaisCommune, f.relaisCommuneProche, "Choisir\u2026");
  var quartierListRel = resolveQuartierListForCommune(f.relaisCommune, f.relaisCommuneProche);

  var html = '';

  if (savedAddrsRel.length > 0 && !f.relaisUseNew && !selectedRelAddr) {
    // ---- Choix parmi les adresses enregistrées ----
    html += '<label class="field-label">' + t("co_choose_address") + '</label>';
    for (var rai = 0; rai < savedAddrsRel.length; rai++) {
      var ra = savedAddrsRel[rai];
      html += '<button type="button" class="card-row" style="width:100%;text-align:left;margin-bottom:8px;" data-action="use-saved-address-relais" data-value="' + ra.id + '">';
      html += '<div class="emoji-thumb"><i class="fa-solid fa-location-dot"></i></div>';
      html += '<div style="flex:1;min-width:0;">';
      html += '<div style="font-weight:700;font-size:13px;">' + esc(ra.label) + '</div>';
      html += '<div style="font-size:11px;color:var(--text-dim);">' + esc(ra.quartier) + ' · ' + esc(ra.commune) + (ra.repere ? ' — ' + esc(ra.repere) : '') + '</div>';
      html += '</div></button>';
    }
    html += '<button class="btn-secondary" style="width:100%;margin-bottom:10px;" data-action="add-new-relais-address"><i class="fa-solid fa-plus"></i> ' + t("co_new_address") + '</button>';
  } else if (selectedRelAddr) {
    // ---- Adresse enregistrée choisie : résumé compact ----
    html += '<div class="glass-card" style="padding:12px;margin-bottom:10px;background:var(--bg-body);">';
    html += '<div style="font-weight:700;font-size:13px;"><i class="fa-solid fa-location-dot"></i> ' + esc(selectedRelAddr.label) + '</div>';
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-top:2px;">' + esc(selectedRelAddr.quartier) + ' · ' + esc(selectedRelAddr.commune) + (selectedRelAddr.repere ? ' — ' + esc(selectedRelAddr.repere) : '') + '</div>';
    html += '<button class="link-btn" style="font-size:11.5px;margin-top:6px;" data-action="change-relais-address">' + t("co_change_address") + '</button>';
    html += '</div>';
  } else {
    if (savedAddrsRel.length > 0) {
      html += '<button class="link-btn" style="font-size:11.5px;margin-bottom:8px;" data-action="change-relais-address"><i class="fa-solid fa-arrow-left"></i> ' + t("co_choose_saved_address") + '</button>';
    }
    html += '<label class="field-label">' + t("co_choose_pickup") + '</label>';
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:8px;">' + t("co_choose_pickup_hint") + '</div>';
    html += '<select class="input" data-bind="checkoutForm.relaisCommune" data-action-change="buyer-commune-changed" style="margin-bottom:8px;">' + communeOptions + '</select>';
    html += renderQuartierFieldWithToggle(f.relaisCommune, f.relaisCommuneProche, f.relaisQuartier, "checkoutForm.relaisQuartier", "relais-checkout", "Choisir\u2026");
    html += '<button type="button" class="btn-secondary" style="margin-bottom:10px" data-action="capture-buyer-gps"><i class="fa-solid fa-location-crosshairs"></i> ' + t("co_find_nearby") + '</button>';
    if (f.buyerLat != null) {
      html += '<div class="glass-card" style="padding:10px 12px;margin-bottom:10px;background:rgba(46,158,79,0.08);"><div style="font-size:11.5px;color:var(--success);"><i class="fa-solid fa-check-circle"></i> ' + t("co_position_confirmed") + (f.buyerGpsAccuracy ? ' (±' + Math.round(f.buyerGpsAccuracy) + 'm)' : '') + ' — ' + t("co_sorted_nearest") + '</div><div style="font-size:11px;color:var(--text-dim);margin-top:4px;font-family:monospace;">' + f.buyerLat.toFixed(6) + ', ' + f.buyerLng.toFixed(6) + '</div></div>';
    }
    if (f.relaisCommune && f.relaisQuartier && !f.relaisSaveAsked) {
      html += '<div class="glass-card" style="padding:12px;margin-bottom:10px;background:var(--bg-body);">';
      html += '<div style="font-size:12px;font-weight:700;margin-bottom:8px;">' + t("co_save_address_q") + '</div>';
      html += '<div style="display:flex;gap:8px;">';
      html += '<button class="btn-primary" style="flex:1;padding:9px;font-size:12.5px;" data-action="save-relais-address-yes">' + t("yes") + '</button>';
      html += '<button class="btn-secondary" style="flex:1;padding:9px;font-size:12.5px;" data-action="save-relais-address-no">' + t("no") + '</button>';
      html += '</div></div>';
    }
  }

  if (ranked.length === 0) {
    if (quartierFilter) {
      html += '<div class="empty-state" style="padding:24px"><i class="fa-solid fa-shop-slash"></i><div class="title">' + t("category_coming_soon") + '</div>' + t("co_no_pickup_zone") + '</div>';
    } else {
      html += '<div class="empty-state" style="padding:24px"><i class="fa-solid fa-shop-slash"></i><div class="title">' + t("co_no_pickup_any") + '</div>' + t("co_choose_express") + '</div>';
    }
    return html;
  }

  html += '<div style="font-size:11.5px;color:var(--text-dim);margin:2px 0 8px;"><i class="fa-solid fa-list-check"></i> ' + t("co_nearest_list") + (quartierFilter ? ' ' + t("co_nearest_list_in") + ' ' + esc(quartierFilter) : '') + ' ' + t("co_nearest_list_end") + '</div>';
  html += '<div class="relais-shop-list">';
  for (var i = 0; i < ranked.length; i++) {
    var shop = ranked[i].shop;
    var dist = ranked[i].distance;
    var active = f.relaisShopId === shop.id;
    html += '<button type="button" class="relais-shop-card ' + (active ? 'active' : '') + '" data-action="select-relais-shop" data-value="' + shop.id + '">';
    html += '<div class="emoji-thumb"><i class="fa-solid fa-shop"></i></div>';
    html += '<div style="flex:1;text-align:left">';
    html += '<div style="font-weight:700;font-size:13.5px">' + esc(shop.shopName || shop.name) + '</div>';
    html += '<div style="font-size:11px;color:var(--text-dim)">' + esc(shop.quartier || '') + (shop.commune ? ' · ' + esc(shop.commune) : '') + '</div>';
    html += '<div style="font-size:11px;color:var(--text-dim)">' + (dist != null ? dist.toFixed(1) + ' km de vous' : 'Distance inconnue') + ' · <a href="tel:' + esc(shop.phone) + '" style="color:var(--accent)" onclick="event.stopPropagation()"><i class="fa-solid fa-phone"></i> ' + esc(shop.phone) + '</a></div>';
    html += '</div>';
    if (active) html += '<i class="fa-solid fa-circle-check" style="color:var(--accent)"></i>';
    html += '</button>';
  }
  html += '</div>';

  if (f.relaisShopId) {
    var selectedShop = null;
    for (var s = 0; s < ranked.length; s++) { if (ranked[s].shop.id === f.relaisShopId) { selectedShop = ranked[s].shop; break; } }
    if (selectedShop && selectedShop.shopLat != null) {
      html += '<div id="relais-map" style="height:180px;border-radius:14px;overflow:hidden;margin-top:10px;position:relative;isolation:isolate;z-index:0;"></div>';
      window._pendingRelaisMap = { lat: f.buyerLat, lng: f.buyerLng, shop: selectedShop };
    }
  }
  return html;
};
__lzPro.renderSellerProfileSetup = function renderSellerProfileSetup() {
  var p = state.profile;
  var typeInfo = SELLER_TYPES[p.sellerType] || SELLER_TYPES.particulier;
  var gpsOk = p.shopLat != null && p.shopLng != null;
  var fromPublish = !!state.pendingProductPublish;

  var html = '<div class="signup-form-view"><div class="section-title"><i class="fa-solid ' + (fromPublish ? 'fa-map-pin' : typeInfo.icon) + '"></i> ' + (fromPublish ? t("sps_title_publish") : t("sps_title_generic")) + '</div>';
  html += '<div style="font-size:12.5px;color:var(--text-dim);margin-bottom:16px;">' + (fromPublish ? t("sps_explainer_publish") : t("sps_explainer_generic") + ' "' + esc(typeInfo.label) + '" ' + t("sps_explainer_generic_end")) + '</div>';

  // Vendeur international : aucun champ malien à afficher ici. Les deux
  // champs (adresse écrite à la main, agent sourcing) sont indépendants —
  // seul celui qui manque vraiment s'affiche, jamais les deux par principe.
  if (p.sellerType === "international") {
    var agentsForSetup = sourcingAgentsForCountry(p.country);
    var needsAddress = !(p.shopAddress && p.shopAddress.trim());
    var needsAgent = agentsForSetup.length > 0 && !p.sourcingAgentId;

    if (needsAddress) {
      html += '<label class="field-label">' + t("intl_shop_address_label") + '</label>';
      html += '<textarea class="input" rows="2" placeholder="' + t("intl_shop_address_placeholder") + '" data-bind="profile.shopAddress">' + esc(p.shopAddress || '') + '</textarea>';
      html += '<div style="font-size:10.5px;color:var(--text-dim);margin-top:4px;margin-bottom:14px;">' + t("intl_shop_address_hint") + '</div>';
    }
    if (needsAgent) {
      html += '<label class="field-label">' + t("intl_choose_agent") + '</label>';
      html += '<select class="input" data-bind="profile.sourcingAgentId">';
      html += '<option value="">' + t("intl_choose_agent_placeholder") + '</option>';
      for (var agi = 0; agi < agentsForSetup.length; agi++) {
        html += '<option value="' + agentsForSetup[agi].id + '" ' + (p.sourcingAgentId === agentsForSetup[agi].id ? 'selected' : '') + '>' + esc(agentsForSetup[agi].name) + '</option>';
      }
      html += '</select>';
      html += '<div style="font-size:10.5px;color:var(--text-dim);margin-top:4px;">' + t("intl_choose_agent_hint") + '</div>';
    }
    html += '<button class="btn-primary" style="margin-top:20px;" data-action="complete-seller-profile">' + (fromPublish ? t("sps_save_continue") : t("sps_continue")) + ' <i class="fa-solid fa-arrow-right"></i></button>';
    if (fromPublish) {
      html += '<button class="link-btn" style="margin-top:12px;width:100%;text-align:center;color:var(--text-dim);" data-action="cancel-pending-publish">' + t("sps_cancel_publish") + '</button>';
    } else {
      html += '<button class="link-btn" style="margin-top:6px;width:100%;text-align:center;color:var(--text-dim);" data-action="go" data-value="market">' + t("sps_cancel_back_market") + '</button>';
    }
    html += '</div>';
    return html;
  }

  var qDataShop = getQuartiersData();
  var communeOptionsShop = communeSelectOptionsHtml(p.shopCommune, p.shopCommuneProche, t("shop_customize_choose"));
  var quartierListShop = resolveQuartierListForCommune(p.shopCommune, p.shopCommuneProche);
  html += '<label class="field-label">' + t("shop_customize_commune") + ' *</label>';
  html += '<select class="input" data-bind="profile.shopCommune" data-action-change="shop-commune-changed">' + communeOptionsShop + '</select>';
  html += '<label class="field-label">' + t("shop_customize_quartier") + ' *</label>';
  html += renderQuartierFieldWithToggle(p.shopCommune, p.shopCommuneProche, p.shopQuartier, "profile.shopQuartier", "shop-profile", t("shop_customize_choose"));
  html += '<label class="field-label">' + t("sps_landmark") + '</label>';
  html += '<input class="input" placeholder="' + t("shop_customize_landmark_placeholder") + '" value="' + esc(p.shopRepere || '') + '" data-bind="profile.shopRepere" />';
  html += '<label class="field-label">' + t("sps_gps_required") + '</label>';
  html += '<button type="button" class="btn-secondary" style="margin-top:4px" data-action="capture-shop-gps-profile">';
  html += '<i class="fa-solid fa-location-crosshairs"></i> ' + (gpsOk ? t("relais_apply_gps_recapture") : t("vo_locate_activity"));
  html += '</button>';
  html += '<button type="button" class="link-btn" style="width:100%;text-align:center;margin-top:6px;font-size:12px;" data-action="open-manual-location-picker" data-value="shop-profile"><i class="fa-solid fa-map-location-dot"></i> ' + t("sps_choose_other_point") + '</button>';
  html += gpsOk ? ('<div style="font-size:11px;color:var(--success);margin-top:6px">📍 ' + p.shopLat.toFixed(5) + ', ' + p.shopLng.toFixed(5) + '</div>') : '<div style="font-size:11px;color:var(--text-dim);margin-top:6px">' + t("sps_gps_mandatory") + '</div>';

  html += '<button class="btn-primary" style="margin-top:20px;" data-action="complete-seller-profile">' + (fromPublish ? t("sps_save_continue") : t("sps_continue")) + ' <i class="fa-solid fa-arrow-right"></i></button>';
  if (!fromPublish) {
    html += '<button class="link-btn" style="margin-top:12px;width:100%;text-align:center;" data-action="open-seller-type-modal" data-value="profile"><i class="fa-solid fa-rotate"></i> ' + t("sps_change_seller_type") + '</button>';
    html += '<button class="link-btn" style="margin-top:6px;width:100%;text-align:center;color:var(--text-dim);" data-action="go" data-value="market">' + t("sps_cancel_back_market") + '</button>';
  } else {
    html += '<button class="link-btn" style="margin-top:12px;width:100%;text-align:center;color:var(--text-dim);" data-action="cancel-pending-publish">' + t("sps_cancel_publish") + '</button>';
  }
  html += '</div>';
  return html;
};
__lzPro.renderRelaisEditInfo = function renderRelaisEditInfo() {
  var p = state.profile;
  var communeOptions = communeSelectOptionsHtml(p.commune, p.communeProche, t("shop_customize_choose"));
  var quartierListRei = resolveQuartierListForCommune(p.commune, p.communeProche);

  var html = '<button class="link-btn" style="margin-bottom:14px;" data-action="go-back"><i class="fa-solid fa-arrow-left"></i> ' + t("rei_back") + '</button>';
  html += '<div class="section-title">' + t("rei_title") + '</div>';
  html += '<label class="field-label">' + t("rei_shop_name") + '</label>';
  html += '<input class="input" value="' + esc(p.shopName || '') + '" data-bind="profile.shopName" />';
  html += '<label class="field-label">' + t("rei_phone") + '</label>';
  html += '<input class="input" value="' + esc(p.phone || '') + '" data-bind="profile.phone" />';
  html += '<label class="field-label">' + t("shop_customize_commune") + '</label>';
  html += '<select class="input" data-bind="profile.commune" data-action-change="relais-commune-changed">' + communeOptions + '</select>';
  html += '<label class="field-label">' + t("shop_customize_quartier") + '</label>';
  html += renderQuartierFieldWithToggle(p.commune, p.communeProche, p.quartier, "profile.quartier", "relais-profile", t("shop_customize_choose"));
  html += '<label class="field-label">' + t("relais_apply_precision") + '</label>';
  html += '<input class="input" placeholder="' + t("relais_apply_precision_placeholder") + '" value="' + esc(p.addressDetail || '') + '" data-bind="profile.addressDetail" />';
  html += '<label class="field-label">' + t("rei_gps_label") + '</label>';
  html += '<button type="button" class="btn-secondary" style="margin-top:4px" data-action="capture-shop-gps-profile">';
  html += '<i class="fa-solid fa-location-crosshairs"></i> ' + (p.shopLat != null ? t("relais_apply_gps_recapture") : t("rei_locate_shop"));
  html += '</button>';
  html += '<button type="button" class="link-btn" style="width:100%;text-align:center;margin-top:6px;font-size:12px;" data-action="open-manual-location-picker" data-value="shop-profile"><i class="fa-solid fa-map-location-dot"></i> ' + t("sps_choose_other_point") + '</button>';
  if (p.shopLat != null) html += '<div style="font-size:11px;color:var(--success);margin-top:6px">📍 ' + p.shopLat.toFixed(5) + ', ' + p.shopLng.toFixed(5) + '</div>';
  html += '<button class="btn-primary" style="margin-top:20px;" data-action="save-relais-info">' + t("rei_save") + '</button>';
  return html;
};
__lzPro.renderSeller = function renderSeller() {
  var sellerType = state.profile.sellerType || 'particulier';
  var typeInfo = SELLER_TYPES[sellerType] || SELLER_TYPES.particulier;
  var isService = isServiceSeller(state.profile);
  
  var myOrders = [];
  for (var i = 0; i < state.orders.length; i++) {
    var o = state.orders[i];
    if (Array.isArray(o.sellerIds) && o.sellerIds.indexOf(state.profile.id) !== -1) {
      myOrders.push(o);
    } else if (Array.isArray(o.items) && o.items.some(function(it) { return it.sellerId === state.profile.id; })) {
      myOrders.push(o);
    }
  }
  var totalSales = 0;
  for (var k = 0; k < myOrders.length; k++) {
    var o2 = myOrders[k];
    for (var l = 0; l < (o2.items || []).length; l++) {
      if (o2.items[l].sellerId === state.profile.id) {
        totalSales += o2.items[l].price * o2.items[l].qty;
      }
    }
  }
  var ordersCount = myOrders.length;
  var myBookings = state.bookings.filter(function(b) { return b.sellerId === state.profile.id; });
  var newBookingsCount = myBookings.filter(function(b) { return b.status === "Nouvelle"; }).length;
  
  var html = '';
  var hasCover = !!state.profile.shopCoverPhoto;
  var hasAvatar = !!state.profile.shopProfilePhoto;
  if (hasCover) {
    html += '<div style="position:relative;width:100%;' + (hasAvatar ? 'margin-bottom:36px;' : 'margin-bottom:10px;') + '">';
    html += '<div style="position:relative;width:100%;height:130px;border-radius:16px;overflow:hidden;">';
    html += '<img loading="lazy" src="' + state.profile.shopCoverPhoto + '" style="width:100%;height:100%;object-fit:cover;" />';
    html += '<div style="position:absolute;inset:0;top:0;background:linear-gradient(rgba(0,0,0,0.15),rgba(0,0,0,0.05));"></div>';
    html += '</div>';
    html += '<button class="link-btn" style="position:absolute;top:10px;left:10px;margin:0;background:rgba(255,255,255,0.92);padding:5px 12px;border-radius:999px;box-shadow:var(--shadow);" data-action="back-to-vendor-hub"><i class="fa-solid fa-arrow-left"></i> ' + t("seller_back") + '</button>';
    html += '<button class="icon-btn" style="position:absolute;top:10px;right:10px;width:34px;height:34px;background:rgba(255,255,255,0.92);color:var(--text-primary);box-shadow:var(--shadow);" data-action="open-shop-customize" title="Photo et couverture de la boutique"><i class="fa-solid fa-camera"></i></button>';
    if (hasAvatar) {
      // La photo ronde est maintenant EN DEHORS du cadre à coins arrondis de
      // la couverture (qui coupe tout ce qui dépasse) — sinon sa moitié
      // basse disparaissait, coupée net par ce même cadre.
      html += '<img loading="lazy" src="' + state.profile.shopProfilePhoto + '" style="position:absolute;left:14px;bottom:-30px;width:64px;height:64px;border-radius:50%;object-fit:cover;border:3px solid var(--bg-body);box-shadow:var(--shadow);" />';
    }
    html += '</div>';
  } else {
    html += '<div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:14px;">';
    html += '<button class="link-btn" style="margin:0;" data-action="back-to-vendor-hub"><i class="fa-solid fa-arrow-left"></i> ' + t("seller_back") + '</button>';
    html += '<button class="icon-btn" style="width:34px;height:34px;flex-shrink:0;background:var(--bg-body);color:var(--text-primary);border:1.5px solid var(--border-color);" data-action="open-shop-customize" title="Photo et couverture de la boutique"><i class="fa-solid fa-camera"></i></button>';
    html += '</div>';
  }
  html += '<div class="section-title" style="display:flex;align-items:center;gap:10px;">';
  if (hasAvatar && !hasCover) {
    html += '<img loading="lazy" src="' + state.profile.shopProfilePhoto + '" style="width:34px;height:34px;border-radius:50%;object-fit:cover;border:1.5px solid var(--border-color);flex-shrink:0;" />';
  } else if (!hasAvatar) {
    html += '<i class="fa-solid ' + typeInfo.icon + '"></i>';
  }
  html += '<span>' + esc(state.profile.shopName || t("seller_shop_default_name")) + '<span style="font-size:12px;font-weight:500;color:var(--text-dim);display:block;">' + typeInfo.label + (state.profile.sellerSector ? ' · ' + (SECTOR_TYPES[state.profile.sellerSector] ? translateSectorLabel(state.profile.sellerSector) : '') : '') + '</span></span>';
  html += '</div>';
  var myRep = computeSellerReputation(state.profile.id);
  if (myRep.totalOrders >= 3) {
    html += '<div class="reputation-badge" style="margin-bottom:8px;"><i class="fa-solid fa-shield-heart"></i> ' + t("seller_reputation") + ' : ' + myRep.label + ' — ' + myRep.stars.toFixed(1) + '/5 (' + myRep.deliveredOrders + '/' + myRep.totalOrders + ' ' + t("seller_successful_orders") + ')</div>';
  }
  if (myRep.walletVerifiedCount >= 3) {
    html += '<div style="font-size:11px;color:var(--text-dim);margin-bottom:12px;"><i class="fa-solid fa-shield-check" style="color:var(--success);"></i> ' + money(myRep.walletVerifiedTotal) + ' ' + t("seller_verified_sales") + '</div>';
  }
  html += '<button class="btn-secondary" style="width:100%;margin-bottom:14px;" data-action="open-charge-payment"><i class="fa-solid fa-cash-register"></i> ' + t("seller_charge_payment") + '</button>';
  if (isService) {
    html += '<div class="stats-row"><div class="stat-card"><div class="stat-value">' + myBookings.length + '</div><div class="stat-label">' + t("seller_requests_received") + '</div></div>';
    html += '<div class="stat-card"><div class="stat-value">' + newBookingsCount + '</div><div class="stat-label">' + t("seller_new_requests") + '</div></div></div>';
  } else {
    html += '<div class="stats-row"><div class="stat-card"><div class="stat-value">' + money(totalSales, state.profile.country) + '</div><div class="stat-label">' + t("seller_total_sales") + '</div></div>';
    html += '<div class="stat-card"><div class="stat-value">' + ordersCount + '</div><div class="stat-label">' + t("seller_orders_received") + '</div></div></div>';
  }
  var shopBoosted = false;
  for (var bi = 0; bi < state.boosts.length; bi++) {
    if (isBoostActive(state.boosts[bi]) && state.boosts[bi].targetType === "shop" && state.boosts[bi].sellerId === state.profile.id) { shopBoosted = true; break; }
  }
  html += '<button class="btn-secondary" style="margin-bottom:14px;' + (shopBoosted ? 'border-color:#f6c343;color:#a67c00;' : '') + '" data-action="open-boost-modal" data-target-type="shop" data-value="' + state.profile.id + '">';
  html += '<i class="fa-solid fa-rocket"></i> ' + (shopBoosted ? t("seller_boost_shop_active") : t("seller_boost_shop"));
  html += '</button>';
  var gxOwned = (gestionState().companies || []).filter(function(c) { return c.isOwner; })[0];
  html += '<div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap;">';
  html += '<button class="btn-secondary" style="flex:1 1 140px;min-width:0;" data-action="' + (gxOwned ? 'gx-open' : 'gx-create') + '" data-value="' + (gxOwned ? esc(gxOwned.id) : '') + '"><i class="fa-solid fa-book"></i> ' + t("gx_my") + '</button>';
  html += '<button class="btn-secondary" style="flex:1 1 140px;min-width:0;" data-action="open-meta-catalog"><i class="fa-brands fa-facebook"></i> ' + t("meta_btn") + '</button></div>';
  html += '<button class="btn-secondary" style="width:100%;margin-bottom:14px;" data-action="open-vitrine"><i class="fa-solid fa-store"></i> ' + vt("btn") + '</button>';
  if (state.profile.sellerType !== "international") {
    html += '<button class="link-btn" style="width:100%;text-align:center;margin-bottom:10px;" data-action="view-seller-policy"><i class="fa-solid fa-file-lines"></i> Relire la politique d\'utilisation</button>';
  }
  html += '<div class="tab-row" style="flex-wrap:wrap;overflow-x:visible;">';
  html += '<button class="tab-btn ' + (state.sellerTab === "products" ? 'active' : '') + '" data-action="set-seller-tab" data-value="products"><i class="fa-solid fa-boxes-stacked"></i> ' + (isService ? t("seller_tab_services") : t("seller_tab_products")) + '</button>';
  html += '<button class="tab-btn ' + (state.sellerTab === "publish" ? 'active' : '') + '" data-action="set-seller-tab" data-value="publish"><i class="fa-solid fa-plus"></i> ' + t("seller_tab_publish") + '</button>';
  if (isService) {
    html += '<button class="tab-btn ' + (state.sellerTab === "bookings" ? 'active' : '') + '" data-action="set-seller-tab" data-value="bookings"><i class="fa-solid fa-calendar-check"></i> ' + t("seller_tab_bookings") + (newBookingsCount > 0 ? ' (' + newBookingsCount + ')' : '') + '</button>';
  } else {
    html += '<button class="tab-btn ' + (state.sellerTab === "orders" ? 'active' : '') + '" data-action="set-seller-tab" data-value="orders"><i class="fa-solid fa-receipt"></i> ' + t("seller_tab_orders") + (state.profile.hasNewSellerOrderAlert ? '<span class="nav-alert-dot"></span>' : '') + '</button>';
  }
  html += '</div>';
  if (state.sellerTab === "products") html += renderSellerProductsList();
  else if (state.sellerTab === "publish") html += renderSellerProducts();
  else if (state.sellerTab === "bookings") html += renderSellerBookings();
  else html += renderSellerOrders();
  return html;
};
__lzPro.renderSellerBookings = function renderSellerBookings() {
  var myBookings = state.bookings.filter(function(b) { return b.sellerId === state.profile.id; });
  myBookings.sort(function(a, b) { return b.createdAt - a.createdAt; });
  if (myBookings.length === 0) {
    return '<div class="empty-state"><i class="fa-solid fa-calendar-xmark"></i><div class="title">' + t("bookings_none") + '</div></div>';
  }
  var html = '';
  for (var i = 0; i < myBookings.length; i++) {
    var b = myBookings[i];
    html += '<div class="card-row" style="flex-direction:column;align-items:stretch">';
    html += '<div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:8px">';
    html += '<span style="font-weight:700">' + esc(b.productName) + '</span>';
    html += '<span class="status-pill"><i class="fa-solid ' + BOOKING_STATUS_ICONS[b.status] + '"></i> ' + b.status + '</span>';
    html += '</div>';
    html += '<div style="font-size:12.5px;color:var(--text-dim);margin-bottom:4px"><i class="fa-solid fa-user"></i> ' + esc(b.buyerName) + ' · <a href="tel:' + esc(b.buyerPhone) + '" style="color:var(--accent)">' + esc(b.buyerPhone) + '</a></div>';
    if (b.note) html += '<div style="font-size:12.5px;margin-bottom:4px;font-style:italic;">"' + esc(b.note) + '"</div>';
    html += '<div style="font-weight:700;font-size:13px;margin-top:4px">' + money(b.price) + '</div>';
    if (b.paymentStatus === "paid") html += '<div style="margin-top:6px;font-size:11.5px;color:var(--success);"><i class="fa-solid fa-circle-check"></i> ' + t("bk_seller_paid") + '</div>';
    else if (b.status === "Confirmée") html += '<div style="margin-top:6px;font-size:11.5px;color:var(--text-dim);"><i class="fa-solid fa-hourglass-half"></i> ' + t("bk_seller_wait_pay") + '</div>';
    html += '<div class="status-actions">';
    for (var s = 0; s < BOOKING_STATUS_FLOW.length; s++) {
      var st = BOOKING_STATUS_FLOW[s];
      html += '<button class="' + (b.status === st ? 'active' : '') + '" data-action="set-booking-status" data-order="' + b.id + '" data-value="' + st + '">' + translateStatus(st) + '</button>';
    }
    html += '</div></div>';
  }
  return html;
};
__lzPro.renderSellerProducts = function renderSellerProducts() {
  var d = state.productDraft;
  var editing = !!state.editingProductId;
  var sellerType = state.profile.sellerType || 'particulier';
  var sellerSector = state.profile.sellerSector || null;
  var isMultiCategorySeller = sellerType === 'particulier' || (sellerType === 'entreprise' && (sellerSector === 'boutique' || !sellerSector));
  // Filet de sécurité : un brouillon resté en mémoire (ou rechargé depuis une
  // session précédente) peut porter une catégorie qui ne devrait plus jamais
  // s'appliquer à ce vendeur — par exemple si le compte est passé (ou a
  // toujours été) un secteur de service entretemps. On la corrige ici, à
  // chaque affichage du formulaire d'ajout, plutôt que seulement au moment
  // où un nouveau brouillon vide est créé.
  if (!editing && isServiceSeller(state.profile) && d.category !== "Autre") {
    d.category = "Autre";
  }

  // Pour les vendeurs qui touchent plusieurs catégories (particulier, boutique),
  // on demande d'abord la catégorie — chaque catégorie a ensuite sa propre
  // fiche dédiée, plutôt qu'un unique formulaire générique.
  if (!editing && isMultiCategorySeller && !state.productCategoryConfirmed) {
    return renderProductCategoryPicker();
  }

  var stockLabel = 'Stock';
  if (d.isQuantifiable === undefined) d.isQuantifiable = true;
  var hideStock = !d.isQuantifiable;
  var typeFields = '';

  if (sellerType === 'restaurant') {
    stockLabel = 'Portions disponibles';
    typeFields = '<label class="field-label">' + t("sfield_tempsPreparation") + '</label><input class="input" placeholder="' + t("ph_20min") + '" value="' + esc(d.tempsPreparation || '') + '" data-bind="productDraft.tempsPreparation" />';
    typeFields += '<label class="field-label">' + t("sfield_ingredients") + '</label><textarea class="input" rows="2" placeholder="' + t("ph_liste_ingredients") + '" data-bind="productDraft.ingredients">' + esc(d.ingredients || '') + '</textarea>';
    typeFields += '<label class="field-label">' + t("sfield_disponibleAujourdhui") + '</label><select class="input" data-bind="productDraft.disponibleAujourdhui"><option value="oui" ' + (d.disponibleAujourdhui === 'oui' ? 'selected' : '') + '>' + t("yes") + '</option><option value="non" ' + (d.disponibleAujourdhui === 'non' ? 'selected' : '') + '>' + t("no") + '</option></select>';
  } else if (sellerType === 'agriculteur') {
    typeFields = '<label class="field-label">' + t("sfield_provenance") + '</label><input class="input" placeholder="' + t("ph_region_sikasso") + '" value="' + esc(d.provenance || '') + '" data-bind="productDraft.provenance" />';
  } else if (sellerType === 'international') {
    // Ces trois champs sont ceux qui font tourner tout le système de
    // groupage : le MOQ bloque l'achat en dessous du seuil (voir le
    // panier), le poids/volume servent au calcul du transport maritime vs
    // aérien — jamais optionnels pour ce type de vendeur.
    typeFields = '<label class="field-label">' + t("sfield_moq") + '</label><input class="input" type="number" min="1" placeholder="' + t("ph_moq") + '" value="' + esc(d.moq || '') + '" data-bind="productDraft.moq" />';
    typeFields += '<label class="field-label">' + t("sfield_poids_kg") + '</label><input class="input" type="number" step="0.01" min="0" placeholder="' + t("ph_poids_kg") + '" value="' + esc(d.poidsKg || '') + '" data-bind="productDraft.poidsKg" />';
    // Volume : trois dimensions en cm, bien plus faciles à mesurer qu'un
    // volume en m³ (peu de vendeurs savent qu'une boîte de 30×20×10 cm fait
    // 0,006 m³). Le m³ est calculé automatiquement à la publication.
    typeFields += '<label class="field-label">' + t("sfield_dimensions_cm") + '</label>';
    typeFields += '<div style="display:flex;gap:6px;">';
    typeFields += '<input class="input" style="flex:1;min-width:0;" type="number" step="0.1" min="0" placeholder="' + t("ph_dim_l") + '" value="' + esc(d.dimL || '') + '" data-bind="productDraft.dimL" />';
    typeFields += '<input class="input" style="flex:1;min-width:0;" type="number" step="0.1" min="0" placeholder="' + t("ph_dim_w") + '" value="' + esc(d.dimW || '') + '" data-bind="productDraft.dimW" />';
    typeFields += '<input class="input" style="flex:1;min-width:0;" type="number" step="0.1" min="0" placeholder="' + t("ph_dim_h") + '" value="' + esc(d.dimH || '') + '" data-bind="productDraft.dimH" />';
    typeFields += '</div>';
    var dimVolPreview = (Number(d.dimL) > 0 && Number(d.dimW) > 0 && Number(d.dimH) > 0) ? (Number(d.dimL) * Number(d.dimW) * Number(d.dimH) / 1000000) : (Number(d.volumeM3) || 0);
    if (dimVolPreview > 0) {
      typeFields += '<div style="font-size:10.5px;color:var(--text-dim);margin-top:3px;">' + t("dim_volume_calc") + ' : ' + dimVolPreview.toFixed(4) + ' m³</div>';
    }
    typeFields += '<label class="field-label">' + t("sfield_transport_modes") + '</label><select class="input" data-bind="productDraft.transportModes"><option value="both" ' + (d.transportModes === 'both' || !d.transportModes ? 'selected' : '') + '>' + t("opt_transport_both") + '</option><option value="maritime" ' + (d.transportModes === 'maritime' ? 'selected' : '') + '>' + t("opt_transport_maritime") + '</option><option value="aerien" ' + (d.transportModes === 'aerien' ? 'selected' : '') + '>' + t("opt_transport_aerien") + '</option></select>';
    // Deux champs simples et optionnels, en plus des 4 champs logistiques
    // ci-dessus — comme le font les grandes plateformes B2B (Alibaba,
    // IndiaMART) : juste de quoi rassurer l'acheteur, sans transformer la
    // publication en fiche technique lourde (specs carton/CBM/palette,
    // elles, restent gérées directement avec le fournisseur).
    typeFields += '<label class="field-label">' + t("sfield_materiau") + '</label><input class="input" placeholder="' + t("ph_materiau_generique") + '" value="' + esc(d.materiau || '') + '" data-bind="productDraft.materiau" />';
    typeFields += '<label class="field-label">' + t("sfield_garantie") + '</label><input class="input" placeholder="' + t("ph_3mois_aucune") + '" value="' + esc(d.garantie || '') + '" data-bind="productDraft.garantie" />';
  } else if (sellerType === 'entreprise') {
    if (sellerSector === 'education') {
      stockLabel = 'Places disponibles';
      typeFields = '<label class="field-label">' + t("sfield_dureeFormation") + '</label><input class="input" placeholder="' + t("ph_3mois_2ans") + '" value="' + esc(d.dureeFormation || '') + '" data-bind="productDraft.dureeFormation" />';
      typeFields += '<label class="field-label">' + t("sfield_niveauRequis") + '</label><input class="input" placeholder="' + t("ph_bac_prerequis") + '" value="' + esc(d.niveauRequis || '') + '" data-bind="productDraft.niveauRequis" />';
      typeFields += '<label class="field-label">' + t("sfield_diplomeDelivre") + '</label><select class="input" data-bind="productDraft.diplomeDelivre"><option value="oui" ' + (d.diplomeDelivre === 'oui' ? 'selected' : '') + '>' + t("yes") + '</option><option value="non" ' + (d.diplomeDelivre === 'non' ? 'selected' : '') + '>' + t("opt_non_attestation") + '</option></select>';
      typeFields += '<label class="field-label">' + t("sfield_modeFormation") + '</label><select class="input" data-bind="productDraft.modeFormation"><option value="presentiel" ' + (d.modeFormation === 'presentiel' ? 'selected' : '') + '>' + t("opt_presentiel") + '</option><option value="en_ligne" ' + (d.modeFormation === 'en_ligne' ? 'selected' : '') + '>' + t("opt_en_ligne") + '</option><option value="hybride" ' + (d.modeFormation === 'hybride' ? 'selected' : '') + '>' + t("opt_hybride") + '</option></select>';
      typeFields += '<label class="field-label">' + t("sfield_prochaineRentree") + '</label><input class="input" placeholder="' + t("ph_date_rentree") + '" value="' + esc(d.prochaineRentree || '') + '" data-bind="productDraft.prochaineRentree" />';
    } else if (sellerSector === 'sante') {
      stockLabel = 'Disponibilité (créneaux/jour)';
      typeFields = '<label class="field-label">' + t("sfield_dureeActe") + '</label><input class="input" placeholder="' + t("ph_30min") + '" value="' + esc(d.dureeActe || '') + '" data-bind="productDraft.dureeActe" />';
      typeFields += '<label class="field-label">' + t("sfield_surRendezVous") + '</label><select class="input" data-bind="productDraft.surRendezVous"><option value="oui" ' + (d.surRendezVous === 'oui' ? 'selected' : '') + '>' + t("yes") + '</option><option value="non" ' + (d.surRendezVous === 'non' ? 'selected' : '') + '>' + t("no") + '</option></select>';
    } else if (sellerSector === 'beaute') {
      stockLabel = 'Disponibilité (créneaux/jour)';
      typeFields = '<label class="field-label">' + t("sfield_dureeSoin") + '</label><input class="input" placeholder="' + t("ph_1heure") + '" value="' + esc(d.dureeSoin || '') + '" data-bind="productDraft.dureeSoin" />';
      typeFields += '<label class="field-label">' + t("sfield_surRendezVous") + '</label><select class="input" data-bind="productDraft.surRendezVous"><option value="oui" ' + (d.surRendezVous === 'oui' ? 'selected' : '') + '>' + t("yes") + '</option><option value="non" ' + (d.surRendezVous === 'non' ? 'selected' : '') + '>' + t("no") + '</option></select>';
      typeFields += '<label class="field-label">' + t("sfield_serviceADomicile") + '</label><select class="input" data-bind="productDraft.serviceADomicile"><option value="non" ' + (d.serviceADomicile === 'non' ? 'selected' : '') + '>' + t("no") + '</option><option value="oui" ' + (d.serviceADomicile === 'oui' ? 'selected' : '') + '>' + t("yes") + '</option></select>';
    } else if (sellerSector === 'automobile') {
      stockLabel = 'Disponibilité (véhicules/jour)';
      typeFields = '<label class="field-label">' + t("sfield_typeServiceAuto") + '</label><select class="input" data-bind="productDraft.typeServiceAuto"><option value="reparation" ' + (d.typeServiceAuto === 'reparation' ? 'selected' : '') + '>' + t("opt_reparation") + '</option><option value="vente" ' + (d.typeServiceAuto === 'vente' ? 'selected' : '') + '>' + t("opt_vente") + '</option><option value="lavage" ' + (d.typeServiceAuto === 'lavage' ? 'selected' : '') + '>' + t("opt_lavage") + '</option><option value="pieces" ' + (d.typeServiceAuto === 'pieces' ? 'selected' : '') + '>' + t("opt_pieces_detachees") + '</option></select>';
      typeFields += '<label class="field-label">' + t("sfield_delaiIntervention") + '</label><input class="input" placeholder="' + t("ph_sous24h") + '" value="' + esc(d.delaiIntervention || '') + '" data-bind="productDraft.delaiIntervention" />';
      typeFields += '<label class="field-label">' + t("sfield_garantie") + '</label><input class="input" placeholder="' + t("ph_3mois_aucune") + '" value="' + esc(d.garantie || '') + '" data-bind="productDraft.garantie" />';
    } else if (sellerSector === 'hotellerie') {
      stockLabel = 'Chambres disponibles';
      typeFields = '<label class="field-label">' + t("sfield_capacite") + '</label><input class="input" type="number" placeholder="' + t("ph_ex2") + '" value="' + esc(d.capacite || '') + '" data-bind="productDraft.capacite" />';
      typeFields += '<label class="field-label">' + t("sfield_petitDejeuner") + '</label><select class="input" data-bind="productDraft.petitDejeuner"><option value="non" ' + (d.petitDejeuner === 'non' ? 'selected' : '') + '>' + t("no") + '</option><option value="oui" ' + (d.petitDejeuner === 'oui' ? 'selected' : '') + '>' + t("yes") + '</option></select>';
    } else if (sellerSector === 'decoration') {
      typeFields = '<label class="field-label">' + t("sfield_typePrestationDeco") + '</label><input class="input" placeholder="' + t("ph_deco_salle") + '" value="' + esc(d.typePrestationDeco || '') + '" data-bind="productDraft.typePrestationDeco" />';
      typeFields += '<label class="field-label">' + t("sfield_delaiPreparationDeco") + '</label><input class="input" placeholder="' + t("ph_48h_semaine") + '" value="' + esc(d.delaiPreparationDeco || '') + '" data-bind="productDraft.delaiPreparationDeco" />';
    } else if (sellerSector === 'evenementiel') {
      typeFields = '<label class="field-label">' + t("sfield_typeEvenement") + '</label><input class="input" placeholder="' + t("ph_mariage_anniv") + '" value="' + esc(d.typeEvenement || '') + '" data-bind="productDraft.typeEvenement" />';
      typeFields += '<label class="field-label">' + t("sfield_capaciteEvenement") + '</label><input class="input" type="number" placeholder="' + t("ph_ex100") + '" value="' + esc(d.capaciteEvenement || '') + '" data-bind="productDraft.capaciteEvenement" />';
    }
    // boutique / autre : pas de champs supplémentaires spécifiques au vendeur
  }

  var isDig = isDigitalCategory(d.category);
  if (isDig) { typeFields = renderDigitalPublishFields(d); hideStock = true; }
  // Champs propres à la CATÉGORIE choisie — s'appliquent à tout vendeur de
  // produits physiques (particulier, boutique...), indépendamment de son
  // propre type, puisque n'importe qui peut vendre un bijou ou un cosmétique.
  if (!typeFields) {
    if (d.category === "Bijoux & Accessoires") {
      typeFields = '<label class="field-label">' + t("sfield_materiau_bijou") + '</label><input class="input" placeholder="' + t("ph_or_argent") + '" value="' + esc(d.materiau || '') + '" data-bind="productDraft.materiau" />';
      typeFields += '<label class="field-label">' + t("sfield_poids_opt") + '</label><input class="input" placeholder="' + t("ph_15g") + '" value="' + esc(d.poidsBijou || '') + '" data-bind="productDraft.poidsBijou" />';
    } else if (d.category === "Beauté & Cosmétiques") {
      typeFields = '<label class="field-label">' + t("sfield_contenance_vol") + '</label><input class="input" placeholder="' + t("ph_200ml_50g") + '" value="' + esc(d.contenance || '') + '" data-bind="productDraft.contenance" />';
      typeFields += '<label class="field-label">' + t("sfield_type_peau2") + '</label><input class="input" placeholder="' + t("ph_peau_grasse") + '" value="' + esc(d.typePeauUsage || '') + '" data-bind="productDraft.typePeauUsage" />';
      typeFields += '<label class="field-label">' + t("sfield_ingr_princ") + '</label><textarea class="input" rows="2" placeholder="' + t("ph_karite_argan") + '" data-bind="productDraft.ingredientsCosmetique">' + esc(d.ingredientsCosmetique || '') + '</textarea>';
      typeFields += '<label class="field-label">' + t("sfield_datePeremption") + '</label><input class="input" placeholder="' + t("ph_date_exp") + '" value="' + esc(d.datePeremption || '') + '" data-bind="productDraft.datePeremption" />';
    } else if (d.category === "Électronique & Téléphones" || d.category === "Informatique") {
      typeFields = '<label class="field-label">' + t("sfield_marqueElectro") + '</label><input class="input" placeholder="' + t("ph_marque_electro1") + '" value="' + esc(d.marqueElectro || '') + '" data-bind="productDraft.marqueElectro" />';
      typeFields += '<label class="field-label">' + t("sfield_modele") + '</label><input class="input" placeholder="' + t("ph_modele_electro") + '" value="' + esc(d.modeleElectro || '') + '" data-bind="productDraft.modeleElectro" />';
      typeFields += '<label class="field-label">' + t("sfield_etatElectro") + '</label><select class="input" data-bind="productDraft.etatElectro"><option value="neuf" selected>' + t("new_condition") + '</option></select>';
      typeFields += '<label class="field-label">' + t("sfield_garantieElectro") + '</label><input class="input" placeholder="' + t("ph_6mois_aucune") + '" value="' + esc(d.garantieElectro || '') + '" data-bind="productDraft.garantieElectro" />';
      typeFields += '<label class="field-label">' + t("sfield_specs_opt") + '</label><input class="input" placeholder="' + t("ph_stockage_ram") + '" value="' + esc(d.specsElectro || '') + '" data-bind="productDraft.specsElectro" />';
    } else if (d.category === "Électroménager") {
      typeFields = '<label class="field-label">' + t("sfield_marqueElectro") + '</label><input class="input" placeholder="' + t("ph_marque_electro2") + '" value="' + esc(d.marqueElectro || '') + '" data-bind="productDraft.marqueElectro" />';
      typeFields += '<label class="field-label">' + t("sfield_puissanceElectro") + '</label><input class="input" placeholder="' + t("ph_1500w_200l") + '" value="' + esc(d.puissanceElectro || '') + '" data-bind="productDraft.puissanceElectro" />';
      typeFields += '<label class="field-label">' + t("sfield_etatElectro") + '</label><select class="input" data-bind="productDraft.etatElectro"><option value="neuf" selected>' + t("new_condition") + '</option></select>';
      typeFields += '<label class="field-label">' + t("sfield_garantieElectro") + '</label><input class="input" placeholder="' + t("ph_12mois_aucune") + '" value="' + esc(d.garantieElectro || '') + '" data-bind="productDraft.garantieElectro" />';
    } else if (d.category === "Agriculture & Élevage") {
      typeFields = '<label class="field-label">' + t("sfield_quantitePoidsAgri") + '</label><input class="input" placeholder="' + t("ph_ex50") + '" value="' + esc(d.quantitePoidsAgri || '') + '" data-bind="productDraft.quantitePoidsAgri" />';
      typeFields += '<label class="field-label">' + t("sfield_uniteVenteAgri") + '</label><select class="input" data-bind="productDraft.uniteVenteAgri"><option value="kg" ' + (d.uniteVenteAgri === 'kg' ? 'selected' : '') + '>' + t("opt_kg") + '</option><option value="sac" ' + (d.uniteVenteAgri === 'sac' ? 'selected' : '') + '>' + t("opt_sac") + '</option><option value="tas" ' + (d.uniteVenteAgri === 'tas' ? 'selected' : '') + '>' + t("opt_tas") + '</option><option value="unite" ' + (d.uniteVenteAgri === 'unite' ? 'selected' : '') + '>Unité (tête de bétail…)</option></select>';
      typeFields += '<label class="field-label">' + t("sfield_provenance") + '</label><input class="input" placeholder="' + t("ph_region_sikasso") + '" value="' + esc(d.provenance || '') + '" data-bind="productDraft.provenance" />';
      typeFields += '<label class="field-label">' + t("sfield_saisonRecolte") + '</label><input class="input" placeholder="' + t("ph_oct_dec") + '" value="' + esc(d.saisonRecolte || '') + '" data-bind="productDraft.saisonRecolte" />';
      typeFields += '<label class="field-label">' + t("sfield_fraicheurAgri") + '</label><input class="input" placeholder="' + t("ph_recolte_matin") + '" value="' + esc(d.fraicheurAgri || '') + '" data-bind="productDraft.fraicheurAgri" />';
      typeFields += '<label class="field-label">' + t("sfield_etatFraicheur") + '</label><select class="input" data-bind="productDraft.etatFraicheur"><option value="" ' + (!d.etatFraicheur ? 'selected' : '') + '>—</option><option value="frais" ' + (d.etatFraicheur === 'frais' ? 'selected' : '') + '>' + t("opt_frais") + '</option><option value="sec" ' + (d.etatFraicheur === 'sec' ? 'selected' : '') + '>' + t("opt_sec") + '</option></select>';
    } else if (d.category === "Automobile & Moto") {
      typeFields = '<label class="field-label">' + t("sfield_marqueAuto") + '</label><input class="input" placeholder="' + t("ph_toyota_djakarta") + '" value="' + esc(d.marqueAuto || '') + '" data-bind="productDraft.marqueAuto" />';
      typeFields += '<label class="field-label">' + t("sfield_anneeAuto") + '</label><input class="input" placeholder="' + t("ph_2018") + '" value="' + esc(d.anneeAuto || '') + '" data-bind="productDraft.anneeAuto" />';
      typeFields += '<label class="field-label">' + t("sfield_etatElectro") + '</label><select class="input" data-bind="productDraft.etatAuto"><option value="neuf" selected>' + t("new_condition") + '</option></select>';
      typeFields += '<label class="field-label">' + t("sfield_kilometrageAuto") + '</label><input class="input" placeholder="' + t("ph_85000km") + '" value="' + esc(d.kilometrageAuto || '') + '" data-bind="productDraft.kilometrageAuto" />';
    } else if (d.category === "Mode Femme" || d.category === "Mode Homme") {
      typeFields = '<label class="field-label">' + t("sfield_materiau") + '</label><input class="input" placeholder="' + t("ph_coton_wax_long") + '" value="' + esc(d.matiereMode || '') + '" data-bind="productDraft.matiereMode" />';
      typeFields += '<label class="field-label">' + t("sfield_occasionMode") + '</label><select class="input" data-bind="productDraft.occasionMode"><option value="quotidien" ' + (d.occasionMode === 'quotidien' ? 'selected' : '') + '>' + t("opt_quotidien") + '</option><option value="ceremonie" ' + (d.occasionMode === 'ceremonie' ? 'selected' : '') + '>' + t("opt_ceremonie") + '</option><option value="soiree" ' + (d.occasionMode === 'soiree' ? 'selected' : '') + '>' + t("opt_soiree") + '</option><option value="travail" ' + (d.occasionMode === 'travail' ? 'selected' : '') + '>' + t("opt_travail") + '</option><option value="sport" ' + (d.occasionMode === 'sport' ? 'selected' : '') + '>' + t("opt_sport") + '</option></select>';
      typeFields += '<label class="field-label">' + t("sfield_etatElectro") + '</label><select class="input" data-bind="productDraft.etatMode"><option value="neuf" selected>' + t("new_condition") + '</option></select>';
    } else if (d.category === "Mode Enfant") {
      typeFields = '<label class="field-label">' + t("sfield_ageRecommande") + '</label><input class="input" placeholder="' + t("ph_age_enfant") + '" value="' + esc(d.ageRecommande || '') + '" data-bind="productDraft.ageRecommande" />';
      typeFields += '<label class="field-label">' + t("sfield_genreEnfant") + '</label><select class="input" data-bind="productDraft.genreEnfant"><option value="mixte" ' + (d.genreEnfant === 'mixte' ? 'selected' : '') + '>' + t("opt_mixte") + '</option><option value="fille" ' + (d.genreEnfant === 'fille' ? 'selected' : '') + '>' + t("opt_fille") + '</option><option value="garcon" ' + (d.genreEnfant === 'garcon' ? 'selected' : '') + '>' + t("opt_garcon") + '</option></select>';
      typeFields += '<label class="field-label">' + t("sfield_materiau") + '</label><input class="input" placeholder="' + t("ph_coton_wax_short") + '" value="' + esc(d.matiereMode || '') + '" data-bind="productDraft.matiereMode" />';
      typeFields += '<label class="field-label">' + t("sfield_etatElectro") + '</label><select class="input" data-bind="productDraft.etatMode"><option value="neuf" selected>' + t("new_condition") + '</option></select>';
    } else if (d.category === "Chaussures") {
      typeFields = '<label class="field-label">' + t("sfield_typeChaussure") + '</label><input class="input" placeholder="' + t("ph_sport_ville") + '" value="' + esc(d.typeChaussure || '') + '" data-bind="productDraft.typeChaussure" />';
      typeFields += '<label class="field-label">' + t("sfield_materiau") + '</label><input class="input" placeholder="' + t("ph_cuir_synth") + '" value="' + esc(d.matiereChaussure || '') + '" data-bind="productDraft.matiereChaussure" />';
      typeFields += '<label class="field-label">' + t("sfield_etatElectro") + '</label><select class="input" data-bind="productDraft.etatChaussure"><option value="neuf" selected>' + t("new_condition") + '</option></select>';
    } else if (d.category === "Solaire & Énergie") {
      typeFields = '<label class="field-label">' + t("sfield_typeChaussure") + '</label><input class="input" placeholder="' + t("ph_panneau_solaire") + '" value="' + esc(d.typeSolaire || '') + '" data-bind="productDraft.typeSolaire" />';
      typeFields += '<label class="field-label">' + t("sfield_puissanceSolaire") + '</label><input class="input" placeholder="' + t("ph_100w") + '" value="' + esc(d.puissanceSolaire || '') + '" data-bind="productDraft.puissanceSolaire" />';
      typeFields += '<label class="field-label">' + t("sfield_autonomieSolaire") + '</label><input class="input" placeholder="' + t("ph_8heures") + '" value="' + esc(d.autonomieSolaire || '') + '" data-bind="productDraft.autonomieSolaire" />';
      typeFields += '<label class="field-label">' + t("sfield_garantieElectro") + '</label><input class="input" placeholder="' + t("ph_12mois_aucune") + '" value="' + esc(d.garantieSolaire || '') + '" data-bind="productDraft.garantieSolaire" />';
    } else if (d.category === "Maison & Décoration") {
      typeFields = '<label class="field-label">' + t("sfield_materiau") + '</label><input class="input" placeholder="' + t("ph_bois_metal") + '" value="' + esc(d.matiereMaison || '') + '" data-bind="productDraft.matiereMaison" />';
      typeFields += '<label class="field-label">' + t("sfield_dimensionsMaison") + '</label><input class="input" placeholder="' + t("ph_120x60") + '" value="' + esc(d.dimensionsMaison || '') + '" data-bind="productDraft.dimensionsMaison" />';
      typeFields += '<label class="field-label">' + t("sfield_styleMaison") + '</label><input class="input" placeholder="' + t("ph_moderne_trad") + '" value="' + esc(d.styleMaison || '') + '" data-bind="productDraft.styleMaison" />';
    } else if (d.category === "Cuisine & Ustensiles") {
      typeFields = '<label class="field-label">' + t("sfield_materiau") + '</label><input class="input" placeholder="' + t("ph_inox_plastique") + '" value="' + esc(d.matiereCuisine || '') + '" data-bind="productDraft.matiereCuisine" />';
      typeFields += '<label class="field-label">' + t("sfield_nb_pieces_lot") + '</label><input class="input" placeholder="' + t("ph_ex12") + '" value="' + esc(d.nbPiecesCuisine || '') + '" data-bind="productDraft.nbPiecesCuisine" />';
    } else if (d.category === "Alimentation & Épicerie") {
      typeFields = '<label class="field-label">' + t("sfield_provenance_opt") + '</label><input class="input" placeholder="' + t("ph_region_segou") + '" value="' + esc(d.origineAlim || '') + '" data-bind="productDraft.origineAlim" />';
      typeFields += '<label class="field-label">' + t("sfield_etatFraicheur") + '</label><select class="input" data-bind="productDraft.etatFraicheur"><option value="" ' + (!d.etatFraicheur ? 'selected' : '') + '>—</option><option value="frais" ' + (d.etatFraicheur === 'frais' ? 'selected' : '') + '>' + t("opt_frais") + '</option><option value="sec" ' + (d.etatFraicheur === 'sec' ? 'selected' : '') + '>' + t("opt_sec") + '</option></select>';
      typeFields += '<label class="field-label">' + t("sfield_ingr_comp_opt") + '</label><textarea class="input" rows="2" data-bind="productDraft.ingredientsAlim">' + esc(d.ingredientsAlim || '') + '</textarea>';
      typeFields += '<label class="field-label">' + t("sfield_datePeremption") + '</label><input class="input" placeholder="' + t("ph_date_exp") + '" value="' + esc(d.datePeremption || '') + '" data-bind="productDraft.datePeremption" />';
    } else if (d.category === "Boissons") {
      typeFields = '<label class="field-label">' + t("sfield_typeChaussure") + '</label><input class="input" placeholder="' + t("ph_jus_soda") + '" value="' + esc(d.typeBoisson || '') + '" data-bind="productDraft.typeBoisson" />';
      typeFields += '<label class="field-label">' + t("sfield_contientAlcool") + '</label><select class="input" data-bind="productDraft.contientAlcool"><option value="non" ' + (d.contientAlcool === 'non' ? 'selected' : '') + '>' + t("no") + '</option><option value="oui" ' + (d.contientAlcool === 'oui' ? 'selected' : '') + '>' + t("yes") + '</option></select>';
      typeFields += '<label class="field-label">' + t("sfield_datePeremption") + '</label><input class="input" placeholder="' + t("ph_date_exp") + '" value="' + esc(d.datePeremption || '') + '" data-bind="productDraft.datePeremption" />';
    } else if (d.category === "Bricolage & Outillage") {
      typeFields = '<label class="field-label">' + t("sfield_typeOutil") + '</label><input class="input" placeholder="' + t("ph_perceuse_marteau") + '" value="' + esc(d.typeOutil || '') + '" data-bind="productDraft.typeOutil" />';
      typeFields += '<label class="field-label">' + t("sfield_alimentationOutil") + '</label><select class="input" data-bind="productDraft.alimentationOutil"><option value="manuel" ' + (d.alimentationOutil === 'manuel' ? 'selected' : '') + '>' + t("opt_manuel") + '</option><option value="electrique" ' + (d.alimentationOutil === 'electrique' ? 'selected' : '') + '>' + t("opt_electrique") + '</option><option value="batterie" ' + (d.alimentationOutil === 'batterie' ? 'selected' : '') + '>' + t("opt_sur_batterie") + '</option></select>';
      typeFields += '<label class="field-label">' + t("sfield_etatElectro") + '</label><select class="input" data-bind="productDraft.etatOutil"><option value="neuf" selected>' + t("new_condition") + '</option></select>';
      typeFields += '<label class="field-label">' + t("sfield_garantieElectro") + '</label><input class="input" placeholder="' + t("ph_12mois_aucune") + '" value="' + esc(d.garantieOutil || '') + '" data-bind="productDraft.garantieOutil" />';
    } else if (d.category === "Sport & Loisirs") {
      typeFields = '<label class="field-label">' + t("sfield_typeActiviteSport") + '</label><input class="input" placeholder="' + t("ph_football_fitness") + '" value="' + esc(d.typeActiviteSport || '') + '" data-bind="productDraft.typeActiviteSport" />';
      typeFields += '<label class="field-label">' + t("sfield_etatElectro") + '</label><select class="input" data-bind="productDraft.etatSport"><option value="neuf" selected>' + t("new_condition") + '</option></select>';
    } else if (d.category === "Bébé & Puériculture") {
      typeFields = '<label class="field-label">' + t("sfield_ageRecommande") + '</label><input class="input" placeholder="' + t("ph_age_bebe") + '" value="' + esc(d.ageRecommande || '') + '" data-bind="productDraft.ageRecommande" />';
      typeFields += '<label class="field-label">' + t("sfield_matiere_textile") + '</label><input class="input" placeholder="' + t("ph_coton_seul") + '" value="' + esc(d.matiereMode || '') + '" data-bind="productDraft.matiereMode" />';
      typeFields += '<label class="field-label">' + t("sfield_etatElectro") + '</label><select class="input" data-bind="productDraft.etatMode"><option value="neuf" selected>' + t("new_condition") + '</option></select>';
    } else if (d.category === "Bureautique & Fournitures") {
      typeFields = '<label class="field-label">' + t("sfield_typeChaussure") + '</label><input class="input" placeholder="' + t("ph_papeterie") + '" value="' + esc(d.typeBureautique || '') + '" data-bind="productDraft.typeBureautique" />';
      typeFields += '<label class="field-label">' + t("sfield_etatElectro") + '</label><select class="input" data-bind="productDraft.etatBureautique"><option value="neuf" selected>' + t("new_condition") + '</option></select>';
    } else if (d.category === "Art & Artisanat local") {
      typeFields = '<label class="field-label">' + t("sfield_materiau") + '</label><input class="input" placeholder="' + t("ph_bois_bronze") + '" value="' + esc(d.matiereArtisanat || '') + '" data-bind="productDraft.matiereArtisanat" />';
      typeFields += '<label class="field-label">' + t("sfield_origineArtisanat") + '</label><input class="input" placeholder="' + t("ph_segou_dogon") + '" value="' + esc(d.origineArtisanat || '') + '" data-bind="productDraft.origineArtisanat" />';
      typeFields += '<label class="field-label">' + t("sfield_faitMainArtisanat") + '</label><select class="input" data-bind="productDraft.faitMainArtisanat"><option value="oui" ' + (d.faitMainArtisanat === 'oui' ? 'selected' : '') + '>' + t("yes") + '</option><option value="non" ' + (d.faitMainArtisanat === 'non' ? 'selected' : '') + '>' + t("no") + '</option></select>';
    } else if (d.category === "Santé & Bien-être") {
      typeFields = '<label class="field-label">' + t("sfield_typeProduitSante") + '</label><input class="input" placeholder="' + t("ph_complement_alim") + '" value="' + esc(d.typeProduitSante || '') + '" data-bind="productDraft.typeProduitSante" />';
      typeFields += '<label class="field-label">' + t("sfield_usagePosologieSante") + '</label><input class="input" placeholder="' + t("ph_1comprime") + '" value="' + esc(d.usagePosologieSante || '') + '" data-bind="productDraft.usagePosologieSante" />';
      typeFields += '<label class="field-label">' + t("sfield_date_perem_opt") + '</label><input class="input" placeholder="' + t("ph_date_exp") + '" value="' + esc(d.datePeremption || '') + '" data-bind="productDraft.datePeremption" />';
    }
  }

  var html = '';
  if (!editing && isMultiCategorySeller) {
    html += '<button class="link-btn" style="margin-bottom:10px;" data-action="back-to-category-picker"><i class="fa-solid fa-arrow-left"></i> ' + t("pub_change_category") + '</button>';
  }
  html += '<div style="background:var(--bg-card);padding:16px;border-radius:var(--radius);border:1px solid var(--border-color);margin-bottom:18px;box-shadow:var(--shadow);">';
  html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">';
  html += '<div style="font-weight:800;font-size:14px">' + (editing ? t("pub_edit_title") : t("pub_add_title") + " " + esc(translateCategory(d.category))) + '</div>';
  if (editing) {
    html += '<button class="link-btn" data-action="cancel-edit-product">' + t("pub_cancel") + '</button>';
  }
  html += '</div>';
  html += '<label class="field-label">' + t("pub_photos") + ' ' + MAX_IMAGES_COUNT + ')</label>';
  html += '<div style="position:relative;margin-top:4px;">';
  html += '<div class="file-upload-btn" style="display:flex;align-items:center;justify-content:center;gap:8px;border:1.5px dashed var(--border-color);background:var(--bg-body);color:var(--text-secondary);font-size:13px;font-weight:700;padding:12px;border-radius:12px;">';
  html += '<i class="fa-solid fa-camera"></i> ' + t("pub_choose_photos");
  html += '</div>';
  html += '<input id="product-images-input" type="file" accept="image/*" multiple data-action-file="images" style="position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;" />';
  html += '</div>';
  if (d.images.length > 0) {
    html += '<div class="draft-media-row" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">';
    for (var i = 0; i < d.images.length; i++) {
      html += '<div class="draft-media-thumb" style="position:relative;width:62px;height:62px;border-radius:10px;overflow:hidden;background:var(--bg-body);border:1.5px solid var(--border-color);flex-shrink:0;">';
      html += '<img loading="lazy" src="' + d.images[i] + '" alt="" style="width:100%;height:100%;object-fit:cover;object-position:' + imagePositionCss(d.imagePositions, i) + ';" />';
      html += '<button data-action="remove-draft-image" data-value="' + i + '" style="position:absolute;top:2px;right:2px;width:18px;height:18px;border-radius:50%;background:rgba(0,0,0,0.6);color:white;border:none;font-size:9px;display:flex;align-items:center;justify-content:center;"><i class="fa-solid fa-xmark"></i></button>';
      html += '<button data-action="open-image-position-editor" data-value="' + i + '" title="Repositionner" style="position:absolute;bottom:2px;right:2px;width:18px;height:18px;border-radius:50%;background:rgba(0,0,0,0.6);color:white;border:none;font-size:9px;display:flex;align-items:center;justify-content:center;"><i class="fa-solid fa-arrows-up-down-left-right"></i></button>';
      html += '</div>';
    }
    html += '</div>';
    html += '<div style="font-size:10px;color:var(--text-dim);margin-top:4px;"><i class="fa-solid fa-arrows-up-down-left-right"></i> ' + t("pub_reposition_hint") + '</div>';
  } else {
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-top:6px;">' + t("pub_no_photo") + '</div>';
  }
  html += '<label class="field-label">' + t("pub_mini_video") + '</label>';
  if (d.video) {
    html += '<div style="position:relative;width:100%;height:90px;border-radius:10px;overflow:hidden;background:var(--bg-body);border:1.5px solid var(--border-color);margin-top:4px;">';
    html += '<video src="' + d.video + '" preload="metadata" muted style="width:100%;height:100%;object-fit:cover;"></video>';
    html += '<button data-action="remove-draft-video" style="position:absolute;top:4px;right:4px;width:22px;height:22px;border-radius:50%;background:rgba(0,0,0,0.6);color:white;border:none;font-size:10px;"><i class="fa-solid fa-xmark"></i></button>';
    html += '</div>';
  } else {
    html += '<div style="position:relative;margin-top:4px;">';
    html += '<div class="file-upload-btn" style="display:flex;align-items:center;justify-content:center;gap:8px;border:1.5px dashed var(--border-color);background:var(--bg-body);color:var(--text-secondary);font-size:13px;font-weight:700;padding:12px;border-radius:12px;">';
    html += '<i class="fa-solid fa-video"></i> ' + t("publish_choose_video");
    html += '</div>';
    html += '<input id="product-video-input" type="file" accept="video/*" data-action-file="video" style="position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;" />';
    html += '</div>';
  }
  html += '<label class="field-label">' + t("publish_name") + '</label>';
  html += '<input class="input" placeholder="' + t("publish_name_placeholder") + '" value="' + esc(d.name) + '" data-bind="productDraft.name" />';
  if (!isDig) {
  html += '<label class="field-label">' + t("publish_barcode") + '</label>';
  html += '<div style="display:flex;gap:8px;">';
  html += '<input class="input" id="product-barcode-input" placeholder="' + t("publish_barcode_placeholder") + '" value="' + esc(d.barcode || '') + '" data-bind="productDraft.barcode" />';
  html += '<button type="button" class="btn-secondary" style="flex:0;padding:10px 12px;" data-action="open-scanner" data-target="product-barcode-input"><i class="fa-solid fa-barcode"></i></button>';
  html += '</div>';
  html += '<div style="font-size:10.5px;color:var(--text-dim);margin:-6px 0 10px;">' + t("publish_barcode_hint") + '</div>';
  html += '<label class="field-label">' + t("publish_quantifiable_question") + '</label>';
  html += '<div style="display:flex;gap:8px;margin-bottom:4px;flex-wrap:wrap;">';
  html += '<button type="button" class="chip ' + (!hideStock ? 'active' : '') + '" style="white-space:normal;flex:1 1 130px;text-align:center;line-height:1.3;" data-action="set-product-quantifiable" data-value="1">' + (stockLabel === 'Stock' ? t("publish_quantifiable_yes_stock") : t("publish_quantifiable_yes_number")) + '</button>';
  html += '<button type="button" class="chip ' + (hideStock ? 'active' : '') + '" style="white-space:normal;flex:1 1 130px;text-align:center;line-height:1.3;" data-action="set-product-quantifiable" data-value="0">' + t("publish_quantifiable_no") + '</button>';
  html += '</div>';
  }
  if (hideStock) {
    html += '<label class="field-label">' + publishPriceLabel() + '</label><input class="input" type="number" placeholder="' + t("publish_price_placeholder") + '" value="' + esc(d.price) + '" data-bind="productDraft.price" />';
  } else {
    html += '<div style="display:flex;gap:10px">';
    html += '<div style="flex:1"><label class="field-label">' + publishPriceLabel() + '</label><input class="input" type="number" placeholder="' + t("publish_price_placeholder") + '" value="' + esc(d.price) + '" data-bind="productDraft.price" /></div>';
    html += '<div style="flex:1"><label class="field-label">' + esc(stockLabel) + '</label><input class="input" type="number" placeholder="' + t("publish_stock_placeholder") + '" value="' + esc(d.stock) + '" data-bind="productDraft.stock" /></div>';
    html += '</div>';
  }
  html += '<label class="field-label">' + t("publish_old_price") + '</label>';
  html += '<input class="input" type="number" placeholder="' + t("publish_old_price_placeholder") + '" value="' + esc(d.oldPrice) + '" data-bind="productDraft.oldPrice" />';
  var showsCategoryEtc = !isServiceSeller(state.profile);
  if (showsCategoryEtc) {
    html += '<label class="field-label">' + t("publish_category") + '</label>';
    html += '<select class="input" data-bind="productDraft.category" data-action-change="category-changed">';
    for (var j = 0; j < CATEGORIES.length; j++) {
      var c = CATEGORIES[j];
      if (c.name === "Tout") continue;
      html += '<option value="' + esc(c.name) + '" ' + (d.category === c.name ? 'selected' : '') + '>' + c.icon + ' ' + esc(translateCategory(c.name)) + '</option>';
    }
    html += '</select>';
  }
  html += '<label class="field-label">' + t("publish_description") + '</label>';
  html += '<textarea class="input" rows="2" data-bind="productDraft.description">' + esc(d.description) + '</textarea>';
  html += typeFields;
  if (showsCategoryEtc && !isDig) {
    html += '<label class="field-label">' + t("publish_colors") + '</label>';
    html += '<div class="option-pills">';
    for (var k = 0; k < COLOR_PRESETS.length; k++) {
      var col = COLOR_PRESETS[k];
      var activeColor = d.colors.indexOf(col.name) !== -1;
      html += '<button class="option-pill color-pill ' + (activeColor ? 'active' : '') + '" data-action="toggle-draft-color" data-value="' + esc(col.name) + '">';
      html += '<span class="color-dot" style="background:' + col.hex + '"></span>' + esc(t("color_" + col.name) !== "color_" + col.name ? t("color_" + col.name) : col.name);
      html += '</button>';
    }
    html += '</div>';
    if (d.colors.length > 0) {
      var cpSet = d.colorPrices || {}, cpList = [];
      for (var cpi = 0; cpi < d.colors.length; cpi++) { var cpv = Number(cpSet[d.colors[cpi]]); if (isFinite(cpv) && cpv > 0) cpList.push(translateColorName(d.colors[cpi]) + ' ' + money(cpv)); }
      html += '<button class="link-btn" style="margin-top:8px;font-size:12.5px;text-align:left;white-space:normal;" data-action="open-color-prices"><i class="fa-solid fa-tags"></i> ' + (cpList.length ? 'Prix selon la couleur : ' + esc(cpList.join(' · ')) + ' — modifier' : 'Une couleur a un prix différent ? Cliquez ici') + '</button>';
    }
    var sizeType = sizeTypeForCategory(d.category);
    if (sizeType !== "none") {
      html += '<label class="field-label">' + t("publish_sizes") + '</label>';
      html += '<div class="option-pills">';
      var sizes = SIZE_PRESETS[sizeType] || [];
      for (var l = 0; l < sizes.length; l++) {
        var s = sizes[l];
        html += '<button class="option-pill ' + (d.sizes.indexOf(s) !== -1 ? 'active' : '') + '" data-action="toggle-draft-size" data-value="' + esc(s) + '">' + esc(s) + '</button>';
      }
      html += '</div>';
      html += '<label class="field-label">' + t("publish_size_help") + '</label>';
      html += '<input class="input" placeholder="' + t("publish_size_help_placeholder") + '" value="' + esc(d.fitNote) + '" data-bind="productDraft.fitNote" />';
    }
    html += '<label class="field-label">' + t("publish_tiered_pricing") + '</label>';
    html += '<div style="margin-bottom:8px;">';
    if (d.tieredPricing && d.tieredPricing.length > 0) {
      for (var m = 0; m < d.tieredPricing.length; m++) {
        var tier = d.tieredPricing[m];
        html += '<div style="display:flex;gap:8px;margin:4px 0;align-items:center;">';
        html += '<input class="input" style="flex:1;padding:6px 10px;" type="number" placeholder="' + t("publish_tiered_min_qty") + '" value="' + tier.minQty + '" data-bind="productDraft.tieredPricing.' + m + '.minQty" />';
        html += '<input class="input" style="flex:1;padding:6px 10px;" type="number" placeholder="' + t("publish_tiered_price") + '" value="' + tier.price + '" data-bind="productDraft.tieredPricing.' + m + '.price" />';
        html += '<button class="link-btn" style="color:var(--danger);" data-action="remove-tiered-pricing" data-value="' + m + '"><i class="fa-solid fa-trash"></i></button>';
        html += '</div>';
      }
    }
    html += '<button class="link-btn" data-action="add-tiered-pricing"><i class="fa-solid fa-plus"></i> ' + t("publish_add_tier") + '</button>';
    html += '</div>';
  }
  html += '<button class="btn-primary" style="margin-top:14px" data-action="submit-product">';
  html += '<i class="fa-solid ' + (editing ? 'fa-check' : 'fa-plus') + '"></i> ' + (editing ? t("publish_save") : t("publish_publish"));
  html += '</button>';
  html += '</div>';
  return html;
};
__lzPro.renderSellerProductsList = function renderSellerProductsList() {
  var myProducts = [];
  for (var n = 0; n < state.products.length; n++) {
    if (state.products[n].sellerId === state.profile.id) {
      myProducts.push(state.products[n]);
    }
  }
  if (myProducts.length === 0) {
    return '<div class="empty-state"><i class="fa-solid fa-store"></i><div class="title">' + t("seller_no_product") + '</div>' + t("seller_no_product_hint") + '</div>';
  }
  // Regroupement par catégorie : chaque catégorie devient un dossier qu'on
  // ouvre en tapant dessus, plutôt qu'une seule longue grille où tous les
  // articles s'entassent pêle-mêle dès qu'il y en a plus de quelques-uns.
  var byCategory = {};
  var categoriesFound = [];
  for (var m = 0; m < myProducts.length; m++) {
    var cat = myProducts[m].category || "Autre";
    if (!byCategory[cat]) { byCategory[cat] = []; categoriesFound.push(cat); }
    byCategory[cat].push(myProducts[m]);
  }
  if (categoriesFound.length <= 1) {
    // Une seule catégorie : rien à replier, la grille normale suffit.
    return renderMyProductsGrid(myProducts);
  }
  if (!state.collapsedSellerCategories) state.collapsedSellerCategories = {};
  var html = '';
  for (var c = 0; c < categoriesFound.length; c++) {
    var catName = categoriesFound[c];
    var itemsInThisCat = byCategory[catName];
    var isCollapsed = state.collapsedSellerCategories[catName] !== false; // replié par défaut
    html += '<button type="button" class="vendor-hub-card" style="width:100%;margin-bottom:8px;" data-action="toggle-seller-category" data-value="' + esc(catName) + '">';
    html += '<i class="fa-solid ' + (isCollapsed ? 'fa-folder' : 'fa-folder-open') + '"></i>';
    html += '<div><div class="vh-title">' + esc(catName) + '</div><div class="vh-sub">' + itemsInThisCat.length + (itemsInThisCat.length > 1 ? ' articles' : ' article') + '</div></div>';
    html += '<i class="fa-solid ' + (isCollapsed ? 'fa-chevron-down' : 'fa-chevron-up') + '"></i>';
    html += '</button>';
    if (!isCollapsed) html += renderMyProductsGrid(itemsInThisCat);
  }
  return html;
};
__lzPro.renderSellerOrders = function renderSellerOrders() {
  var myOrders = [];
  // Mes comptes liés (même numéro : compte acheteur + boutique...) — comme
  // pour les notifications, sinon une commande adressée à la boutique restait
  // invisible quand un autre de mes comptes était ouvert.
  var mySellerIds = getLinkedAccountIds();
  if (state.profile && mySellerIds.indexOf(state.profile.id) === -1) mySellerIds.push(state.profile.id);
  for (var i = 0; i < state.orders.length; i++) {
    var o = state.orders[i];
    // "sellerIds" est disponible IMMÉDIATEMENT (métadonnée publique de la
    // commande) — contrairement à "items", qui n'arrive qu'un instant
    // après (voir fetchMyOrderDetails). Filtrer sur items ici faisait
    // apparaître une commande toute neuve comme "invisible" pour le
    // vendeur, le temps que son contenu arrive.
    if (Array.isArray(o.sellerIds) && o.sellerIds.some(function(sid) { return mySellerIds.indexOf(sid) !== -1; })) {
      myOrders.push(o);
    } else if (Array.isArray(o.items) && o.items.some(function(it) { return mySellerIds.indexOf(it.sellerId) !== -1; })) {
      // Repli pour d'éventuelles commandes qui n'auraient pas sellerIds
      // (ne devrait plus arriver après la migration, gardé par sécurité).
      myOrders.push(o);
    }
  }
  // Retours à recevoir et carte « Mon argent » : affichés même sans commande en cours
  var sellerTopHtml = (function() { var html = '';
  // Retours en route vers le vendeur : il confirme la réception (fin de la chaîne)
  var myRetours = (state.orders || []).filter(function(o) { return o.returnStatus === "repris_par_livreur" && state.profile && Array.isArray(o.sellerIds) && o.sellerIds.some(function(sid) { return mySellerIds.indexOf(sid) !== -1; }); });
  if (myRetours.length) {
    html += '<div class="glass-card" style="padding:12px;margin-bottom:12px;border-left:3px solid var(--accent);">';
    html += '<div style="font-weight:800;font-size:13.5px;margin-bottom:6px;"><i class="fa-solid fa-rotate-left"></i> ' + t("seller_returns_title") + ' (' + myRetours.length + ')</div>';
    myRetours.forEach(function(ro) {
      html += '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 0;border-top:1px solid var(--border-color);flex-wrap:wrap;">';
      html += '<div style="font-size:12.5px;min-width:0;">#' + ro.id.slice(-5).toUpperCase() + ' · ' + esc((ro.items[0] && ro.items[0].name) || '') + '</div>';
      html += '<button class="btn-primary" style="padding:7px 12px;font-size:12px;" data-action="confirm-product-return" data-value="' + ro.id + '"><i class="fa-solid fa-check"></i> ' + t("seller_return_received_btn") + '</button>';
      html += '</div>';
    });
    html += '</div>';
  }
  // Vendeur international : payé par son agent de sourcing, pas par mobile money au Mali.
  if (!isInternationalSeller(state.profile)) html += renderPayoutCard("seller");
  return html; })();
  if (myOrders.length === 0) return sellerTopHtml + '<div class="empty-state"><i class="fa-solid fa-inbox"></i><div class="title">' + t("seller_no_order") + '</div></div>';
  // Les plus récentes en premier — sans ce tri, l'ordre suivait juste
  // l'arrivée en mémoire (souvent les plus anciennes en premier), au
  // point de faire croire à tort qu'une commande n'était jamais arrivée.
  myOrders.sort(function(a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
  var html = sellerTopHtml;

  var toShow = state.showAllSellerOrders ? myOrders : myOrders.slice(0, 3);
  for (var k = 0; k < toShow.length; k++) {
    var o2 = toShow[k];
    // Statut PROPRE à ce vendeur — jamais celui de toute la commande, qui
    // peut concerner d'autres boutiques n'ayant encore rien confirmé.
    // Repli sur o2.status pour les commandes créées avant ce système.
    var myVendorStatus = (o2.vendorStatuses && o2.vendorStatuses[state.profile.id]) || o2.status;
    var sellerDone = myVendorStatus === "Prête" || myVendorStatus === "Refusée" || statusProgressIndex(o2.status) > statusProgressIndex("Prête");
    html += '<div class="card-row" style="flex-direction:column;align-items:stretch">';
    html += '<div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:2px">';
    html += '<span style="font-weight:700">#' + o2.id.slice(-5).toUpperCase() + '</span>';
    html += '<span class="status-pill"><i class="fa-solid ' + (STATUS_ICONS[myVendorStatus] || STATUS_ICONS[o2.status]) + '"></i> ' + (myVendorStatus === "Refusée" ? t("seller_you_refused") : orderStatusLabel(myVendorStatus)) + '</span>';
    html += '</div>';
    html += '<div style="font-size:10.5px;color:var(--text-dim);margin-bottom:6px;">' + fmtDateTime(o2.createdAt) + '</div>';
    // Seuls VOS articles apparaissent ici — jamais ceux des autres
    // boutiques présentes dans la même commande groupée.
    for (var l = 0; l < o2.items.length; l++) {
      var it = o2.items[l];
      if (it.sellerId !== state.profile.id) continue;
      var sellerItProd = null;
      for (var sip = 0; sip < state.products.length; sip++) { if (state.products[sip].id === it.productId) { sellerItProd = state.products[sip]; break; } }
      html += '<div style="display:flex;align-items:center;gap:8px;padding:2px 0;' + (it.refused ? 'opacity:0.5;text-decoration:line-through;' : '') + '">';
      if (sellerItProd) {
        html += '<img loading="lazy" ' + snsThumbSrc((sellerItProd.images && sellerItProd.images[0]) || '') + ' style="width:32px;height:32px;border-radius:7px;object-fit:cover;object-position:' + imagePositionCss(sellerItProd.imagePositions, 0) + ';flex-shrink:0;cursor:pointer;' + (sellerItProd.images && sellerItProd.images[0] ? '' : 'display:none;') + '" data-action="open-product" data-value="' + sellerItProd.id + '" />';
      }
      html += '<div style="font-size:13px;flex:1;">' + it.qty + '× ' + esc(orderItemName(it)) + itemVariant(it) + '</div>';
      html += '</div>';
    }
    // Le vendeur ne voit QUE le prix de ses articles — jamais les frais de
    // livraison, qui sont pris en charge par l'administration, pas par lui.
    var mySubtotal = 0;
    for (var lm = 0; lm < o2.items.length; lm++) {
      if (o2.items[lm].sellerId === state.profile.id && !o2.items[lm].refused) mySubtotal += o2.items[lm].price * o2.items[lm].qty;
    }
    html += '<div style="font-weight:800;font-size:13.5px;margin-top:6px">' + money(mySubtotal, o2.country) + '</div>';
    if (o2.isInternational) {
      // Un vendeur international ne subit aucune commission automatique
      // (voir creditSellersForOrder) — le lui annoncer ici aurait été
      // trompeur, en plus d'afficher le montant dans la mauvaise devise
      // (money() sans le pays de la commande suppose le Mali par défaut).
      html += '<div style="font-size:11.5px;color:var(--success);margin-top:2px;"><i class="fa-solid fa-sack-dollar"></i> ' + t("seller_you_will_receive") + ' : <strong>' + money(mySubtotal, o2.country) + '</strong></div>';
    } else {
      var myRate = o2.commissionRate != null ? o2.commissionRate : getCommissionConfig().totalCommissionRate;
      var myNet = mySubtotal * (1 - myRate);
      html += '<div style="font-size:11.5px;color:var(--success);margin-top:2px;"><i class="fa-solid fa-sack-dollar"></i> ' + t("seller_you_will_receive") + ' : <strong>' + money(myNet) + '</strong> (' + (myRate * 100).toFixed(0) + '% ' + t("seller_after_commission") + '</div>';
    }
    if (o2.specialInstructions) {
      html += '<div style="margin-top:8px;padding:8px 10px;background:rgba(255,122,26,0.08);border-radius:10px;font-size:11.5px;">';
      html += '<i class="fa-solid fa-note-sticky" style="color:var(--accent);"></i> ' + t("seller_client_instructions") + ' : "' + esc(o2.specialInstructions) + '"';
      html += '</div>';
    }
    if (o2.refusalReason) {
      html += '<div style="margin-top:8px;padding:8px 10px;background:rgba(255,85,102,0.08);border-radius:10px;font-size:11.5px;">';
      html += '<i class="fa-solid fa-comment-dots" style="color:var(--danger);"></i> ' + t("seller_livreur_reason") + ' : "' + esc(o2.refusalReason) + '"';
      html += '</div>';
    }
    html += '<div style="display:flex;gap:8px;margin-top:6px;">';
    html += '<button class="link-btn" style="font-size:12px;" data-action="chat-with-buyer" data-value="' + o2.id + '"><i class="fa-solid fa-comment"></i> ' + t("seller_chat") + '</button>';
    if (o2.otp && o2.otp !== "••••" && o2.status !== "Livrée") {
      html += '<span style="font-size:11px;color:var(--text-dim);">OTP: ' + esc(o2.otp) + '</span>';
    }
    html += '</div>';
    if (o2.isInternational) {
      // Pas de "confirmer votre part" ni de "colis non livrable" ici — ces
      // deux actions supposent un livreur local au Mali. Une commande
      // internationale avance uniquement via son agent de sourcing (voir
      // renderAgentSourcing) ; le vendeur suit juste où ça en est.
      html += '<div style="font-size:11.5px;color:var(--text-dim);margin-top:8px"><i class="fa-solid fa-earth-asia"></i> ' + t("seller_international_agent_managed") + '</div>';
    } else if (myVendorStatus === "Refusée") {
      html += '<div style="font-size:11.5px;color:var(--danger);margin-top:8px"><i class="fa-solid fa-circle-xmark"></i> ' + t("seller_cannot_deliver_confirmed") + '</div>';
    } else if (sellerDone) {
      // Message exact selon où en est VRAIMENT la commande — avant, le vendeur
      // lisait « livreur en charge » alors que les autres boutiques n'avaient
      // pas encore validé et qu'aucun livreur ne voyait la commande.
      var vsKeys = Object.keys(o2.vendorStatuses || {}).filter(function(k) { return o2.vendorStatuses[k] !== "Refusée" && o2.vendorStatuses[k] !== "Annulée"; });
      var vsReady = vsKeys.filter(function(k) { return o2.vendorStatuses[k] === "Prête"; }).length;
      var doneMsg;
      if (o2.status === "Nouvelle" && vsKeys.length > 1) doneMsg = t("seller_wait_other_shops").replace("{n}", vsReady).replace("{t}", vsKeys.length);
      else if (!o2.livreurId && o2.status === "Prête") doneMsg = t("seller_wait_courier");
      else doneMsg = t("seller_prep_done");
      html += '<div style="font-size:11.5px;color:var(--text-dim);margin-top:8px"><i class="fa-solid fa-circle-check" style="color:var(--success)"></i> ' + doneMsg + '</div>';
    } else if (["Livrée", "Annulée", "Non livrable", "Refusée au retrait"].indexOf(o2.status) !== -1) {
      // La commande dans son ensemble est déjà terminée (annulée par
      // l'acheteur, par exemple) — même si CE vendeur n'avait encore rien
      // confirmé de son côté, il n'y a plus rien à faire ici.
      html += '<div style="font-size:11.5px;color:var(--text-dim);margin-top:8px"><i class="fa-solid fa-circle-info"></i> ' + t("seller_order_no_longer_active") + '</div>';
    } else if (o2.payment === "ligdicash" && o2.paymentStatus !== "paid") {
      html += '<div style="font-size:11.5px;margin-top:8px;padding:8px 10px;border-radius:10px;background:rgba(255,170,0,0.12);"><i class="fa-solid fa-hourglass-half"></i> ' + t("ligdi_seller_wait") + '</div>';
    } else {
      html += '<div class="status-actions">';
      html += '<button class="pulse-attention" data-action="seller-confirm-ready" data-order="' + o2.id + '">' + t("seller_confirm_your_part") + '</button>';
      html += '</div>';
    }
    if (!o2.isInternational && myVendorStatus !== "Refusée" && !sellerDone && ["Livrée", "Annulée", "Non livrable", "Refusée au retrait"].indexOf(o2.status) === -1) {
      html += '<button class="link-btn" style="color:var(--danger);font-size:11.5px;margin-top:6px;" data-action="open-non-livrable-modal" data-value="' + o2.id + '"><i class="fa-solid fa-circle-xmark"></i> ' + t("seller_cannot_deliver") + '</button>';
    }
    html += '</div>';
  }
  if (myOrders.length > 3) {
    html += '<button class="link-btn" data-action="toggle-show-all-seller-orders">' + (state.showAllSellerOrders ? t("seller_reduce") : t("seller_see_all_orders") + ' ' + myOrders.length + ' ' + t("seller_orders_word")) + '</button>';
  }
  return html;
};
__lzPro.renderAgentOrderDetailModal = function renderAgentOrderDetailModal() {
  var o = null;
  for (var oi = 0; oi < state.orders.length; oi++) { if (state.orders[oi].id === state.detailAgentOrderId) { o = state.orders[oi]; break; } }
  if (!o) { state.detailAgentOrderId = null; return ''; }
  var sellerId = o.items && o.items[0] ? o.items[0].sellerId : null;
  var sellerAcc = null;
  for (var sa = 0; sa < state.accounts.length; sa++) { if (state.accounts[sa].id === sellerId) { sellerAcc = state.accounts[sa]; break; } }

  var html = '<div class="modal-overlay" data-action="close-agent-order-detail">';
  html += '<div class="modal-sheet" onclick="event.stopPropagation()">';
  html += '<button class="link-btn" style="margin-bottom:10px;" data-action="close-agent-order-detail"><i class="fa-solid fa-arrow-left"></i> ' + t("as_back") + '</button>';
  html += '<div class="section-title" style="margin-bottom:4px;">#' + o.id.slice(-5).toUpperCase() + ' <span class="status-pill">' + translateStatus(o.status) + '</span></div>';

  // ---- Vendeur : qui, où le trouver ----
  html += '<div style="font-weight:800;font-size:13px;margin-top:16px;margin-bottom:6px;"><i class="fa-solid fa-shop"></i> ' + t("as_seller_section") + '</div>';
  html += '<div class="glass-card" style="padding:12px;">';
  if (sellerAcc) {
    html += '<div style="font-weight:700;font-size:13.5px;">' + esc(sellerAcc.shopName || sellerAcc.name) + '</div>';
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-top:2px;">' + esc(sellerAcc.name) + ' · <a href="tel:' + esc(sellerAcc.phone) + '" style="color:var(--accent);">' + esc(sellerAcc.phone) + '</a></div>';
    if (sellerAcc.shopAddress) {
      html += '<div style="font-size:12px;margin-top:8px;"><i class="fa-solid fa-location-dot" style="color:var(--accent);"></i> ' + esc(sellerAcc.shopAddress) + '</div>';
    }
    if (sellerAcc.country) {
      html += '<div style="font-size:11px;color:var(--text-dim);margin-top:4px;">' + esc(sellerAcc.country) + '</div>';
    }
  } else {
    html += '<div style="font-size:12px;color:var(--text-dim);">' + t("as_seller_unknown") + '</div>';
  }
  html += '</div>';

  // ---- Acheteur ----
  html += '<div style="font-weight:800;font-size:13px;margin-top:16px;margin-bottom:6px;"><i class="fa-solid fa-user"></i> ' + t("as_buyer_section") + '</div>';
  html += '<div class="glass-card" style="padding:12px;">';
  html += '<div style="font-weight:700;font-size:13.5px;">' + esc(o.buyerName) + '</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-top:2px;"><a href="tel:' + esc(o.buyerPhone) + '" style="color:var(--accent);">' + esc(o.buyerPhone) + '</a></div>';
  html += '</div>';

  // ---- Détails de la commande ----
  html += '<div style="font-weight:800;font-size:13px;margin-top:16px;margin-bottom:6px;"><i class="fa-solid fa-box"></i> ' + t("as_order_section") + '</div>';
  html += '<div class="glass-card" style="padding:12px;">';
  for (var i = 0; i < o.items.length; i++) {
    html += '<div style="display:flex;justify-content:space-between;font-size:12.5px;padding:4px 0;border-bottom:1px solid var(--border-color);"><span>' + o.items[i].qty + '× ' + esc(o.items[i].name) + '</span></div>';
  }
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-top:8px;">' + t("as_shipping_mode_label") + ' : ' + (o.shippingMode === "aerien" ? t("opt_transport_aerien") : t("opt_transport_maritime")) + '</div>';
  if (o.specialInstructions) {
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-top:4px;"><i class="fa-solid fa-note-sticky"></i> ' + esc(o.specialInstructions) + '</div>';
  }
  html += '<div style="display:flex;justify-content:space-between;font-weight:700;font-size:13.5px;margin-top:8px;padding-top:8px;border-top:1px solid var(--border-color);"><span>' + Number(o.totalInr || 0).toLocaleString("fr-FR") + ' ' + orderIntlSym(o) + '</span><span style="color:var(--accent);">' + money(o.total) + '</span></div>';
  html += '</div>';

  // ---- Historique des statuts ----
  html += '<div style="font-weight:800;font-size:13px;margin-top:16px;margin-bottom:6px;"><i class="fa-solid fa-clock-rotate-left"></i> ' + t("as_history_section") + '</div>';
  html += renderOrderStatusHistory(o);

  // ---- Inspection : validation explicite par l'agent que tout est
  // conforme avant de poursuivre — distinct de "vérifier le paiement",
  // qui reste géré par le bouton d'avancement de statut existant.
  html += '<div style="font-weight:800;font-size:13px;margin-top:16px;margin-bottom:6px;"><i class="fa-solid fa-magnifying-glass"></i> ' + t("as_inspection_section") + '</div>';
  if (o.agentInspected) {
    html += '<div class="glass-card" style="padding:12px;color:var(--success);font-size:12.5px;font-weight:700;"><i class="fa-solid fa-circle-check"></i> ' + t("as_inspection_done") + (o.agentInspectedAt ? ' — ' + new Date(o.agentInspectedAt).toLocaleDateString("fr-FR") : '') + '</div>';
  } else {
    html += '<div class="glass-card" style="padding:12px;">';
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:10px;">' + t("as_inspection_hint") + '</div>';
    html += '<button class="btn-primary" style="width:100%;" data-action="agent-inspect-order" data-value="' + o.id + '"><i class="fa-solid fa-clipboard-check"></i> ' + t("as_inspection_button") + '</button>';
    html += '</div>';
  }

  html += '</div></div>';
  return html;
};
__lzPro.renderAgentSourcing = function renderAgentSourcing() {
  // Ne montre à CET agent que les commandes de SES vendeurs — jamais
  // celles gérées par un autre agent, même dans le même pays (voir
  // account.sourcingAgentId, choisi par le vendeur à son inscription).
  var myIntlOrders = state.orders.filter(function(o) {
    if (!o.isInternational) return false;
    var sellerId = o.items && o.items[0] ? o.items[0].sellerId : null;
    var sellerAcc = null;
    for (var sa = 0; sa < state.accounts.length; sa++) { if (state.accounts[sa].id === sellerId) { sellerAcc = state.accounts[sa]; break; } }
    return sellerAcc && sellerAcc.sourcingAgentId === state.profile.id;
  }).sort(function(a, b) { return b.createdAt - a.createdAt; });
  var intlOrders = myIntlOrders;
  // Bascule d'abord vers Acheteur, PUIS ouvre le menu par-dessus le
  // marché — sinon fermer le menu sans rien choisir retombait toujours
  // sur cette même page Agent Sourcing juste en dessous, donnant
  // l'impression fausse d'être coincé ici.
  var html = '<button class="link-btn" style="margin-bottom:14px;" data-action="leave-agent-view-to-buyer"><i class="fa-solid fa-bars"></i> ' + t("op_change_role") + '</button>';
  var poleCc = sourcingAgentCountry(state.profile);
  html += '<div class="section-title"><i class="fa-solid fa-building-flag"></i> ' + esc(t("as_dashboard_title") + (poleCc ? " " + poleCc : "")) + '</div>';
  html += '<button class="link-btn" style="display:flex;align-items:center;gap:6px;font-size:12.5px;margin:0 0 12px;color:var(--accent);font-weight:800;" data-action="open-guide-video" data-value="pole"><i class="fa-solid fa-circle-play"></i> ' + t("guide_watch_video") + '</button>';

  if (intlOrders.length === 0) {
    return html + '<div class="empty-state"><i class="fa-solid fa-earth-asia"></i><div class="title">' + t("as_no_order") + '</div></div>';
  }

  var pending = intlOrders.filter(function(o) { return o.status === "Paiement reçu"; });
  var inProgress = intlOrders.filter(function(o) { return ["Vérification agent", "Transitaire", "En transit"].indexOf(o.status) !== -1; });
  var arrived = intlOrders.filter(function(o) { return o.status === "Arrivé" || o.status === "En route"; });
  var deliveredIntl = intlOrders.filter(function(o) { return o.status === "Livrée"; });
  var otherIntl = intlOrders.filter(function(o) { return INTL_FULL_FLOW.indexOf(o.status) === -1; });

  function renderOrderCard(o) {
    var currentIdx = INTERNATIONAL_STATUS_FLOW.indexOf(o.status);
    var nextStatus = currentIdx >= 0 && currentIdx < INTERNATIONAL_STATUS_FLOW.length - 1 ? INTERNATIONAL_STATUS_FLOW[currentIdx + 1] : null;
    var cardHtml = '<div class="glass-card" style="padding:14px;margin-bottom:12px;">';
    // En-tête cliquable — ouvre la fiche complète (vendeur, localisation,
    // détails de la commande, inspection) sans gêner les boutons d'action
    // rapide plus bas dans la carte, qui restent indépendants.
    cardHtml += '<button type="button" style="all:unset;cursor:pointer;display:flex;justify-content:space-between;align-items:center;width:100%;font-weight:800;font-size:13.5px;margin-bottom:6px;" data-action="open-agent-order-detail" data-value="' + o.id + '"><span>#' + o.id.slice(-5).toUpperCase() + ' <i class="fa-solid fa-chevron-right" style="font-size:10px;color:var(--text-dim);"></i></span><span class="status-pill">' + translateStatus(o.status) + '</span></button>';
    cardHtml += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:8px;">' + t("as_buyer") + ' : ' + esc(o.buyerName) + ' · <a href="tel:' + esc(o.buyerPhone) + '" style="color:var(--accent);">' + esc(o.buyerPhone) + '</a></div>';
    for (var i = 0; i < o.items.length; i++) {
      cardHtml += '<div style="font-size:12px;padding:2px 0;">' + o.items[i].qty + '× ' + esc(o.items[i].name) + '</div>';
    }
    cardHtml += '<div style="font-size:11.5px;color:var(--text-dim);margin-top:6px;">' + t("as_shipping_mode_label") + ' : ' + (o.shippingMode === "aerien" ? t("opt_transport_aerien") : t("opt_transport_maritime")) + '</div>';
    cardHtml += '<div style="display:flex;justify-content:space-between;font-weight:700;font-size:13px;margin-top:6px;padding-top:6px;border-top:1px solid var(--border-color);"><span>' + Number(o.totalInr || 0).toLocaleString("fr-FR") + ' ' + orderIntlSym(o) + '</span><span style="color:var(--accent);">' + money(o.total) + '</span></div>';
    // Frise complète : de la vérification jusqu'à la remise au client.
    var poleIdx = intlStatusIndex(o.status);
    cardHtml += '<div style="display:flex;flex-wrap:wrap;gap:4px;margin:8px 0;">';
    INTL_FULL_FLOW.forEach(function(st, si) {
      var done = poleIdx >= si;
      cardHtml += '<span style="font-size:10px;font-weight:700;padding:3px 7px;border-radius:999px;' + (done ? 'background:rgba(46,204,113,0.15);color:var(--success);' : 'background:var(--bg-body);color:var(--text-dim);') + '">' + (done ? '✓ ' : '') + esc(translateStatus(st)) + '</span>';
    });
    cardHtml += '</div>';
    if (o.status === "Transitaire" || o.status === "En transit") {
      cardHtml += '<div style="background:var(--bg-body);border-radius:10px;padding:8px 10px;margin:6px 0;text-align:center;">';
      cardHtml += '<div style="font-size:11px;color:var(--text-dim);">Écrivez ce code sur le colis : l\'équipe Sounsouni le scanne à l\'arrivée à Bamako.</div>';
      cardHtml += '<div style="font-size:20px;font-weight:900;letter-spacing:2px;color:var(--accent);">' + esc(intlParcelCode(o)) + '</div>';
      cardHtml += '<div class="qr-code-slot" data-qr-value="' + esc(intlParcelCode(o)) + '" style="width:120px;height:120px;margin:6px auto 0;background:#fff;padding:6px;border-radius:10px;box-sizing:border-box;"></div>';
      cardHtml += '</div>';
    }
    if (o.status === "Arrivé") cardHtml += '<div style="font-size:12px;color:var(--success);font-weight:700;margin:6px 0;"><i class="fa-solid fa-warehouse"></i> Arrivé à Bamako : colis scanné et pris en main par l\'équipe Sounsouni. Un livreur va l\'apporter au client.</div>';
    if (o.status === "En route") cardHtml += '<div style="font-size:12px;color:var(--success);font-weight:700;margin:6px 0;"><i class="fa-solid fa-truck-fast"></i> En route chez le client avec le livreur' + (o.livreurName ? ' ' + esc(o.livreurName) : '') + '.</div>';
    if (o.status === "Livrée") cardHtml += '<div style="font-size:12px;color:var(--success);font-weight:700;margin:6px 0;"><i class="fa-solid fa-circle-check"></i> Livrée : le client a donné son code secret au livreur.</div>';
    cardHtml += renderOrderStatusHistory(o);
    if (o.status === "Paiement reçu") {
      cardHtml += '<label class="field-label">' + t("as_proof_label") + '</label>';
      cardHtml += '<textarea class="input" rows="2" id="agent-proof-' + o.id + '" placeholder="' + t("as_proof_placeholder") + '">' + esc(o.agentProofNote || '') + '</textarea>';
      cardHtml += '<button class="btn-primary" style="margin-top:8px;width:100%;" data-action="agent-advance-status" data-value="' + o.id + '"><i class="fa-solid fa-check-double"></i> ' + t("as_verified_send_money") + '</button>';
    } else if (nextStatus && nextStatus !== "Arrivé") {
      cardHtml += '<button class="btn-secondary" style="margin-top:10px;width:100%;" data-action="agent-advance-status" data-value="' + o.id + '"><i class="fa-solid fa-arrow-right"></i> ' + t("as_advance_to") + translateStatus(nextStatus) + '</button>';
    } else if (o.status === "En transit") {
      cardHtml += '<div style="font-size:11.5px;color:var(--text-dim);margin-top:8px;"><i class="fa-solid fa-hourglass-half"></i> En route vers Bamako. Rien à faire : vous verrez « Arrivé » dès que l\'équipe Sounsouni aura scanné le colis.</div>';
    } else if (o.status !== "Livrée") {
      cardHtml += '<div style="font-size:11px;color:var(--text-dim);margin-top:8px;"><i class="fa-solid fa-eye"></i> Suivi en direct jusqu\'à la remise au client.</div>';
    }
    cardHtml += '</div>';
    return cardHtml;
  }

  if (pending.length > 0) {
    html += '<div style="font-weight:800;font-size:14px;margin:14px 0 10px;"><i class="fa-solid fa-hourglass-half"></i> ' + t("as_pending_verification") + ' (' + pending.length + ')</div>';
    for (var p = 0; p < pending.length; p++) html += renderOrderCard(pending[p]);
  }
  if (inProgress.length > 0) {
    html += '<div style="font-weight:800;font-size:14px;margin:18px 0 10px;"><i class="fa-solid fa-ship"></i> ' + t("as_in_progress") + ' (' + inProgress.length + ')</div>';
    for (var ip = 0; ip < inProgress.length; ip++) html += renderOrderCard(inProgress[ip]);
  }
  if (arrived.length > 0) {
    html += '<div style="font-weight:800;font-size:14px;margin:18px 0 10px;"><i class="fa-solid fa-warehouse"></i> À Bamako — livraison au client (' + arrived.length + ')</div>';
    for (var ar = 0; ar < arrived.length; ar++) html += renderOrderCard(arrived[ar]);
  }
  if (deliveredIntl.length > 0) {
    html += '<button class="link-btn" style="font-size:12.5px;margin:14px 0 8px;" data-action="toggle-pole-delivered"><i class="fa-solid ' + (state.showPoleDelivered ? 'fa-chevron-up' : 'fa-chevron-down') + '"></i> Livrées au client (' + deliveredIntl.length + ')</button>';
    if (state.showPoleDelivered) for (var dl = 0; dl < deliveredIntl.length && dl < 40; dl++) html += renderOrderCard(deliveredIntl[dl]);
  }
  for (var ot = 0; ot < otherIntl.length; ot++) html += renderOrderCard(otherIntl[ot]);

  return html;
};
__lzPro.renderLivreur = function renderLivreur() {
  var pending = [];
  var toDeliver = [];
  var delivered = [];
  var terminalNonActive = ["Annulée", "Non livrable", "Refusée au retrait"];
  var now = Date.now();
  var HOUR_MS = 60 * 60 * 1000;
  var pendingArchived = [];
  var ordersToDelete = [];
  for (var i = 0; i < state.orders.length; i++) {
    var o = state.orders[i];
    if (terminalNonActive.indexOf(o.status) !== -1) continue;
    // International : visible par les livreurs seulement après l'arrivée à Bamako.
    if (o.isInternational) {
      if (o.status === "Arrivé" || o.status === "En route") toDeliver.push(o);
      else if (o.status === "Livrée" && o.livreurId === state.profile.id) delivered.push(o);
      continue;
    }
    var idx = statusProgressIndex(o.status);
    if (idx < statusProgressIndex("Prête")) {
      // Une commande jamais validée par son vendeur, qui traîne depuis
      // longtemps côté livreur, ne doit plus encombrer la liste active —
      // elle bascule dans un historique séparé après 35h, et disparaît
      // pour de bon après une semaine complète sans avoir été relancée.
      var refTime = o.livreurHistoryRestoredAt || o.createdAt || 0;
      var ageMs = now - refTime;
      if (ageMs > 7 * 24 * HOUR_MS) {
        ordersToDelete.push(o.id);
      } else if (ageMs > 35 * HOUR_MS) {
        pendingArchived.push(o);
      } else {
        pending.push(o);
      }
    }
    else if (idx >= statusProgressIndex("Prête") && o.status !== "Livrée" && o.status !== "En boutique") toDeliver.push(o);
    else if (o.status === "Livrée") delivered.push(o);
  }
  // Commandes jamais préparées depuis plus de 7 jours : simplement masquées
  // de l'écran du livreur. Avant, le téléphone du livreur les SUPPRIMAIT
  // du serveur — un livreur n'a pas à supprimer des commandes (c'est le
  // rôle de l'Admin), et après le verrouillage de la base cette
  // suppression aurait échoué en boucle à chaque affichage.
  // Séparation claire entre ce que ce livreur a déjà pris en charge, ce
  // qui reste disponible pour n'importe qui, et ce qu'un collègue a déjà
  // pris — pour ne plus que tout le monde voie une liste indifférenciée.
  var myDeliveries = toDeliver.filter(function(o) { return o.livreurId === state.profile.id; });
  var availableDeliveries = toDeliver.filter(function(o) { return !o.livreurId; });
  var takenByOthers = toDeliver.filter(function(o) { return o.livreurId && o.livreurId !== state.profile.id; });
  var totalEarnings = 0;
  for (var j = 0; j < delivered.length; j++) {
    totalEarnings += delivered[j].deliveryFee;
  }
  
  var html = '<button class="link-btn" style="margin-bottom:14px;" data-action="leave-agent-view-to-buyer"><i class="fa-solid fa-bars"></i> ' + t("op_change_role") + '</button>';
  html += '<div class="section-title">' + t("livreur_space_title") + '</div>';
  html += '<button class="btn-secondary" style="width:100%;margin-bottom:12px;" data-action="open-admin-chat"><i class="fa-solid fa-headset"></i> ' + t("livreur_write_admin") + '</button>';

  html += '<div class="stats-row"><div class="stat-card"><div class="stat-value">' + myDeliveries.length + '</div><div class="stat-label">' + t("livreur_to_deliver") + '</div></div>';
  html += '<div class="stat-card"><div class="stat-value">' + money(totalEarnings) + '</div><div class="stat-label">' + t("livreur_total_earnings") + '</div></div></div>';

  var availableParcels = state.externalParcels.filter(function(p) { return p.status === "Créé"; });
  var myParcelDeliveries = state.externalParcels.filter(function(p) { return p.livreurId === state.profile.id && p.status === "Pris en charge par le livreur"; });
  if (availableParcels.length > 0 || myParcelDeliveries.length > 0) {
    html += '<div style="font-weight:800;font-size:13.5px;margin-bottom:10px;"><i class="fa-solid fa-box-open"></i> ' + t("livreur_external_parcels") + '</div>';
    for (var mp = 0; mp < myParcelDeliveries.length; mp++) {
      var mParcel = myParcelDeliveries[mp];
      html += '<div class="glass-card" style="padding:10px;margin-bottom:8px;">';
      if (mParcel.deliveryType === "domicile") {
        html += '<div style="font-weight:700;font-size:12.5px;word-break:break-word;">' + esc(mParcel.trackingNumber) + ' — ' + esc(transitParcelPlace(mParcel)) + '</div>';
        html += '<div style="font-size:11.5px;margin-top:2px;">' + esc(mParcel.recipientName) + ' · <a href="tel:' + esc(mParcel.recipientPhone) + '">' + esc(mParcel.recipientPhone) + '</a></div>';
        if (parcelToCollectXof(mParcel)) html += '<div style="font-size:12px;font-weight:800;color:var(--accent);margin-top:4px;"><i class="fa-solid fa-money-bill"></i> À encaisser : ' + money(parcelToCollectXof(mParcel)) + '</div>';
        html += '<div style="font-size:10.5px;color:var(--text-dim);margin-top:4px;">Demandez le code de retrait au destinataire pour terminer.</div>';
        html += '<div style="display:flex;gap:8px;margin-top:6px;"><input class="input" id="parcel-retrait-input-' + mParcel.id + '" placeholder="0000" maxlength="6" inputmode="numeric" style="flex:1;min-width:0;text-align:center;letter-spacing:4px;" /><button class="btn-primary" style="flex:0 0 auto;width:auto;padding:8px 14px;font-size:12px;" data-action="confirm-transit-home-delivery" data-value="' + mParcel.id + '">' + t("livreur_validate") + '</button></div>';
      } else {
        html += '<div style="font-weight:700;font-size:12.5px;">' + esc(mParcel.trackingNumber) + ' — vers ' + esc(mParcel.relaisShopName) + '</div>';
        html += '<div style="font-size:11px;color:var(--text-dim);margin-top:2px;">' + t("livreur_deposit_code") + ' : <strong>' + mParcel.codeDepot + '</strong></div>';
      }
      html += '</div>';
    }
    for (var ap = 0; ap < availableParcels.length; ap++) {
      var aParcel = availableParcels[ap];
      html += '<div class="card-row" style="cursor:pointer;" data-action="accept-external-parcel-delivery" data-value="' + aParcel.id + '">';
      html += '<div class="emoji-thumb"><i class="fa-solid fa-box"></i></div>';
      html += '<div style="flex:1;min-width:0;"><div style="font-weight:700;font-size:12.5px;">' + esc(aParcel.trackingNumber) + ' — ' + esc(aParcel.platform) + '</div><div style="font-size:10.5px;color:var(--text-dim);">' + (aParcel.deliveryType === "domicile" ? esc(transitParcelPlace(aParcel)) : t("livreur_towards") + ' ' + esc(aParcel.relaisShopName)) + (aParcel.weight ? ' · ' + String(aParcel.weight).replace('.', ',') + ' kg' : '') + '</div></div>';
      html += '<button class="btn-secondary" style="flex:0;padding:6px 10px;font-size:11px;">' + t("livreur_take_charge") + '</button>';
      html += '</div>';
    }
    html += '<div class="divider-dashed"></div>';
  }

  if (pending.length > 0) {
    html += '<div style="font-weight:800;font-size:13.5px;color:var(--text-dim);margin-bottom:10px"><i class="fa-solid fa-hourglass-half"></i> ' + t("livreur_pending") + ' (' + pending.length + ')</div>';
    for (var k = 0; k < pending.length; k++) {
      var p = pending[k];
      var pendingExpanded = state.expandedPendingLivreurOrder === p.id;
      html += '<div class="card-row" style="opacity:0.85;cursor:pointer;flex-direction:column;align-items:stretch;" data-action="toggle-pending-livreur-order" data-value="' + p.id + '">';
      html += '<div style="display:flex;align-items:center;gap:10px;"><div class="emoji-thumb"><i class="fa-solid fa-clock"></i></div><div style="flex:1"><div style="font-weight:700;font-size:13px">#' + p.id.slice(-5).toUpperCase() + ' — ' + p.city + '</div><div style="font-size:11.5px;color:var(--text-dim)">' + p.items.length + ' ' + t("livreur_items_count") + '</div>' + livreurPendingShopsLine(p) + '</div><i class="fa-solid ' + (pendingExpanded ? 'fa-chevron-up' : 'fa-chevron-down') + '" style="color:var(--text-dim);"></i></div>';
      if (pendingExpanded) {
        html += '<div style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--border-color);">';
        for (var pk = 0; pk < p.items.length; pk++) {
          html += '<div style="font-size:12.5px;padding:2px 0;">' + p.items[pk].qty + '× ' + esc(p.items[pk].name) + '</div>';
        }
        html += '<div style="font-size:11.5px;color:var(--text-dim);margin-top:4px;"><i class="fa-solid fa-location-dot"></i> ' + p.city + ', ' + esc(p.zone) + (p.repere ? ' — ' + esc(p.repere) : '') + '</div>';
        html += renderOrderStatusHistory(p);
        html += '</div>';
      }
      html += '</div>';
    }
    html += '<div class="divider-dashed"></div>';
  }

  // Commandes en attente depuis plus de 35h — plus dans la liste active,
  // mais toujours consultables et réactivables ici, avant suppression
  // définitive après une semaine complète sans action.
  if (pendingArchived.length > 0) {
    html += '<button class="link-btn" style="font-size:12.5px;margin-bottom:10px;" data-action="toggle-livreur-pending-history"><i class="fa-solid ' + (state.showLivreurPendingHistory ? 'fa-chevron-up' : 'fa-chevron-down') + '"></i> ' + t("livreur_pending_history") + ' (' + pendingArchived.length + ')</button>';
    if (state.showLivreurPendingHistory) {
      for (var ha = 0; ha < pendingArchived.length; ha++) {
        var hp = pendingArchived[ha];
        var hRefTime = hp.livreurHistoryRestoredAt || hp.createdAt || 0;
        var daysWaiting = Math.floor((now - hRefTime) / (24 * HOUR_MS));
        html += '<div class="card-row" style="opacity:0.7;flex-direction:column;align-items:stretch;margin-bottom:6px;">';
        html += '<div style="display:flex;align-items:center;gap:10px;"><div class="emoji-thumb"><i class="fa-solid fa-box-archive"></i></div><div style="flex:1"><div style="font-weight:700;font-size:13px">#' + hp.id.slice(-5).toUpperCase() + ' — ' + hp.city + '</div><div style="font-size:11px;color:var(--text-dim)">' + t("livreur_waiting_since") + ' ' + daysWaiting + ' ' + t("livreur_days") + ' — ' + t("livreur_will_delete_in") + ' ' + (7 - daysWaiting) + ' ' + t("livreur_days_if_nothing") + '</div></div></div>';
        html += '<button class="btn-secondary" style="margin-top:8px;" data-action="restore-livreur-pending-order" data-value="' + hp.id + '"><i class="fa-solid fa-rotate-left"></i> ' + t("livreur_restore") + '</button>';
        html += '</div>';
      }
    }
    html += '<div class="divider-dashed"></div>';
  }

  var actionable = myDeliveries.concat(availableDeliveries);
  // Les commandes validées en dernier par leur vendeur apparaissent en
  // premier — le livreur voit d'abord ce qui vient d'être confirmé.
  function sellerValidatedAt(o) {
    if (!Array.isArray(o.statusHistory)) return o.createdAt || 0;
    var step = o.statusHistory.slice().reverse().find(function(h) { return h.status === "Prête"; });
    return step ? step.at : (o.createdAt || 0);
  }
  actionable.sort(function(a, b) { return sellerValidatedAt(b) - sellerValidatedAt(a); });
  html += '<div style="font-weight:800;font-size:13.5px;margin-bottom:10px"><i class="fa-solid fa-truck-fast"></i> ' + t("livreur_available_ongoing") + ' (' + actionable.length + ')</div>';
  if (actionable.length === 0) {
    html += '<div class="empty-state"><i class="fa-solid fa-truck-fast"></i><div class="title">' + t("livreur_nothing_to_deliver") + '</div></div>';
  } else {
    for (var l = 0; l < actionable.length; l++) {
      var o2 = actionable[l];
      html += '<div class="card-row" style="flex-direction:column;align-items:stretch">';
      html += '<div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:10px">';
      html += '<span style="font-weight:700">#' + o2.id.slice(-5).toUpperCase() + '</span>';
      html += '<span class="status-pill"><i class="fa-solid ' + STATUS_ICONS[o2.status] + '"></i> ' + orderStatusLabel(o2.status) + '</span>';
      html += '</div>';
      
      // Stepper
      html += '<div class="status-stepper" style="display:flex;align-items:flex-start;">';
      var buyerFlowForOrder = o2.isInternational ? ["Arrivé", "En route", "Livrée"] : STATUS_FLOW;
      for (var idx2 = 0; idx2 < buyerFlowForOrder.length; idx2++) {
        var sname = buyerFlowForOrder[idx2];
        var isDone = o2.isInternational ? idx2 <= buyerFlowForOrder.indexOf(o2.status) : idx2 <= statusProgressIndex(o2.status);
        html += '<div class="stepper-step" style="display:flex;flex-direction:column;align-items:center;gap:4px;flex-shrink:0;width:44px;">';
        html += '<div class="stepper-dot" style="width:24px;height:24px;border-radius:50%;background:' + (isDone ? 'rgba(46,204,113,0.15)' : 'var(--bg-body)') + ';border:1.5px solid ' + (isDone ? 'var(--success)' : 'var(--border-color)') + ';color:' + (isDone ? 'var(--success)' : 'var(--text-dim)') + ';display:flex;align-items:center;justify-content:center;font-size:10px;"><i class="fa-solid ' + STATUS_ICONS[sname] + '"></i></div>';
        html += '<div class="stepper-label" style="font-size:8.5px;font-weight:700;color:' + (isDone ? 'var(--text-primary)' : 'var(--text-dim)') + ';text-align:center;line-height:1.2;">' + translateStatus(sname) + '</div>';
        html += '</div>';
        if (idx2 < buyerFlowForOrder.length - 1) {
          html += '<div class="stepper-line" style="flex:1;height:2px;background:' + (isDone ? 'var(--success)' : 'var(--border-color)') + ';margin-top:11px;min-width:8px;"></div>';
        }
      }
      html += '</div>';
      
      html += '<div style="font-size:12.5px;color:var(--text-dim);margin:10px 0 6px"><i class="fa-solid fa-location-dot"></i> ' + o2.city + ', ' + esc(o2.zone) + (o2.quartier ? ' — ' + esc(o2.quartier) : '') + (o2.repere ? ' — ' + esc(o2.repere) : '') + (o2.buyerLat && o2.buyerLng ? ' · <a href="https://www.google.com/maps?q=' + o2.buyerLat + ',' + o2.buyerLng + '" target="_blank" style="color:var(--accent);font-weight:700;">' + t("livreur_see_on_map") + '</a>' : '') + '</div>';
      // Commande pas encore prise en charge : coordonnées du client non
      // transmises (sinon tous les livreurs verraient tous les clients).
      if (!o2.livreurId) html += '<div style="font-size:11px;color:var(--text-dim);margin:-2px 0 8px;"><i class="fa-solid fa-lock"></i> ' + t("livreur_contact_after_pickup") + '</div>';
      // Coordonnées complètes acheteur + vendeur(s) — le livreur en a besoin
      // sur le terrain, pas juste un nom sans moyen de le joindre.
      html += '<div style="background:var(--bg-body);border-radius:10px;padding:8px 10px;margin-bottom:8px;">';
      html += '<div style="font-size:11.5px;font-weight:700;color:var(--text-dim);margin-bottom:4px;"><i class="fa-solid fa-address-book"></i> ' + t("livreur_contacts") + '</div>';
      var orderContactPhone = o2.contactPhone || o2.buyerPhone;
      html += '<div style="font-size:12px;margin-bottom:2px;"><i class="fa-solid fa-user"></i> ' + esc(o2.buyerName) + ' ' + t("livreur_buyer_label") + (orderContactPhone ? ' — <a href="tel:' + esc(orderContactPhone) + '" style="color:var(--accent);font-weight:700;">' + esc(orderContactPhone) + '</a>' : '') + '</div>';
      // Une ligne par boutique où récupérer — articles de la commande, puis
      // liste des boutiques envoyée par le serveur (pickupShops : téléphone,
      // adresse et GPS du vendeur, que la liste publique ne contient plus).
      var seenSellers2 = {};
      var shopRows = [];
      (o2.items || []).forEach(function(x) { if (x && x.sellerId && !seenSellers2[x.sellerId]) { seenSellers2[x.sellerId] = true; shopRows.push({ sellerId: x.sellerId, sellerName: x.sellerName }); } });
      (o2.pickupShops || []).forEach(function(x) { if (x && x.sellerId && !seenSellers2[x.sellerId]) { seenSellers2[x.sellerId] = true; shopRows.push({ sellerId: x.sellerId, sellerName: x.shopName }); } });
      (o2.sellerIds || []).forEach(function(sid) { if (sid && !seenSellers2[sid]) { seenSellers2[sid] = true; shopRows.push({ sellerId: sid, sellerName: "" }); } });
      for (var svi = 0; svi < shopRows.length; svi++) {
        var svItem = shopRows[svi];
        var svAcc = null;
        for (var svj = 0; svj < state.accounts.length; svj++) { if (state.accounts[svj].id === svItem.sellerId) { svAcc = state.accounts[svj]; break; } }
        var svShop = (o2.pickupShops || []).find(function(x) { return x && x.sellerId === svItem.sellerId; }) || null;
        if (svShop) svAcc = Object.assign({}, svAcc || {}, { shopName: svShop.shopName || (svAcc && svAcc.shopName), shopPhone: svShop.phone || (svAcc && (svAcc.shopPhone || svAcc.phone)), shopAddress: svShop.shopAddress || (svAcc && svAcc.shopAddress), shopLat: svShop.shopLat != null ? svShop.shopLat : (svAcc && svAcc.shopLat), shopLng: svShop.shopLng != null ? svShop.shopLng : (svAcc && svAcc.shopLng) });
        var svPhone = svAcc ? (svAcc.shopPhone || svAcc.phone) : null;
        var svVs = o2.vendorStatuses && o2.vendorStatuses[svItem.sellerId];
        var svBadge = shopRows.length > 1 && svVs ? (svVs === "Prête" ? ' <span style="color:var(--success);font-weight:700;">✓ ' + t("livreur_shop_ready_pickup") + '</span>' : (svVs === "Nouvelle" ? ' <span style="font-weight:700;">⏳ ' + t("livreur_shop_not_ready") + '</span>' : ((svVs === "Refusée" || svVs === "Annulée") ? ' <span style="color:var(--danger);font-weight:700;">✗ ' + t("livreur_shop_unavailable") + '</span>' : ''))) : '';
        html += '<div style="font-size:12px;"><i class="fa-solid fa-store"></i> ' + esc(svItem.sellerName || (svAcc ? svAcc.shopName : '')) + ' ' + t("livreur_seller_label") + (svPhone ? ' — <a href="tel:' + esc(svPhone) + '" style="color:var(--accent);font-weight:700;">' + esc(svPhone) + '</a>' : '') + svBadge + '</div>';
        if (svAcc && svAcc.shopAddress) {
          html += '<div style="font-size:11px;color:var(--text-dim);margin:0 0 4px 20px;"><i class="fa-solid fa-location-dot"></i> ' + esc(svAcc.shopAddress) + (svAcc.shopLat && svAcc.shopLng ? ' · <a href="https://www.google.com/maps?q=' + svAcc.shopLat + ',' + svAcc.shopLng + '" target="_blank" style="color:var(--accent);font-weight:700;">' + t("livreur_map_short") + '</a>' : '') + '</div>';
        }
        // Un bouton "Refuser" PAR boutique — un colis qui ne correspond pas
        // chez UN vendeur ne doit jamais forcer l'annulation des autres,
        // dont le colis peut être parfaitement conforme.
        var svAlreadyRefused = o2.vendorStatuses && o2.vendorStatuses[svItem.sellerId] === "Refusée";
        if ((o2.status === "Prête" || o2.status === "Nouvelle") && !svAlreadyRefused) {
          html += '<button class="link-btn" style="color:var(--danger);font-size:11px;margin:0 0 6px 20px;" data-action="open-refuse-pickup" data-order="' + o2.id + '" data-value="' + svItem.sellerId + '" data-shop="' + esc(svItem.sellerName || '') + '"><i class="fa-solid fa-triangle-exclamation"></i> ' + t("livreur_refuse_item") + '</button>';
        } else if (svAlreadyRefused) {
          html += '<div style="font-size:11px;color:var(--danger);margin:0 0 6px 20px;"><i class="fa-solid fa-circle-xmark"></i> ' + t("livreur_refused") + '</div>';
        }
      }
      html += '</div>';
      for (var m = 0; m < (o2.items || []).length; m++) {
        var it = o2.items[m];
        var itProd = null;
        for (var ip = 0; ip < state.products.length; ip++) { if (state.products[ip].id === it.productId) { itProd = state.products[ip]; break; } }
        html += '<div style="display:flex;align-items:center;gap:8px;padding:4px 0;">';
        if (itProd && itProd.images && itProd.images.length > 0) {
          html += '<img loading="lazy" ' + snsThumbSrc(itProd.images[0]) + ' style="width:38px;height:38px;border-radius:8px;object-fit:cover;object-position:' + imagePositionCss(itProd.imagePositions, 0) + ';flex-shrink:0;" />';
        } else {
          html += '<div class="emoji-thumb" style="width:38px;height:38px;font-size:16px;flex-shrink:0;">' + (itProd ? itProd.emoji || '📦' : '📦') + '</div>';
        }
        html += '<div style="font-size:13px;flex:1;">' + it.qty + '× ' + esc(orderItemName(it)) + itemVariant(it) + (itProd && itProd.description ? '<div style="font-size:10.5px;color:var(--text-dim);">' + esc(itProd.description.slice(0,60)) + (itProd.description.length > 60 ? '…' : '') + '</div>' : '') + (itProd ? '<button class="link-btn" style="font-size:10px;padding:0;margin-top:2px;" data-action="open-product" data-value="' + itProd.id + '">' + t("livreur_view_full_product") + ' <i class="fa-solid fa-arrow-up-right-from-square"></i></button>' : '') + '</div>';
        html += '</div>';
      }
      if (o2.otp && o2.livreurId === state.profile.id && (o2.status === "Récupérée" || o2.status === "En route")) {
        html += '<div style="margin-top:8px;padding:10px;background:var(--bg-body);border-radius:10px;">';
        html += '<div style="font-size:11px;font-weight:700;color:var(--text-dim);margin-bottom:4px;">' + t("livreur_enter_otp") + '</div>';
        html += '<div style="display:flex;gap:8px;">';
        html += '<input class="input" id="otp-input-' + o2.id + '" style="flex:1;padding:8px;font-size:18px;text-align:center;letter-spacing:4px;" placeholder="0000" maxlength="4" />';
        html += '<button class="btn-secondary" style="flex:0;padding:8px 10px;" data-action="open-scanner" data-target="otp-input-' + o2.id + '" data-confirm-action="verify-otp" data-confirm-value="' + o2.id + '"><i class="fa-solid fa-qrcode"></i></button>';
        html += '<button class="btn-primary" style="flex:0;padding:8px 16px;font-size:13px;" data-action="verify-otp" data-value="' + o2.id + '">' + t("livreur_validate") + '</button>';
        html += '</div></div>';
      }
      if (o2.deliveryMode === "relais" && o2.codeDepot && (o2.status === "Récupérée" || o2.status === "En route")) {
        html += '<div style="margin-top:8px;padding:10px;background:rgba(255,122,26,0.08);border-radius:10px;">';
        html += '<div style="font-size:11px;font-weight:700;color:var(--accent);margin-bottom:4px;">' + t("livreur_deposit_code_shop") + '</div>';
        html += '<div style="font-size:22px;font-weight:800;letter-spacing:6px;text-align:center;color:var(--accent);">' + o2.codeDepot + '</div>';
        html += '</div>';
      }
      html += '<div style="display:flex;justify-content:space-between;font-weight:700;font-size:13px;margin-top:6px;padding-top:6px;border-top:1px solid var(--border-color)"><span>' + t("livreur_delivery_earning") + '</span><span style="color:var(--accent)">' + money(o2.deliveryFee) + '</span></div>';
      // Paiement à la livraison : le livreur doit savoir combien demander au client.
      if (o2.isInternational) {
        html += '<div style="font-size:11.5px;color:var(--text-dim);margin-top:4px;"><i class="fa-solid fa-plane-arrival"></i> Colis venu de l\'étranger, déjà payé — à récupérer à l\'entrepôt Sounsouni (' + esc(intlParcelCode(o2)) + '). Rien à encaisser.</div>';
      } else if (o2.deliveryMode !== "relais" && typeof o2.total === "number" && o2.payment !== "ligdicash" && o2.payment !== "portefeuille") {
        html += '<div style="display:flex;justify-content:space-between;font-weight:800;font-size:13px;margin-top:4px;"><span><i class="fa-solid fa-money-bill-wave"></i> ' + t("livreur_to_collect") + '</span><span>' + orderMoney(o2.total, o2) + '</span></div>';
      }
      if (o2.deliveryMode === "relais") {
        // Adresse complète, GPS cliquable et téléphone de la boutique de
        // retrait — avant, le livreur n'avait que son nom, sans aucun moyen
        // de savoir où elle se trouve exactement ni de la joindre.
        var relaisAccForLivreur = null;
        for (var rli = 0; rli < state.accounts.length; rli++) { if (state.accounts[rli].id === o2.relaisShopId) { relaisAccForLivreur = state.accounts[rli]; break; } }
        if (o2.relaisShopInfo) {
          var rsi2 = o2.relaisShopInfo;
          relaisAccForLivreur = Object.assign({}, relaisAccForLivreur || {}, { commune: rsi2.commune || (relaisAccForLivreur && relaisAccForLivreur.commune), quartier: rsi2.quartier || (relaisAccForLivreur && relaisAccForLivreur.quartier), addressDetail: rsi2.addressDetail || (relaisAccForLivreur && relaisAccForLivreur.addressDetail), shopLat: rsi2.shopLat != null ? rsi2.shopLat : (relaisAccForLivreur && relaisAccForLivreur.shopLat), shopLng: rsi2.shopLng != null ? rsi2.shopLng : (relaisAccForLivreur && relaisAccForLivreur.shopLng), phone: rsi2.phone || (relaisAccForLivreur && relaisAccForLivreur.phone) });
        }
        html += '<div style="font-size:11.5px;color:var(--text-dim);margin-top:8px;padding:8px;background:var(--bg-body);border-radius:8px;">';
        html += '<i class="fa-solid fa-shop"></i> ' + t("livreur_pickup_at") + ' <strong>' + esc(o2.relaisShopName) + '</strong> — ' + t("livreur_relais_note");
        if (relaisAccForLivreur) {
          html += '<div style="margin-top:6px;">';
          html += '<i class="fa-solid fa-map-pin"></i> ' + esc(relaisAccForLivreur.commune || '') + (relaisAccForLivreur.quartier ? ', ' + esc(relaisAccForLivreur.quartier) : '') + (relaisAccForLivreur.addressDetail ? ' — ' + esc(relaisAccForLivreur.addressDetail) : '');
          if (relaisAccForLivreur.shopLat && relaisAccForLivreur.shopLng) {
            html += ' · <a href="https://www.google.com/maps?q=' + relaisAccForLivreur.shopLat + ',' + relaisAccForLivreur.shopLng + '" target="_blank" style="color:var(--accent);font-weight:700;">' + t("livreur_see_on_map") + '</a>';
          }
          html += '</div>';
          if (relaisAccForLivreur.phone) {
            html += '<div style="margin-top:2px;"><i class="fa-solid fa-phone"></i> <a href="tel:' + esc(relaisAccForLivreur.phone) + '" style="color:var(--accent);font-weight:700;">' + esc(relaisAccForLivreur.phone) + '</a></div>';
          }
        }
        html += '</div>';
      }
      html += renderOrderStatusHistory(o2);
      html += '<div class="status-actions">';
      for (var n = 0; n < LIVREUR_STATUS_FLOW.length; n++) {
        var st = LIVREUR_STATUS_FLOW[n];
        if (o2.deliveryMode === "relais" && st === "Livrée") continue; // cette étape appartient à la boutique
        if (st === "Prête") continue; // c'est le vendeur qui valide, pas le livreur
        if (o2.isInternational && st !== "En route") continue; // international : prendre la course, puis code du client
        if (st === "Livrée" && o2.otp) continue; // uniquement via la saisie du code OTP, plus haut sur la carte
        html += '<button class="' + (o2.status === st ? 'active' : '') + '" data-action="set-order-status" data-order="' + o2.id + '" data-value="' + st + '"><i class="fa-solid ' + STATUS_ICONS[st] + '"></i> ' + st + '</button>';
      }
      html += '</div></div>';
    }
  }

  if (takenByOthers.length > 0) {
    html += '<div style="font-weight:800;font-size:13.5px;margin:18px 0 10px;color:var(--text-dim);"><i class="fa-solid fa-lock"></i> ' + t("livreur_taken_by_colleague") + ' (' + takenByOthers.length + ')</div>';
    for (var to = 0; to < takenByOthers.length; to++) {
      var otherOrder = takenByOthers[to];
      html += '<div class="card-row" style="opacity:0.7;">';
      html += '<div class="emoji-thumb"><i class="fa-solid ' + STATUS_ICONS[otherOrder.status] + '"></i></div>';
      html += '<div style="flex:1;min-width:0;"><div style="font-weight:700;font-size:12.5px;">#' + otherOrder.id.slice(-5).toUpperCase() + ' — ' + otherOrder.status + '</div><div style="font-size:10.5px;color:var(--text-dim);">' + t("livreur_taken_by") + ' ' + esc(otherOrder.livreurName || t("livreur_a_delivery_person")) + '</div></div>';
      html += '</div>';
    }
  }
  
  if (delivered.length > 0) {
    html += '<div class="section-title" style="font-size:15px;margin-top:22px">Historique (' + delivered.length + ')</div>';
    var toShowHistory = delivered.slice(0, 10);
    for (var h = 0; h < toShowHistory.length; h++) {
      var d = toShowHistory[h];
      html += '<div class="card-row"><div class="emoji-thumb"><i class="fa-solid fa-circle-check" style="color:var(--success)"></i></div><div style="flex:1"><div style="font-weight:700;font-size:13px">#' + d.id.slice(-5).toUpperCase() + '</div><div style="font-size:11.5px;color:var(--text-dim)">' + d.city + '</div></div><div style="font-weight:700;font-size:13px">' + money(d.deliveryFee) + '</div></div>';
    }
  }

  var toReturn = state.orders.filter(function(o) { return o.status === "Refusée au retrait" && (o.returnStatus === "en_attente_retour" || o.returnStatus === "repris_par_livreur"); });
  if (toReturn.length > 0) {
    html += '<div class="section-title" style="font-size:15px;margin-top:22px;color:var(--danger);"><i class="fa-solid fa-rotate-left"></i> ' + t("livreur_returns_title") + ' (' + toReturn.length + ')</div>';
    for (var r = 0; r < toReturn.length; r++) {
      var ro = toReturn[r];
      var sellerLabel = esc(ro.items[0] ? ro.items[0].sellerName : '');
      html += '<div class="card-row" style="flex-direction:column;align-items:stretch;">';
      html += '<div style="font-weight:700;font-size:13px;">#' + ro.id.slice(-5).toUpperCase() + '</div>';
      if (ro.returnStatus === "en_attente_retour") {
        // 1) Reprendre le colis au point de retrait avec le code de reprise
        html += '<div style="font-size:11.5px;color:var(--text-dim);margin:4px 0;">' + t("livreur_return_pickup_at") + ' <strong>' + esc(ro.relaisShopName || '') + '</strong></div>';
        if (ro.returnPickupCode) {
          html += '<div style="background:var(--bg-body);border-radius:10px;padding:10px;text-align:center;margin-top:4px;">';
          html += '<div style="font-size:11px;font-weight:700;color:var(--text-dim);">' + t("livreur_return_code_label") + '</div>';
          html += '<div style="font-size:24px;font-weight:900;letter-spacing:6px;color:var(--accent);">' + esc(String(ro.returnPickupCode)) + '</div>';
          html += '<div class="qr-code-slot" data-qr-value="' + esc(String(ro.returnPickupCode)) + '" style="display:flex;justify-content:center;margin-top:6px;"></div>';
          html += '</div>';
        }
      } else {
        // 2) Colis repris : à déposer chez le vendeur, qui confirmera la réception
        html += '<div style="font-size:11.5px;color:var(--text-dim);margin:4px 0;">' + t("livreur_return_bring_to") + ' <strong>' + sellerLabel + '</strong></div>';
        html += '<div style="font-size:11px;color:var(--text-dim);"><i class="fa-solid fa-hourglass-half"></i> ' + t("livreur_return_wait_seller") + '</div>';
      }
      html += '</div>';
    }
  }
  return html;
};
__lzPro.renderRelaisEarningsSection = function renderRelaisEarningsSection(allRelaisOrders) {
  var rate = getRelaisCommissionRate();
  var livrees = allRelaisOrders.filter(function(o) { return o.status === "Livrée"; });

  var fromTs = state.relaisDateFilterFrom ? new Date(state.relaisDateFilterFrom + "T00:00:00").getTime() : null;
  var toTs = state.relaisDateFilterTo ? new Date(state.relaisDateFilterTo + "T23:59:59").getTime() : null;
  var filtered = livrees.filter(function(o) {
    if (fromTs != null && o.createdAt < fromTs) return false;
    if (toTs != null && o.createdAt > toTs) return false;
    return true;
  });

  var totalCommissionFiltered = 0, totalDeliveryFiltered = 0;
  for (var f = 0; f < filtered.length; f++) { totalCommissionFiltered += filtered[f].deliveryFee * rate; totalDeliveryFiltered += filtered[f].deliveryFee; }

  var html = '<div style="font-weight:800;font-size:13.5px;margin:16px 0 8px;"><i class="fa-solid fa-calendar-days"></i> Filtrer par période</div>';
  html += '<div style="display:flex;gap:8px;margin-bottom:10px;align-items:end;">';
  html += '<div style="flex:1;"><label class="field-label" style="margin-top:0;font-size:10.5px;">Du</label><input class="input" type="date" style="padding:8px 10px;font-size:12.5px;" value="' + esc(state.relaisDateFilterFrom || '') + '" data-bind="relaisDateFilterFrom" data-live="filter" /></div>';
  html += '<div style="flex:1;"><label class="field-label" style="margin-top:0;font-size:10.5px;">Au</label><input class="input" type="date" style="padding:8px 10px;font-size:12.5px;" value="' + esc(state.relaisDateFilterTo || '') + '" data-bind="relaisDateFilterTo" data-live="filter" /></div>';
  if (state.relaisDateFilterFrom || state.relaisDateFilterTo) {
    html += '<button class="link-btn" style="flex:0;" data-action="clear-relais-date-filter"><i class="fa-solid fa-xmark"></i></button>';
  }
  html += '</div>';

  html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px;">';
  html += '<div class="stat-card"><div class="stat-value">' + filtered.length + '</div><div class="stat-label">Commandes livrées</div></div>';
  html += '<div class="stat-card"><div class="stat-value">' + money(totalCommissionFiltered) + '</div><div class="stat-label">Commission sur la période</div></div>';
  html += '</div>';

  html += '<div style="font-weight:800;font-size:13.5px;margin-bottom:8px;"><i class="fa-solid fa-receipt"></i> Détail des commandes</div>';
  if (filtered.length === 0) {
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:10px;">Aucune commande livrée sur cette période.</div>';
  } else {
    for (var d = 0; d < filtered.length; d++) {
      var o2 = filtered[d];
      var oCommission = o2.deliveryFee * rate;
      html += '<div class="glass-card" style="padding:10px 12px;margin-bottom:8px;">';
      html += '<div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:4px;"><span>#' + o2.id.slice(-5).toUpperCase() + '</span><span>' + fmtDateTime(o2.createdAt) + '</span></div>';
      html += '<div style="font-size:11.5px;color:var(--text-dim);display:flex;flex-direction:column;gap:2px;">';
      html += '<div>Montant de l\'achat (client) : <strong style="color:var(--text-primary);">' + money(o2.total) + '</strong></div>';
      html += '<div>Montant de la livraison (base du calcul) : <strong style="color:var(--text-primary);">' + money(o2.deliveryFee) + '</strong></div>';
      html += '<div>Taux de commission : <strong style="color:var(--text-primary);">' + (rate * 100) + '%</strong></div>';
      html += '<div>→ Commission sur cette commande : <strong style="color:var(--accent);">' + money(oCommission) + '</strong></div>';
      html += '</div></div>';
    }
  }
  return html;
};
__lzPro.renderTransitaireParcelCard = function renderTransitaireParcelCard(p, forAdmin) {
  var due = parcelToCollectXof(p);
  var html = '<div class="glass-card" style="padding:12px;margin-bottom:10px;min-width:0;">';
  html += '<div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;"><span style="font-weight:800;font-size:12.5px;min-width:0;word-break:break-word;">' + esc(p.trackingNumber) + '</span><span class="status-pill" style="flex-shrink:0;max-width:55%;white-space:normal;text-align:right;">' + esc(transitStatusLabel(p)) + '</span></div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-top:2px;word-break:break-word;">' + esc(p.recipientName) + ' · ' + esc(p.recipientPhone) + (p.lotNumber ? ' · Lot ' + esc(p.lotNumber) : '') + '</div>';
  html += '<div style="font-size:11.5px;margin-top:2px;word-break:break-word;"><i class="fa-solid fa-location-dot"></i> ' + esc(transitParcelPlace(p)) + '</div>';
  html += trRow('Poids', String(p.weight || 0).replace('.', ',') + ' kg');
  html += trRow('Livraison Sounsouni', money(p.deliveryFeeXof || 0) + ' (' + (p.deliveryPaidBy === "transitaire" ? "à votre charge" : "payée par le destinataire") + ')');
  if (p.freightMode === "app" && p.freightAmount) html += trRow('Fret encaissé par Sounsouni', Number(p.freightAmount).toLocaleString("fr-FR") + ' ' + currencySymbol(p.freightCurrency) + ' = ' + money(p.freightXof || 0));
  if (p.customsBy === "destinataire") html += trRow('Douane (destinataire)', p.customsXof != null ? money(p.customsXof) : 'fixée à l\'arrivée');
  html += trRow('Le destinataire paie', money(due), true);
  if (forAdmin) html += trRow('Transitaire', esc(p.transitaireName || '') + ' (' + esc(p.transitaireCountry || '') + ')');
  if (!forAdmin && p.status !== "Retiré" && p.status !== "Annulé") html += '<div style="font-size:11px;background:var(--bg-body);border-radius:8px;padding:6px 8px;margin-top:6px;">Code de retrait à donner au destinataire : <strong style="letter-spacing:2px;">' + esc(p.codeRetrait || '—') + '</strong></div>';
  if (!forAdmin && Array.isArray(p.statusHistory) && p.statusHistory.length) {
    var trLabels = { "Annoncé": "Annoncé à Sounsouni", "Créé": "Arrivé à Bamako — scanné par l'équipe Sounsouni", "Pris en charge par le livreur": "Pris en charge par un livreur", "Reçu au point de retrait": "Déposé au Point de Retrait", "Disponible pour retrait": "Disponible : destinataire prévenu", "Retiré": "Remis au destinataire (code vérifié)", "Retour à l'expéditeur": "Retour à l'expéditeur", "Annulé": "Annulé" };
    html += '<div style="margin-top:8px;border-left:2px solid var(--success);padding-left:8px;">';
    p.statusHistory.forEach(function(h) { html += '<div style="font-size:10.5px;margin-bottom:3px;"><strong>' + esc(trLabels[h.status] || h.status) + '</strong> <span style="color:var(--text-dim);">· ' + fmtDateTime(h.at) + '</span></div>'; });
    html += '</div>';
  }
  if (p.transitaireAlerted && p.status !== "Retiré") html += '<div style="font-size:11px;color:var(--danger);margin-top:6px;"><i class="fa-solid fa-phone-slash"></i> Destinataire injoignable après ' + (p.callAttempts || 0) + ' appels — merci de le contacter.</div>';
  if (!forAdmin && p.status === "Annoncé") html += '<button class="link-btn" style="font-size:11.5px;color:var(--danger);margin-top:6px;" data-action="transit-cancel-parcel" data-value="' + p.id + '"><i class="fa-solid fa-ban"></i> Annuler ce colis</button>';
  html += '</div>';
  return html;
};
__lzPro.renderTransitaireForm = function renderTransitaireForm(e) {
  var cfg = getTransitaireConfig();
  var d = state.transitDraft || (state.transitDraft = emptyTransitDraft());
  var zone = cfg.zones.find(function(z) { return z.id === d.zoneId; }) || cfg.zones[0];
  var kg = parseFloat(String(d.weight || "").replace(",", ".")) || 0;
  var html = '<div class="glass-card" style="padding:14px;margin-bottom:14px;min-width:0;">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:8px;"><i class="fa-solid fa-box"></i> Annoncer un colis</div>';
  html += '<label class="field-label" style="margin-top:0;">Numéro de suivi (facultatif)</label><input class="input" value="' + esc(d.trackingNumber) + '" placeholder="Créé automatiquement si vide" data-bind="transitDraft.trackingNumber" />';
  html += '<label class="field-label">Numéro de lot (LTA, conteneur…) — facultatif</label><input class="input" value="' + esc(d.lotNumber) + '" placeholder="Ex : LTA 235-12345678" data-bind="transitDraft.lotNumber" />';
  html += '<label class="field-label">Nom du destinataire à Bamako</label><input class="input" value="' + esc(d.recipientName) + '" data-bind="transitDraft.recipientName" />';
  html += '<label class="field-label">Téléphone du destinataire</label><input class="input" inputmode="tel" value="' + esc(d.recipientPhone) + '" placeholder="Ex : 70 00 00 00" data-bind="transitDraft.recipientPhone" />';
  html += '<label class="field-label">Poids (kg)</label><input class="input" inputmode="decimal" id="transit-weight" value="' + esc(d.weight) + '" placeholder="Ex : 3,5" data-bind="transitDraft.weight" data-live="debounce-filter" />';
  html += '<label class="field-label">Contenu (facultatif)</label><input class="input" value="' + esc(d.description) + '" placeholder="Ex : vêtements, téléphones" data-bind="transitDraft.description" />';
  html += '<label class="field-label">Livraison</label><div style="display:flex;flex-direction:column;gap:6px;">';
  cfg.zones.forEach(function(z) { html += '<button class="chip ' + (z.id === zone.id ? 'active' : '') + '" style="text-align:left;white-space:normal;" data-action="transit-set-zone" data-value="' + esc(z.id) + '">' + esc(z.name) + ' — ' + money(z.price) + (Number(z.perKg) ? ' (+' + money(z.perKg) + '/kg au-delà de ' + z.kgIncluded + ' kg)' : '') + '</button>'; });
  html += '</div>';
  if (zone.kind === "relais") {
    html += '<label class="field-label">Point de Retrait</label><select class="input" data-bind="transitDraft.relaisShopId"><option value="">Choisir…</option>';
    relaisShopsList().forEach(function(r) { html += '<option value="' + esc(r.id) + '"' + (d.relaisShopId === r.id ? ' selected' : '') + '>' + esc((r.shopName || r.name) + (r.quartier ? ' — ' + r.quartier : '') + (r.commune ? ', ' + r.commune : '')) + '</option>'; });
    html += '</select>';
  } else {
    html += '<label class="field-label">Commune</label><input class="input" value="' + esc(d.commune) + '" placeholder="Ex : Commune VI" data-bind="transitDraft.commune" />';
    html += '<label class="field-label">Quartier</label><input class="input" value="' + esc(d.quartier) + '" placeholder="Ex : Sotuba" data-bind="transitDraft.quartier" />';
    html += '<label class="field-label">Repère</label><input class="input" value="' + esc(d.repere) + '" placeholder="Ex : face à la pharmacie" data-bind="transitDraft.repere" />';
  }
  if (e.deliveryPayer !== "transitaire" && e.deliveryPayer !== "destinataire") {
    html += '<label class="field-label">Qui paie la livraison à Bamako ?</label><div style="display:flex;gap:6px;flex-wrap:wrap;">';
    [["destinataire", "Le destinataire"], ["transitaire", "Moi (transitaire)"]].forEach(function(o) { html += '<button class="chip ' + (d.deliveryPaidBy === o[0] ? 'active' : '') + '" data-action="transit-set-payer" data-value="' + o[0] + '">' + o[1] + '</button>'; });
    html += '</div>';
  }
  if (e.freightMode === "app") {
    html += '<label class="field-label">Fret à encaisser auprès du destinataire (' + esc(intlSym(e.country)) + ')</label><input class="input" inputmode="decimal" value="' + esc(d.freightAmount) + '" placeholder="0" data-bind="transitDraft.freightAmount" />';
    html += '<div style="font-size:10.5px;color:var(--text-dim);margin-top:4px;">Converti en FCFA au taux du jour (1 ' + esc(intlSym(e.country)) + ' = ' + Number(getInrToXofRate(e.country)).toFixed(2) + ' FCFA). Sounsouni vous le reverse, moins ' + (Number(e.commissionPct) || 0) + ' % de commission.</div>';
  }
  html += '<div style="font-size:12px;background:var(--bg-body);border-radius:10px;padding:8px 10px;margin-top:10px;">Livraison Sounsouni : <strong>' + money(transitaireDeliveryFee(zone, kg)) + '</strong>' + (kg ? ' pour ' + String(kg).replace('.', ',') + ' kg' : '') + '</div>';
  html += '<button class="btn-primary" style="margin-top:12px;" data-action="transit-submit-parcel"><i class="fa-solid fa-paper-plane"></i> Annoncer le colis</button>';
  html += '<button class="link-btn" style="margin-top:8px;width:100%;text-align:center;" data-action="transit-close-form">' + t("cancel_generic") + '</button>';
  html += '</div>';
  return html;
};
__lzPro.renderTransitaireSpace = function renderTransitaireSpace() {
  var e = myTransitaireEntry();
  var html = '<button class="link-btn" style="margin-bottom:14px;" data-action="leave-agent-view-to-buyer"><i class="fa-solid fa-bars"></i> ' + t("op_change_role") + '</button>';
  if (!e) return html + '<div class="empty-state"><i class="fa-solid fa-plane-slash"></i><div class="title">Ce compte n\'est pas transitaire.</div><div style="font-size:12px;color:var(--text-dim);">Demandez à Sounsouni de vous ajouter.</div></div>';
  var mine = (state.externalParcels || []).filter(function(p) { return p.transitaireId && normalizeWalletPhone(p.transitairePhone) === normalizeWalletPhone(e.phone); }).sort(function(a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
  var done = function(p) { return p.status === "Retiré" || p.status === "Annulé" || p.status === "Retour à l'expéditeur"; };
  var ongoing = mine.filter(function(p) { return !done(p); }), finished = mine.filter(done);
  var bal = transitaireBalance(e);
  html += '<div class="section-title" style="margin-bottom:4px;"><i class="fa-solid fa-plane-arrival"></i> Espace Transitaire</div>';
  html += '<div style="font-size:12px;color:var(--text-dim);margin-bottom:12px;">' + esc(e.name || state.profile.name) + ' · ' + esc(intlFlagLabel(e.country)) + ' → Bamako</div>';
  html += '<button class="link-btn" style="display:flex;align-items:center;gap:6px;font-size:12.5px;margin:0 0 12px;color:var(--accent);font-weight:800;" data-action="open-guide-video" data-value="transitaire"><i class="fa-solid fa-circle-play"></i> ' + t("guide_watch_video") + '</button>';
  if (/chine|china/i.test(String(e.country || ""))) html += renderChinaAgentSection();
  html += '<div class="stats-row"><div class="stat-card"><div class="stat-value">' + ongoing.length + '</div><div class="stat-label">Colis en cours</div></div>';
  html += '<div class="stat-card"><div class="stat-value" style="color:' + (bal.net >= 0 ? '#2e9e4f' : 'var(--danger)') + ';">' + money(Math.abs(bal.net)) + '</div><div class="stat-label">' + (bal.net >= 0 ? 'Sounsouni vous doit' : 'Vous devez à Sounsouni') + '</div></div></div>';
  html += '<div class="glass-card" style="padding:12px;margin-bottom:14px;font-size:12px;line-height:1.6;">';
  html += '<div style="font-weight:800;margin-bottom:4px;">Vos conditions</div>';
  html += '<div>• Livraison à Bamako : ' + (e.deliveryPayer === "transitaire" ? "à votre charge" : e.deliveryPayer === "destinataire" ? "payée par le destinataire" : "vous choisissez pour chaque colis") + '</div>';
  html += '<div>• Fret international : ' + (e.freightMode === "app" ? "encaissé par Sounsouni, reversé moins " + (Number(e.commissionPct) || 0) + " %" : "réglé directement entre vous et vos clients") + '</div>';
  html += '<div>• Douane au Mali : ' + (e.customsBy === "destinataire" ? "payée par le destinataire" : "à votre charge") + '</div>';
  html += '<div>• Sounsouni récupère vos colis à l\'aéroport / au port de Bamako.</div>';
  if (bal.byT || bal.toT) html += '<div style="margin-top:6px;color:var(--text-dim);">Fret à vous reverser : ' + money(bal.toT) + ' · Livraisons et frais à votre charge : ' + money(bal.byT) + '</div>';
  html += '</div>';
  if (state.showTransitForm) html += renderTransitaireForm(e);
  else html += '<button class="btn-primary" style="margin-bottom:14px;" data-action="transit-open-form"><i class="fa-solid fa-plus"></i> Annoncer un colis</button>';
  html += '<div style="font-weight:800;font-size:13px;margin-bottom:8px;">En cours (' + ongoing.length + ')</div>';
  if (!ongoing.length) html += '<div style="font-size:12px;color:var(--text-dim);margin-bottom:12px;">Aucun colis en cours.</div>';
  ongoing.forEach(function(p) { html += renderTransitaireParcelCard(p, false); });
  if (finished.length) {
    html += '<button class="link-btn" style="font-size:12.5px;margin:6px 0 8px;" data-action="transit-toggle-finished"><i class="fa-solid ' + (state.showTransitFinished ? 'fa-chevron-up' : 'fa-chevron-down') + '"></i> Terminés (' + finished.length + ')</button>';
    if (state.showTransitFinished) finished.slice(0, 60).forEach(function(p) { html += renderTransitaireParcelCard(p, false); });
  }
  return html;
};
__lzPro.renderAdminTransitairesSection = function renderAdminTransitairesSection() {
  var isOwner = state.adminIsOwner, cfg = getTransitaireConfig();
  var announced = (state.externalParcels || []).filter(function(p) { return p.transitaireId && p.status === "Annoncé"; });
  var toCall = parcelsToCall(), alerted = parcelsTransitaireAlerted();
  var intlOnTheWay = (state.orders || []).filter(function(o) { return o.isInternational && (o.status === "Transitaire" || o.status === "En transit"); });
  var html = '<div class="glass-card" style="padding:14px;margin-bottom:16px;min-width:0;border:1.5px solid var(--accent);">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:6px;"><i class="fa-solid fa-barcode"></i> Réception à Bamako</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:8px;">Scannez le code écrit sur le colis (commande Pôle Sounsouni « SNS-… » ou numéro de suivi d\'un transitaire), ou tapez-le. Le client, le Pôle ou le transitaire voient aussitôt « Arrivé ».</div>';
  html += '<div style="display:flex;gap:6px;min-width:0;"><input class="input" id="reception-code-input" placeholder="SNS-AB12C ou n° de suivi" value="' + esc(state.receptionLastCode || "") + '" data-bind="receptionLastCode" style="flex:1;min-width:0;text-transform:uppercase;" />';
  html += '<button class="btn-secondary" style="flex:0 0 auto;width:auto;padding:8px 12px;" data-action="open-scanner" data-target="reception-code-input" data-confirm-action="reception-validate" data-confirm-value=""><i class="fa-solid fa-qrcode"></i></button>';
  html += '<button class="btn-primary" style="flex:0 0 auto;width:auto;padding:8px 14px;" data-action="reception-validate">Valider</button></div>';
  if (intlOnTheWay.length) {
    html += '<div style="font-weight:700;font-size:12.5px;margin:12px 0 6px;">Commandes Pôle Sounsouni en route vers Bamako (' + intlOnTheWay.length + ')</div>';
    intlOnTheWay.forEach(function(o) {
      html += '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;background:var(--bg-body);border-radius:10px;padding:8px 10px;margin-bottom:6px;min-width:0;"><div style="min-width:0;"><div style="font-weight:700;font-size:12px;">' + esc(intlParcelCode(o)) + ' — ' + esc(o.buyerName || '') + '</div><div style="font-size:10.5px;color:var(--text-dim);">' + esc(o.intlCountry || o.country || '') + ' · ' + esc(translateStatus(o.status)) + '</div></div>';
      html += '<button class="btn-secondary" style="flex:0 0 auto;width:auto;padding:6px 10px;font-size:11.5px;" data-action="intl-order-arrived" data-value="' + esc(o.id) + '">Arrivé</button></div>';
    });
  }
  html += '</div>';
  html += '<div class="glass-card" style="padding:14px;margin-bottom:16px;min-width:0;">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:6px;"><i class="fa-solid fa-plane-arrival"></i> Transitaires</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:10px;">Colis annoncés depuis l\'étranger, à récupérer à l\'aéroport ou au port, puis livrés par le réseau Sounsouni.</div>';

  // 1) Colis à appeler (non retirés au Point de Retrait)
  html += '<div style="font-weight:800;font-size:13px;margin:6px 0;"><i class="fa-solid fa-phone"></i> Colis à appeler (' + toCall.length + ')</div>';
  if (!toCall.length) html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:8px;">Aucun appel à faire.</div>';
  toCall.forEach(function(p) {
    var days = Math.floor((Date.now() - parcelArrivedAtRelaisAt(p)) / 86400000);
    html += '<div style="background:var(--bg-body);border-radius:10px;padding:10px;margin-bottom:8px;min-width:0;">';
    html += '<div style="font-weight:700;font-size:12.5px;word-break:break-word;">' + esc(p.recipientName) + ' — <a href="tel:' + esc(p.recipientPhone) + '">' + esc(p.recipientPhone) + '</a></div>';
    html += '<div style="font-size:11px;color:var(--text-dim);word-break:break-word;">' + esc(p.trackingNumber) + ' · ' + esc(p.relaisShopName || '') + ' · depuis ' + days + ' jour(s) · ' + (p.callAttempts || 0) + ' appel(s) sans réponse' + (parcelToCollectXof(p) ? ' · à payer ' + money(parcelToCollectXof(p)) : '') + '</div>';
    html += '<div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;"><button class="btn-primary" style="flex:1 1 120px;width:auto;min-width:0;padding:6px;font-size:12px;" data-action="parcel-call-reached" data-value="' + p.id + '">Joint — il vient</button><button class="btn-secondary" style="flex:1 1 120px;width:auto;min-width:0;padding:6px;font-size:12px;" data-action="parcel-call-unreachable" data-value="' + p.id + '">Injoignable</button></div>';
    html += '</div>';
  });
  if (alerted.length) {
    html += '<div style="font-weight:800;font-size:13px;margin:10px 0 6px;color:var(--danger);"><i class="fa-solid fa-phone-slash"></i> Injoignables — transitaire prévenu (' + alerted.length + ')</div>';
    alerted.forEach(function(p) {
      html += '<div style="background:var(--bg-body);border-radius:10px;padding:10px;margin-bottom:8px;min-width:0;"><div style="font-size:12px;font-weight:700;word-break:break-word;">' + esc(p.trackingNumber) + ' — ' + esc(p.recipientName) + ' (' + esc(p.recipientPhone) + ')</div><div style="font-size:11px;color:var(--text-dim);">' + (p.transitaireName ? 'Transitaire : ' + esc(p.transitaireName) + ' · ' : '') + esc(p.relaisShopName || '') + '</div>';
      html += '<div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;"><button class="btn-secondary" style="flex:1 1 120px;width:auto;min-width:0;padding:6px;font-size:12px;" data-action="parcel-call-reached" data-value="' + p.id + '">Finalement joint</button><button class="btn-secondary" style="flex:1 1 120px;width:auto;min-width:0;padding:6px;font-size:12px;color:var(--danger);" data-action="parcel-return-sender" data-value="' + p.id + '">Retour à l\'expéditeur</button></div></div>';
    });
  }

  // 2) Colis annoncés, regroupés par lot
  html += '<div style="font-weight:800;font-size:13px;margin:12px 0 6px;"><i class="fa-solid fa-plane"></i> Colis annoncés, pas encore récupérés (' + announced.length + ')</div>';
  if (!announced.length) html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:8px;">Aucun colis en attente.</div>';
  var lots = {};
  announced.forEach(function(p) { var k = (p.transitairePhone || '') + '|' + (p.lotNumber || ''); (lots[k] = lots[k] || []).push(p); });
  Object.keys(lots).forEach(function(k) {
    var ps = lots[k], f = ps[0];
    html += '<div style="background:var(--bg-body);border-radius:10px;padding:10px;margin-bottom:8px;min-width:0;">';
    html += '<div style="display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap;"><div style="min-width:0;"><div style="font-weight:800;font-size:12.5px;word-break:break-word;">' + esc(f.transitaireName || '') + (f.lotNumber ? ' — Lot ' + esc(f.lotNumber) : ' — sans numéro de lot') + '</div><div style="font-size:11px;color:var(--text-dim);">' + ps.length + ' colis · ' + String(Math.round(ps.reduce(function(s, x) { return s + (Number(x.weight) || 0); }, 0) * 10) / 10).replace('.', ',') + ' kg</div></div>';
    html += '<button class="btn-primary" style="flex:0 0 auto;width:auto;padding:6px 10px;font-size:11.5px;" data-action="transit-lot-arrived" data-value="' + esc(k) + '"><i class="fa-solid fa-check"></i> Lot arrivé</button></div>';
    ps.forEach(function(p) {
      html += '<div style="border-top:1px solid var(--border-color);margin-top:8px;padding-top:8px;min-width:0;">';
      html += '<div style="font-size:12px;font-weight:700;word-break:break-word;">' + esc(p.trackingNumber) + ' — ' + esc(p.recipientName) + '</div><div style="font-size:11px;color:var(--text-dim);word-break:break-word;">' + String(p.weight).replace('.', ',') + ' kg · ' + esc(transitParcelPlace(p)) + '</div>';
      html += '<div style="display:flex;gap:6px;margin-top:6px;align-items:center;flex-wrap:wrap;">';
      if (p.customsBy === "destinataire") html += '<input class="input" type="number" min="0" step="500" style="flex:1 1 120px;min-width:0;padding:6px 8px;font-size:12px;" placeholder="Douane (FCFA)" value="' + (p.customsXof != null ? p.customsXof : '') + '" data-action-input="transit-customs" data-config="' + p.id + '" />';
      html += '<button class="btn-secondary" style="flex:0 0 auto;width:auto;padding:6px 10px;font-size:11.5px;" data-action="transit-parcel-arrived" data-value="' + p.id + '">Arrivé</button></div>';
      html += '</div>';
    });
    html += '</div>';
  });

  // 3) Les transitaires et leurs comptes
  var list = transitaireList();
  html += '<div style="font-weight:800;font-size:13px;margin:12px 0 6px;"><i class="fa-solid fa-users"></i> Comptes transitaires (' + list.length + ')</div>';
  list.forEach(function(e) {
    var acc = findAccountByPhone(e.phone), bal = transitaireBalance(e);
    var open = state.openTransitaireId === e.id;
    html += '<div style="background:var(--bg-body);border-radius:10px;padding:10px;margin-bottom:8px;min-width:0;">';
    html += '<div style="display:flex;justify-content:space-between;gap:8px;align-items:center;"><div style="min-width:0;"><div style="font-weight:800;font-size:12.5px;word-break:break-word;">' + esc(e.name || (acc && acc.name) || 'Transitaire') + (e.active === false ? ' <span style="color:var(--danger);font-size:10.5px;">(désactivé)</span>' : '') + '</div><div style="font-size:11px;color:var(--text-dim);">' + esc(e.phone) + ' · ' + esc(intlFlagLabel(e.country)) + (acc ? '' : ' · pas encore de compte Sounsouni') + '</div></div>';
    html += '<button class="link-btn" style="flex-shrink:0;padding:6px;" data-action="toggle-transitaire-open" data-value="' + esc(e.id) + '"><i class="fa-solid ' + (open ? 'fa-chevron-up' : 'fa-chevron-down') + '"></i></button></div>';
    html += trRow('Fret à lui reverser', money(bal.toT)) + trRow('Livraisons / frais à sa charge', money(bal.byT)) + trRow(bal.net >= 0 ? 'Solde : Sounsouni lui doit' : 'Solde : il doit à Sounsouni', money(Math.abs(bal.net)), true);
    if (isOwner && bal.parcels.length) html += '<button class="btn-secondary" style="width:100%;margin-top:8px;padding:6px;font-size:12px;" data-action="transitaire-mark-settled" data-value="' + esc(e.id) + '"><i class="fa-solid fa-handshake"></i> Marquer réglé (' + bal.parcels.length + ' colis)</button>';
    if (open && isOwner) {
      var sel = function(id, cur, opts) { return '<select class="input" id="' + id + '" style="width:100%;min-width:0;">' + opts.map(function(o) { return '<option value="' + o[0] + '"' + (cur === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>'; };
      html += '<label class="field-label" style="font-size:10.5px;">Nom affiché</label><input class="input" id="tr-name-' + e.id + '" value="' + esc(e.name || '') + '" />';
      html += '<label class="field-label" style="font-size:10.5px;">Livraison à Bamako payée par</label>' + sel('tr-payer-' + e.id, e.deliveryPayer || "choix", [["choix", "Au choix, colis par colis"], ["destinataire", "Toujours le destinataire"], ["transitaire", "Toujours le transitaire"]]);
      html += '<label class="field-label" style="font-size:10.5px;">Fret international</label>' + sel('tr-freight-' + e.id, e.freightMode || "transitaire", [["transitaire", "Géré par le transitaire"], ["app", "Encaissé par l'app"]]);
      html += '<label class="field-label" style="font-size:10.5px;">Commission Sounsouni sur le fret (%)</label><input class="input" type="number" min="0" max="100" step="0.5" id="tr-comm-' + e.id + '" value="' + (Number(e.commissionPct) || 0) + '" />';
      html += '<label class="field-label" style="font-size:10.5px;">Douane au Mali payée par</label>' + sel('tr-customs-' + e.id, e.customsBy || "transitaire", [["transitaire", "Le transitaire"], ["destinataire", "Le destinataire"]]);
      html += '<label class="field-label" style="font-size:10.5px;">Pays</label><select class="input" id="tr-country-' + e.id + '">' + intlAllCountries().map(function(cc) { return '<option value="' + esc(cc) + '"' + (cc === e.country ? ' selected' : '') + '>' + esc(intlFlagLabel(cc)) + '</option>'; }).join('') + '</select>';
      html += '<div style="display:flex;gap:6px;margin-top:10px;flex-wrap:wrap;"><button class="btn-primary" style="flex:1 1 140px;width:auto;min-width:0;padding:8px;font-size:12px;" data-action="save-transitaire-settings" data-value="' + esc(e.id) + '"><i class="fa-solid fa-floppy-disk"></i> Enregistrer</button>';
      html += '<button class="btn-secondary" style="flex:1 1 140px;width:auto;min-width:0;padding:8px;font-size:12px;" data-action="remove-transitaire" data-value="' + esc(e.id) + '">' + (e.active === false ? 'Réactiver' : 'Désactiver') + '</button></div>';
    }
    html += '</div>';
  });
  if (isOwner) {
    html += '<div style="display:flex;gap:6px;margin-top:6px;min-width:0;"><input class="input" id="new-transitaire-phone" placeholder="Numéro (ex : +86…)" style="flex:1;min-width:0;" /><button class="btn-primary" style="flex:0 0 auto;width:auto;padding:0 14px;" data-action="add-transitaire"><i class="fa-solid fa-plus"></i></button></div>';
    html += '<select class="input" id="new-transitaire-country" style="margin-top:6px;">' + intlAllCountries().map(function(cc) { return '<option value="' + esc(cc) + '">' + esc(intlFlagLabel(cc)) + '</option>'; }).join('') + '</select>';
    html += '<div style="font-size:10.5px;color:var(--text-dim);margin-top:4px;">Le transitaire crée son compte Sounsouni avec ce numéro, puis trouve « Espace Transitaire » dans le menu des rôles. Un responsable de Pôle Sounsouni peut aussi être transitaire.</div>';

    // 4) Tarifs et règles
    html += '<div style="font-weight:800;font-size:13px;margin:14px 0 6px;"><i class="fa-solid fa-tags"></i> Tarifs de livraison des colis transitaires</div>';
    html += '<div style="font-size:11px;color:var(--text-dim);margin-bottom:6px;">Prix par colis selon la zone, + un prix par kilo au-delà du poids compris.</div>';
    cfg.zones.forEach(function(z, i) {
      html += '<div style="background:var(--bg-body);border-radius:10px;padding:8px;margin-bottom:6px;min-width:0;">';
      html += '<input class="input" id="trz-name-' + i + '" value="' + esc(z.name) + '" style="padding:6px 8px;font-size:12px;" />';
      html += '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-top:6px;">';
      html += '<select class="input" id="trz-kind-' + i + '" style="padding:6px 8px;font-size:12px;min-width:0;"><option value="relais"' + (z.kind !== "domicile" ? ' selected' : '') + '>Point de Retrait</option><option value="domicile"' + (z.kind === "domicile" ? ' selected' : '') + '>Domicile</option></select>';
      html += '<input class="input" type="number" min="0" id="trz-price-' + i + '" value="' + (Number(z.price) || 0) + '" title="Prix par colis (FCFA)" style="padding:6px 8px;font-size:12px;min-width:0;" />';
      html += '<input class="input" type="number" min="0" step="0.5" id="trz-kg-' + i + '" value="' + (Number(z.kgIncluded) || 0) + '" title="Kilos compris" style="padding:6px 8px;font-size:12px;min-width:0;" />';
      html += '<input class="input" type="number" min="0" id="trz-perkg-' + i + '" value="' + (Number(z.perKg) || 0) + '" title="Prix par kg en plus (FCFA)" style="padding:6px 8px;font-size:12px;min-width:0;" />';
      html += '</div><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;font-size:10px;color:var(--text-dim);margin-top:2px;"><span>Type · Prix par colis (FCFA)</span><span>Kilos compris · Prix/kg en plus</span></div>';
      if (cfg.zones.length > 1) html += '<button class="link-btn" style="font-size:11px;color:var(--danger);margin-top:4px;" data-action="transit-remove-zone" data-value="' + i + '"><i class="fa-solid fa-trash"></i> Retirer cette zone</button>';
      html += '</div>';
    });
    html += '<button class="link-btn" style="font-size:12px;" data-action="transit-add-zone"><i class="fa-solid fa-plus"></i> Ajouter une zone</button>';
    html += '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:8px;">';
    html += '<div style="min-width:0;"><label class="field-label" style="font-size:10px;margin-top:0;">Appel après (j)</label><input class="input" type="number" min="1" id="tr-call-days" value="' + cfg.unclaimedCallDays + '" style="min-width:0;" /></div>';
    html += '<div style="min-width:0;"><label class="field-label" style="font-size:10px;margin-top:0;">Appels max.</label><input class="input" type="number" min="1" id="tr-call-max" value="' + cfg.maxCallAttempts + '" style="min-width:0;" /></div>';
    html += '<div style="min-width:0;"><label class="field-label" style="font-size:10px;margin-top:0;">Rappel (h)</label><input class="input" type="number" min="1" id="tr-call-retry" value="' + cfg.callRetryHours + '" style="min-width:0;" /></div>';
    html += '</div>';
    html += '<button class="btn-primary" style="margin-top:10px;" data-action="save-transitaire-defaults"><i class="fa-solid fa-floppy-disk"></i> Enregistrer tarifs et règles</button>';
  }
  html += '</div>';
  return html;
};
__lzPro.renderAdminSearchResults = function renderAdminSearchResults(q) {
  // "#" fait partie de l'affichage du numéro de commande (ex: #Y3Y5Y) mais
  // n'existe jamais dans les données elles-mêmes — sans ce nettoyage, une
  // recherche collée telle qu'affichée à l'écran ne matchait jamais rien.
  var query = q.toLowerCase().trim().replace(/^#/, '');
  var html = '';

  var matchedAccounts = state.accounts.filter(function(a) {
    if (!inAdminScope(a)) return false;
    return (a.name || "").toLowerCase().indexOf(query) !== -1 ||
      (a.phone || "").indexOf(query) !== -1 ||
      (a.email || "").toLowerCase().indexOf(query) !== -1 ||
      (a.shopName || "").toLowerCase().indexOf(query) !== -1 ||
      (a.commune || "").toLowerCase().indexOf(query) !== -1 ||
      (a.quartier || "").toLowerCase().indexOf(query) !== -1;
  }).slice(0, 20);

  var matchedProducts = state.products.filter(function(p) {
    if (!inAdminScope(p)) return false;
    return (p.name || "").toLowerCase().indexOf(query) !== -1 || (p.shopName || "").toLowerCase().indexOf(query) !== -1 || (p.barcode || "") === q.trim();
  }).slice(0, 20);

  var matchedOrders = state.orders.filter(function(o) {
    if (!inAdminScope(o)) return false;
    return o.id.toLowerCase().indexOf(query) !== -1 ||
      (o.buyerName || "").toLowerCase().indexOf(query) !== -1 ||
      o.id.slice(-5).toLowerCase().indexOf(query) !== -1;
  }).slice(0, 20);

  var matchedConversations = state.adminConversations.filter(function(c) {
    if (!inAdminScope(c)) return false;
    if ((c.accountName || "").toLowerCase().indexOf(query) !== -1) return true;
    return c.messages.some(function(m) { return (m.message || "").toLowerCase().indexOf(query) !== -1; });
  }).slice(0, 15);

  var matchedDisputes = state.disputes.filter(function(d) {
    if (!inAdminScope(d)) return false;
    return (d.buyerName || "").toLowerCase().indexOf(query) !== -1 ||
      (d.description || "").toLowerCase().indexOf(query) !== -1 ||
      (DISPUTE_REASONS[d.reason] || d.reason || "").toLowerCase().indexOf(query) !== -1;
  }).slice(0, 15);

  var matchedReviews = state.reviews.filter(function(r) {
    return (r.userName || "").toLowerCase().indexOf(query) !== -1 || (r.comment || "").toLowerCase().indexOf(query) !== -1;
  }).slice(0, 15);

  var matchedParcels = state.externalParcels.filter(function(p) {
    return (p.trackingNumber || "").toLowerCase().indexOf(query) !== -1 ||
      (p.recipientName || "").toLowerCase().indexOf(query) !== -1 ||
      (p.recipientPhone || "").indexOf(query) !== -1 ||
      (p.relaisShopName || "").toLowerCase().indexOf(query) !== -1;
  }).slice(0, 15);

  var totalResults = matchedAccounts.length + matchedProducts.length + matchedOrders.length + matchedConversations.length + matchedDisputes.length + matchedReviews.length + matchedParcels.length;
  html += '<div style="font-size:13px;font-weight:600;color:var(--text-secondary);margin-bottom:8px;">' + totalResults + ' résultat(s) pour "' + esc(q) + '"</div>';

  var typeFilter = state.adminSearchTypeFilter || "all";
  var filterOptions = [
    ["all", "Tout"], ["accounts", "Comptes (" + matchedAccounts.length + ")"],
    ["products", "Produits (" + matchedProducts.length + ")"], ["orders", "Commandes (" + matchedOrders.length + ")"],
    ["messages", "Messages (" + matchedConversations.length + ")"], ["disputes", "Litiges (" + matchedDisputes.length + ")"],
    ["reviews", "Avis (" + matchedReviews.length + ")"], ["parcels", "Colis externes (" + matchedParcels.length + ")"]
  ];
  html += '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;">';
  for (var fo = 0; fo < filterOptions.length; fo++) {
    html += '<button class="chip ' + (typeFilter === filterOptions[fo][0] ? 'active' : '') + '" data-action="set-admin-search-filter" data-value="' + filterOptions[fo][0] + '">' + filterOptions[fo][1] + '</button>';
  }
  html += '</div>';

  if (totalResults === 0) {
    html += '<div class="empty-state"><i class="fa-solid fa-magnifying-glass"></i><div class="title">Aucun résultat</div></div>';
    return html;
  }

  if (matchedAccounts.length > 0 && (typeFilter === "all" || typeFilter === "accounts")) {
    html += '<div style="font-weight:800;font-size:13px;margin:12px 0 8px;"><i class="fa-solid fa-users"></i> Comptes (' + matchedAccounts.length + ')</div>';
    for (var i = 0; i < matchedAccounts.length; i++) {
      var a = matchedAccounts[i];
      html += '<div class="card-row" style="cursor:pointer;" data-action="open-admin-account-detail" data-value="' + a.id + '">';
      html += '<div class="emoji-thumb"><i class="fa-solid fa-user"></i></div>';
      html += '<div style="flex:1;min-width:0;"><div style="font-weight:700;font-size:12.5px;">' + esc(a.shopName || a.name) + (a.banned ? ' 🚫' : '') + '</div><div style="font-size:10.5px;color:var(--text-dim);">' + esc(a.phone) + ' · ' + translateRoleLabel(a.role) + '</div></div>';
      html += '<i class="fa-solid fa-chevron-right" style="color:var(--text-dim);"></i></div>';
    }
  }

  if (matchedProducts.length > 0 && (typeFilter === "all" || typeFilter === "products")) {
    html += '<div style="font-weight:800;font-size:13px;margin:16px 0 8px;"><i class="fa-solid fa-boxes-stacked"></i> Produits (' + matchedProducts.length + ')</div>';
    for (var j = 0; j < matchedProducts.length; j++) {
      var p = matchedProducts[j];
      html += '<div class="card-row" style="cursor:pointer;" data-action="admin-edit-product" data-value="' + p.id + '">';
      if (p.images && p.images.length > 0) html += '<img loading="lazy" ' + snsThumbSrc(p.images[0]) + ' style="width:38px;height:38px;border-radius:8px;object-fit:cover;object-position:' + imagePositionCss(p.imagePositions, 0) + ';flex-shrink:0;" />';
      else html += '<div class="emoji-thumb" style="width:38px;height:38px;font-size:16px;">' + (p.emoji || '📦') + '</div>';
      html += '<div style="flex:1;min-width:0;"><div style="font-weight:700;font-size:12.5px;">' + esc(p.name) + '</div><div style="font-size:10.5px;color:var(--text-dim);">' + esc(p.shopName || '') + ' · ' + money(p.price) + '</div></div>';
      html += '<i class="fa-solid fa-chevron-right" style="color:var(--text-dim);"></i></div>';
    }
  }

  if (matchedOrders.length > 0 && (typeFilter === "all" || typeFilter === "orders")) {
    html += '<div style="font-weight:800;font-size:13px;margin:16px 0 8px;"><i class="fa-solid fa-receipt"></i> Commandes (' + matchedOrders.length + ')</div>';
    for (var k = 0; k < matchedOrders.length; k++) {
      var o = matchedOrders[k];
      html += '<div class="card-row" style="cursor:pointer;" data-action="open-admin-order-detail" data-value="' + o.id + '" data-open-list="1">';
      html += '<div style="flex:1;min-width:0;"><div style="font-weight:700;font-size:12.5px;">#' + o.id.slice(-5).toUpperCase() + ' — ' + esc(o.buyerName) + '</div><div style="font-size:10.5px;color:var(--text-dim);">' + o.status + ' · ' + fmtDateTime(o.createdAt) + '</div></div>';
      html += '<div style="font-weight:700;font-size:12.5px;">' + orderMoney(o.total, o) + '</div></div>';
    }
  }

  if (matchedConversations.length > 0 && (typeFilter === "all" || typeFilter === "messages")) {
    html += '<div style="font-weight:800;font-size:13px;margin:16px 0 8px;"><i class="fa-solid fa-comments"></i> Messages (' + matchedConversations.length + ')</div>';
    for (var m = 0; m < matchedConversations.length; m++) {
      var c = matchedConversations[m];
      html += '<div class="card-row" style="cursor:pointer;" data-action="open-conv-detail" data-value="' + c.id + '">';
      html += '<div class="emoji-thumb"><i class="fa-solid fa-comment"></i></div>';
      html += '<div style="flex:1;min-width:0;"><div style="font-weight:700;font-size:12.5px;">' + esc(c.accountName) + '</div><div style="font-size:10.5px;color:var(--text-dim);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(c.lastMessage || '') + '</div></div>';
      html += '<i class="fa-solid fa-chevron-right" style="color:var(--text-dim);"></i></div>';
    }
  }

  if (matchedDisputes.length > 0 && (typeFilter === "all" || typeFilter === "disputes")) {
    html += '<div style="font-weight:800;font-size:13px;margin:16px 0 8px;"><i class="fa-solid fa-flag"></i> Litiges (' + matchedDisputes.length + ')</div>';
    for (var d = 0; d < matchedDisputes.length; d++) {
      var disp = matchedDisputes[d];
      html += '<div class="card-row" style="cursor:pointer;" data-action="open-admin-order-detail" data-value="' + disp.orderId + '" data-open-list="1">';
      html += '<div style="flex:1;min-width:0;"><div style="font-weight:700;font-size:12.5px;">' + esc(disp.buyerName) + ' — ' + (DISPUTE_REASONS[disp.reason] || disp.reason) + '</div><div style="font-size:10.5px;color:var(--text-dim);">' + disp.status + '</div></div>';
      html += '<i class="fa-solid fa-chevron-right" style="color:var(--text-dim);"></i></div>';
    }
  }

  if (matchedReviews.length > 0 && (typeFilter === "all" || typeFilter === "reviews")) {
    html += '<div style="font-weight:800;font-size:13px;margin:16px 0 8px;"><i class="fa-solid fa-star"></i> Avis (' + matchedReviews.length + ')</div>';
    for (var rv = 0; rv < matchedReviews.length; rv++) {
      var r = matchedReviews[rv];
      html += '<div class="card-row" style="cursor:pointer;" data-action="admin-edit-product" data-value="' + r.productId + '">';
      html += '<div style="flex:1;min-width:0;"><div style="font-weight:700;font-size:12.5px;">' + esc(r.userName) + ' — ' + '⭐'.repeat(r.rating) + '</div><div style="font-size:10.5px;color:var(--text-dim);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(r.comment || '') + '</div></div>';
      html += '<i class="fa-solid fa-chevron-right" style="color:var(--text-dim);"></i></div>';
    }
  }

  if (matchedParcels.length > 0 && (typeFilter === "all" || typeFilter === "parcels")) {
    html += '<div style="font-weight:800;font-size:13px;margin:16px 0 8px;"><i class="fa-solid fa-box-open"></i> Colis externes (' + matchedParcels.length + ')</div>';
    for (var pc = 0; pc < matchedParcels.length; pc++) {
      var mp = matchedParcels[pc];
      html += '<div class="card-row" style="cursor:pointer;" data-action="set-admin-parcel-detail" data-value="' + mp.id + '">';
      html += '<div style="flex:1;min-width:0;"><div style="font-weight:700;font-size:12.5px;">' + esc(mp.trackingNumber) + ' — ' + esc(mp.platform) + '</div><div style="font-size:10.5px;color:var(--text-dim);">' + esc(mp.recipientName) + ' · ' + esc(mp.relaisShopName) + '</div></div>';
      html += '<span class="status-pill">' + translateStatus(mp.status) + '</span></div>';
    }
  }

  return html;
};
__lzPro.renderAdminTileGrid = function renderAdminTileGrid(tabIds) {
  var badges = computeAdminBadgeCounts();
  var html = '<div class="mc-tiles">';
  for (var i = 0; i < tabIds.length; i++) {
    var id = tabIds[i];
    var meta = ADMIN_MODULES_META[id];
    if (!meta) continue;
    var badge = badges[id] || 0;
    html += '<button class="mc-tile" data-action="set-admin-tab" data-value="' + id + '">';
    if (badge > 0) html += '<div class="mc-tile-badge">' + badge + '</div>';
    html += '<div class="mc-tile-icon"><i class="fa-solid ' + meta.icon + '"></i></div>';
    html += '<div class="mc-tile-name">' + esc(meta.name) + '</div>';
    html += '</button>';
  }
  html += '</div>';
  return html;
};
__lzPro.renderAdmin = function renderAdmin() {
  var stats = computeAdminStats();
  var isOwner = state.adminIsOwner;
  var html = '<div class="mc-admin">';

  // ---- Barre supérieure : identité, horloge, rôle ----
  html += '<div class="mc-topbar"><div class="mc-brand"><div class="mc-dot"></div><div><h1>Sounsouni</h1><span>' + t("mc_control_center") + '</span></div></div>';
  html += '<div class="mc-clock mono" id="mc-clock">--:--:--</div>';
  html += '<div class="mc-role">' + (isOwner ? (state.adminCountryScope ? esc(state.adminCountryScope) + ' ' + t("mc_national_access") : t("mc_group1_full")) : t("mc_group2_limited")) + '</div>';
  html += '<button class="link-btn" style="color:var(--danger);" data-action="lock-admin"><i class="fa-solid fa-lock"></i></button>';
  html += '</div>';

  // ---- Bandeau systèmes (signature visuelle, cliquable) ----
  var disputesActiveCount = state.disputes.filter(function(d) { return d.status === "En litige" && inAdminScope(d); }).length;
  html += '<div class="mc-strip">';
  html += '<div class="mc-sys" data-action="set-admin-tab" data-value="dashboard"><div class="mc-led green"></div><div><div class="mc-sys-label">' + t("mc_sales") + '</div><div class="mc-sys-value">' + money(stats.totalSales, state.adminCountryScope) + '</div></div></div>';
  html += '<div class="mc-sys" data-action="set-admin-tab" data-value="livreurs"><div class="mc-led green"></div><div><div class="mc-sys-label">' + t("mc_delivery") + '</div><div class="mc-sys-value">' + t("mc_nominal") + '</div></div></div>';
  html += '<div class="mc-sys" data-action="set-admin-tab" data-value="disputes"><div class="mc-led ' + (disputesActiveCount > 0 ? 'amber' : 'green') + '"></div><div><div class="mc-sys-label">' + t("mc_disputes") + '</div><div class="mc-sys-value">' + disputesActiveCount + ' ' + t("mc_active_count") + '</div></div></div>';
  html += '<div class="mc-sys" data-action="set-admin-tab" data-value="security"><div class="mc-led green"></div><div><div class="mc-sys-label">' + t("mc_network") + '</div><div class="mc-sys-value">' + t("mc_connected") + '</div></div></div>';
  html += '</div>';

  html += '<div class="mc-body">';

  if (!isOwner) {
    html += '<div class="admin-employee-banner"><i class="fa-solid fa-eye"></i> ' + t("mc_employee_banner") + '</div>';
  }

  // ---- Recherche globale (reste disponible partout) ----
  html += '<div style="display:flex;gap:8px;margin-bottom:16px;">';
  html += '<div style="position:relative;flex:1;">';
  html += '<input class="input" id="admin-global-search" placeholder="Rechercher un compte, produit, commande…" value="' + esc(state.adminGlobalSearch || '') + '" data-action-input="admin-global-search" data-enter-action="submit-admin-global-search" style="padding-left:36px;" />';
  html += '<i class="fa-solid fa-magnifying-glass" style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--mc-dim);font-size:13px;"></i>';
  if (state.adminGlobalSearch) html += '<button class="link-btn" style="position:absolute;right:8px;top:50%;transform:translateY(-50%);padding:4px;" data-action="clear-admin-global-search"><i class="fa-solid fa-xmark"></i></button>';
  html += '</div>';
  html += '<button class="btn-secondary" style="flex:0;padding:0 16px;" data-action="open-admin-search-scanner"><i class="fa-solid fa-barcode"></i></button>';
  html += '<button class="btn-primary" style="flex:0;padding:0 16px;" data-action="submit-admin-global-search"><i class="fa-solid fa-magnifying-glass"></i></button>';
  html += '</div>';

  if (state.adminGlobalSearch && state.adminGlobalSearch.trim().length >= 2) {
    html += renderAdminSearchResults(state.adminGlobalSearch.trim());
    html += '</div></div>';
    return html;
  }

  // ---- Modules valides pour ce rôle (Groupe 1 complet, Groupe 2 restreint) ----
  var validTabsOwner = ["dashboard","pays","comptes","vendeurs","disputes","relaisapplications","livreurapplications","quartiers","messagerie","tarifs","pub","apparence","partenaires","international","security","reviews","moderation","versements","gestion","documents","filature","test","claude","agents","cn"];
  var validTabsEmployee = ["dashboard","comptes","vendeurs","disputes","relaisapplications","livreurapplications","quartiers","messagerie","pub","reviews","moderation","versements","partenaires"];
  var validTabs = isOwner ? validTabsOwner : validTabsEmployee;
  if (validTabs.indexOf(state.adminTab) === -1) state.adminTab = "dashboard";

  if (state.adminTab !== "dashboard") {
    // ---- Bouton retour + titre du module ----
    var moduleMeta = ADMIN_MODULES_META[state.adminTab] || { icon: "fa-gear", name: "Module" };
    html += '<button class="mc-back" data-action="set-admin-tab" data-value="dashboard"><i class="fa-solid fa-arrow-left"></i> Retour au Centre de Contrôle</button>';
    html += '<div class="mc-module-title"><i class="fa-solid ' + moduleMeta.icon + '"></i><h2>' + esc(moduleMeta.name) + '</h2></div>';
    if (moduleMeta.sub) html += '<div class="mc-module-sub">' + esc(moduleMeta.sub) + '</div>';
  }

  // ---- Fiche compte détaillée — accessible depuis N'IMPORTE QUEL module
  // (Points de Retrait, Livreurs, Vendeurs, Comptes...), pas seulement
  // "Comptes". Vérifié ici une seule fois, avant le dispatch par onglet,
  // pour ne jamais avoir à le refaire dans chaque fonction de module.
  if (state.adminAccountDetailId) {
    if (state.adminDetailMode === "relais") html += renderAdminRelaisShopDetail(state.adminAccountDetailId);
    else if (state.adminDetailMode === "livreur") html += renderAdminLivreurDetail(state.adminAccountDetailId);
    else html += renderAdminAccountDetail(state.adminAccountDetailId);
    html += '</div></div>';
    return html;
  }

  if (state.adminTab === "dashboard") html += renderAdminDashboard(stats);
  else if (state.adminTab === "vendeurs") html += renderAdminSellers(stats);
  else if (state.adminTab === "comptes") html += renderAdminAccounts();
  else if (state.adminTab === "disputes") html += renderAdminDisputes();
  else if (state.adminTab === "relaisapplications") html += renderAdminPointsDeRetraitMerged();
  else if (state.adminTab === "livreurapplications") html += renderAdminLivreursMerged();
  else if (state.adminTab === "quartiers") html += renderAdminQuartiers();
  else if (state.adminTab === "messagerie") html += renderAdminMessagerie();
  else if (state.adminTab === "tarifs") html += renderAdminTarifs();
  else if (state.adminTab === "moderation") html += renderAdminModeration();
  else if (state.adminTab === "pub") html += renderAdminPubMiseEnAvant();
  else if (state.adminTab === "apparence") html += renderAdminApparenceMerged();
  else if (state.adminTab === "partenaires") html += renderAdminPartenairesMerged();
  else if (state.adminTab === "international") html += renderAdminInternational();
  else if (state.adminTab === "pays") html += __lzPro.renderAdminPays();
  else if (state.adminTab === "security") html += renderAdminSecurity();
  else if (state.adminTab === "reviews") html += renderAdminReviews();
  else if (state.adminTab === "filature" && currentAdminHasFilatureAccess()) html += renderAdminFilature();
  else if (state.adminTab === "versements") html += renderAdminVersements();
  else if (state.adminTab === "gestion") html += renderAdminGestion();
  else if (state.adminTab === "documents") html += renderAdminDocuments();
  else if (state.adminTab === "test") html += renderAdminTest();
  else if (state.adminTab === "claude") html += renderAdminClaude();
  else if (state.adminTab === "agents") html += stfAdminHtml();
  else if (state.adminTab === "cn") html += cnAdminHtml();

  html += '</div></div>';
  return html;
};
__lzPro.renderAdminPointsDeRetraitMerged = function renderAdminPointsDeRetraitMerged() {
  var sub = state.adminSubTab === "active" ? "active" : "pending";
  var pendingCount = state.relaisApplications.filter(function(r) { return r.status === "pending" && inAdminScope(r); }).length + state.relaisEditRequests.filter(function(r) { return r.status === "pending"; }).length;
  var activeCount = state.accounts.filter(function(a) { return a.relaisApplicationStatus === "approved" && inAdminScope(a); }).length;
  var html = '<div class="mc-filter-row">';
  html += '<div class="mc-filter-chip' + (sub === "pending" ? ' active' : '') + '" data-action="set-admin-subtab" data-value="pending">' + t("ad_pending") + pendingCount + ')</div>';
  html += '<div class="mc-filter-chip' + (sub === "active" ? ' active' : '') + '" data-action="set-admin-subtab" data-value="active">' + t("ad_active") + activeCount + ')</div>';
  html += '</div>';
  html += sub === "pending" ? renderAdminRelaisApplications() : renderAdminPointsVente();
  return html;
};
__lzPro.renderAdminLivreursMerged = function renderAdminLivreursMerged() {
  var sub = state.adminSubTab === "active" ? "active" : "pending";
  var pendingCount = state.livreurApplications.filter(function(l) { return l.status === "pending" && inAdminScope(l); }).length;
  var activeCount = state.accounts.filter(function(a) { return a.livreurApplicationStatus === "approved" && inAdminScope(a); }).length;
  var html = '<div class="mc-filter-row">';
  html += '<div class="mc-filter-chip' + (sub === "pending" ? ' active' : '') + '" data-action="set-admin-subtab" data-value="pending">' + t("ad_pending") + pendingCount + ')</div>';
  html += '<div class="mc-filter-chip' + (sub === "active" ? ' active' : '') + '" data-action="set-admin-subtab" data-value="active">' + t("ad_active") + activeCount + ')</div>';
  html += '</div>';
  html += sub === "pending" ? renderAdminLivreurApplications() : renderAdminLivreurs();
  return html;
};
__lzPro.renderAdminPubMiseEnAvant = function renderAdminPubMiseEnAvant() {
  var html = '<div class="panel-section-title" style="font-weight:800;font-size:13px;margin-bottom:10px;"><i class="fa-solid fa-rocket"></i> Boosts (articles & boutiques)</div>';
  html += renderAdminBoosts();
  html += '<div class="panel-section-title" style="font-weight:800;font-size:13px;margin:20px 0 10px;"><i class="fa-solid fa-crown"></i> Bannières Pub VIP</div>';
  html += renderAdminVipAds();
  return html;
};
__lzPro.renderAdminApparenceMerged = function renderAdminApparenceMerged() {
  var html = '<div class="panel-section-title" style="font-weight:800;font-size:13px;margin-bottom:10px;"><i class="fa-solid fa-store"></i> Affichage du marché</div>';
  html += renderAdminMarketDisplay();
  html += '<div class="panel-section-title" style="font-weight:800;font-size:13px;margin:20px 0 10px;"><i class="fa-solid fa-font"></i> Textes & images</div>';
  html += renderAdminTextes();
  html += '<div class="panel-section-title" style="font-weight:800;font-size:13px;margin:20px 0 10px;"><i class="fa-solid fa-image"></i> Fond d\'écran</div>';
  html += renderAdminBgPattern();
  html += '<div class="panel-section-title" style="font-weight:800;font-size:13px;margin:20px 0 10px;"><i class="fa-solid fa-sparkles"></i> Effets saisonniers</div>';
  html += renderAdminEffects();
  return html;
};
__lzPro.renderAdminPartenairesMerged = function renderAdminPartenairesMerged() {
  var html = '<div class="panel-section-title" style="font-weight:800;font-size:13px;margin-bottom:10px;"><i class="fa-solid fa-box-open"></i> Colis externes</div>';
  html += renderAdminExternalParcelsTab();
  html += '<div class="panel-section-title" style="font-weight:800;font-size:13px;margin:20px 0 10px;"><i class="fa-solid fa-plug"></i> Intégration partenaire</div>';
  html += renderAdminExternalIntegration();
  return html;
};
__lzPro.renderAdminBgPattern = function renderAdminBgPattern() {
  var currentTheme = getThemeConfig();
  var html = '<div class="glass-card" style="padding:14px;margin-bottom:16px;">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:6px;"><i class="fa-solid fa-palette"></i> Thème de la plateforme</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:10px;">Un seul thème pour tout le monde — appliqué à tous les utilisateurs, personne d\'autre ne peut le changer.</div>';
  html += '<div class="theme-swatch-row">';
  html += '<button class="theme-swatch ' + (currentTheme === "green-yellow" ? 'active' : '') + '" data-action="set-theme" data-value="green-yellow" style="background:linear-gradient(135deg,#2e7d32,#7bcb3a)" title="Vert Sounsouni"></button>';
  html += '<button class="theme-swatch ' + (currentTheme === "orange-white" ? 'active' : '') + '" data-action="set-theme" data-value="orange-white" style="background:linear-gradient(135deg,#e85d04,#ffffff)" title="Orange + Blanc"></button>';
  html += '<button class="theme-swatch ' + (currentTheme === "red-white" ? 'active' : '') + '" data-action="set-theme" data-value="red-white" style="background:linear-gradient(135deg,#dc3545,#ffffff)" title="Rouge + Blanc"></button>';
  html += '</div>';
  html += '</div>';

  html += '<div class="glass-card" style="padding:14px;margin-bottom:16px;">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:6px;"><i class="fa-solid fa-rotate-right"></i> Aperçu de l\'introduction</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:10px;">Affiche immédiatement les 3 pages d\'accueil, même en étant déjà connecté — aucune donnée n\'est touchée (comptes, produits, commandes… tout reste intact, tu n\'es pas déconnecté).</div>';
  html += '<button class="btn-secondary" data-action="replay-intro">Revoir les 3 pages maintenant</button>';
  html += '</div>';

  var scaleOp = getScaleMotifOpacity();
  html += '<div class="glass-card" style="padding:14px;margin-bottom:16px;">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:6px;"><i class="fa-solid fa-water"></i> Motif écailles Sounsouni</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:10px;">Le filigrane de base, visible sur toute l\'application — suit automatiquement la couleur du thème.</div>';
  html += '<label class="field-label" style="margin-top:0;">Intensité (' + Math.round(scaleOp * 100) + '%)</label>';
  html += '<input type="range" min="0.02" max="0.4" step="0.01" value="' + scaleOp + '" data-action-input="set-scale-motif-opacity" style="width:100%;" />';
  html += '</div>';

  if (!state.bgPatternWorkingCfg) state.bgPatternWorkingCfg = JSON.parse(JSON.stringify(getBgPatternConfig()));
  var cfg = state.bgPatternWorkingCfg;
  html += '<div class="glass-card" style="padding:14px;margin-bottom:16px;">';
  html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">';
  html += '<div style="font-weight:800;font-size:14px;">Motif de fond décoratif</div>';
  html += '<div class="toggle-switch ' + (cfg.enabled ? 'active' : '') + '" data-action="toggle-bgpattern-enabled"><div class="toggle-knob"></div></div>';
  html += '</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:14px;">Icônes discrètes en fond de toute l\'application, comme un papier peint léger.</div>';

  html += '<label class="field-label" style="margin-top:0;">Icônes (jusqu\'à 10 emplacements)</label>';
  html += '<div class="bgicon-slots-grid">';
  for (var i = 0; i < 10; i++) {
    var icon = cfg.icons[i];
    html += '<div class="bgicon-slot">';
    if (icon) {
      html += '<img loading="lazy" src="' + icon + '" />';
      html += '<button data-action="remove-bgpattern-icon" data-value="' + i + '"><i class="fa-solid fa-xmark"></i></button>';
    } else {
      html += '<div class="bgicon-slot-empty"><i class="fa-solid fa-plus"></i></div>';
      html += '<input type="file" accept="image/*" data-action-file="bgpattern-icon" data-slot="' + i + '" style="position:absolute;inset:0;opacity:0;cursor:pointer;" />';
    }
    html += '</div>';
  }
  html += '</div>';

  html += '<label class="field-label">Couleur</label>';
  html += '<input class="input" type="color" value="' + esc(cfg.color) + '" data-action-input="bgpattern-color" style="height:38px;padding:4px;max-width:100px;" />';

  html += '<label class="field-label">Opacité (' + Math.round(cfg.opacity * 100) + '%)</label>';
  html += '<input type="range" min="10" max="100" value="' + Math.round(cfg.opacity * 100) + '" data-action-input="bgpattern-opacity" style="width:100%;" />';

  html += '<label class="field-label">Taille des icônes (' + cfg.iconSize + 'px)</label>';
  html += '<input type="range" min="8" max="60" value="' + cfg.iconSize + '" data-action-input="bgpattern-iconsize" style="width:100%;" />';

  html += '<label class="field-label">Densité</label>';
  html += '<input type="range" min="6" max="24" value="' + cfg.density + '" data-action-input="bgpattern-density" style="width:100%;" />';

  html += '<button class="btn-primary" style="margin-top:16px;" data-action="regenerate-bg-pattern">' + (state.bgPatternGenerating ? '<i class="fa-solid fa-spinner fa-spin"></i> Génération…' : '<i class="fa-solid fa-wand-magic-sparkles"></i> Générer et enregistrer') + '</button>';
  if (cfg.generatedPatternUri) {
    html += '<div style="margin-top:14px;"><label class="field-label">Aperçu</label>';
    html += '<div style="height:140px;border-radius:12px;border:1px solid var(--border-color);background-image:url(' + cfg.generatedPatternUri + ');background-repeat:repeat;background-size:140px 140px;"></div></div>';
  }
  html += '</div>';
  return html;
};
__lzPro.renderAdminMarketDisplay = function renderAdminMarketDisplay() {
  var cfg = getMarketConfig();
  var currentValue = cfg.newArrivalsValue != null ? cfg.newArrivalsValue : (cfg.newArrivalsDays || 2);
  var currentUnit = cfg.newArrivalsUnit || "days";
  var html = '<div class="glass-card" style="padding:14px;margin-bottom:16px">';
  html += '<label class="field-label" style="margin-top:0;">Seuil étiquette "Nouveau"</label>';
  html += '<div style="display:flex;gap:8px;">';
  html += '<input class="input" type="number" id="market-new-arrivals-value" min="1" value="' + currentValue + '" style="flex:1;" />';
  html += '<select class="input" id="market-new-arrivals-unit" style="flex:1;">';
  var unitLabels = { seconds: "Secondes", minutes: "Minutes", hours: "Heures", days: "Jours" };
  Object.keys(unitLabels).forEach(function(u) {
    html += '<option value="' + u + '" ' + (currentUnit === u ? "selected" : "") + '>' + unitLabels[u] + '</option>';
  });
  html += '</select>';
  html += '</div>';
  html += '<div style="font-size:11px;color:var(--text-dim);margin-top:6px;">Un produit garde l\'étiquette "Nouveau" sur sa carte pendant cette durée après sa publication. (La section "Tendances" ci-dessous suit désormais les ventes et vues récentes, plus la date.)</div>';
  html += '</div>';

  var toggles = [
    { key: "showRecoCircles", label: "Recommandations (cercles en haut + carrousel intercalé dans le fil)" },
    { key: "showCategoryStars", label: "Catégories (étoiles flottantes)" },
    { key: "showSectorIcons", label: "Icônes secteurs vendeur" },
    { key: "showNewArrivals", label: "Section \"Tendances\"" },
    { key: "showNewTag", label: "Étiquette \"New\" sur les articles récents (Marché & Recherche)" },
    { key: "verifiedBadgeShowAll", label: "Badge \"compte vérifié\" en mode test — tous les comptes (Marché & Recherche)" },
    { key: "ratingBadgeShowAll", label: "Note moyenne en mode test — tous les articles (Marché & Recherche)" }
  ];
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:10px;">Sections visibles sur le marché</div>';
  for (var i = 0; i < toggles.length; i++) {
    var t = toggles[i];
    html += '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--border-color);">';
    html += '<div style="font-weight:700;font-size:13px;">' + t.label + '</div>';
    html += '<div class="toggle-switch ' + (cfg[t.key] ? 'active' : '') + '" data-action="toggle-market-config" data-value="' + t.key + '"><div class="toggle-knob"></div></div>';
    html += '</div>';
  }
  html += '<button class="btn-primary" style="margin-top:10px;" data-action="save-market-display-config">Enregistrer</button>';

  return html;
};
__lzPro.renderAdminTextes = function renderAdminTextes() {
  var html = '<div style="font-size:12px;color:var(--text-dim);margin-bottom:16px;">Tous les réglages de texte et d\'images de marque de l\'application, réunis ici — plus besoin de les chercher dans plusieurs onglets différents.</div>';

  html += '<div class="divider-dashed" style="margin:0 0 16px;"></div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin:4px 0 8px;">Le bandeau « Livraison partout au Mali » montre maintenant la fourgonnette Sounsouni en 3D : la photo de fond ci-dessous n\'y est plus affichée.</div>';
  html += renderBrandImageAdminSection("delivery_banner_bg_config", "Photo de fond — bandeau \"Livraison partout au Mali\"", { showOverlayToggle: true });
  html += '<div class="divider-dashed" style="margin:20px 0;"></div>';
  html += renderBrandImageAdminSection("header_bg_config", "Photo de fond — en-tête", { showOverlayToggle: true });
  html += '<div class="divider-dashed" style="margin:20px 0;"></div>';
  html += renderBrandImageAdminSection("onboard_watermark_config", "Photo de fond — carte d'inscription", { showFontSizeAndBold: true, showOverlayToggle: true });
  html += renderFrameEditorCard("onboard_watermark_config", getBrandImageConfig("onboard_watermark_config").imageUrl || SOUGOUBA_BANNER_IMG, "Cadrage — carte d'inscription", 1.35);
  html += '<div class="divider-dashed" style="margin:20px 0;"></div>';
  html += renderFrameEditorCard("onboard_top_banner_config", SOUNSOUNI_REG_TOP_BANNER, "Cadrage — bandeau fixe Sounsouni", 2.6);
  html += '<div class="divider-dashed" style="margin:20px 0;"></div>';
  html += renderBrandImageAdminSection("market_banner_config", "Bandeau \"Allah ka Sougoudia\" — marché");
  html += '<div class="divider-dashed" style="margin:20px 0;"></div>';
  html += renderSectionStyleAdminSection("logo_brand_config", "Logo + marque Sounsouni", { textColor: "#f0c56a", glowColor: "212, 175, 55", logoSize: 30 }, { showLogoSize: true });
  html += '<div class="divider-dashed" style="margin:20px 0;"></div>';
  html += renderSectionStyleAdminSection("reco_section_config", "\"Recommandé pour vous\"", { title: "Recommandé pour vous", textColor: "#7bcb3a", shapeColor: "#7bcb3a" }, { showShapeColor: true, showTitleField: true });
  html += '<div class="divider-dashed" style="margin:20px 0;"></div>';
  html += renderSectionStyleAdminSection("category_stars_config", "Catégories (étoiles)", { title: "Catégories", textColor: "#12233f", shapeColor: "#0a5c36" }, { showShapeColor: true, showTitleField: true });
  html += '<div class="divider-dashed" style="margin:20px 0;"></div>';
  html += renderSectionStyleAdminSection("sector_icons_config", "\"Autres vendeurs\"", { title: "Autres vendeurs", textColor: "#12233f", shapeColor: "#7bcb3a" }, { showShapeColor: true, showTitleField: true });
  html += '<div class="divider-dashed" style="margin:20px 0;"></div>';
  html += renderSectionStyleAdminSection("new_arrivals_config", "\"Tendances\"", { title: "Tendances", textColor: "#0a0a0a", glowColor: "30, 80, 160", shapeColor: "#78d2ff" }, { showShapeColor: true, showTitleField: true });

  return html;
};
__lzPro.renderAdminVipAds = function renderAdminVipAds() {
  var d = state.vipAdDraft;
  var editing = !!state.editingVipAdId;
  var vcfg = getVipConfig();

  var html = '<div class="glass-card" style="padding:14px;margin-bottom:16px;">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:10px;">Réglages généraux de l\'espace VIP</div>';
  html += '<label class="field-label" style="margin-top:0;">Alignement</label>';
  html += '<div style="display:flex;gap:6px;">';
  ['left', 'center', 'right'].forEach(function(al) {
    var alLabel = al === 'left' ? 'Gauche' : (al === 'center' ? 'Centre' : 'Droite');
    html += '<button class="chip ' + (vcfg.alignment === al ? 'active' : '') + '" data-action="set-vip-config" data-key="alignment" data-value="' + al + '">' + alLabel + '</button>';
  });
  html += '</div>';
  html += '<label class="field-label">Comportement (s\'il y a plusieurs pubs actives)</label>';
  html += '<div style="display:flex;gap:6px;flex-wrap:wrap;">';
  html += '<button class="chip ' + (vcfg.scrollMode === 'rotate' ? 'active' : '') + '" data-action="set-vip-config" data-key="scrollMode" data-value="rotate">Rotation (une à la fois)</button>';
  html += '<button class="chip ' + (vcfg.scrollMode === 'scroll' ? 'active' : '') + '" data-action="set-vip-config" data-key="scrollMode" data-value="scroll">Défilement continu</button>';
  html += '</div>';
  html += '<label class="field-label">Temps entre chaque pub (secondes)</label>';
  html += '<input class="input" type="number" min="2" id="vip-rotation-input" value="' + vcfg.rotationSeconds + '" style="max-width:100px;" />';
  html += '<button class="link-btn" style="margin-top:8px;" data-action="save-vip-rotation-seconds">Enregistrer ce temps</button>';
  html += '</div>';

  html += '<div class="glass-card" style="padding:14px;margin-bottom:16px;">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:10px;">' + (editing ? 'Modifier la publicité' : 'Nouvelle publicité VIP') + '</div>';
  html += '<label class="field-label" style="margin-top:0;">Titre *</label>';
  html += '<input class="input" placeholder="Ex : Canal+ — Offre spéciale" value="' + esc(d.title) + '" data-bind="vipAdDraft.title" />';
  html += '<label class="field-label">Description</label>';
  html += '<input class="input" placeholder="Ex : -20% ce mois-ci" value="' + esc(d.description) + '" data-bind="vipAdDraft.description" />';

  html += '<label class="field-label">Image (optionnel — remplace l\'emoji)</label>';
  if (d.imageUrl) {
    html += '<div style="position:relative;width:100%;height:90px;border-radius:10px;overflow:hidden;margin-top:4px;">';
    html += '<img loading="lazy" src="' + esc(d.imageUrl) + '" style="width:100%;height:100%;object-fit:cover;" />';
    html += '<button data-action="remove-vipad-image" style="position:absolute;top:4px;right:4px;width:22px;height:22px;border-radius:50%;background:rgba(0,0,0,0.6);color:white;border:none;font-size:10px;"><i class="fa-solid fa-xmark"></i></button>';
    html += '</div>';
  } else {
    html += '<div style="position:relative;margin-top:4px;">';
    html += '<div class="file-upload-btn" style="display:flex;align-items:center;justify-content:center;gap:8px;border:1.5px dashed var(--border-color);background:var(--bg-body);color:var(--text-secondary);font-size:13px;font-weight:700;padding:12px;border-radius:12px;">';
    html += '<i class="fa-solid fa-image"></i> Choisir une image';
    html += '</div>';
    html += '<input type="file" accept="image/*" data-action-file="vipad-image" style="position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;" />';
    html += '</div>';
  }
  html += '<label class="field-label">Emoji / icône (utilisé si pas d\'image)</label>';
  html += '<input class="input" placeholder="⭐" value="' + esc(d.emoji) + '" data-bind="vipAdDraft.emoji" style="max-width:80px;" />';

  html += '<div style="display:flex;gap:10px;">';
  html += '<div style="flex:1;"><label class="field-label">Couleur du texte</label><input class="input" type="color" value="' + esc(d.textColor || '#ffffff') + '" data-bind="vipAdDraft.textColor" style="height:38px;padding:4px;" /></div>';
  html += '<div style="flex:1;"><label class="field-label">Couleur de fond</label><input class="input" type="color" value="' + esc(d.bgColor || '#0a5c36') + '" data-bind="vipAdDraft.bgColor" style="height:38px;padding:4px;" /></div>';
  html += '</div>';
  html += '<label class="field-label">Effet visuel</label>';
  html += '<select class="input" data-bind="vipAdDraft.effect">';
  html += '<option value="none" ' + (d.effect === 'none' ? 'selected' : '') + '>Aucun</option>';
  html += '<option value="fade" ' + (d.effect === 'fade' ? 'selected' : '') + '>Fondu</option>';
  html += '<option value="pulse" ' + (d.effect === 'pulse' ? 'selected' : '') + '>Pulsation</option>';
  html += '<option value="shine" ' + (d.effect === 'shine' ? 'selected' : '') + '>Lueur qui traverse</option>';
  html += '</select>';

  html += '<label class="field-label">Lien (optionnel)</label>';
  html += '<input class="input" placeholder="https://…" value="' + esc(d.link) + '" data-bind="vipAdDraft.link" />';
  html += '<div style="display:flex;gap:10px;">';
  html += '<div style="flex:1;min-width:0;"><label class="field-label">Début</label><input class="input" type="date" style="min-width:0;width:100%;" value="' + esc(d.startDate) + '" data-bind="vipAdDraft.startDate" /></div>';
  html += '<div style="flex:1;min-width:0;"><label class="field-label">Fin</label><input class="input" type="date" style="min-width:0;width:100%;" value="' + esc(d.endDate) + '" data-bind="vipAdDraft.endDate" /></div>';
  html += '</div>';
  html += '<label style="display:flex;align-items:center;gap:8px;margin-top:12px;font-size:12.5px;cursor:pointer;"><input type="checkbox" data-action="toggle-vipad-draft-active" ' + (d.active ? 'checked' : '') + ' /> Active</label>';
  html += '<div style="display:flex;gap:8px;margin-top:14px;">';
  html += '<button class="btn-primary" style="flex:1;" data-action="submit-vip-ad">' + (editing ? 'Enregistrer' : 'Créer la publicité') + '</button>';
  if (editing) html += '<button class="btn-secondary" style="flex:0;width:auto;padding:0 16px;" data-action="cancel-edit-vip-ad">' + t("cancel_generic") + '</button>';
  html += '</div></div>';

  var vipCollapsed = !!state.collapsedAdminSections.vipAdsList;
  html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><div style="font-weight:800;font-size:14px;">Publicités (' + state.vipAds.length + ')</div><button class="link-btn" style="padding:6px;" data-action="toggle-admin-section" data-value="vipAdsList"><i class="fa-solid ' + (vipCollapsed ? 'fa-chevron-down' : 'fa-chevron-up') + '"></i></button></div>';
  if (state.vipAds.length === 0) {
    html += '<div class="empty-state"><i class="fa-solid fa-crown"></i><div class="title">Aucune publicité VIP pour l\'instant</div></div>';
  } else if (!vipCollapsed) {
    if (state.vipAds.length > 6) html += '<input class="input" style="margin-bottom:10px;" placeholder="Rechercher une publicité (titre)…" value="' + esc(state.adminVipAdsSearch || "") + '" data-action-input="admin-vipads-search" />';
    var vipSearch = (state.adminVipAdsSearch || "").toLowerCase().trim();
    var vipAdsToShow = vipSearch ? state.vipAds.filter(function(a) { return (a.title || "").toLowerCase().indexOf(vipSearch) !== -1; }) : state.vipAds;
    for (var i = 0; i < vipAdsToShow.length; i++) {
      var ad = vipAdsToShow[i];
      var isActiveNow = isVipAdActive(ad);
      html += '<div class="card-row">';
      if (ad.imageUrl) html += '<img loading="lazy" src="' + esc(ad.imageUrl) + '" style="width:40px;height:40px;border-radius:8px;object-fit:cover;" />';
      else html += '<div class="emoji-thumb">' + esc(ad.emoji || '⭐') + '</div>';
      html += '<div style="flex:1;">';
      html += '<div style="font-weight:700;font-size:13px;">' + esc(ad.title) + '</div>';
      html += '<div style="font-size:11px;color:var(--text-dim);">' + (ad.startDate || '—') + ' → ' + (ad.endDate || '—') + '</div>';
      html += '<span class="status-pill" style="' + (isActiveNow ? 'background:rgba(46,158,79,0.15);color:#2e9e4f;' : '') + 'font-size:9.5px;margin-top:4px;display:inline-block;">' + (isActiveNow ? 'En ligne' : (ad.active ? 'Programmée/expirée' : 'Désactivée')) + '</span>';
      html += '</div>';
      html += '<button class="link-btn" data-action="edit-vip-ad" data-value="' + ad.id + '"><i class="fa-solid fa-pen"></i></button>';
      html += '<button class="link-btn" style="color:var(--danger);" data-action="delete-vip-ad" data-value="' + ad.id + '"><i class="fa-solid fa-trash"></i></button>';
      html += '</div>';
    }
  }
  return html;
};
__lzPro.renderAdminBoosts = function renderAdminBoosts() {
  var cfg = getBoostConfig();
  var pending = state.boosts.filter(function(b) { return b.status === "en_attente"; });
  var active = state.boosts.filter(function(b) { return isBoostActive(b); });

  // ---- Revenu Boosts — comptabilisé séparément du Revenu GEMS, sur
  // demande explicite. Un boost compte comme "payé" dès que son statut
  // est "actif" (paiement confirmé), qu'il soit encore en cours ou déjà
  // expiré depuis — jamais les "en_attente" ou "refuse".
  var confirmedBoosts = state.boosts.filter(function(b) { return b.status === "actif" && inAdminScope(b); });
  var totalBoostRevenue = confirmedBoosts.reduce(function(sum, b) { return sum + (b.price || 0); }, 0);
  var html = '<div class="glass-card" style="padding:14px;margin-bottom:16px;">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:10px;"><i class="fa-solid fa-sack-dollar"></i> Revenu Boosts</div>';
  html += '<div class="mono" style="font-size:24px;font-weight:700;color:var(--mc-green,var(--accent));">' + money(totalBoostRevenue, state.adminCountryScope) + '</div>';
  html += '<div style="font-size:11px;color:var(--text-dim);margin-top:2px;">' + confirmedBoosts.length + ' achat(s) confirmé(s) au total</div>';
  html += '<div class="divider-dashed" style="margin:14px 0;"></div>';
  var boostsCollapsed = !!state.collapsedAdminSections.boostsHistory;
  html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><div style="font-weight:700;font-size:12px;">Historique des achats</div><button class="link-btn" style="padding:6px;" data-action="toggle-admin-section" data-value="boostsHistory"><i class="fa-solid ' + (boostsCollapsed ? 'fa-chevron-down' : 'fa-chevron-up') + '"></i></button></div>';
  if (confirmedBoosts.length === 0) {
    html += '<div style="font-size:12px;color:var(--text-dim);">Aucun achat confirmé pour l\'instant.</div>';
  } else if (!boostsCollapsed) {
    if (confirmedBoosts.length > 8) html += '<input class="input" style="margin-bottom:10px;" placeholder="Rechercher un vendeur…" value="' + esc(state.adminBoostsSearch || "") + '" data-action-input="admin-boosts-search" />';
    var boostsSearch = (state.adminBoostsSearch || "").toLowerCase().trim();
    var sortedBoosts = confirmedBoosts.slice().sort(function(a, b) { return (b.activatedAt || b.createdAt) - (a.activatedAt || a.createdAt); });
    if (boostsSearch) sortedBoosts = sortedBoosts.filter(function(sb) { return (sb.sellerName || "").toLowerCase().indexOf(boostsSearch) !== -1; });
    for (var sbi = 0; sbi < Math.min(sortedBoosts.length, 20); sbi++) {
      var sb = sortedBoosts[sbi];
      html += '<div style="display:flex;justify-content:space-between;align-items:center;padding:7px 0;border-bottom:1px solid var(--border-color);font-size:12px;">';
      html += '<div><div style="font-weight:600;">' + esc(sb.sellerName || 'Vendeur') + '</div><div style="font-size:10.5px;color:var(--text-dim);">' + boostTargetLabel(sb) + ' · ' + sb.days + ' jour(s) · ' + fmtDateTime(sb.activatedAt || sb.createdAt) + '</div></div>';
      html += '<div class="mono" style="font-weight:700;">' + money(sb.price, sb.country) + '</div>';
      html += '</div>';
    }
    if (sortedBoosts.length > 20) html += '<div style="font-size:10.5px;color:var(--text-dim);margin-top:8px;">+ ' + (sortedBoosts.length - 20) + ' autre(s) achat(s) plus ancien(s)</div>';
  }
  html += '</div>';

  html += '<div class="glass-card" style="padding:14px;margin-bottom:16px">';
  html += '<label class="field-label">Mode de validation des paiements</label>';
  html += '<div style="display:flex;flex-direction:column;gap:8px;margin-top:6px;">';
  var modes = [
    { key: "auto", label: "Automatique (mode test)", desc: "Activation immédiate, sans vérification — le boost est gratuit tant que ce mode est actif." },
    { key: "manual", label: "Manuel", desc: "Vous confirmez vous-même chaque paiement reçu, ci-dessous." },
    { key: "api", label: "Orange Money / Moov Money (LigdiCash)", desc: "Le vendeur paie son boost par Orange Money ou Moov Money ; le boost s'active tout seul dès que le paiement est confirmé." }
  ];
  for (var m = 0; m < modes.length; m++) {
    var md = modes[m];
    html += '<button class="boost-mode-card ' + (cfg.mode === md.key ? 'active' : '') + '" data-action="set-boost-mode" data-value="' + md.key + '">';
    html += '<div style="font-weight:700;font-size:13px;">' + (cfg.mode === md.key ? '<i class="fa-solid fa-circle-check"></i> ' : '') + md.label + '</div>';
    html += '<div style="font-size:11px;color:var(--text-dim);margin-top:2px;">' + md.desc + '</div>';
    html += '</button>';
  }
  html += '</div></div>';

  if (pending.length > 0) {
    html += '<div style="font-weight:800;font-size:14px;margin-bottom:10px;">En attente de confirmation (' + pending.length + ')</div>';
    for (var p = 0; p < pending.length; p++) {
      var b = pending[p];
      html += '<div class="card-row" style="flex-direction:column;align-items:stretch">';
      html += '<div style="display:flex;justify-content:space-between;font-size:13px;"><span style="font-weight:700;">' + esc(boostTargetLabel(b)) + '</span><span>' + money(b.price) + '</span></div>';
      html += '<div style="font-size:11.5px;color:var(--text-dim);margin:4px 0;cursor:pointer;" data-action="open-admin-account-detail" data-value="' + b.sellerId + '">' + esc(b.sellerName) + ' · ' + b.days + ' jour(s) <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:9px;"></i></div>';
      html += '<div style="display:flex;gap:8px;margin-top:6px;">';
      html += '<button class="btn-primary" style="flex:1;padding:8px;font-size:12.5px;" data-action="confirm-boost-payment" data-value="' + b.id + '"><i class="fa-solid fa-check"></i> Confirmer le paiement</button>';
      html += '<button class="link-btn" style="color:var(--danger)" data-action="reject-boost-payment" data-value="' + b.id + '">Refuser</button>';
      html += '</div></div>';
    }
  }

  html += '<div style="font-weight:800;font-size:14px;margin:18px 0 10px;">Boosts actifs (' + active.length + ')</div>';
  if (active.length === 0) {
    html += '<div style="font-size:12.5px;color:var(--text-dim);">Aucun boost actif pour l\'instant.</div>';
  } else {
    for (var a = 0; a < active.length; a++) {
      var ba = active[a];
      var hoursLeft = Math.max(0, Math.round((ba.expiresAt - Date.now()) / 3600000));
      html += '<div class="card-row" style="cursor:pointer;" data-action="open-admin-account-detail" data-value="' + ba.sellerId + '"><div class="emoji-thumb"><i class="fa-solid fa-rocket"></i></div><div style="flex:1;"><div style="font-weight:700;font-size:13px;">' + esc(boostTargetLabel(ba)) + '</div><div style="font-size:11px;color:var(--text-dim);">' + esc(ba.sellerName) + ' · expire dans ' + hoursLeft + 'h</div></div><div style="font-weight:700;font-size:13px;margin-right:8px;">' + money(ba.price) + '</div><button class="link-btn" style="color:var(--danger);" data-action="admin-cancel-boost" data-value="' + ba.id + '"><i class="fa-solid fa-trash"></i></button></div>';
    }
  }

  var algoCfg = getAlgorithmConfig();
  html += '<div style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:var(--radius);padding:14px;margin:20px 0 10px;box-shadow:var(--shadow);">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:4px;"><i class="fa-solid fa-sliders"></i> Algorithme du marché</div>';
  html += '<div style="font-size:11px;color:var(--text-dim);margin-bottom:10px;">Équilibre entre pertinence personnelle, découverte, et boost — pour que plateforme, vendeurs et acheteurs y trouvent tous leur compte.</div>';
  html += '<label class="field-label" style="margin-top:0;">Part de découverte dans le marché (%) — produits hors historique</label>';
  html += '<input class="input" type="number" id="algo-discovery-ratio" min="0" max="100" value="' + Math.round(algoCfg.marketDiscoveryRatio * 100) + '" />';
  html += '<label class="field-label">Part large des articles boostés (%) — visible même sans historique pertinent</label>';
  html += '<input class="input" type="number" id="algo-boost-broad-ratio" min="0" max="100" value="' + Math.round(algoCfg.boostBroadRatio * 100) + '" />';
  html += '<label class="field-label">Rythme d\'injection du boost — 1 article boosté tous les :</label>';
  html += '<input class="input" type="number" id="algo-boost-rate" min="2" max="50" value="' + algoCfg.boostInjectionRate + '" />';
  html += '<label class="field-label">Articles locaux (Mali + sous-région) — 1 article local tous les : (0 = pas de coup de pouce)</label>';
  html += '<input class="input" type="number" id="algo-local-every" min="0" max="50" value="' + (algoCfg.localEvery != null ? algoCfg.localEvery : 5) + '" />';
  html += '<button class="btn-primary" style="margin-top:12px;" data-action="save-algorithm-config"><i class="fa-solid fa-save"></i> Enregistrer</button>';
  html += '</div>';

  html += '<div style="font-weight:800;font-size:14px;margin:20px 0 10px;">Forfaits — Article/service</div>';
  for (var it = 0; it < cfg.itemTiers.length; it++) {
    html += renderBoostTierRow('itemTiers', it, cfg.itemTiers[it]);
  }
  html += '<button class="link-btn" data-action="add-boost-tier" data-value="itemTiers"><i class="fa-solid fa-plus"></i> Ajouter un forfait</button>';

  html += '<div style="font-weight:800;font-size:14px;margin:20px 0 10px;">Forfaits — Boutique entière</div>';
  for (var st = 0; st < cfg.shopTiers.length; st++) {
    html += renderBoostTierRow('shopTiers', st, cfg.shopTiers[st]);
  }
  html += '<button class="link-btn" data-action="add-boost-tier" data-value="shopTiers"><i class="fa-solid fa-plus"></i> Ajouter un forfait</button>';

  html += '<button class="btn-primary" style="margin-top:16px;" data-action="save-boost-tiers"><i class="fa-solid fa-floppy-disk"></i> Enregistrer les forfaits</button>';
  return html;
};
__lzPro.renderAdminQuartiers = function renderAdminQuartiers() {
  var data = getQuartiersData();
  var communes = Object.keys(data);
  var undoCount = (state.quartierUndoStack || []).length;
  var html = '';

  html += '<button class="btn-secondary" style="width:100%;margin-bottom:14px;" data-action="undo-quartier-change" ' + (undoCount === 0 ? 'disabled' : '') + '><i class="fa-solid fa-rotate-left"></i> ' + t("ad_undo_last_action") + (undoCount > 0 ? ' (' + undoCount + t("ad_available_word") + (undoCount > 1 ? 's' : '') + ')' : '') + '</button>';

  // ---- Réglage global de majoration (s'applique à tous les quartiers) ----
  var surchargeCfg = getQuartierSurchargeConfig();
  html += '<div class="glass-card" style="padding:14px;margin-bottom:16px;">';
  html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">';
  html += '<div style="font-weight:800;font-size:14px;"><i class="fa-solid fa-route"></i> ' + t("ad_surcharge_title") + '</div>';
  html += '<div class="toggle-switch ' + (surchargeCfg.enabled ? 'active' : '') + '" data-action="toggle-quartier-surcharge"><div class="toggle-knob"></div></div>';
  html += '</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:10px;">' + t("ad_surcharge_hint") + '</div>';
  html += '<label class="field-label" style="margin-top:0;">' + t("ad_surcharge_threshold") + '</label>';
  html += '<input class="input" type="number" id="surcharge-threshold-input" value="' + surchargeCfg.thresholdKm + '" ' + (!surchargeCfg.enabled ? 'disabled' : '') + ' />';
  html += '<label class="field-label">' + t("ad_surcharge_perkm") + '</label>';
  html += '<input class="input" type="number" id="surcharge-perkm-input" value="' + surchargeCfg.perKmSurcharge + '" ' + (!surchargeCfg.enabled ? 'disabled' : '') + ' />';
  html += '<button class="btn-secondary" style="margin-top:10px;" data-action="save-quartier-surcharge-config">' + t("ad_save") + '</button>';
  html += '</div>';

  // ---- Propositions "Autre quartier" en attente ----
  var pendingQ = state.autreQuartierApplications.filter(function(q) { return q.status === "pending" && inAdminScope(q); });
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:10px;"><i class="fa-solid fa-inbox"></i> ' + t("ad_user_proposals") + pendingQ.length + ')</div>';
  if (pendingQ.length === 0) {
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:16px;">' + t("ad_no_pending_proposal") + '</div>';
  } else {
    for (var i = 0; i < pendingQ.length; i++) {
      var q = pendingQ[i];
      html += '<div class="glass-card" style="padding:12px;margin-bottom:10px;">';
      html += '<div style="font-weight:700;font-size:13px;">' + esc(q.quartierNom) + '</div>';
      html += '<div style="font-size:11px;color:var(--text-dim);margin-bottom:8px;">' + t("ad_proposed_by") + esc(q.accountName) + (q.lat != null ? ' · 📍 ' + q.lat.toFixed(5) + ', ' + q.lng.toFixed(5) : '') + '</div>';
      html += '<label class="field-label" style="margin-top:0;font-size:11px;">' + t("ad_attach_to_commune") + '</label>';
      html += '<select class="input" id="quartier-app-commune-' + q.id + '" style="margin-bottom:8px;">';
      for (var ci = 0; ci < communes.length; ci++) html += '<option value="' + communes[ci] + '">' + communes[ci] + '</option>';
      html += '</select>';
      html += '<div style="display:flex;gap:8px;">';
      html += '<button class="btn-primary" style="flex:1;padding:9px;font-size:12.5px;" data-action="approve-autre-quartier" data-value="' + q.id + '"><i class="fa-solid fa-check"></i> ' + t("ad_add_to_list") + '</button>';
      html += '<button class="btn-secondary" style="flex:1;padding:9px;font-size:12.5px;color:var(--danger);border-color:var(--danger);" data-action="reject-autre-quartier" data-value="' + q.id + '"><i class="fa-solid fa-xmark"></i> ' + t("ad_refuse") + '</button>';
      html += '</div></div>';
    }
  }

  html += '<div class="divider-dashed" style="margin:16px 0;"></div>';
  html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">';
  html += '<div style="font-weight:800;font-size:14px;"><i class="fa-solid fa-map"></i> ' + t("ad_current_list") + '</div>';
  var quartiersCollapsed = !!state.collapsedAdminSections.quartiersList;
  html += '<button class="link-btn" style="padding:6px;" data-action="toggle-admin-section" data-value="quartiersList"><i class="fa-solid ' + (quartiersCollapsed ? 'fa-chevron-down' : 'fa-chevron-up') + '"></i></button>';
  html += '</div>';

  // ---- Ajouter une commune ----
  html += '<div style="display:flex;gap:8px;margin-bottom:14px;">';
  html += '<input class="input" id="new-commune-name" placeholder="' + t("ad_new_commune_placeholder") + '" style="flex:1;" />';
  html += '<button class="btn-secondary" style="width:auto;padding:0 14px;" data-action="admin-add-commune"><i class="fa-solid fa-plus"></i></button>';
  html += '</div>';

  var quartiersSearch = (state.adminQuartiersSearch || "").toLowerCase().trim();
  var communesToShow = communes;
  if (quartiersSearch) {
    communesToShow = communes.filter(function(c) {
      if (c.toLowerCase().indexOf(quartiersSearch) !== -1) return true;
      return (data[c] || []).some(function(q) { return q.toLowerCase().indexOf(quartiersSearch) !== -1; });
    });
  }
  if (communes.length > 4) html += '<input class="input" style="margin-bottom:14px;" placeholder="' + t("ad_search_commune_quartier") + '" value="' + esc(state.adminQuartiersSearch || "") + '" data-action-input="admin-quartiers-search" />';

  if (!quartiersCollapsed) {
  for (var ci2 = 0; ci2 < communesToShow.length; ci2++) {
    var commune = communesToShow[ci2];
    html += '<div class="glass-card" style="padding:12px;margin-bottom:10px;">';
    html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">';
    html += '<div style="font-weight:800;font-size:13.5px;">' + esc(commune) + '</div>';
    html += '<button class="link-btn" style="color:var(--danger);font-size:11px;" data-action="admin-remove-commune" data-value="' + esc(commune) + '"><i class="fa-solid fa-trash"></i> ' + t("ad_delete_commune") + '</button>';
    html += '</div>';
    var qs = data[commune];
    for (var qi = 0; qi < qs.length; qi++) {
      var qKey = quartierPricingKey(commune, qs[qi]);
      var qPricing = getQuartierPricing(commune, qs[qi]);
      var qExpanded = state.expandedQuartierPricing && state.expandedQuartierPricing[qKey];
      html += '<div style="display:flex;align-items:center;gap:6px;margin-bottom:6px;">';
      html += '<input class="input" style="flex:1;padding:6px 10px;font-size:12px;" value="' + esc(qs[qi]) + '" data-action="admin-rename-quartier" data-commune="' + esc(commune) + '" data-old-name="' + esc(qs[qi]) + '" />';
      html += '<button class="link-btn" style="font-size:11px;' + (qPricing && qPricing.basePrice != null ? 'color:var(--success);' : '') + '" data-action="toggle-quartier-pricing" data-value="' + esc(qKey) + '"><i class="fa-solid fa-tag"></i> ' + t("ad_tarif_btn") + '</button>';
      html += '<button class="link-btn" style="color:var(--danger);" data-action="admin-remove-quartier" data-commune="' + esc(commune) + '" data-value="' + esc(qs[qi]) + '"><i class="fa-solid fa-xmark"></i></button>';
      html += '</div>';
      if (qExpanded) {
        html += '<div style="background:var(--bg-body);border-radius:10px;padding:10px;margin:-2px 0 10px;">';
        html += '<label class="field-label" style="margin-top:0;font-size:10.5px;">' + t("ad_verified_price") + '</label>';
        html += '<input class="input" type="number" id="qp-price-' + esc(qKey) + '" style="padding:6px 10px;font-size:12px;" value="' + (qPricing && qPricing.basePrice != null ? qPricing.basePrice : '') + '" placeholder="Ex : 1500" />';

        html += '<div class="divider-dashed" style="margin:12px 0;"></div>';
        html += '<div style="font-weight:800;font-size:12px;margin-bottom:6px;"><i class="fa-solid fa-draw-polygon"></i> ' + t("ad_quartier_limits") + '</div>';
        html += '<div style="font-size:9.5px;color:var(--text-dim);margin-bottom:8px;">' + t("ad_quartier_limits_hint") + '</div>';
        html += renderQuartierPointField(qKey, "north", t("ad_point_north"), qPricing && qPricing.north);
        html += renderQuartierPointField(qKey, "south", t("ad_point_south"), qPricing && qPricing.south);
        html += renderQuartierPointField(qKey, "east", t("ad_point_east"), qPricing && qPricing.east);
        html += renderQuartierPointField(qKey, "west", t("ad_point_west"), qPricing && qPricing.west);

        html += '<div class="divider-dashed" style="margin:12px 0;"></div>';
        html += '<div style="font-weight:800;font-size:12px;margin-bottom:6px;"><i class="fa-solid fa-scissors"></i> ' + t("ad_split_line") + '</div>';
        html += '<div style="font-size:9.5px;color:var(--text-dim);margin-bottom:8px;">' + t("ad_split_line_hint") + '</div>';
        html += renderQuartierPointField(qKey, "line1", t("ad_line_point1"), qPricing && qPricing.linePoint1);
        html += renderQuartierPointField(qKey, "line2", t("ad_line_point2"), qPricing && qPricing.linePoint2);
        html += '<label class="field-label" style="font-size:10.5px;">' + t("ad_which_side") + '</label>';
        html += '<div style="display:flex;gap:6px;">';
        html += '<button type="button" class="chip ' + (!qPricing || qPricing.surchargeSide !== 'b' ? 'active' : '') + '" data-action="set-quartier-surcharge-side" data-value="' + esc(qKey) + '" data-side="a">' + t("ad_side_a") + '</button>';
        html += '<button type="button" class="chip ' + (qPricing && qPricing.surchargeSide === 'b' ? 'active' : '') + '" data-action="set-quartier-surcharge-side" data-value="' + esc(qKey) + '" data-side="b">' + t("ad_side_b") + '</button>';
        html += '</div>';
        html += '<input type="hidden" id="qp-surchargeside-' + esc(qKey) + '" value="' + (qPricing && qPricing.surchargeSide ? qPricing.surchargeSide : 'a') + '" />';
        html += '<div style="font-size:9.5px;color:var(--text-dim);margin-top:4px;">' + t("ad_side_tip") + '</div>';

        html += '<div class="divider-dashed" style="margin:12px 0;"></div>';
        html += '<button class="btn-primary" style="padding:8px;font-size:12px;" data-action="save-quartier-pricing" data-value="' + esc(qKey) + '">' + t("ad_save_this_quartier") + '</button>';
        html += '</div>';
      }
    }
    html += '<div style="display:flex;gap:6px;margin-top:8px;">';
    html += '<input class="input" id="new-quartier-' + esc(commune) + '" placeholder="' + t("ad_add_quartier_placeholder") + '" style="flex:1;padding:6px 10px;font-size:12px;" />';
    html += '<button class="link-btn" data-action="admin-add-quartier" data-value="' + esc(commune) + '"><i class="fa-solid fa-plus"></i></button>';
    html += '</div>';
    html += '</div>';
  }
  }

  // ---- "Quartiers proches" (hors limites officielles) + Zone Kati-ville ----
  html += '<div class="divider-dashed" style="margin:20px 0 14px;"></div>';
  html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">';
  html += '<div style="font-weight:800;font-size:14px;"><i class="fa-solid fa-map-location-dot"></i> Quartiers proches (hors Communes officielles)</div>';
  var prochesCollapsed = !!state.collapsedAdminSections.quartiersProchesList;
  html += '<button class="link-btn" style="padding:6px;" data-action="toggle-admin-section" data-value="quartiersProchesList"><i class="fa-solid ' + (prochesCollapsed ? 'fa-chevron-down' : 'fa-chevron-up') + '"></i></button>';
  html += '</div>';
  html += '<div style="font-size:10.5px;color:var(--text-dim);margin-bottom:10px;">Secteurs qui apparaissent dans le sélecteur d\'adresse sous "Quartier proche de la Commune X" — n\'importe qui peut choisir son quartier ici même s\'il n\'est pas officiellement dans une Commune de Bamako.</div>';
  var prochesUndoCount = (state.quartierProcheUndoStack || []).length;
  html += '<button class="btn-secondary" style="width:100%;margin-bottom:14px;" data-action="undo-quartier-proche-change" ' + (prochesUndoCount === 0 ? 'disabled' : '') + '><i class="fa-solid fa-rotate-left"></i> ' + t("ad_undo_last_action") + (prochesUndoCount > 0 ? ' (' + prochesUndoCount + ')' : '') + '</button>';

  if (!prochesCollapsed) {
    var prochesData = getQuartiersProchesData();
    var prochesGroupNames = Object.keys(prochesData);
    for (var pgi2 = 0; pgi2 < prochesGroupNames.length; pgi2++) {
      var prochesCommune = prochesGroupNames[pgi2];
      html += '<div class="glass-card" style="padding:12px;margin-bottom:10px;">';
      html += '<div style="font-weight:800;font-size:13.5px;margin-bottom:8px;">' + esc(prochesCommune) + '</div>';
      var pqs = prochesData[prochesCommune];
      for (var pqi = 0; pqi < pqs.length; pqi++) {
        html += '<div style="display:flex;align-items:center;gap:6px;margin-bottom:6px;">';
        html += '<input class="input" style="flex:1;padding:6px 10px;font-size:12px;" value="' + esc(pqs[pqi]) + '" data-action="admin-rename-quartier-proche" data-commune="' + esc(prochesCommune) + '" data-old-name="' + esc(pqs[pqi]) + '" />';
        html += '<button class="link-btn" style="color:var(--danger);" data-action="admin-remove-quartier-proche" data-commune="' + esc(prochesCommune) + '" data-value="' + esc(pqs[pqi]) + '"><i class="fa-solid fa-xmark"></i></button>';
        html += '</div>';
      }
      html += '<div style="display:flex;gap:6px;margin-top:8px;">';
      html += '<input class="input" id="new-quartier-proche-' + esc(prochesCommune) + '" placeholder="Ajouter un secteur…" style="flex:1;padding:6px 10px;font-size:12px;" />';
      html += '<button class="link-btn" data-action="admin-add-quartier-proche" data-value="' + esc(prochesCommune) + '"><i class="fa-solid fa-plus"></i></button>';
      html += '</div>';
      html += '</div>';
    }
  }

  return html;
};
__lzPro.renderAdminCollapsibleList = function renderAdminCollapsibleList(sectionKey, titleHtml, items, itemRenderFn, opts) {
  opts = opts || {};
  var expanded = !!state.adminSectionExpanded[sectionKey];
  var shown = state.adminSectionShown[sectionKey] || 20;
  var query = (state.adminSectionSearch[sectionKey] || "").toLowerCase().trim();
  var filtered = (query && opts.searchFn) ? items.filter(function(it) { return opts.searchFn(it, query); }) : items;

  var html = '<div class="glass-card" style="padding:14px;margin-bottom:16px;">';
  html += '<button type="button" style="all:unset;cursor:pointer;display:flex;justify-content:space-between;align-items:center;width:100%;" data-action="toggle-admin-collapsible-list" data-value="' + sectionKey + '">';
  html += '<div style="font-weight:800;font-size:14px;">' + titleHtml + ' (' + items.length + ')</div>';
  html += '<i class="fa-solid fa-chevron-' + (expanded ? 'up' : 'down') + '" style="color:var(--text-dim);"></i>';
  html += '</button>';
  if (expanded) {
    if (opts.searchPlaceholder && items.length > 5) {
      html += '<input class="input" style="margin-top:10px;" placeholder="' + esc(opts.searchPlaceholder) + '" value="' + esc(state.adminSectionSearch[sectionKey] || "") + '" data-bind="adminSectionSearch.' + sectionKey + '" />';
    }
    if (filtered.length === 0) {
      html += '<div style="font-size:11.5px;color:var(--text-dim);margin-top:10px;">' + (opts.emptyText || "Aucun élément.") + '</div>';
    } else {
      var toShow = filtered.slice(0, shown);
      html += '<div style="margin-top:10px;">';
      for (var ii = 0; ii < toShow.length; ii++) html += itemRenderFn(toShow[ii]);
      html += '</div>';
      if (filtered.length > shown) {
        html += '<button class="btn-secondary" style="width:100%;margin-top:10px;" data-action="load-more-admin-section" data-value="' + sectionKey + '">Afficher plus (' + (filtered.length - shown) + ' restant(s))</button>';
      }
    }
  }
  html += '</div>';
  return html;
};
__lzPro.renderAdminLivreurApplications = function renderAdminLivreurApplications() {
  var apps = state.livreurApplications.filter(inAdminScope).sort(function(a, b) { return b.createdAt - a.createdAt; });
  var pendingApps = apps.filter(function(a) { return a.status === "pending"; });
  var activeLivreurs = state.accounts.filter(function(a) { return a.livreurApplicationStatus === "approved" && inAdminScope(a); });

  var html = '';

  // Tableau de suivi : quelles commandes prêtes sont disponibles, et
  // lesquelles sont déjà prises par un livreur — visible dans les deux
  // groupes, pour garder un œil sur ce qui traîne sans être pris.
  var terminalNonActive = ["Annulée", "Non livrable", "Refusée au retrait", "Livrée", "En boutique"];
  var deliverableOrders = state.orders.filter(function(o) {
    if (terminalNonActive.indexOf(o.status) !== -1) return false;
    return statusProgressIndex(o.status) >= statusProgressIndex("Prête");
  });
  var unassigned = deliverableOrders.filter(function(o) { return !o.livreurId; });
  var assigned = deliverableOrders.filter(function(o) { return o.livreurId; });
  var lateUnassigned = unassigned.filter(function(o) {
    var readyStep = (o.statusHistory || []).find(function(h) { return h.status === "Prête"; });
    return readyStep && (Date.now() - readyStep.at) > 30 * 60 * 1000;
  });

  var lateAlertHtml = '';
  if (lateUnassigned.length > 0) {
    lateAlertHtml += '<div style="background:rgba(239,68,68,0.1);border:1.5px solid var(--danger);border-radius:10px;padding:10px;margin-bottom:16px;">';
    lateAlertHtml += '<div style="font-weight:800;font-size:12.5px;color:var(--danger);"><i class="fa-solid fa-triangle-exclamation"></i> ' + lateUnassigned.length + t("ad_ready_orders_no_livreur") + '</div>';
    for (var lu = 0; lu < lateUnassigned.length; lu++) {
      lateAlertHtml += '<div style="font-size:11.5px;margin-top:4px;">#' + lateUnassigned[lu].id.slice(-5).toUpperCase() + ' — ' + esc(lateUnassigned[lu].buyerName) + '</div>';
    }
    lateAlertHtml += '</div>';
  }

  html += lateAlertHtml;
  html += renderAdminCollapsibleList("deliveryTracking", '<i class="fa-solid fa-truck-fast"></i> ' + t("ad_delivery_tracking").replace(" (", ""), deliverableOrders, function(ord) {
    var rowHtml = '<div class="card-row" data-action="open-admin-order-detail" data-value="' + ord.id + '" data-open-list="1" style="cursor:pointer;">';
    rowHtml += '<div style="flex:1;min-width:0;"><div style="font-weight:700;font-size:12px;">#' + ord.id.slice(-5).toUpperCase() + ' — ' + translateStatus(ord.status) + '</div><div style="font-size:10.5px;color:var(--text-dim);">' + (ord.livreurId ? t("ad_taken_by") + esc(ord.livreurName) : t("ad_available_unclaimed")) + '</div></div>';
    rowHtml += '<span class="status-pill" style="background:' + (ord.livreurId ? 'rgba(46,204,113,0.15);color:var(--success)' : 'rgba(255,159,10,0.15);color:#ff9f0a') + ';">' + (ord.livreurId ? t("ad_taken_pill") : t("ad_available_pill")) + '</span>';
    rowHtml += '</div>';
    return rowHtml;
  }, {
    emptyText: t("ad_no_order_in_delivery"),
    searchPlaceholder: "Rechercher par code ou acheteur...",
    searchFn: function(ord, q) { return ord.id.toLowerCase().indexOf(q) !== -1 || (ord.buyerName || "").toLowerCase().indexOf(q) !== -1; }
  });

  html += '<div style="font-weight:800;font-size:14px;margin-bottom:10px;"><i class="fa-solid fa-inbox"></i> ' + t("ad_pending_requests") + pendingApps.length + ')</div>';
  if (pendingApps.length === 0) {
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:16px;">' + t("ad_no_pending_request") + '</div>';
  } else {
    for (var i = 0; i < pendingApps.length; i++) {
      var app = pendingApps[i];
      html += '<div class="glass-card" style="padding:14px;margin-bottom:12px;">';
      html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">';
      html += '<div style="font-weight:800;font-size:14px;">' + esc(app.accountName) + '</div>';
      html += '<span class="status-pill">' + t("ad_pending_pill") + '</span>';
      html += '</div>';
      html += '<div style="font-size:12.5px;color:var(--text-dim);margin-bottom:10px;"><a href="tel:' + esc(app.accountPhone) + '" style="color:var(--accent)">' + esc(app.accountPhone) + '</a></div>';
      html += '<button class="link-btn" style="font-size:11px;margin-bottom:8px;" data-action="open-admin-account-detail" data-value="' + app.accountId + '">' + t("ad_view_account") + ' <i class="fa-solid fa-arrow-right"></i></button>';
      html += '<div style="display:flex;gap:8px;">';
      html += '<button class="btn-primary" style="flex:1;padding:9px;font-size:12.5px;" data-action="approve-livreur-application" data-value="' + app.id + '"><i class="fa-solid fa-check"></i> ' + t("ad_approve") + '</button>';
      html += '<button class="btn-secondary" style="flex:1;padding:9px;font-size:12.5px;color:var(--danger);border-color:var(--danger);" data-action="reject-livreur-application" data-value="' + app.id + '"><i class="fa-solid fa-xmark"></i> ' + t("ad_refuse") + '</button>';
      html += '</div>';
      html += '<div style="font-size:10px;color:var(--text-dim);margin-top:8px;">' + t("ad_submitted_on") + fmtDateTime(app.createdAt) + '</div>';
      html += '</div>';
    }
  }

  html += '<div class="divider-dashed" style="margin:16px 0;"></div>';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:10px;"><i class="fa-solid fa-truck-fast"></i> ' + t("ad_active_livreurs_title") + activeLivreurs.length + ')</div>';
  if (activeLivreurs.length === 0) {
    html += '<div style="font-size:11.5px;color:var(--text-dim);">' + t("ad_no_active_livreur") + '</div>';
  } else {
    for (var j = 0; j < activeLivreurs.length; j++) {
      var lv = activeLivreurs[j];
      var lvOrders = state.orders.filter(function(o) { return o.livreurId === lv.id; });
      var lvDelivered = lvOrders.filter(function(o) { return o.status === "Livrée"; });
      var lvEarnings = 0;
      for (var k = 0; k < lvDelivered.length; k++) lvEarnings += lvDelivered[k].deliveryFee || 0;
      html += '<div class="card-row" style="cursor:pointer;" data-action="open-admin-livreur-detail" data-value="' + lv.id + '">';
      html += '<div class="emoji-thumb"><i class="fa-solid fa-truck-fast"></i></div>';
      html += '<div style="flex:1;min-width:0;">';
      html += '<div style="font-weight:700;font-size:13px;">' + esc(lv.name) + (lv.banned ? ' 🚫' : '') + (lv.hasRefusalAlert ? ' ⚠️' : '') + '</div>';
      html += '<div style="font-size:11px;color:var(--text-dim);">' + lvDelivered.length + t("ad_deliveries_word") + money(lvEarnings) + t("ad_earned_word") + '</div>';
      html += '</div>';
      html += '<i class="fa-solid fa-chevron-right" style="color:var(--text-dim);"></i>';
      html += '</div>';
    }
  }
  return html;
};
__lzPro.renderAdminMessagerie = function renderAdminMessagerie() {
  var scopedAccountsCount = state.accounts.filter(inAdminScope).length;
  var totalUnreadAdmin = 0;
  for (var u = 0; u < state.adminConversations.length; u++) {
    if (inAdminScope(state.adminConversations[u])) totalUnreadAdmin += state.adminConversations[u].unreadForAdmin || 0;
  }

  var html = '<div class="glass-card" style="padding:14px;margin-bottom:16px;">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:8px;"><i class="fa-solid fa-bullhorn"></i> ' + t("ad_broadcast_title") + (totalUnreadAdmin > 0 ? ' <span style="background:var(--danger);color:white;font-size:10px;padding:1px 8px;border-radius:999px;">' + totalUnreadAdmin + t("ad_reply_count") + '</span>' : '') + '</div>';
  html += '<textarea class="input" rows="3" placeholder="' + t("ad_broadcast_placeholder") + '" data-bind="adminBroadcastDraft">' + esc(state.adminBroadcastDraft || '') + '</textarea>';
  html += '<button class="btn-primary" style="margin-top:10px;" data-action="send-admin-broadcast"><i class="fa-solid fa-paper-plane"></i> ' + t("ad_send_to_all") + scopedAccountsCount + ')</button>';
  html += '</div>';

  function renderChannelSection(title, icon, roleFilter, sectionKey) {
    var accountIds = {};
    for (var a = 0; a < state.accounts.length; a++) {
      var acc = state.accounts[a];
      if (!inAdminScope(acc)) continue;
      var matches;
      if (roleFilter === "livreur") matches = acc.livreurApplicationStatus === "approved";
      else if (roleFilter === "point_vente") matches = acc.relaisApplicationStatus === "approved";
      else matches = acc.livreurApplicationStatus !== "approved" && acc.relaisApplicationStatus !== "approved";
      if (matches) accountIds[acc.id] = acc;
    }
    var convs = state.adminConversations.filter(function(c) { return accountIds[c.accountId]; }).sort(function(x, y) { return y.lastMessageTime - x.lastMessageTime; });
    var msgSearch = (state.adminMessagerieSearch || "").toLowerCase().trim();
    if (msgSearch) convs = convs.filter(function(c) { return (accountIds[c.accountId].name || "").toLowerCase().indexOf(msgSearch) !== -1; });
    var sectionCollapsed = !!state.collapsedAdminSections[sectionKey];
    var sectionHtml = '<div style="display:flex;justify-content:space-between;align-items:center;margin:16px 0 10px;">';
    sectionHtml += '<div style="font-weight:800;font-size:14px;"><i class="fa-solid ' + icon + '"></i> ' + title + ' (' + convs.length + ')</div>';
    sectionHtml += '<button class="link-btn" style="padding:6px;" data-action="toggle-admin-section" data-value="' + sectionKey + '"><i class="fa-solid ' + (sectionCollapsed ? 'fa-chevron-down' : 'fa-chevron-up') + '"></i></button>';
    sectionHtml += '</div>';
    if (sectionCollapsed) return sectionHtml;
    if (convs.length === 0) {
      sectionHtml += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:10px;">' + t("ad_no_conversation") + '</div>';
      return sectionHtml;
    }
    for (var c = 0; c < convs.length; c++) {
      var conv = convs[c];
      var acc2 = accountIds[conv.accountId];
      sectionHtml += '<div class="glass-card" style="padding:12px;margin-bottom:10px;">';
      sectionHtml += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">';
      sectionHtml += '<div style="font-weight:700;font-size:13px;">' + esc(acc2.name) + '</div>';
      if (conv.unreadForAdmin > 0) sectionHtml += '<span style="background:var(--danger);color:white;font-size:10px;padding:1px 8px;border-radius:999px;">' + conv.unreadForAdmin + '</span>';
      sectionHtml += '</div>';
      if (conv.lastMessage) sectionHtml += '<div style="font-size:12px;color:var(--text-dim);margin-bottom:8px;">' + esc(conv.lastMessage) + '</div>';
      sectionHtml += '<div style="display:flex;gap:12px;">';
      sectionHtml += '<button class="link-btn" style="font-size:11.5px;" data-action="open-conv-detail" data-value="' + conv.id + '"><i class="fa-solid fa-comment"></i> ' + t("ad_open_conversation") + '</button>';
      sectionHtml += '<button class="link-btn" style="font-size:11.5px;" data-action="open-account-from-conv" data-value="' + acc2.id + '" data-conv-id="' + conv.id + '"><i class="fa-solid fa-user"></i> ' + t("ad_view_account_msg") + '</button>';
      sectionHtml += '</div></div>';
    }
    return sectionHtml;
  }

  html += '<input class="input" style="margin-bottom:6px;" placeholder="' + t("ad_search_conversation") + '" value="' + esc(state.adminMessagerieSearch || "") + '" data-action-input="admin-messagerie-search" />';
  html += renderChannelSection(t("ad_channel_livreurs"), "fa-truck-fast", "livreur", "msgLivreurs");
  html += renderChannelSection(t("ad_channel_pv"), "fa-shop", "point_vente", "msgPointsVente");
  html += renderChannelSection(t("ad_channel_others"), "fa-user", "autres", "msgAutres");

  return html;
};
__lzPro.renderAdminRelaisApplications = function renderAdminRelaisApplications() {
  var editReqs = state.relaisEditRequests.filter(function(r) { return r.status === "pending"; });
  var htmlPrefix = '';
  if (editReqs.length > 0) {
    htmlPrefix += '<div style="font-weight:800;font-size:14px;margin-bottom:10px;"><i class="fa-solid fa-pen-to-square"></i> ' + t("ad_edit_requests") + editReqs.length + ')</div>';
    for (var e = 0; e < editReqs.length; e++) {
      var req = editReqs[e];
      var oldAcc = null;
      for (var oa = 0; oa < state.accounts.length; oa++) { if (state.accounts[oa].id === req.accountId) { oldAcc = state.accounts[oa]; break; } }
      htmlPrefix += '<div class="glass-card" style="padding:12px;margin-bottom:12px;">';
      htmlPrefix += '<div style="font-weight:700;font-size:13px;margin-bottom:8px;">' + esc(req.accountName) + '</div>';
      var fields = [
        [t("ad_field_shopname"), "shopName"], [t("ad_field_phone"), "phone"], [t("ad_field_commune"), "commune"],
        [t("ad_field_quartier"), "quartier"], [t("ad_field_precision"), "addressDetail"]
      ];
      for (var f = 0; f < fields.length; f++) {
        var key = fields[f][1];
        var oldVal = oldAcc ? (oldAcc[key] || '—') : '—';
        var newVal = req.changes[key] || '—';
        if (oldVal !== newVal) {
          htmlPrefix += '<div style="font-size:11.5px;margin-bottom:4px;"><span style="color:var(--text-dim);">' + fields[f][0] + '</span> : <span style="text-decoration:line-through;color:var(--text-dim);">' + esc(String(oldVal)) + '</span> → <strong>' + esc(String(newVal)) + '</strong></div>';
        }
      }
      // Le GPS proposé ne vit plus dans req.changes (voir plus bas, révélation dédiée).
      var revealedEditLoc = (state.adminRevealedRelaisEditLoc && state.adminRevealedRelaisEditLoc.editRequestId === req.id) ? state.adminRevealedRelaisEditLoc.location : null;
      if (!revealedEditLoc) {
        htmlPrefix += '<button class="link-btn" style="font-size:11px;margin-bottom:6px;" data-action="open-reveal-relais-edit-location" data-value="' + req.id + '"><i class="fa-solid fa-lock"></i> ' + (state.adminIsOwner ? 'Voir la nouvelle adresse proposée (mot de passe requis)' : 'Voir la nouvelle adresse proposée (confirmation requise)') + '</button>';
      } else {
        htmlPrefix += '<div style="font-size:11.5px;margin-bottom:6px;"><span style="color:var(--text-dim);">Nouvelle adresse proposée</span> : <strong>' + esc(revealedEditLoc.addressDetail || '—') + '</strong>' + (revealedEditLoc.shopLat != null ? ' · <a href="https://www.google.com/maps?q=' + revealedEditLoc.shopLat + ',' + revealedEditLoc.shopLng + '" target="_blank" style="color:var(--accent);">📍 carte</a>' : '') + '</div>';
      }
      htmlPrefix += '<div style="display:flex;gap:8px;margin-top:10px;">';
      htmlPrefix += '<button class="btn-primary" style="flex:1;padding:9px;font-size:12.5px;" data-action="approve-relais-edit" data-value="' + req.id + '"><i class="fa-solid fa-check"></i> ' + t("ad_approve") + '</button>';
      htmlPrefix += '<button class="btn-secondary" style="flex:1;padding:9px;font-size:12.5px;color:var(--danger);border-color:var(--danger);" data-action="reject-relais-edit" data-value="' + req.id + '"><i class="fa-solid fa-xmark"></i> ' + t("ad_refuse") + '</button>';
      htmlPrefix += '</div></div>';
    }
    htmlPrefix += '<div class="divider-dashed" style="margin:16px 0;"></div>';
  }

  var apps = state.relaisApplications.filter(function(a) { return a.status === "pending" && inAdminScope(a); }).sort(function(a, b) { return b.createdAt - a.createdAt; });
  var html = htmlPrefix;
  html += renderAdminCollapsibleList("relaisPending", '<i class="fa-solid fa-inbox"></i> ' + t("ad_pending_requests").replace(" (", ""), apps, function(app) {
    var cardHtml = '<div class="glass-card" style="padding:14px;margin-bottom:12px;">';
    cardHtml += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">';
    cardHtml += '<div style="font-weight:800;font-size:14px;">' + esc(app.shopName) + '</div>';
    cardHtml += '<span class="status-pill" style="' + (app.status === "pending" ? '' : app.status === "approved" ? 'background:rgba(46,158,79,0.15);color:#2e9e4f;' : 'background:rgba(255,85,102,0.15);color:var(--danger);') + '">' + (app.status === "pending" ? t("ad_pending_pill") : app.status === "approved" ? t("ad_approved_pill") : t("ad_refused_pill")) + '</span>';
    cardHtml += '</div>';
    cardHtml += '<div style="font-size:12.5px;color:var(--text-dim);margin-bottom:4px;"><i class="fa-solid fa-user"></i> ' + esc(app.accountName) + ' · <a href="tel:' + esc(app.accountPhone) + '" style="color:var(--accent)">' + esc(app.accountPhone) + '</a></div>';
    var revealedLoc = (state.adminRevealedRelaisLoc && state.adminRevealedRelaisLoc.applicationId === app.id) ? state.adminRevealedRelaisLoc.location : null;
    cardHtml += '<div style="font-size:12.5px;color:var(--text-dim);margin-bottom:8px;"><i class="fa-solid fa-location-dot"></i> ' + esc(app.quartier) + (app.isAutreQuartier ? t("ad_new_quartier_proposed") : (app.commune ? ', ' + esc(app.commune) : '')) + (revealedLoc && revealedLoc.addressDetail ? ' — ' + esc(revealedLoc.addressDetail) : '') + '</div>';
    if (!revealedLoc) {
      cardHtml += '<button class="link-btn" style="font-size:11.5px;margin-bottom:8px;" data-action="open-reveal-relais-location" data-value="' + app.id + '"><i class="fa-solid fa-lock"></i> ' + (state.adminIsOwner ? 'Voir adresse exacte et GPS (mot de passe requis)' : 'Voir adresse exacte et GPS (confirmation requise)') + '</button><br>';
    } else if (revealedLoc.shopLat != null) {
      cardHtml += '<div style="font-size:11.5px;margin-bottom:8px;"><a href="https://www.google.com/maps?q=' + revealedLoc.shopLat + ',' + revealedLoc.shopLng + '" target="_blank" style="color:var(--accent);font-weight:700;">📍 Voir la position exacte sur la carte</a></div>';
    } else {
      cardHtml += '<div style="font-size:11px;color:var(--text-dim);margin-bottom:8px;">Aucune localisation GPS enregistrée pour cette candidature.</div>';
    }
    if (app.hasVerificationDocs) {
      cardHtml += '<button type="button" class="btn-secondary" style="width:100%;margin-bottom:10px;" data-action="view-relais-docs-secure" data-value="' + app.id + '"><i class="fa-solid fa-image"></i> Voir la photo et la pièce d\'identité</button>';
    }
    if (app.status === "pending") {
      cardHtml += '<div style="display:flex;gap:8px;">';
      cardHtml += '<button class="btn-primary" style="flex:1;padding:9px;font-size:12.5px;" data-action="approve-relais-application" data-value="' + app.id + '"><i class="fa-solid fa-check"></i> ' + t("ad_approve") + '</button>';
      cardHtml += '<button class="btn-secondary" style="flex:1;padding:9px;font-size:12.5px;color:var(--danger);border-color:var(--danger);" data-action="reject-relais-application" data-value="' + app.id + '"><i class="fa-solid fa-xmark"></i> ' + t("ad_refuse") + '</button>';
      cardHtml += '</div>';
    }
    cardHtml += '<div style="font-size:10px;color:var(--text-dim);margin-top:8px;">' + t("ad_submitted_on") + fmtDateTime(app.createdAt) + '</div>';
    cardHtml += '</div>';
    return cardHtml;
  }, {
    emptyText: t("ad_no_new_pv_request"),
    searchPlaceholder: "Rechercher par boutique, nom ou téléphone...",
    searchFn: function(app, q) { return (app.shopName || "").toLowerCase().indexOf(q) !== -1 || (app.accountName || "").toLowerCase().indexOf(q) !== -1 || (app.accountPhone || "").indexOf(q) !== -1; }
  });

  var activeRelais = state.accounts.filter(function(a) { return a.relaisApplicationStatus === "approved"; });
  var rate2 = getRelaisCommissionRate();
  html += renderAdminCollapsibleList("relaisActive", '<i class="fa-solid fa-shop"></i> ' + t("ad_active_pv_title").replace(" (", ""), activeRelais, function(rshop) {
    var rOrders = state.orders.filter(function(o) { return o.deliveryMode === "relais" && o.relaisShopId === rshop.id && o.status === "Livrée"; });
    var rCommission = 0;
    for (var rc = 0; rc < rOrders.length; rc++) rCommission += (rOrders[rc].deliveryFee || 0) * rate2;
    var rowHtml = '<div class="card-row" style="cursor:pointer;" data-action="open-admin-relais-detail" data-value="' + rshop.id + '">';
    rowHtml += '<div class="emoji-thumb"><i class="fa-solid fa-shop"></i></div>';
    rowHtml += '<div style="flex:1;min-width:0;">';
    rowHtml += '<div style="font-weight:700;font-size:13px;">' + esc(rshop.shopName || rshop.name) + (rshop.banned ? ' 🚫' : '') + '</div>';
    rowHtml += '<div style="font-size:11px;color:var(--text-dim);">' + esc(rshop.quartier || '—') + ' · ' + rOrders.length + t("ad_orders_word") + money(rCommission) + t("ad_commission_word") + '</div>';
    rowHtml += '</div>';
    rowHtml += '<i class="fa-solid fa-chevron-right" style="color:var(--text-dim);"></i>';
    rowHtml += '</div>';
    return rowHtml;
  }, {
    emptyText: t("ad_no_active_pv"),
    searchPlaceholder: "Rechercher par boutique ou quartier...",
    searchFn: function(rshop, q) { return (rshop.shopName || rshop.name || "").toLowerCase().indexOf(q) !== -1 || (rshop.quartier || "").toLowerCase().indexOf(q) !== -1; }
  });
  return html;
};
__lzPro.renderAdminPayoutsCard = function renderAdminPayoutsCard() {
  var pl = state.payoutList || {};
  var cfg = {};
  (state.settings || []).forEach(function(x) { if (x.id === "payout_fees") cfg = x.config || {}; });
  var today = new Date().toISOString().slice(0, 10);
  var html = '<div style="padding:10px;margin-bottom:12px;border-radius:10px;background:var(--bg-body);">';
  html += '<div style="font-size:12.5px;font-weight:700;margin-bottom:4px;"><i class="fa-solid fa-money-bill-transfer"></i> Versements du jour (vendeurs chaque jour à 17 h)</div>';
  html += '<div style="font-size:10.5px;color:var(--text-dim);margin-bottom:8px;">Vendeurs et parrains : chaque jour à 17 h (frais à leur charge). Points de retrait : le mardi (frais payés par Sounsouni). Faites le transfert, puis appuyez sur « Payé » avec sa référence.</div>';
  html += '<div style="display:flex;gap:6px;margin-bottom:8px;"><input class="input" type="date" id="admin-payout-date" style="flex:1;min-width:0;" value="' + esc(pl.date || today) + '" /><button class="btn-primary" style="flex:0;padding:8px 12px;font-size:12px;" data-action="admin-load-payouts">Afficher</button></div>';
  if (pl.loading) html += '<div style="font-size:12px;">Chargement…</div>';
  else if (pl.error) html += '<div style="font-size:12px;color:var(--danger);">Erreur : ' + esc(pl.error) + '</div>';
  else if (pl.items) {
    if (!pl.items.length && pl.date) html += '<div style="font-size:12px;">✅ Aucun versement dû à cette date.</div>';
    var opName = {}; PAYOUT_OPERATORS.forEach(function(o) { opName[o[0]] = o[1]; });
    pl.items.forEach(function(it, i) {
      var fee = payoutFeeFor(it.operator || "", it.amount);
      var beneficiaryPays = it.feeBy !== "sounsouni";
      var toSend = beneficiaryPays ? it.amount - fee : it.amount;
      html += '<div style="border-top:1px solid var(--border-color);padding:8px 0;">';
      html += '<div style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;"><strong style="font-size:12.5px;">' + esc(it.name) + '</strong><span style="font-size:11px;color:var(--text-dim);">' + (it.kind === "relais" ? "Point de retrait" : "Vendeur / parrain") + ' · ' + it.count + ' élément(s)</span></div>';
      html += '<div style="font-size:12px;">' + (it.operator ? esc(opName[it.operator] || it.operator) : '<span style="color:var(--danger);">opérateur non choisi</span>') + ' · ' + esc(it.number || "?") + '</div>';
      html += '<div style="font-size:12px;">Montant dû ' + money(it.amount) + (fee ? ' · frais ' + money(fee) + (beneficiaryPays ? ' (à sa charge)' : ' (payés par Sounsouni)') : '') + ' → <strong style="color:var(--accent);">à envoyer : ' + money(toSend) + '</strong></div>';
      html += '<div style="display:flex;gap:6px;margin-top:6px;"><input class="input" id="payout-ref-' + i + '" style="flex:1;min-width:0;" placeholder="Référence du transfert" /><button class="btn-primary" style="flex:0;padding:8px 12px;font-size:12px;" data-action="admin-mark-payout" data-value="' + i + '"' + (it.saving ? ' disabled' : '') + '>Payé</button></div>';
      html += '</div>';
    });
  }
  // Frais de transfert par opérateur
  html += '<div style="font-size:12px;font-weight:700;margin:12px 0 4px;">Frais de transfert par opérateur</div>';
  html += '<div style="font-size:10.5px;color:var(--text-dim);margin-bottom:6px;">Frais = pourcentage du montant + montant fixe. Exemple : 1 % + 0 FCFA.</div>';
  var canEditFees = !!state.adminIsOwner;
  if (!canEditFees) {
    PAYOUT_OPERATORS.forEach(function(o) {
      var c = cfg[o[0]] || {};
      html += '<div style="font-size:12px;">' + o[1] + ' : ' + (c.pct || 0) + ' % + ' + money(c.fixed || 0) + '</div>';
    });
    html += '<div style="font-size:10.5px;color:var(--text-dim);margin-top:4px;">Seul l\'Admin principal peut modifier ces frais.</div>';
    html += '</div>';
    return html;
  }
  PAYOUT_OPERATORS.forEach(function(o) {
    var c = cfg[o[0]] || {};
    html += '<div style="display:flex;gap:6px;align-items:center;margin-bottom:6px;flex-wrap:wrap;"><span style="font-size:12px;min-width:92px;">' + o[1] + '</span>';
    html += '<input class="input" id="fee-pct-' + o[0] + '" type="number" step="0.1" min="0" style="flex:1;min-width:60px;" placeholder="%" value="' + (c.pct != null ? c.pct : "") + '" />';
    html += '<input class="input" id="fee-fixed-' + o[0] + '" type="number" step="1" min="0" style="flex:1;min-width:60px;" placeholder="FCFA" value="' + (c.fixed != null ? c.fixed : "") + '" /></div>';
  });
  html += '<button class="btn-secondary" style="width:100%;" data-action="admin-save-payout-fees">Enregistrer les frais</button>';
  html += '</div>';
  return html;
};
__lzPro.renderAdminVersements = function renderAdminVersements() {
  var html = '<div class="glass-card" style="padding:14px;margin-bottom:14px;">';
  html += renderAdminPayoutsCard();
  html += '</div>';
  return html;
};
__lzPro.renderAdminTest = function renderAdminTest() {
  var html = '<div class="glass-card" style="padding:14px;margin-bottom:14px;">';
  html += '<div class="section-title" style="margin-bottom:10px;"><i class="fa-solid fa-bug"></i> Test & diagnostic</div>';
  // Interrupteur global : outils de test visibles par les utilisateurs
  html += '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px;margin-bottom:12px;border-radius:10px;background:' + (diagnosticsEnabled() ? 'rgba(255,159,10,0.12)' : 'var(--bg-body)') + ';">';
  html += '<div style="font-size:12.5px;min-width:0;"><strong>Outils de test visibles par les utilisateurs</strong><br><span style="font-size:10.5px;color:var(--text-dim);">' + (diagnosticsEnabled() ? '⚠️ ACTIVÉS — rapport de démarrage, détails des erreurs, #diag, boutons de test du Profil. Pensez à les désactiver après usage.' : 'Désactivés (normal). À activer seulement pour diagnostiquer un problème chez un utilisateur.') + '</span></div>';
  html += '<div class="toggle-switch ' + (diagnosticsEnabled() ? 'active' : '') + '" data-action="toggle-diagnostics-visible" style="flex-shrink:0;"><div class="toggle-knob"></div></div>';
  html += '</div>';
  // ---- Versements en attente (vendeurs + parrains) ----
  var unsettled = unsettledDeliveredOrders();
  var pc = state.payoutCatchUp;
  html += '<div style="padding:10px;margin-bottom:12px;border-radius:10px;background:var(--bg-body);">';
  html += '<div style="font-size:12.5px;font-weight:700;margin-bottom:4px;"><i class="fa-solid fa-coins"></i> Versements en attente</div>';
  html += '<div style="font-size:10.5px;color:var(--text-dim);margin-bottom:8px;">Commandes livrées dont le versement au vendeur ou au parrain n\'a pas été fait. Aucun risque de double paiement : le serveur ne verse jamais deux fois.</div>';
  if (pc && pc.running) {
    html += '<div style="font-size:12px;">Versements en cours… ' + pc.done + ' / ' + pc.total + '</div>';
  } else {
    if (pc && pc.msg) html += '<div style="font-size:11.5px;margin-bottom:6px;">' + esc(pc.msg) + '</div>';
    if (unsettled.length) {
      html += '<div style="font-size:12px;margin-bottom:6px;"><strong>' + unsettled.length + '</strong> commande(s) concernée(s) :</div>';
      unsettled.slice(0, 8).forEach(function(o) {
        var why = [];
        var paid = o.sellerPayoutSettled || {};
        var sids = Array.isArray(o.sellerIds) && o.sellerIds.length ? o.sellerIds : (o.items || []).map(function(it) { return it.sellerId; }).filter(Boolean);
        if (sids.some(function(id) { return !paid[id]; })) why.push("vendeur");
        if (o.affiliateId && !o.affiliateCommissionCredited) why.push("parrain");
        var lastRes = (state.payoutResults || {})[o.id];
        html += '<div style="font-size:11px;color:var(--text-dim);">#' + o.id.slice(-5).toUpperCase() + ' · ' + fmtDateTime(o.deliveredAt || o.createdAt) + ' · ' + why.join(" + ") + (lastRes ? ' — <em>' + esc(lastRes) + '</em>' : '') + '</div>';
      });
      if (unsettled.length > 8) html += '<div style="font-size:11px;color:var(--text-dim);">… et ' + (unsettled.length - 8) + ' autre(s)</div>';
      html += '<button class="btn-primary" style="width:100%;margin-top:8px;" data-action="admin-payout-catch-up"><i class="fa-solid fa-coins"></i> Verser maintenant</button>';
    } else {
      html += '<div style="font-size:12px;">✅ Aucun versement en attente.</div>';
    }
  }
  html += '</div>';
  html += '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;margin-bottom:10px;border-bottom:1px solid var(--border-color);">';
  html += '<div style="font-size:12.5px;"><strong>Capture des erreurs</strong><br><span style="font-size:10.5px;color:var(--text-dim);">À désactiver une fois le problème réglé — sinon ça continue à occuper de la place pour rien.</span></div>';
  html += '<div class="toggle-switch ' + (state.debugLoggingEnabled ? 'active' : '') + '" data-action="toggle-debug-logging"><div class="toggle-knob"></div></div>';
  html += '</div>';

  if (state.adminIsOwner) {
    html += '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;margin-bottom:10px;border-bottom:1px solid var(--border-color);">';
    html += '<div style="font-size:12.5px;"><strong>Diagnostic avancé (tous les comptes)</strong><br><span style="font-size:10.5px;color:var(--text-dim);">Va chercher la vérité directement sur le serveur — pas seulement ce que TON téléphone a en cache. À désactiver une fois le problème réglé.</span></div>';
    html += '<div class="toggle-switch ' + (state.debugToolsEnabled ? 'active' : '') + '" data-action="toggle-debug-tools"><div class="toggle-knob"></div></div>';
    html += '</div>';

    if (state.debugToolsEnabled) {
      html += '<div style="background:var(--bg-body);border-radius:10px;padding:12px;margin-bottom:14px;">';
      html += '<div style="font-size:12px;font-weight:700;margin-bottom:6px;">🔎 Chercher une commande (par son code, ex: 4V9E0)</div>';
      html += '<div style="display:flex;gap:8px;margin-bottom:10px;">';
      html += '<input class="input" id="debug-order-input" placeholder="Code de commande" value="' + esc(state.debugOrderQuery || "") + '" data-bind="debugOrderQuery" data-enter-action="debug-search-order" />';
      html += '<button class="btn-primary" style="flex:0;padding:0 16px;" data-action="debug-search-order"><i class="fa-solid fa-search"></i></button>';
      html += '<button class="btn-secondary" style="flex:0;padding:0 16px;" data-action="debug-search-order-local" title="Vérifier directement dans les données déjà sur ce téléphone, sans passer par le serveur"><i class="fa-solid fa-mobile-screen"></i></button>';
      html += '</div>';
      html += '<div style="font-size:12px;font-weight:700;margin-bottom:6px;">🔎 Chercher un compte (nom, boutique ou téléphone)</div>';
      html += '<div style="display:flex;gap:8px;">';
      html += '<input class="input" id="debug-account-input" placeholder="Nom, boutique ou téléphone" value="' + esc(state.debugAccountQuery || "") + '" data-bind="debugAccountQuery" data-enter-action="debug-search-account" />';
      html += '<button class="btn-primary" style="flex:0;padding:0 16px;" data-action="debug-search-account"><i class="fa-solid fa-search"></i></button>';
      html += '</div>';
      if (state.debugQueryResult) {
        html += '<div style="margin-top:14px;">';
        html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">';
        html += '<strong style="font-size:12px;">Résultat (' + state.debugQueryResult.count + ')</strong>';
        html += '<button class="link-btn" style="font-size:11px;" data-action="debug-copy-result"><i class="fa-solid fa-copy"></i> Copier</button>';
        html += '</div>';
        html += '<pre style="background:#0d0d14;color:#7fdb7f;font-size:10px;padding:10px;border-radius:8px;overflow-x:auto;white-space:pre-wrap;word-break:break-all;max-height:400px;overflow-y:auto;">' + esc(JSON.stringify(state.debugQueryResult.results, null, 2)) + '</pre>';
        html += '</div>';
      }
      html += '</div>';
    }
  }
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:12px;">Cette page capte automatiquement les erreurs de l\'app. Reproduis le problème (ex : passer une commande), reviens ici, puis appuie sur "Copier" et colle le résultat dans la conversation.</div>';
  html += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">';
  html += '<button class="btn-primary" style="flex:1;" data-action="copy-debug-log"><i class="fa-solid fa-copy"></i> Copier tout</button>';
  html += '<button class="btn-secondary" style="flex:0;" data-action="clear-debug-log"><i class="fa-solid fa-trash"></i> Vider</button>';
  html += '</div>';
  html += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">';
  html += '<button class="btn-secondary" style="flex:1;" data-action="test-my-session"><i class="fa-solid fa-key"></i> Tester ma session</button>';
  html += '<button class="btn-secondary" style="flex:1;" data-action="test-app-state"><i class="fa-solid fa-info-circle"></i> Voir l\'état de l\'app</button>';
  html += '</div>';
  html += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">';
  html += '<button class="btn-primary" style="flex:1;background:#e08a00;" data-action="force-full-resync"><i class="fa-solid fa-rotate"></i> Forcer une resynchronisation complète</button>';
  html += '</div>';

  var logs = state.debugLog || [];
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:8px;">' + logs.length + ' entrée(s)' + (logs.length >= 200 ? ' (limite atteinte, les plus anciennes sont retirées)' : '') + '</div>';
  if (logs.length === 0) {
    html += '<div class="empty-state"><i class="fa-solid fa-check"></i><div class="title">Aucune erreur capturée pour l\'instant</div></div>';
  } else {
    for (var i = 0; i < logs.length; i++) {
      var entry = logs[i];
      var color = entry.type === "error" ? "var(--danger)" : entry.type === "promise" ? "#e08a00" : "var(--text-dim)";
      html += '<div style="border-left:3px solid ' + color + ';padding:8px 10px;margin-bottom:8px;background:var(--bg-body);border-radius:6px;">';
      html += '<div style="font-size:10px;color:var(--text-dim);margin-bottom:2px;">' + fmtDateTime(entry.at) + ' · ' + esc(entry.type) + '</div>';
      html += '<div style="font-size:12px;font-weight:600;word-break:break-word;">' + esc(entry.message) + '</div>';
      if (entry.detail) html += '<div style="font-size:10.5px;color:var(--text-dim);margin-top:4px;white-space:pre-wrap;word-break:break-word;">' + esc(entry.detail) + '</div>';
      html += '</div>';
    }
  }
  html += '</div>';
  return html;
};
__lzPro.renderAdminFilature = function renderAdminFilature() {
  var watchlist = getFilatureWatchlist();
  // Un admin national voit seulement les comptes DE SON PAYS, même s'il a
  // techniquement accès à l'onglet — jamais le reste du monde. Seul
  // l'admin global (Groupe 1) voit tout.
  if (state.adminCountryScope) {
    watchlist = watchlist.filter(function(p) {
      var wa = findAccountByPhone(p);
      return wa && wa.country === state.adminCountryScope;
    });
  }
  var html = '<div class="glass-card" style="padding:14px;margin-bottom:16px;">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:6px;"><i class="fa-solid fa-user-secret"></i> Comptes surveillés</div>';
  html += '<div style="font-size:11px;color:var(--text-dim);margin-bottom:12px;">Aucun suivi détaillé n\'est jamais actif par défaut — uniquement pour les numéros ajoutés ici. Retirer un numéro arrête le suivi immédiatement (l\'historique déjà enregistré reste consultable).</div>';
  html += '<div style="display:flex;gap:8px;">';
  html += '<input class="input" id="filature-add-phone" placeholder="Numéro à surveiller (ex : 70 00 00 00)" data-format="phone" style="flex:1;" />';
  html += '<button class="btn-primary" style="flex:0;padding:0 16px;" data-action="add-filature-watch"><i class="fa-solid fa-plus"></i></button>';
  html += '</div>';
  html += '</div>';

  if (watchlist.length === 0) {
    html += '<div class="empty-state"><i class="fa-solid fa-user-secret"></i><div class="title">Aucun compte surveillé</div></div>';
    return html;
  }

  var filatureSearch = (state.adminFilatureSearch || "").toLowerCase().trim();
  var filteredWatchlist = watchlist;
  if (filatureSearch) {
    filteredWatchlist = watchlist.filter(function(p) {
      var wa2 = findAccountByPhone(p);
      return p.toLowerCase().indexOf(filatureSearch) !== -1 ||
        (wa2 && ((wa2.name || "").toLowerCase().indexOf(filatureSearch) !== -1 || (wa2.shopName || "").toLowerCase().indexOf(filatureSearch) !== -1));
    });
  }
  if (watchlist.length > 5) html += '<input class="input" style="margin-bottom:12px;" placeholder="Rechercher un compte surveillé…" value="' + esc(state.adminFilatureSearch || "") + '" data-action-input="admin-filature-search" />';

  for (var i = 0; i < filteredWatchlist.length; i++) {
    var wPhone = filteredWatchlist[i];
    var wAcc = findAccountByPhone(wPhone);
    var wLog = getFilatureLog(wPhone);
    var isOpenLog = state.adminFilatureOpenPhone === normalizeWalletPhone(wPhone);
    html += '<div class="card-row" style="flex-direction:column;align-items:stretch;margin-bottom:8px;">';
    html += '<div style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;" data-action="toggle-admin-filature-log" data-value="' + esc(wPhone) + '">';
    html += '<div><div style="font-weight:700;font-size:13px;">' + esc(wAcc ? (wAcc.shopName || wAcc.name) : wPhone) + '</div><div style="font-size:11px;color:var(--text-dim);">' + esc(wPhone) + ' · ' + wLog.events.length + ' événement(s)</div></div>';
    html += '<div style="display:flex;align-items:center;gap:10px;"><button class="link-btn" style="color:var(--danger);font-size:11px;" data-action="remove-filature-watch" data-value="' + esc(wPhone) + '"><i class="fa-solid fa-trash"></i></button><i class="fa-solid ' + (isOpenLog ? 'fa-chevron-up' : 'fa-chevron-down') + '" style="color:var(--text-dim);font-size:11px;"></i></div>';
    html += '</div>';
    if (isOpenLog) {
      html += '<div style="margin-top:10px;border-top:1px solid var(--border-color);padding-top:10px;max-height:400px;overflow-y:auto;">';
      var typeLabels = { navigation: "📍 Navigation", produit_consulte: "👁️ Produit consulté", temps_passe: "⏱️ Temps passé", recherche: "🔍 Recherche", clic: "👆 Action", gain: "💰 Gain", depense: "💸 Dépense" };
      var sortedEvents = wLog.events.slice().reverse();
      if (sortedEvents.length === 0) {
        html += '<div style="font-size:11.5px;color:var(--text-dim);">Aucun événement enregistré pour l\'instant.</div>';
      }
      for (var e = 0; e < sortedEvents.length; e++) {
        var ev = sortedEvents[e];
        html += '<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px dashed var(--border-color);font-size:11.5px;">';
        html += '<div><span style="font-weight:700;">' + (typeLabels[ev.type] || ev.type) + '</span> — ' + esc(ev.detail) + (ev.accountName ? ' <span style="color:var(--text-dim);">(' + esc(ev.accountName) + ')</span>' : '') + '</div>';
        html += '<div style="color:var(--text-dim);white-space:nowrap;margin-left:8px;">' + fmtDateTime(ev.at) + '</div>';
        html += '</div>';
      }
      html += '</div>';
    }
    html += '</div>';
  }
  return html;
};
__lzPro.renderAdminWallets = function renderAdminWallets() {
  // Demandes Diaspora en attente — chargées une seule fois par ouverture
  // de l'écran (pas de téléchargement en bloc, juste cette liste précise).
  if (state.adminDiasporaRequests === null && !state._diasporaFetchInFlight) {
    state._diasporaFetchInFlight = true;
    callWalletOperation({ operation: "admin_list_diaspora_requests" }).then(function(res) {
      state._diasporaFetchInFlight = false;
      state.adminDiasporaRequests = res.success ? (res.requests || []) : [];
      render();
    });
  }
  var diasporaHtml = '';
  if (state.adminDiasporaRequests && state.adminDiasporaRequests.length > 0) {
    diasporaHtml += '<div class="section-title" style="font-size:14px;margin-bottom:10px;"><i class="fa-solid fa-earth-africa"></i> Demandes Diaspora en attente (' + state.adminDiasporaRequests.length + ')</div>';
    for (var di = 0; di < state.adminDiasporaRequests.length; di++) {
      var dreq = state.adminDiasporaRequests[di];
      diasporaHtml += '<div class="card-row" style="margin-bottom:8px;">';
      diasporaHtml += '<div style="flex:1;"><div style="font-weight:700;font-size:13px;">' + esc(dreq.accountName) + ' (' + esc(dreq.accountPhone) + ')</div><div style="font-size:11px;color:var(--text-dim);">De : ' + esc(dreq.senderName || "?") + (dreq.message ? ' — "' + esc(dreq.message) + '"' : '') + '</div></div>';
      diasporaHtml += '<div style="font-weight:800;font-size:13px;margin-right:8px;">' + money(dreq.amount) + '</div>';
      diasporaHtml += '<button class="btn-secondary" style="padding:6px 10px;margin-right:6px;" data-action="admin-approve-diaspora" data-value="' + esc(dreq.id) + '"><i class="fa-solid fa-check"></i></button>';
      diasporaHtml += '<button class="link-btn" style="color:var(--danger);" data-action="admin-reject-diaspora" data-value="' + esc(dreq.id) + '"><i class="fa-solid fa-xmark"></i></button>';
      diasporaHtml += '</div>';
    }
  }

  var query = (state.adminWalletSearch || "").toLowerCase().trim();
  var html = diasporaHtml + '<div class="glass-card" style="padding:12px;margin-bottom:14px;">';
  html += '<div style="display:flex;gap:8px;">';
  html += '<div style="position:relative;flex:1;"><i class="fa-solid fa-magnifying-glass" style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--text-dim);font-size:13px;"></i>';
  html += '<input class="input" id="admin-wallet-search-input" style="padding-left:34px;" placeholder="Rechercher un compte, un numéro..." value="' + esc(state.adminWalletSearch || "") + '" data-bind="adminWalletSearch" data-enter-action="submit-admin-wallet-search" />';
  html += '</div>';
  html += '<button class="btn-primary" style="flex:0;padding:0 16px;" data-action="submit-admin-wallet-search"><i class="fa-solid fa-magnifying-glass"></i></button>';
  html += '</div></div>';

  // Recherche CIBLÉE côté serveur (voir adminSearchWallets) — jamais un
  // téléchargement de tout le monde comme avant. Les résultats déjà
  // reçus sont mis en cache dans state.adminWalletSearchResults.
  var rows = state.adminWalletSearchResults || [];
  if (!query) {
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:10px;">Tapez un nom ou un numéro pour rechercher un portefeuille.</div>';
  } else if (state.adminWalletSearchLoading) {
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:10px;">Recherche en cours…</div>';
  } else {
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:10px;">' + rows.length + ' résultat(s)</div>';
    if (rows.length === 0) {
      html += '<div class="empty-state"><i class="fa-solid fa-wallet"></i><div class="title">Aucun résultat</div></div>';
    }
  }

  for (var r = 0; r < rows.length; r++) {
    var row = rows[r];
    var isOpen = state.adminWalletOpenId === row.accountId;
    html += '<div class="card-row" style="flex-direction:column;align-items:stretch;margin-bottom:8px;">';
    html += '<div style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;" data-action="toggle-admin-wallet" data-value="' + esc(row.accountId) + '">';
    html += '<div><div style="font-weight:700;font-size:13px;">' + esc(row.name || "") + '</div><div style="font-size:11px;color:var(--text-dim);">' + esc(row.phone || "") + '</div></div>';
    html += '<div style="display:flex;align-items:center;gap:8px;"><div style="font-weight:800;font-size:14px;color:var(--accent);">' + money(row.balance) + '</div><i class="fa-solid ' + (isOpen ? 'fa-chevron-up' : 'fa-chevron-down') + '" style="color:var(--text-dim);font-size:11px;"></i></div>';
    html += '</div>';
    if (isOpen) {
      html += '<div style="margin-top:10px;border-top:1px solid var(--border-color);padding-top:10px;">';
      html += '<div style="display:flex;gap:8px;margin-bottom:10px;">';
      html += '<input class="input" style="flex:1;" type="number" placeholder="Montant" id="admin-wallet-adjust-' + esc(row.accountId) + '" />';
      html += '<button class="btn-secondary" style="flex:0;padding:10px 12px;" data-action="admin-wallet-credit" data-value="' + esc(row.accountId) + '"><i class="fa-solid fa-plus"></i></button>';
      html += '<button class="btn-secondary" style="flex:0;padding:10px 12px;color:var(--danger);" data-action="admin-wallet-debit" data-value="' + esc(row.accountId) + '"><i class="fa-solid fa-minus"></i></button>';
      html += '</div>';
      var detail = state.adminWalletDetail && state.adminWalletDetail.accountId === row.accountId ? state.adminWalletDetail : null;
      if (!detail) {
        html += '<div style="font-size:11.5px;color:var(--text-dim);">Chargement du détail…</div>';
      } else {
        var txns = (detail.wallet.transactions || []).slice().reverse();
        if (txns.length === 0) {
          html += '<div style="font-size:11.5px;color:var(--text-dim);">Aucun mouvement.</div>';
        } else {
          for (var t = 0; t < txns.length; t++) {
            var tx = txns[t];
            html += '<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-bottom:1px dashed var(--border-color);font-size:11.5px;">';
            html += '<div><div style="font-weight:700;">' + esc(walletReasonLabel(tx)) + '</div><div style="color:var(--text-dim);">' + fmtDateTime(tx.createdAt) + (tx.message ? ' — "' + esc(tx.message) + '"' : '') + '</div></div>';
            html += '<div style="display:flex;align-items:center;gap:8px;"><span style="font-weight:800;color:' + (tx.type === "credit" ? 'var(--success)' : 'var(--danger)') + ';">' + (tx.type === "credit" ? '+' : '−') + money(tx.amount) + '</span>';
            html += '<button class="link-btn" style="color:var(--danger);padding:2px;" data-action="admin-wallet-delete-txn" data-value="' + esc(row.accountId) + '" data-txn="' + esc(tx.id) + '"><i class="fa-solid fa-trash"></i></button></div>';
            html += '</div>';
          }
        }
      }
      html += '</div>';
    }
    html += '</div>';
  }

  // ---- Cagnottes — consultables et supprimables ici aussi ----
  html += '<div class="section-title" style="font-size:14px;margin:20px 0 10px;"><i class="fa-solid fa-hand-holding-heart"></i> Cagnottes (' + state.cagnottes.length + ')</div>';
  if (state.cagnottes.length === 0) {
    html += '<div style="font-size:11.5px;color:var(--text-dim);">Aucune cagnotte pour l\'instant.</div>';
  } else {
    var cagnottesSorted = state.cagnottes.filter(inAdminScope).sort(function(a, b) { return b.createdAt - a.createdAt; });
    for (var ci = 0; ci < cagnottesSorted.length; ci++) {
      var cg = cagnottesSorted[ci];
      html += '<div class="card-row" style="margin-bottom:8px;">';
      html += '<div style="flex:1;"><div style="font-weight:700;font-size:13px;">' + esc(cg.title) + (cg.status === "closed" ? ' <span style="font-size:10.5px;color:var(--text-dim);">(clôturée)</span>' : '') + '</div><div style="font-size:11px;color:var(--text-dim);">Par ' + esc(cg.creatorName) + ' · ' + cg.contributions.length + ' cotisation(s)</div></div>';
      html += '<div style="font-weight:800;font-size:13px;margin-right:8px;">' + money(cg.balance) + '</div>';
      html += '<button class="link-btn" style="color:var(--danger);" data-action="admin-delete-cagnotte" data-value="' + esc(cg.id) + '"><i class="fa-solid fa-trash"></i></button>';
      html += '</div>';
    }
  }
  return html;
};
__lzPro.renderAdminLivreurs = function renderAdminLivreurs() {
  var allLivreurs = state.accounts.filter(function(a) { return a.role === "livreur" || a.livreurApplicationStatus === "approved"; });
  if (allLivreurs.length === 0) {
    return '<div class="empty-state"><i class="fa-solid fa-truck-fast"></i><div class="title">' + t("ad_no_livreur") + '</div></div>';
  }
  var livSearch = (state.adminLivreursSearch || "").toLowerCase().trim();
  var livreurs = allLivreurs;
  if (livSearch) {
    livreurs = allLivreurs.filter(function(a) { return (a.name || "").toLowerCase().indexOf(livSearch) !== -1 || (a.phone || "").indexOf(livSearch) !== -1; });
  }
  var livCollapsed = !!state.collapsedAdminSections.livreursList;
  var html = '';
  var grandTotalEarnings = 0;
  var grandTotalDeliveries = 0;
  // Les totaux globaux portent toujours sur TOUS les livreurs, même
  // repliés ou filtrés par la recherche — seule la liste détaillée
  // ci-dessous change avec ces deux réglages.
  for (var gi = 0; gi < allLivreurs.length; gi++) {
    var gLiv = allLivreurs[gi];
    var gLivOrders = state.orders.filter(function(o) { return o.livreurId === gLiv.id && o.status === "Livrée"; });
    var gLivParcels = state.externalParcels.filter(function(p) { return p.livreurId === gLiv.id && p.status === "Livré"; });
    grandTotalDeliveries += gLivOrders.length + gLivParcels.length;
    for (var gj = 0; gj < gLivOrders.length; gj++) grandTotalEarnings += gLivOrders[gj].deliveryFee || 0;
    for (var gk = 0; gk < gLivParcels.length; gk++) grandTotalEarnings += gLivParcels[gk].deliveryFee || 0;
  }
  if (allLivreurs.length > 5) html += '<div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;"><input class="input" placeholder="' + t("ad_search_livreur") + '" value="' + esc(state.adminLivreursSearch || "") + '" data-action-input="admin-livreurs-search" style="flex:1;" /><button class="link-btn" style="flex:0;padding:8px;" data-action="toggle-admin-section" data-value="livreursList"><i class="fa-solid ' + (livCollapsed ? 'fa-chevron-down' : 'fa-chevron-up') + '"></i></button></div>';
  for (var i = 0; i < livreurs.length && !livCollapsed; i++) {
    var liv = livreurs[i];
    var livOrders = state.orders.filter(function(o) { return o.livreurId === liv.id && o.status === "Livrée"; });
    var livParcels = state.externalParcels.filter(function(p) { return p.livreurId === liv.id && p.status === "Livré"; });
    var earnings = 0;
    for (var j = 0; j < livOrders.length; j++) earnings += livOrders[j].deliveryFee || 0;
    for (var k = 0; k < livParcels.length; k++) earnings += livParcels[k].deliveryFee || 0;

    html += '<div class="card-row" style="flex-direction:column;align-items:stretch;cursor:pointer;" data-action="open-admin-livreur-detail" data-value="' + liv.id + '">';
    html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">';
    html += '<div style="font-weight:800;font-size:14px;"><i class="fa-solid fa-truck-fast"></i> ' + esc(liv.name) + (liv.banned ? ' 🚫' : '') + ' <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:10px;color:var(--text-dim);"></i></div>';
    html += '<span style="font-size:11px;color:var(--text-dim)">' + esc(liv.phone || '') + '</span>';
    html += '</div>';
    html += '<div style="display:flex;justify-content:space-between;font-size:13px;padding:3px 0"><span>' + t("ad_deliveries_done") + '</span><span>' + (livOrders.length + livParcels.length) + '</span></div>';
    html += '<div style="display:flex;justify-content:space-between;font-size:13px;padding:3px 0;color:var(--accent)"><span>' + t("ad_cumulated_earnings") + '</span><span style="font-weight:800">' + money(earnings) + '</span></div>';
    html += '</div>';
  }
  html = '<div class="stats-row"><div class="stat-card"><div class="stat-value">' + allLivreurs.length + '</div><div class="stat-label">' + t("ad_livreurs_stat") + '</div></div>' +
    '<div class="stat-card"><div class="stat-value">' + grandTotalDeliveries + '</div><div class="stat-label">' + t("ad_deliveries_stat") + '</div></div>' +
    '<div class="stat-card"><div class="stat-value" style="color:var(--accent)">' + money(grandTotalEarnings) + '</div><div class="stat-label">' + t("ad_cumulated_earnings") + '</div></div></div>' + html;
  return html;
};
__lzPro.renderAdminPointsVente = function renderAdminPointsVente() {
  var allShops = relaisShopsList();
  var html = '';
  if (allShops.length === 0) {
    return '<div class="empty-state"><i class="fa-solid fa-shop-slash"></i><div class="title">' + t("ad_no_pv") + '</div></div>';
  }

  var grandTotalDue = 0;
  for (var gi = 0; gi < allShops.length; gi++) {
    var gShopOrders = state.orders.filter(function(o) { return o.deliveryMode === "relais" && o.relaisShopId === allShops[gi].id && o.status === "Livrée"; });
    for (var gj = 0; gj < gShopOrders.length; gj++) {
      if (!gShopOrders[gj].commissionSettled) grandTotalDue += gShopOrders[gj].commissionAmount || 0;
    }
  }

  var pvSearch = (state.adminPointsVenteSearch || "").toLowerCase().trim();
  var shops = allShops;
  if (pvSearch) {
    shops = allShops.filter(function(s) { return ((s.shopName || s.name || "").toLowerCase().indexOf(pvSearch) !== -1) || (s.phone || "").indexOf(pvSearch) !== -1; });
  }
  var pvCollapsed = !!state.collapsedAdminSections.pointsVenteList;
  if (allShops.length > 5) html += '<div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;"><input class="input" placeholder="' + t("ad_search_pv") + '" value="' + esc(state.adminPointsVenteSearch || "") + '" data-action-input="admin-pointsvente-search" style="flex:1;" /><button class="link-btn" style="flex:0;padding:8px;" data-action="toggle-admin-section" data-value="pointsVenteList"><i class="fa-solid ' + (pvCollapsed ? 'fa-chevron-down' : 'fa-chevron-up') + '"></i></button></div>';
  for (var i = 0; i < shops.length && !pvCollapsed; i++) {
    var shop = shops[i];
    var shopOrders = state.orders.filter(function(o) { return o.deliveryMode === "relais" && o.relaisShopId === shop.id && o.status === "Livrée"; });
    var encaisse = 0, due = 0, reglee = 0, unsettledCount = 0;
    for (var j = 0; j < shopOrders.length; j++) {
      encaisse += shopOrders[j].total;
      if (shopOrders[j].commissionSettled) reglee += shopOrders[j].commissionAmount || 0;
      else { due += shopOrders[j].commissionAmount || 0; unsettledCount++; }
    }

    html += '<div class="card-row" style="flex-direction:column;align-items:stretch">';
    html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">';
    html += '<div style="font-weight:800;font-size:14px;cursor:pointer;" data-action="open-admin-relais-detail" data-value="' + shop.id + '"><i class="fa-solid fa-shop"></i> ' + esc(shop.shopName || shop.name) + ' <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:10px;color:var(--text-dim);"></i></div>';
    html += '<span style="font-size:11px;color:var(--text-dim)">' + esc(shop.phone) + '</span>';
    html += '</div>';
    html += '<div style="display:flex;justify-content:space-between;font-size:13px;padding:3px 0"><span>' + t("ad_delivered_orders_stat") + '</span><span>' + shopOrders.length + '</span></div>';
    html += '<div style="display:flex;justify-content:space-between;font-size:13px;padding:3px 0"><span>' + t("ad_collected_by_shop") + '</span><span style="font-weight:700">' + money(encaisse) + '</span></div>';
    html += '<div style="display:flex;justify-content:space-between;font-size:13px;padding:3px 0;color:var(--accent)"><span>' + t("ad_commission_due") + '</span><span style="font-weight:800">' + money(due) + '</span></div>';
    html += '<div style="display:flex;justify-content:space-between;font-size:12px;padding:3px 0;color:var(--text-dim)"><span>' + t("ad_commission_settled") + '</span><span>' + money(reglee) + '</span></div>';
    if (unsettledCount > 0) {
      html += '<button class="btn-secondary" style="margin-top:10px" data-action="settle-relais-commission" data-value="' + shop.id + '"><i class="fa-solid fa-check-double"></i> ' + t("ad_mark_settled") + unsettledCount + ' ' + t("ad_order_word") + (unsettledCount > 1 ? t("ad_orders_word_plural") : '') + ')</button>';
    } else {
      html += '<div style="font-size:11px;color:var(--success);margin-top:8px"><i class="fa-solid fa-circle-check"></i> ' + t("ad_all_settled") + '</div>';
    }
    html += '</div>';
  }

  html = '<div class="stats-row"><div class="stat-card"><div class="stat-value">' + allShops.length + '</div><div class="stat-label">' + t("ad_pv_stat") + '</div></div>' +
    '<div class="stat-card"><div class="stat-value" style="color:var(--accent)">' + money(grandTotalDue) + '</div><div class="stat-label">' + t("ad_total_commission_due") + '</div></div></div>' + html;

  return html;
};
__lzPro.renderAdminModeration = function renderAdminModeration() {
  var pending = (state.products || []).filter(function(p) { return p.moderationStatus === "pending" && inAdminScope(p); });
  var rejected = (state.products || []).filter(function(p) { return p.moderationStatus === "rejected" && inAdminScope(p); });
  var html = '';
  // ---- Traduction des articles (anglais + hindi) ----
  var trTodo = (state.products || []).filter(function(p) { return productTranslationNeeds(p).length > 0; }).length;
  var trTotal = (state.products || []).length;
  html += '<div class="glass-card" style="padding:14px;margin-bottom:14px;">';
  html += '<div style="font-weight:800;font-size:13.5px;margin-bottom:6px;"><i class="fa-solid fa-language"></i> Traduction des articles</div>';
  html += '<div style="font-size:12px;margin-bottom:10px;">' + (trTotal - trTodo) + ' / ' + trTotal + ' article(s) traduits en anglais et en hindi' + (trTodo ? ' — <strong>' + trTodo + ' à traduire</strong>' : ' ✅') + '</div>';
  var tb = state.trBatch;
  if (tb && tb.running) {
    var pct = tb.total ? Math.round(100 * tb.done / tb.total) : 0;
    html += '<div style="height:8px;border-radius:99px;background:var(--bg-body);overflow:hidden;margin-bottom:6px;"><div style="height:100%;width:' + pct + '%;background:var(--accent);"></div></div>';
    html += '<div style="font-size:11px;color:var(--text-dim);">Traduction en cours… ' + tb.done + ' / ' + tb.total + ' — gardez cette page ouverte.</div>';
  } else {
    if (tb && tb.msg) html += '<div style="font-size:11.5px;margin-bottom:8px;">' + esc(tb.msg) + '</div>';
    if (trTodo) html += '<button class="btn-primary" style="width:100%;" data-action="admin-translate-products"><i class="fa-solid fa-language"></i> Traduire les ' + trTodo + ' article(s) manquant(s)</button>';
  }
  html += '</div>';
  html += renderAdminCollapsibleList("moderationPending", '<i class="fa-solid fa-hourglass-half"></i> En attente de validation', pending, function(p) {
    var card = '<div class="glass-card" style="padding:12px;margin-bottom:10px;">';
    card += '<div style="display:flex;gap:10px;">';
    card += (p.images && p.images[0]) ? '<img loading="lazy" ' + snsThumbSrc(p.images[0]) + ' style="width:64px;height:64px;border-radius:10px;object-fit:cover;flex-shrink:0;" />' : '<div class="emoji-thumb" style="width:64px;height:64px;font-size:24px;">' + (p.emoji || '📦') + '</div>';
    card += '<div style="flex:1;min-width:0;">';
    card += '<div style="font-weight:700;font-size:13px;">' + esc(p.name) + '</div>';
    card += '<div style="font-size:11px;color:var(--text-dim);">' + esc(p.shopName || '') + ' · ' + money(p.price) + '</div>';
    card += '<div style="font-size:11px;color:#c77700;margin-top:4px;"><i class="fa-solid fa-circle-info"></i> ' + esc(p.moderationReason || 'Raison non précisée') + '</div>';
    card += '</div></div>';
    if (Array.isArray(p.reportReasons) && p.reportReasons.length) {
      card += '<div style="font-size:10.5px;color:var(--text-dim);margin-top:8px;">Motifs : ' + p.reportReasons.map(function(r) { return esc(r.reason); }).join(' · ') + '</div>';
    }
    if (p.description) card += '<div style="font-size:11px;margin-top:6px;">' + esc(p.description.slice(0, 160)) + (p.description.length > 160 ? '…' : '') + '</div>';
    card += '<div style="display:flex;gap:8px;margin-top:10px;">';
    card += '<button class="btn-primary" style="flex:1;padding:9px;font-size:12px;" data-action="moderation-approve" data-value="' + p.id + '"><i class="fa-solid fa-check"></i> Approuver</button>';
    card += '<button class="btn-secondary" style="flex:1;padding:9px;font-size:12px;color:var(--danger);border-color:var(--danger);" data-action="moderation-reject" data-value="' + p.id + '"><i class="fa-solid fa-ban"></i> Refuser</button>';
    card += '</div>';
    card += '</div>';
    return card;
  }, {
    emptyText: "Aucun article en attente. 👍",
    searchPlaceholder: "Rechercher par article ou boutique...",
    searchFn: function(p, q) { return (p.name || "").toLowerCase().indexOf(q) !== -1 || (p.shopName || "").toLowerCase().indexOf(q) !== -1; }
  });
  html += renderAdminCollapsibleList("moderationRejected", '<i class="fa-solid fa-ban"></i> Articles refusés', rejected, function(p) {
    var row = '<div class="card-row">';
    row += '<div style="flex:1;min-width:0;"><div style="font-weight:700;font-size:12.5px;">' + esc(p.name) + '</div><div style="font-size:10.5px;color:var(--text-dim);">' + esc(p.shopName || '') + '</div></div>';
    row += '<button class="link-btn" style="font-size:11px;" data-action="moderation-approve" data-value="' + p.id + '">Rétablir</button>';
    row += '<button class="link-btn" style="color:var(--danger);margin-left:8px;" data-action="admin-delete-product" data-value="' + p.id + '"><i class="fa-solid fa-trash"></i></button>';
    row += '</div>';
    return row;
  }, { emptyText: "Aucun article refusé." });
  return html;
};
__lzPro.renderAdminTarifs = function renderAdminTarifs() {
  var cfg = getDeliveryFeesConfig();
  var rate = getRelaisCommissionRate();
  var baseCfg = getDeliveryBaseConfig();
  var html = '<div class="glass-card" style="padding:14px;margin-bottom:16px">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:10px;"><i class="fa-solid fa-route"></i> Livraison Express — au kilomètre réel</div>';
  html += '<label class="field-label" style="margin-top:0;">Nom du point de référence</label>';
  html += '<input class="input" id="delivery-base-label" value="' + esc(baseCfg.label) + '" />';
  html += '<label class="field-label">Position du point de référence</label>';
  html += '<button type="button" class="btn-secondary" data-action="capture-delivery-base-gps"><i class="fa-solid fa-location-crosshairs"></i> Localiser depuis ici</button>';
  html += renderGpsPasteField("deliveryBaseDraft.lat", "deliveryBaseDraft.lng");
  html += '<div style="font-size:11px;color:var(--text-dim);margin-top:6px;">📍 Position actuelle : ' + baseCfg.lat.toFixed(5) + ', ' + baseCfg.lng.toFixed(5) + '</div>';
  html += '<div style="display:flex;gap:10px;margin-top:10px;">';
  html += '<div style="flex:1;"><label class="field-label">Tarif / km (FCFA)</label><input class="input" id="delivery-base-perkm" type="number" value="' + baseCfg.perKm + '" /></div>';
  html += '<div style="flex:1;"><label class="field-label">Minimum (FCFA)</label><input class="input" id="delivery-base-min" type="number" value="' + baseCfg.minimum + '" /></div>';
  html += '</div>';
  html += '<button class="btn-primary" style="margin-top:12px;" data-action="save-delivery-base-config">Enregistrer</button>';
  html += '</div>';

  html += '<div class="glass-card" style="padding:14px;margin-bottom:16px">';
  html += '<label class="field-label">Commission Point de Retrait (% de la livraison)</label>';
  html += '<div style="display:flex;gap:8px;align-items:center">';
  html += '<input class="input" id="relais-commission-input" type="number" step="0.5" value="' + (rate * 100) + '" style="max-width:120px" />';
  html += '<span>%</span>';
  html += '<button class="btn-secondary" style="width:auto;padding:0 16px" data-action="save-relais-commission"><i class="fa-solid fa-floppy-disk"></i> Enregistrer</button>';
  html += '</div></div>';

  var cities = Object.keys(cfg);
  for (var i = 0; i < cities.length; i++) {
    var city = cities[i];
    html += '<div class="section-title" style="font-size:15px;margin-top:16px">' + esc(city) + '</div>';
    var zones = Object.keys(cfg[city]);
    for (var j = 0; j < zones.length; j++) {
      var zone = zones[j];
      var z = cfg[city][zone];
      html += '<div class="card-row" style="align-items:center;">';
      html += '<div style="flex:1;font-weight:700;font-size:13px">' + esc(zone) + '</div>';
      html += '<div style="display:flex;flex-direction:column;gap:2px;margin-right:8px;">';
      html += '<label style="font-size:9.5px;color:var(--text-dim);">Express</label>';
      html += '<input class="input" style="width:90px;padding:6px 8px;" type="number" id="fee-express-' + city + '-' + zone + '" value="' + z.express + '" />';
      html += '</div>';
      html += '<div style="display:flex;flex-direction:column;gap:2px;">';
      html += '<label style="font-size:9.5px;color:var(--text-dim);">Relais</label>';
      html += '<input class="input" style="width:90px;padding:6px 8px;" type="number" id="fee-relais-' + city + '-' + zone + '" value="' + z.relais + '" />';
      html += '</div>';
      html += '</div>';
    }
  }
  html += '<button class="btn-primary" style="margin-top:16px" data-action="save-delivery-fees"><i class="fa-solid fa-floppy-disk"></i> Enregistrer tous les tarifs</button>';

  // ---- Livraison inter-villes (envoi par car, hors Bamako) ----
  var icCfg = getIntercityDeliveryConfig();
  html += '<div class="glass-card" style="padding:14px;margin-top:20px;margin-bottom:16px">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:4px;"><i class="fa-solid fa-bus"></i> Livraison inter-villes (envoi par car)</div>';
  html += '<div style="font-size:11px;color:var(--text-dim);margin-bottom:12px;">Pour les villes hors Bamako — l\'acheteur récupère son colis à la gare routière. Un prix de base par ville, plus une majoration si la commande contient plusieurs articles (colis plus gros à envoyer). Laisse vide tant que tu n\'as pas le vrai tarif du car pour cette ville — aucun prix n\'est deviné.</div>';
  var icCities = intercityDeliveryCities();
  for (var ici = 0; ici < icCities.length; ici++) {
    var icCity = icCities[ici];
    var icVal = icCfg[icCity] || { basePrice: null, extraItemFee: null };
    html += '<div style="border-top:1px solid var(--border-color);padding-top:10px;margin-top:10px;">';
    html += '<div style="font-weight:700;font-size:13px;margin-bottom:6px;">' + esc(icCity) + '</div>';
    html += '<div style="display:flex;gap:10px;">';
    html += '<div style="flex:1;"><label class="field-label" style="margin-top:0;font-size:10.5px;">Prix de base (FCFA)</label><input class="input" type="number" placeholder="Non configuré" id="intercity-base-' + esc(icCity) + '" value="' + (icVal.basePrice != null ? icVal.basePrice : '') + '" /></div>';
    html += '<div style="flex:1;"><label class="field-label" style="margin-top:0;font-size:10.5px;">Majoration / article suppl. (FCFA)</label><input class="input" type="number" placeholder="0" id="intercity-extra-' + esc(icCity) + '" value="' + (icVal.extraItemFee != null ? icVal.extraItemFee : '') + '" /></div>';
    html += '</div>';
    html += '</div>';
  }
  html += '<button class="btn-primary" style="margin-top:14px" data-action="save-intercity-delivery-fees"><i class="fa-solid fa-floppy-disk"></i> Enregistrer les tarifs inter-villes</button>';
  html += '</div>';

  return html;
};
__lzPro.renderAdminDocuments = function renderAdminDocuments() {
  var d = state.admDocs;
  if (!d) {
    state.admDocs = d = { loading: true };
    gestionAdminApi("admin_docs_list").then(function(r) { state.admDocs = r && r.success ? { docs: r.docs } : { error: (r && r.error) || "error" }; render(); });
  }
  if (d.loading) return '<div style="padding:20px;text-align:center;color:var(--mc-dim);"><i class="fa-solid fa-spinner fa-spin"></i></div>';
  if (d.error) return '<div class="glass-card" style="padding:14px;">❌ ' + esc(d.error) + ' <button class="link-btn" data-action="adm-docs-reload">↻</button></div>';
  if (!d.docs.length) return '<div class="glass-card" style="padding:14px;">Aucun document pour le moment.</div>';
  var groups = {}, order = [], html = '';
  d.docs.forEach(function(x) { if (!groups[x.category]) { groups[x.category] = []; order.push(x.category); } groups[x.category].push(x); });
  order.forEach(function(cat) {
    html += '<div style="font-size:11px;text-transform:uppercase;letter-spacing:1.5px;color:var(--mc-dim);font-weight:700;margin:14px 0 8px;">' + esc(cat) + '</div>';
    groups[cat].forEach(function(x) {
      html += '<button class="glass-card" data-action="adm-doc-open" data-value="' + esc(x.id) + '" style="display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:14px;margin-bottom:8px;cursor:pointer;">';
      html += '<i class="fa-solid fa-file-lines" style="font-size:22px;color:#e8a317;"></i><span style="flex:1;min-width:0;"><b style="display:block;">' + esc(x.title) + '</b>';
      html += '<small style="color:var(--mc-dim);">Mis à jour le ' + new Date(x.updated_at).toLocaleDateString("fr-FR") + '</small></span><i class="fa-solid fa-chevron-right" style="color:var(--mc-dim);"></i></button>';
    });
  });
  return html;
};
__lzPro.renderAdminGestion = function renderAdminGestion() {
  var g = state.gxAdmin;
  if (!g || (!g.loading && !g.config && !g.error)) { gestionAdminLoad(); g = state.gxAdmin; }
  if (g.loading) return '<div style="padding:20px;text-align:center;color:var(--mc-dim);"><i class="fa-solid fa-spinner fa-spin"></i></div>';
  if (g.error) return '<div class="glass-card" style="padding:14px;">❌ ' + esc(g.error) + ' <button class="link-btn" data-action="gx-admin-reload">↻</button></div>';
  var c = g.config, html = '';
  html += '<div class="glass-card" style="padding:14px;margin-bottom:14px;">';
  html += '<div style="font-weight:800;margin-bottom:10px;"><i class="fa-solid fa-sliders"></i> ' + t("gx_admin_mode") + '</div>';
  html += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">';
  html += '<button class="' + (c.mode !== "paid" ? 'btn-primary' : 'btn-secondary') + '" style="flex:1;min-width:140px;" data-action="gx-admin-mode" data-value="free">' + t("gx_admin_free") + '</button>';
  html += '<button class="' + (c.mode === "paid" ? 'btn-primary' : 'btn-secondary') + '" style="flex:1;min-width:140px;" data-action="gx-admin-mode" data-value="paid">' + t("gx_admin_paid") + '</button></div>';
  html += '<div style="display:flex;gap:8px;flex-wrap:wrap;"><label style="flex:1;min-width:120px;font-size:11px;">' + t("gx_admin_price") + '<input class="input" type="number" id="gx-admin-price" min="100" value="' + (c.price || 5000) + '"></label>';
  html += '<label style="flex:1;min-width:120px;font-size:11px;">' + t("gx_admin_days") + '<input class="input" type="number" id="gx-admin-days" min="1" max="366" value="' + (c.days || 30) + '"></label></div>';
  html += '<button class="btn-primary" style="width:100%;margin-top:10px;" data-action="gx-admin-save"><i class="fa-solid fa-save"></i> ' + t("ad_save") + '</button></div>';
  html += '<div style="font-weight:800;margin:6px 0 10px;"><i class="fa-solid fa-building"></i> ' + t("gx_admin_companies") + ' (' + g.companies.length + ')</div>';
  g.companies.forEach(function(co) {
    html += '<div class="glass-card" style="padding:12px;margin-bottom:8px;">';
    html += '<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;"><div style="min-width:0;"><b>' + esc(co.name) + '</b><div style="font-size:11px;color:var(--mc-dim);">+' + esc(co.ownerPhone) + ' · ' + co.members + ' ' + t("gx_admin_members") + ' · ' + co.ops + ' ' + t("gx_admin_lines") + '</div></div>';
    var st = co.plan === "offert" ? '🎁 ' + t("gx_admin_offer") : c.mode !== "paid" ? t("gx_admin_free") : co.expired ? '<span style="color:var(--danger);">' + t("gx_expired") + '</span>' : '✅ ' + new Date(co.paidUntil).toLocaleDateString("fr-FR");
    html += '<div style="font-size:12px;font-weight:700;">' + st + '</div></div>';
    html += '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">';
    html += '<button class="btn-secondary" style="flex:1;font-size:12px;padding:7px;" data-action="gx-admin-offer" data-value="' + esc(co.id) + '" data-plan="' + (co.plan === "offert" ? "free" : "offert") + '">' + (co.plan === "offert" ? t("gx_admin_unoffer") : t("gx_admin_offer")) + '</button>';
    html += '<button class="btn-secondary" style="flex:1;font-size:12px;padding:7px;" data-action="gx-admin-add30" data-value="' + esc(co.id) + '">' + t("gx_admin_add30") + '</button></div>';
    var proOn = Number(co.proUntil) > Date.now();
    html += '<div style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--border-color);"><div style="font-size:12px;font-weight:700;margin-bottom:6px;"><i class="fa-solid fa-barcode"></i> Gestion Pro (caisse + étiquettes) : ' + (proOn ? '✅ jusqu\'au ' + new Date(co.proUntil).toLocaleDateString("fr-FR") : '—') + '</div>';
    html += '<div style="display:flex;gap:6px;flex-wrap:wrap;"><button class="btn-secondary" style="flex:1;font-size:12px;padding:7px;" data-action="gx-admin-pro" data-value="' + esc(co.id) + '" data-days="30">Pro +30 j</button><button class="btn-secondary" style="flex:1;font-size:12px;padding:7px;" data-action="gx-admin-pro" data-value="' + esc(co.id) + '" data-days="365">Pro +1 an</button>' + (proOn ? '<button class="btn-secondary" style="flex:1;font-size:12px;padding:7px;color:var(--danger);" data-action="gx-admin-pro" data-value="' + esc(co.id) + '" data-days="0">Retirer Pro</button>' : '') + '</div></div></div>';
  });
  return html;
};
__lzPro.renderAdminDashboard = function renderAdminDashboard(stats) {
  maybeRunLigdiSweep();
  var html = '';
  html += renderVisitStatsCard();
  if (!state.adminCountryScope) {
    var scopedCountries = {};
    for (var sci = 0; sci < state.orders.length; sci++) { scopedCountries[state.orders[sci].country || "Mali"] = true; }
    var scopedCurrencies = {};
    Object.keys(scopedCountries).forEach(function(c) { scopedCurrencies[currencyForCountry(c)] = true; });
    if (Object.keys(scopedCurrencies).length > 1) {
      html += '<div style="background:var(--bg-body);border-radius:12px;padding:10px 14px;margin-bottom:14px;font-size:11px;color:var(--text-dim);"><i class="fa-solid fa-circle-info"></i> ' + t("ad_multi_currency_note") + ' (' + Object.keys(scopedCurrencies).join(", ") + ') ' + t("ad_multi_currency_note_end") + '</div>';
    }
  }
  html += '<div class="admin-stats-grid">';
  html += '<div class="admin-stat-box" style="cursor:pointer;" data-action="open-admin-orders-list" data-value="all"><div class="stat-number">' + money(stats.totalSales, state.adminCountryScope) + '</div><div class="stat-label">' + t("ad_revenue") + '</div></div>';
  html += '<div class="admin-stat-box" style="cursor:pointer;" data-action="open-admin-orders-list" data-value="all"><div class="stat-number">' + stats.totalOrders + '</div><div class="stat-label">' + t("ad_orders") + '</div></div>';
  html += '<div class="admin-stat-box" style="cursor:pointer;" data-action="open-admin-products-list"><div class="stat-number">' + stats.productsCount + '</div><div class="stat-label">' + t("ad_products") + '</div></div>';
  html += '<div class="admin-stat-box" style="cursor:pointer;" data-action="open-admin-products-list"><div class="stat-number">' + stats.totalItemsSold + '</div><div class="stat-label">' + t("ad_items_sold") + '</div></div>';
  html += '<div class="admin-stat-box" style="cursor:pointer;" data-action="open-admin-orders-list" data-value="delivered"><div class="stat-number">' + money(stats.totalRevenue, state.adminCountryScope) + '</div><div class="stat-label">' + t("ad_gems_revenue") + '</div></div>';
  var boostRevenueForDash = state.boosts.filter(function(b) { return b.status === "actif" && inAdminScope(b); }).reduce(function(sum, b) { return sum + (b.price || 0); }, 0);
  html += '<div class="admin-stat-box" style="cursor:pointer;" data-action="set-admin-tab" data-value="pub"><div class="stat-number">' + money(boostRevenueForDash, state.adminCountryScope) + '</div><div class="stat-label">' + t("ad_boost_revenue") + '</div></div>';
  html += '<div class="admin-stat-box" style="cursor:pointer;" data-action="open-admin-orders-list" data-value="all"><div class="stat-number">' + money(stats.avgOrderValue, state.adminCountryScope) + '</div><div class="stat-label">' + t("ad_avg_cart") + '</div></div>';
  html += '<div class="admin-stat-box" style="cursor:pointer;" data-action="set-admin-tab" data-value="reviews"><div class="stat-number">' + stats.totalReviews + '</div><div class="stat-label">' + t("ad_reviews") + '</div></div>';
  html += '<div class="admin-stat-box" style="cursor:pointer;" data-action="set-admin-tab" data-value="reviews"><div class="stat-number">' + stats.avgRating.toFixed(1) + ' ⭐</div><div class="stat-label">' + t("ad_avg_rating") + '</div></div>';
  html += '</div>';
  html += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">';
  html += '<select class="input" style="flex:1;min-width:80px;padding:6px 10px;font-size:12px;" data-bind="adminStats.period" data-action-change="admin-period">';
  html += '<option value="jour" ' + (stats.period === "jour" ? 'selected' : '') + '>' + t("ad_by_day") + '</option>';
  html += '<option value="semaine" ' + (stats.period === "semaine" ? 'selected' : '') + '>' + t("ad_by_week") + '</option>';
  html += '<option value="mois" ' + (stats.period === "mois" ? 'selected' : '') + '>' + t("ad_by_month") + '</option>';
  html += '</select>';
  html += '<input class="input" type="date" style="flex:1;min-width:80px;padding:6px 10px;font-size:12px;" data-bind="adminStats.dateFrom" />';
  html += '<input class="input" type="date" style="flex:1;min-width:80px;padding:6px 10px;font-size:12px;" data-bind="adminStats.dateTo" />';
  html += '</div>';
  html += '<div class="chart-container"><canvas id="adminChart"></canvas></div>';
  html += '<div style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:var(--radius);padding:14px;margin-bottom:16px;box-shadow:var(--shadow);">';
  html += '<div style="font-weight:700;font-size:13px;margin-bottom:8px;">' + t("ad_top_products") + '</div>';
  if (stats.topProducts.length === 0) {
    html += '<div style="font-size:12px;color:var(--text-dim)">' + t("ad_no_data") + '</div>';
  } else {
    for (var i = 0; i < stats.topProducts.length; i++) {
      var p = stats.topProducts[i];
      html += '<div style="display:flex;justify-content:space-between;font-size:12px;padding:4px 0;border-bottom:1px solid var(--border-color);cursor:pointer;" data-action="admin-edit-product" data-value="' + p.id + '">';
      html += '<span>' + (i+1) + '. ' + esc(p.name) + '</span>';
      html += '<span style="font-weight:700;">' + p.qty + t("ad_sold_suffix") + '</span>';
      html += '</div>';
    }
  }
  html += '</div>';
  var cfgDash = getCommissionConfig();
  html += '<div style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:var(--radius);padding:14px;box-shadow:var(--shadow);margin-bottom:16px;">';
  html += '<div style="font-weight:700;font-size:13px;margin-bottom:8px;">' + t("ad_details") + '</div>';
  html += '<div style="display:flex;justify-content:space-between;font-size:12px;padding:2px 0;"><span>' + t("ad_commission_sounsouni") + (cfgDash.totalCommissionRate * 100).toFixed(0) + '%)</span><span style="font-weight:700;">' + money(stats.totalCommission) + '</span></div>';
  html += '<div style="display:flex;justify-content:space-between;font-size:12px;padding:2px 0;"><span>' + t("ad_delivery_fees") + '</span><span style="font-weight:700;">' + money(stats.deliveryRevenue) + '</span></div>';
  html += '<div style="display:flex;justify-content:space-between;font-size:12px;padding:2px 0;border-top:1px solid var(--border-color);margin-top:4px;padding-top:4px;"><span>' + t("ad_total_revenue_sounsouni") + '</span><span style="font-weight:800;color:var(--accent);">' + money(stats.totalRevenue, state.adminCountryScope) + '</span></div>';
  html += '</div>';

  // ---- Commission 7% : détail avec/sans parrainage, liste dépliable ----
  html += '<div style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:var(--radius);padding:14px;box-shadow:var(--shadow);margin-bottom:16px;">';
  html += '<button type="button" style="all:unset;display:flex;justify-content:space-between;align-items:center;width:100%;cursor:pointer;" data-action="toggle-admin-commission-detail">';
  html += '<div style="font-weight:700;font-size:13px;"><i class="fa-solid fa-hand-holding-dollar"></i> ' + t("ad_accumulated_commissions") + (cfgDash.totalCommissionRate * 100).toFixed(0) + '%)</div>';
  html += '<i class="fa-solid ' + (state.adminCommissionDetailOpen ? 'fa-chevron-up' : 'fa-chevron-down') + '"></i>';
  html += '</button>';
  html += '<div style="font-size:20px;font-weight:800;margin-top:8px;">' + money(stats.totalCommission) + '</div>';
  html += '<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;">';
  html += '<div style="flex:1;min-width:130px;background:var(--bg-body);border-radius:10px;padding:8px 10px;"><div style="font-size:10.5px;color:var(--text-dim);">' + t("ad_without_referral") + '</div><div style="font-weight:700;font-size:13px;">' + money(stats.totalCommissionWithoutAffiliate) + '</div></div>';
  html += '<div style="flex:1;min-width:130px;background:var(--bg-body);border-radius:10px;padding:8px 10px;"><div style="font-size:10.5px;color:var(--text-dim);">' + t("ad_with_referral") + '</div><div style="font-weight:700;font-size:13px;">' + money(stats.totalCommissionWithAffiliate) + '</div><div style="font-size:10px;color:var(--text-dim);">' + t("ad_of_which_paid") + ' ' + money(stats.totalAffiliatePaid) + ' ' + t("ad_paid_to_referrers") + '</div></div>';
  html += '</div>';
  if (state.adminCommissionDetailOpen) {
    html += '<div style="margin-top:12px;border-top:1px solid var(--border-color);padding-top:10px;max-height:320px;overflow-y:auto;">';
    var ordersWithCommission = state.orders.filter(function(o) { return o.commissionTotal != null; }).slice(0, 100);
    if (ordersWithCommission.length === 0) {
      html += '<div style="font-size:12px;color:var(--text-dim);">' + t("ad_no_commission_orders") + '</div>';
    } else {
      for (var oci = 0; oci < ordersWithCommission.length; oci++) {
        var oc = ordersWithCommission[oci];
        html += '<div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;padding:6px 0;border-bottom:1px solid var(--border-color);">';
        html += '<div><span style="font-weight:700;">#' + oc.id.slice(-5).toUpperCase() + '</span> · ' + new Date(oc.createdAt || 0).toLocaleDateString("fr-FR") + (oc.affiliateId ? ' · <span style="color:var(--accent);">' + t("ad_referred") + '</span>' : ' · <span style="color:var(--text-dim);">' + t("ad_no_referral") + '</span>') + '</div>';
        html += '<div style="font-weight:700;">' + money(oc.commissionTotal) + '</div>';
        html += '</div>';
      }
    }
    html += '</div>';
  }
  html += '</div>';

  // ---- Gains de parrainage par compte (déplacé depuis l'onglet Affiliation) ----
  var accountsWithAffiliateDash = state.accounts.filter(function(a) { return a.affiliateCode || (a.affiliateBalance || 0) > 0 || (a.affiliateReferrals || 0) > 0; });
  html += '<div style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:var(--radius);padding:14px;box-shadow:var(--shadow);margin-bottom:16px;">';
  html += '<button type="button" style="all:unset;display:flex;justify-content:space-between;align-items:center;width:100%;cursor:pointer;" data-action="toggle-admin-affiliate-accounts">';
  html += '<div style="font-weight:700;font-size:13px;"><i class="fa-solid fa-users"></i> ' + t("ad_referral_earnings_by_account") + accountsWithAffiliateDash.length + ')</div>';
  html += '<i class="fa-solid ' + (state.adminAffiliateAccountsOpen ? 'fa-chevron-up' : 'fa-chevron-down') + '"></i>';
  html += '</button>';
  if (state.adminAffiliateAccountsOpen) {
    html += '<div style="margin-top:12px;">';
    if (accountsWithAffiliateDash.length === 0) {
      html += '<div style="font-size:12px;color:var(--text-dim);">' + t("ad_no_active_referral_code") + '</div>';
    } else {
      for (var ai = 0; ai < accountsWithAffiliateDash.length; ai++) {
        var acc = accountsWithAffiliateDash[ai];
        html += '<div class="card-row" style="margin-bottom:8px;flex-direction:column;align-items:stretch;">';
        html += '<div style="display:flex;justify-content:space-between;align-items:center;">';
        html += '<div><div style="font-weight:700;font-size:13px;">' + esc(acc.shopName || acc.name) + '</div><div style="font-size:10.5px;color:var(--text-dim);">' + esc(acc.phone || '') + ' · ' + t("ad_code_label") + ' ' + esc(acc.affiliateCode || '—') + '</div></div>';
        html += '<div style="text-align:right;"><div style="font-weight:800;color:var(--accent);">' + money(acc.affiliateBalance || 0) + '</div><div style="font-size:10.5px;color:var(--text-dim);">' + (acc.affiliateReferrals || 0) + t("ad_referral_count") + '</div></div>';
        html += '</div></div>';
      }
    }
    html += '</div>';
  }
  html += '</div>';

  // ---- Affiliation (fusionnée depuis son ancien onglet dédié) ----
  var affCfg = getCommissionConfig();
  html += '<div style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:var(--radius);padding:14px;box-shadow:var(--shadow);margin-bottom:16px;">';
  html += '<div style="font-weight:700;font-size:13px;margin-bottom:8px;"><i class="fa-solid fa-link"></i> ' + t("ad_affiliation") + '</div>';
  html += '<label class="field-label" style="margin-top:0;font-size:10px;">' + t("ad_total_commission_label") + '</label>';
  html += '<input class="input" type="number" id="total-commission-rate-input" style="margin-bottom:8px;" value="' + (affCfg.totalCommissionRate * 100) + '" min="0" max="100" step="0.5" />';
  html += '<label class="field-label" style="font-size:10px;">' + t("ad_referrer_share_label") + '</label>';
  html += '<input class="input" type="number" id="affiliate-rate-input" style="margin-bottom:10px;" value="' + (affCfg.affiliateCommission * 100) + '" min="0" max="100" step="0.5" />';
  html += '<button class="btn-primary" style="width:100%;" data-action="save-affiliate-rate"><i class="fa-solid fa-save"></i> ' + t("ad_save") + '</button>';
  html += '</div>';

  // ---- Grille des modules — cœur de la navigation du centre de contrôle ----
  var tileList = state.adminIsOwner
    ? ["cn","agents","comptes","vendeurs","versements","pays","gestion","documents","disputes","moderation","relaisapplications","livreurapplications","quartiers","messagerie","tarifs","pub","apparence","partenaires","international","security","reviews","claude","test"]
    : ["comptes","vendeurs","versements","disputes","moderation","relaisapplications","livreurapplications","quartiers","messagerie","pub","reviews","partenaires"];
  html += '<div class="section-head" style="display:flex;align-items:baseline;justify-content:space-between;margin:20px 0 12px;"><h2 style="font-size:11px;text-transform:uppercase;letter-spacing:2px;color:var(--mc-dim);font-weight:700;margin:0;">' + t("ad_modules_title") + '</h2></div>';
  html += renderAdminTileGrid(tileList);

  html += '<script>setTimeout(function(){var ctx=document.getElementById("adminChart");if(!ctx)return;if(typeof Chart==="undefined"){if(window.snsLoadLib)window.snsLoadLib("chart").then(function(){try{render()}catch(e){}}).catch(function(){});return;}var chartData=' + JSON.stringify(stats.chartData) + ';var labels=' + JSON.stringify(stats.chartLabels) + ';new Chart(ctx,{type:"line",data:{labels:labels,datasets:[{label:"Ventes (FCFA)",data:chartData,borderColor:getComputedStyle(document.body).getPropertyValue("--accent").trim()||"#ff7a1a",backgroundColor:"rgba(255,122,26,0.1)",fill:true,tension:0.3}]},options:{responsive:true,plugins:{legend:{labels:{color:getComputedStyle(document.body).getPropertyValue("--text-secondary")}}},scales:{y:{beginAtZero:true,ticks:{color:getComputedStyle(document.body).getPropertyValue("--text-dim")}},x:{ticks:{color:getComputedStyle(document.body).getPropertyValue("--text-dim"),maxTicksLimit:10}}}}});},100);<\/script>';
  return html;
};
__lzPro.renderAdminSellers = function renderAdminSellers(stats) {
  var html = '';
  var pendingVerifs = state.verificationRequests.filter(function(r) { return r.status === "pending" && inAdminScope(r); });
  html += '<div style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:var(--radius);padding:14px;margin-bottom:16px;box-shadow:var(--shadow);">';
  html += '<div style="font-weight:700;font-size:14px;margin-bottom:10px;"><i class="fa-solid fa-shield-check"></i> ' + t("as_verification_requests") + pendingVerifs.length + ')</div>';
  if (pendingVerifs.length === 0) {
    html += '<div style="font-size:12px;color:var(--text-dim)">' + t("as_no_new_request") + '</div>';
  } else {
    for (var vi = 0; vi < pendingVerifs.length; vi++) {
      var vr = pendingVerifs[vi];
      html += '<div class="card-row" style="margin-bottom:8px;">';
      html += '<div class="emoji-thumb"><i class="fa-solid fa-store"></i></div>';
      html += '<div style="flex:1;min-width:0;">';
      html += '<div style="font-weight:700;font-size:13px;">' + esc(vr.shopName) + '</div>';
      html += '<div style="font-size:11px;color:var(--text-dim);">' + esc(vr.accountName) + ' · ' + esc(vr.accountPhone || '') + '</div>';
      html += '</div>';
      html += '<button class="link-btn" style="color:var(--success);padding:6px;" data-action="approve-verification" data-value="' + vr.id + '"><i class="fa-solid fa-check"></i></button>';
      html += '<button class="link-btn" style="color:var(--danger);padding:6px;" data-action="reject-verification" data-value="' + vr.id + '"><i class="fa-solid fa-xmark"></i></button>';
      html += '</div>';
    }
  }
  html += '</div>';

  var mcfgV = getMarketConfig();
  var sellersSearch = (state.adminSellersSearch || "").toLowerCase().trim();
  var rankCollapsed = !!state.collapsedAdminSections.sellerRanking;
  html += '<div style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:var(--radius);padding:14px;margin-bottom:16px;box-shadow:var(--shadow);">';
  html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><div style="font-weight:700;font-size:14px;">' + t("as_seller_ranking") + '</div><button class="link-btn" style="padding:6px;" data-action="toggle-admin-section" data-value="sellerRanking"><i class="fa-solid ' + (rankCollapsed ? 'fa-chevron-down' : 'fa-chevron-up') + '"></i></button></div>';
  if (stats.sellerRanking.length > 6) html += '<input class="input" style="margin-bottom:10px;" placeholder="' + t("as_search_seller") + '" value="' + esc(state.adminSellersSearch || "") + '" data-action-input="admin-sellers-search" />';
  if (stats.sellerRanking.length === 0) {
    html += '<div style="font-size:12px;color:var(--text-dim)">' + t("as_no_active_seller") + '</div>';
  } else if (!rankCollapsed) {
    var rankingToShow = sellersSearch ? stats.sellerRanking.filter(function(s) { return (s.name || "").toLowerCase().indexOf(sellersSearch) !== -1; }) : stats.sellerRanking;
    html += '<table class="seller-rank-table"><tr><th>' + t("as_th_rank") + '</th><th>' + t("as_th_seller") + '</th><th>' + t("as_th_sales") + '</th><th>' + t("as_th_orders") + '</th><th>' + t("as_th_reputation") + '</th></tr>';
    for (var i = 0; i < rankingToShow.length; i++) {
      var s = rankingToShow[i];
      var repHtml = '—';
      if (s.sellerId) {
        var rep = computeSellerReputation(s.sellerId);
        if (rep.totalOrders >= 3) repHtml = rep.stars.toFixed(1) + '/5 · ' + rep.label;
      }
      html += '<tr style="' + (s.sellerId ? 'cursor:pointer;' : '') + '" ' + (s.sellerId ? 'data-action="open-admin-account-detail" data-value="' + s.sellerId + '"' : '') + '><td class="rank-num">' + (stats.sellerRanking.indexOf(s) + 1) + '</td><td>' + esc(s.name) + '</td><td>' + money(s.total) + '</td><td>' + s.orders + '</td><td style="font-size:10.5px;">' + repHtml + '</td></tr>';
    }
    html += '</table>';
  }
  html += '</div>';
  html += '<div style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:var(--radius);padding:14px;box-shadow:var(--shadow);">';
  html += '<div style="font-weight:700;font-size:14px;margin-bottom:10px;">' + t("as_summary") + '</div>';
  html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:12px;">';
  html += '<div><span style="color:var(--text-dim)">' + t("as_active_sellers") + '</span><br><strong>' + stats.sellersCount + '</strong></div>';
  html += '<div><span style="color:var(--text-dim)">' + t("as_shops") + '</span><br><strong>' + state.products.length + '</strong></div>';
  html += '</div></div>';

  // ---- Performance détaillée par vendeur (vues, conversion, boosts) ----
  var sellerIds = [];
  for (var pi = 0; pi < state.products.length; pi++) {
    if (sellerIds.indexOf(state.products[pi].sellerId) === -1) sellerIds.push(state.products[pi].sellerId);
  }
  if (sellerIds.length > 0) {
    var perfCollapsed = !!state.collapsedAdminSections.sellerPerformance;
    html += '<div style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:var(--radius);padding:14px;margin-top:16px;box-shadow:var(--shadow);overflow-x:auto;">';
    html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><div style="font-weight:700;font-size:14px;">' + t("as_performance_by_seller") + '</div><button class="link-btn" style="padding:6px;" data-action="toggle-admin-section" data-value="sellerPerformance"><i class="fa-solid ' + (perfCollapsed ? 'fa-chevron-down' : 'fa-chevron-up') + '"></i></button></div>';
    if (!perfCollapsed) {
    html += '<table class="seller-rank-table"><tr><th>' + t("as_th_seller") + '</th><th>' + t("as_th_products") + '</th><th>' + t("as_th_views") + '</th><th>' + t("as_th_sales") + '</th><th>' + t("as_th_conversion") + '</th><th>' + t("as_th_active_boosts") + '</th></tr>';
    var sellerIdsToShow = sellersSearch ? sellerIds.filter(function(sid2) {
      return state.products.some(function(p) { return p.sellerId === sid2 && (p.sellerName || "").toLowerCase().indexOf(sellersSearch) !== -1; });
    }) : sellerIds;
    for (var si = 0; si < sellerIdsToShow.length; si++) {
      var sid = sellerIdsToShow[si];
      var sellerName = "";
      var sellerProductIds = [];
      for (var sp = 0; sp < state.products.length; sp++) {
        if (state.products[sp].sellerId === sid) { sellerName = state.products[sp].sellerName; sellerProductIds.push(state.products[sp].id); }
      }
      var viewCount = 0;
      for (var va = 0; va < state.accounts.length; va++) {
        var vviews = (state.accounts[va].behavior && state.accounts[va].behavior.views) || [];
        for (var vv = 0; vv < vviews.length; vv++) {
          var vid = typeof vviews[vv] === "string" ? vviews[vv] : vviews[vv].productId;
          if (sellerProductIds.indexOf(vid) !== -1) viewCount++;
        }
      }
      var salesCount = 0;
      for (var sc2 = 0; sc2 < sellerProductIds.length; sc2++) salesCount += getProductSalesCount(sellerProductIds[sc2]);
      var conversion = viewCount > 0 ? ((salesCount / viewCount) * 100).toFixed(1) + '%' : '—';
      var activeBoosts = state.boosts.filter(function(b) { return b.sellerId === sid && isBoostActive(b); }).length;
      html += '<tr><td>' + esc(sellerName) + '</td><td>' + sellerProductIds.length + '</td><td>' + viewCount + '</td><td>' + salesCount + '</td><td>' + conversion + '</td><td>' + activeBoosts + '</td></tr>';
    }
    html += '</table>';
    }
    html += '</div>';
  }
  return html;
};
__lzPro.renderAdminDisputes = function renderAdminDisputes() {
  var disputes = state.disputes.filter(inAdminScope).sort(function(a, b) { return b.createdAt - a.createdAt; });
  if (disputes.length === 0) {
    return '<div class="empty-state"><i class="fa-solid fa-flag"></i><div class="title">' + t("ad_no_dispute") + '</div></div>';
  }
  var disputesSearch = (state.adminDisputesSearch || "").toLowerCase().trim();
  if (disputesSearch) {
    disputes = disputes.filter(function(d) {
      return d.orderId.slice(-5).toLowerCase().indexOf(disputesSearch) !== -1 ||
        (d.buyerName || "").toLowerCase().indexOf(disputesSearch) !== -1 ||
        (DISPUTE_REASONS[d.reason] || d.reason || "").toLowerCase().indexOf(disputesSearch) !== -1 ||
        (d.status || "").toLowerCase().indexOf(disputesSearch) !== -1;
    });
  }
  var disputesCollapsed = !!state.collapsedAdminSections.disputesList;
  var html = '<div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">';
  html += '<input class="input" placeholder="' + t("ad_search_disputes") + '" value="' + esc(state.adminDisputesSearch || "") + '" data-action-input="admin-disputes-search" style="flex:1;" />';
  html += '<button class="link-btn" style="flex:0;padding:8px;" data-action="toggle-admin-section" data-value="disputesList"><i class="fa-solid ' + (disputesCollapsed ? 'fa-chevron-down' : 'fa-chevron-up') + '"></i></button>';
  html += '</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:10px;">' + disputes.length + t("ad_disputes_count") + '</div>';
  if (disputesCollapsed) return html;
  for (var i = 0; i < disputes.length; i++) {
    var d = disputes[i];
    var order = null;
    for (var j = 0; j < state.orders.length; j++) { if (state.orders[j].id === d.orderId) { order = state.orders[j]; break; } }
    html += '<div class="card-row" style="flex-direction:column;align-items:stretch;cursor:pointer;" data-action="open-admin-order" data-value="' + d.orderId + '">';
    html += '<div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:6px;">';
    html += '<span style="font-weight:700;">#' + d.orderId.slice(-5).toUpperCase() + '</span>';
    html += '<span class="status-pill" style="' + (d.status === "En litige" ? 'background:rgba(255,85,102,0.15);color:var(--danger);' : '') + '">' + translateStatus(d.status) + '</span>';
    html += '</div>';
    html += '<div style="font-size:12.5px;"><strong>' + esc(DISPUTE_REASONS[d.reason] || d.reason) + '</strong>' + (d.autoGenerated ? ' <span style="font-size:10px;color:var(--text-dim);">' + t("ad_auto_generated") + '</span>' : '') + '</div>';
    if (d.description) {
      html += '<div style="font-size:11.5px;color:var(--text-dim);margin-top:2px;font-style:italic;">"' + esc(d.description) + '"</div>';
    } else {
      html += '<button class="link-btn" style="font-size:11px;margin-top:2px;" data-action="open-reveal-dispute-detail" data-value="' + d.id + '"><i class="fa-solid fa-lock"></i> ' + (state.adminIsOwner ? 'Voir la description (mot de passe requis)' : 'Voir la description (confirmation requise)') + '</button>';
    }
    html += '<div style="font-size:11px;color:var(--text-dim);margin-top:4px;">' + esc(d.buyerName) + ' · ' + fmtDateTime(d.createdAt) + (order ? ' · ' + orderMoney(order.total, order) : '') + '</div>';
    html += '<div class="status-actions" style="margin-top:8px;">';
    for (var s = 0; s < DISPUTE_STATUS_FLOW.length; s++) {
      var st = DISPUTE_STATUS_FLOW[s];
      html += '<button class="' + (d.status === st ? 'active' : '') + '" data-action="set-dispute-status" data-order="' + d.id + '" data-value="' + st + '">' + translateStatus(st) + '</button>';
    }
    html += '</div></div>';
  }
  return html;
};
__lzPro.renderAdminAccounts = function renderAdminAccounts() {
  if (state.adminAccountDetailId) return renderAdminAccountDetail(state.adminAccountDetailId);

  var html = '';
  var mode = state.adminAccountsMode === "wallets" ? "wallets" : "accounts";
  html += '<div class="mc-filter-row">';
  html += '<div class="mc-filter-chip' + (mode === "accounts" ? ' active' : '') + '" data-action="set-admin-accounts-mode" data-value="accounts"><i class="fa-solid fa-users"></i> ' + t("ad_accounts_tab") + '</div>';
  html += '<div class="mc-filter-chip' + (mode === "wallets" ? ' active' : '') + '" data-action="set-admin-accounts-mode" data-value="wallets"><i class="fa-solid fa-wallet"></i> ' + t("ad_wallets_tab") + '</div>';
  html += '</div>';

  if (mode === "wallets") return html + renderAdminWallets();

  if (state.adminIsOwner) {
    var empPerms = getEmployeePermissions();
    html += '<div class="glass-card" style="padding:14px;margin-bottom:16px;">';
    html += '<div style="font-weight:800;font-size:14px;margin-bottom:10px;"><i class="fa-solid fa-user-tie"></i> ' + t("ad_employee_powers") + '</div>';
    html += '<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;">';
    html += '<div style="font-size:12.5px;">' + t("ad_can_approve") + '<br><span style="font-size:10px;color:var(--text-dim);">' + t("ad_can_approve_hint") + '</span></div>';
    html += '<div class="toggle-switch ' + (empPerms.canApprove ? 'active' : '') + '" data-action="toggle-employee-permission" data-value="canApprove"><div class="toggle-knob"></div></div>';
    html += '</div>';
    html += '<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;">';
    html += '<div style="font-size:12.5px;">' + t("ad_can_reply") + '</div>';
    html += '<div class="toggle-switch ' + (empPerms.canReply ? 'active' : '') + '" data-action="toggle-employee-permission" data-value="canReply"><div class="toggle-knob"></div></div>';
    html += '</div>';
    html += '<div style="font-size:10px;color:var(--text-dim);margin-top:8px;">' + t("ad_reserved_note") + '</div>';
    html += '</div>';
  }

  var search = (state.adminAccountSearch || "").toLowerCase().trim();
  var accounts = state.accounts.filter(function(a) {
    if (!inAdminScope(a)) return false;
    if (!search) return true;
    return (a.name || "").toLowerCase().indexOf(search) !== -1 || (a.phone || "").indexOf(search) !== -1 || (a.email || "").toLowerCase().indexOf(search) !== -1;
  });
  accounts.sort(function(a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });

  html += '<div style="display:flex;gap:8px;margin-bottom:14px;">';
  html += '<div class="gems-search" style="flex:1;margin-bottom:0;"><i class="fa-solid fa-magnifying-glass"></i>';
  html += '<input id="admin-account-search-input" placeholder="' + t("ad_search_account") + '" value="' + esc(state.adminAccountSearch || '') + '" data-bind="adminAccountSearch" data-enter-action="submit-admin-account-search" /></div>';
  html += '<button class="btn-primary" style="flex:0;padding:0 16px;" data-action="submit-admin-account-search"><i class="fa-solid fa-magnifying-glass"></i></button>';
  html += '</div>';

  html += renderAdminCollapsibleList("adminAccountsList", '<i class="fa-solid fa-users"></i> ' + t("ad_accounts_tab"), accounts, function(a) {
    var accConv = null;
    for (var ac = 0; ac < state.adminConversations.length; ac++) { if (state.adminConversations[ac].accountId === a.id) { accConv = state.adminConversations[ac]; break; } }
    var rowHtml = '<div class="card-row" style="cursor:pointer;" data-action="open-admin-account-detail" data-value="' + a.id + '">';
    rowHtml += '<div class="emoji-thumb"><i class="fa-solid ' + (ROLE_ICONS[a.role] || 'fa-user') + '"></i></div>';
    rowHtml += '<div style="flex:1;min-width:0;">';
    rowHtml += '<div style="font-weight:700;font-size:13px;">' + esc(a.name) + (a.banned ? ' <span style="color:var(--danger);font-size:10px;">' + t("ad_banned") + '</span>' : '') + '</div>';
    rowHtml += '<div style="font-size:11px;color:var(--text-dim);">' + esc(a.phone) + ' · ' + translateRoleLabel(a.role) + '</div>';
    rowHtml += '</div>';
    if (a.hasRefusalAlert) {
      rowHtml += '<span title="' + t("ad_refusal_alert_title") + '" style="background:rgba(255,166,0,0.15);color:#c77700;font-size:10px;padding:1px 8px;border-radius:999px;margin-right:6px;"><i class="fa-solid fa-triangle-exclamation"></i> ' + a.livreurRefusalCount + '</span>';
    }
    if (accConv && (accConv.unreadForAdmin || 0) > 0) {
      rowHtml += '<span style="background:var(--danger);color:white;font-size:10px;padding:1px 8px;border-radius:999px;margin-right:6px;">' + accConv.unreadForAdmin + '</span>';
    }
    rowHtml += '<i class="fa-solid fa-chevron-right" style="color:var(--text-dim);"></i>';
    rowHtml += '</div>';
    return rowHtml;
  }, { emptyText: t("ad_no_account_found") });

  return html;
};
__lzPro.renderAdminActivityDateFilter = function renderAdminActivityDateFilter() {
  var html = '<div style="display:flex;gap:8px;align-items:flex-end;margin:14px 0 4px;flex-wrap:wrap;">';
  html += '<div style="flex:1;min-width:120px;"><label class="field-label" style="margin-top:0;font-size:10px;">' + t("ad_date_from") + '</label><input class="input" type="date" value="' + esc(state.adminActivityFrom || '') + '" data-action-input="admin-activity-from" /></div>';
  html += '<div style="flex:1;min-width:120px;"><label class="field-label" style="margin-top:0;font-size:10px;">' + t("ad_date_to") + '</label><input class="input" type="date" value="' + esc(state.adminActivityTo || '') + '" data-action-input="admin-activity-to" /></div>';
  if (adminActivityDateActive()) {
    html += '<button class="link-btn" style="flex:0;padding-bottom:10px;" data-action="reset-admin-activity-date"><i class="fa-solid fa-xmark"></i> ' + t("ad_reset") + '</button>';
  }
  html += '</div>';
  return html;
};
__lzPro.renderAdminRelaisShopDetail = function renderAdminRelaisShopDetail(accountId) {
  var a = null;
  for (var i = 0; i < state.accounts.length; i++) { if (state.accounts[i].id === accountId) { a = state.accounts[i]; break; } }
  if (!a) return '<div class="empty-state"><i class="fa-solid fa-shop-slash"></i><div class="title">Boutique introuvable</div></div>';

  var html = '<button class="link-btn" style="margin-bottom:14px;" data-action="close-admin-account-detail"><i class="fa-solid fa-arrow-left"></i> Retour à la liste</button>';

  html += '<div class="glass-card" style="padding:16px;margin-bottom:16px;">';
  html += '<div style="display:flex;align-items:center;gap:12px;">';
  html += '<div class="emoji-thumb" style="width:48px;height:48px;font-size:20px;"><i class="fa-solid fa-shop"></i></div>';
  html += '<div><div style="font-weight:800;font-size:16px;">' + esc(a.shopName || a.name) + '</div><div style="font-size:12px;color:var(--text-dim);">' + esc(a.phone || '—') + (a.commune ? ' · ' + esc(a.commune) : '') + (a.quartier ? ', ' + esc(a.quartier) : '') + '</div></div>';
  html += '</div>';
  html += '<button class="link-btn" style="margin-top:10px;font-size:11px;" data-action="open-admin-account-detail" data-value="' + a.id + '"><i class="fa-solid fa-user"></i> Voir le compte complet de cette personne</button>';
  html += '</div>';

  var relaisOrders = state.orders.filter(function(o) { return o.deliveryMode === "relais" && o.relaisShopId === a.id; });
  html += renderRelaisEarningsSection(relaisOrders);

  html += renderAdminActivityDateFilter();
  var relaisOrdersFiltered = filterByAdminActivityDate(relaisOrders, 'createdAt');
  html += '<div style="font-weight:800;font-size:13.5px;margin:16px 0 8px;"><i class="fa-solid fa-clock-rotate-left"></i> Toutes les commandes (activité)' + (adminActivityDateActive() ? ' — période filtrée' : '') + '</div>';
  if (relaisOrdersFiltered.length === 0) {
    html += '<div style="font-size:11.5px;color:var(--text-dim);">Aucune activité' + (adminActivityDateActive() ? ' sur cette période' : ' pour l\'instant') + '.</div>';
  } else {
    var relaisOrdersSorted = relaisOrdersFiltered.slice().sort(function(x, y) { return y.createdAt - x.createdAt; });
    var relaisShown = adminActivityDateActive() ? relaisOrdersSorted : relaisOrdersSorted.slice(0, 30);
    for (var rs = 0; rs < relaisShown.length; rs++) {
      var ro3 = relaisShown[rs];
      html += '<div class="card-row" style="cursor:pointer;" data-action="open-admin-order" data-value="' + ro3.id + '"><div style="flex:1;"><div style="font-weight:700;font-size:12px;">#' + ro3.id.slice(-5).toUpperCase() + ' — ' + esc(ro3.status) + '</div><div style="font-size:10.5px;color:var(--text-dim);">' + fmtDateTime(ro3.createdAt) + '</div></div><div style="font-weight:700;font-size:12px;">' + orderMoney(ro3.total, ro3) + '</div></div>';
    }
    if (!adminActivityDateActive() && relaisOrdersSorted.length > 30) {
      html += '<div style="font-size:10.5px;color:var(--text-dim);margin-top:6px;">+ ' + (relaisOrdersSorted.length - 30) + ' commande(s) plus ancienne(s) — utilisez le filtre par période ci-dessus pour tout voir.</div>';
    }
  }
  return html;
};
__lzPro.renderAdminLivreurDetail = function renderAdminLivreurDetail(accountId) {
  var a = null;
  for (var i = 0; i < state.accounts.length; i++) { if (state.accounts[i].id === accountId) { a = state.accounts[i]; break; } }
  if (!a) return '<div class="empty-state"><i class="fa-solid fa-truck-fast"></i><div class="title">Livreur introuvable</div></div>';

  var html = '<button class="link-btn" style="margin-bottom:14px;" data-action="close-admin-account-detail"><i class="fa-solid fa-arrow-left"></i> Retour à la liste</button>';

  html += '<div class="glass-card" style="padding:16px;margin-bottom:16px;">';
  html += '<div style="display:flex;align-items:center;gap:12px;">';
  html += '<div class="emoji-thumb" style="width:48px;height:48px;font-size:20px;"><i class="fa-solid fa-truck-fast"></i></div>';
  html += '<div><div style="font-weight:800;font-size:16px;">' + esc(a.name) + (a.banned ? ' 🚫' : '') + '</div><div style="font-size:12px;color:var(--text-dim);">' + esc(a.phone || '—') + '</div></div>';
  html += '</div>';
  html += '<button class="link-btn" style="margin-top:10px;font-size:11px;" data-action="open-admin-account-detail" data-value="' + a.id + '"><i class="fa-solid fa-user"></i> Voir le compte complet de cette personne</button>';
  html += '</div>';

  var livOrdersAll = state.orders.filter(function(o) { return o.livreurId === a.id && o.status === "Livrée"; });
  var livParcelsAll = state.externalParcels.filter(function(p) { return p.livreurId === a.id && p.status === "Livré"; });
  var livTotalEarnings = livOrdersAll.reduce(function(s, o) { return s + (o.deliveryFee || 0); }, 0) + livParcelsAll.reduce(function(s, p) { return s + (p.deliveryFee || 0); }, 0);

  html += '<div class="glass-card" style="padding:14px;margin-bottom:16px;">';
  html += '<div style="font-weight:800;font-size:13.5px;margin-bottom:6px;"><i class="fa-solid fa-chart-simple"></i> Résumé</div>';
  html += '<div style="display:flex;justify-content:space-between;font-size:13px;padding:4px 0;"><span>Livraisons effectuées (total)</span><span style="font-weight:700;">' + (livOrdersAll.length + livParcelsAll.length) + '</span></div>';
  html += '<div style="display:flex;justify-content:space-between;font-size:13px;padding:4px 0;color:var(--accent);"><span>Gains cumulés (total)</span><span style="font-weight:800;">' + money(livTotalEarnings) + '</span></div>';
  html += '</div>';

  html += renderAdminActivityDateFilter();
  var livOrdersFiltered = filterByAdminActivityDate(livOrdersAll, 'createdAt');
  var livParcelsFiltered = filterByAdminActivityDate(livParcelsAll, 'createdAt');
  var livCombined = livOrdersFiltered.map(function(o) { return { type: 'order', id: o.id, at: o.createdAt, amount: o.deliveryFee || 0, label: '#' + o.id.slice(-5).toUpperCase(), country: o.country }; })
    .concat(livParcelsFiltered.map(function(p) { return { type: 'parcel', id: p.id, at: p.createdAt, amount: p.deliveryFee || 0, label: esc(p.trackingNumber || 'Colis externe'), country: null }; }))
    .sort(function(x, y) { return y.at - x.at; });

  html += '<div style="font-weight:800;font-size:13.5px;margin:16px 0 8px;"><i class="fa-solid fa-clock-rotate-left"></i> Détail des livraisons' + (adminActivityDateActive() ? ' — période filtrée' : '') + '</div>';
  if (livCombined.length === 0) {
    html += '<div style="font-size:11.5px;color:var(--text-dim);">Aucune livraison' + (adminActivityDateActive() ? ' sur cette période' : ' pour l\'instant') + '.</div>';
  } else {
    var livShown = adminActivityDateActive() ? livCombined : livCombined.slice(0, 30);
    for (var lc = 0; lc < livShown.length; lc++) {
      var lci = livShown[lc];
      var clickAttr = lci.type === 'order' ? ' style="cursor:pointer;" data-action="open-admin-order" data-value="' + lci.id + '"' : '';
      html += '<div class="card-row"' + clickAttr + '><div style="flex:1;"><div style="font-weight:700;font-size:12px;">' + (lci.type === 'order' ? lci.label : '📦 ' + lci.label) + '</div><div style="font-size:10.5px;color:var(--text-dim);">' + fmtDateTime(lci.at) + '</div></div><div style="font-weight:700;font-size:12px;color:var(--accent);">' + money(lci.amount, lci.country) + '</div></div>';
    }
    if (!adminActivityDateActive() && livCombined.length > 30) {
      html += '<div style="font-size:10.5px;color:var(--text-dim);margin-top:6px;">+ ' + (livCombined.length - 30) + ' livraison(s) plus ancienne(s) — utilisez le filtre par période ci-dessus pour tout voir.</div>';
    }
  }
  return html;
};
__lzPro.renderAdminDetailSection = function renderAdminDetailSection(title, iconClass, accountId, sectionKey, items, renderItemFn, emptyText) {
  var html = '<div style="font-weight:800;font-size:13.5px;margin:18px 0 8px;"><i class="fa-solid ' + iconClass + '"></i> ' + esc(title) + ' (' + items.length + ')</div>';
  if (items.length === 0) {
    html += '<div style="font-size:11.5px;color:var(--text-dim);">' + emptyText + '</div>';
    return html;
  }
  var expandKey = adminDetailSectionKey(accountId, sectionKey);
  var expanded = !!state.adminDetailExpanded[expandKey];
  var toShow = expanded ? items : items.slice(0, 5);
  for (var i = 0; i < toShow.length; i++) {
    html += renderItemFn(toShow[i]);
  }
  if (items.length > 5) {
    html += '<button class="link-btn" data-action="toggle-admin-detail-section" data-value="' + expandKey + '">' + (expanded ? 'Réduire' : 'Voir plus (' + (items.length - 5) + ')') + '</button>';
  }
  return html;
};
__lzPro.renderAdminAccountDetail = function renderAdminAccountDetail(accountId) {
  var a = null;
  for (var i = 0; i < state.accounts.length; i++) { if (state.accounts[i].id === accountId) { a = state.accounts[i]; break; } }
  if (!a) return '<div class="empty-state"><i class="fa-solid fa-user-slash"></i><div class="title">Compte introuvable</div></div>';

  var html = '<button class="link-btn" style="margin-bottom:14px;" data-action="close-admin-account-detail"><i class="fa-solid fa-arrow-left"></i> Retour à la liste</button>';
  if (state.adminLinkedFromConv) {
    html += '<button class="link-btn" style="margin-bottom:14px;margin-left:14px;" data-action="back-to-linked-message"><i class="fa-solid fa-comment"></i> Retour au message</button>';
  }
  if (currentAdminHasFilatureAccess() && a.phone) {
    html += '<button class="link-btn" style="margin-bottom:14px;margin-left:14px;color:var(--text-dim);font-size:11px;" data-action="open-account-filature" data-value="' + esc(a.phone) + '"><i class="fa-solid fa-user-secret"></i> Filature</button>';
  }

  // ---- Fiche d'identité ----
  html += '<div class="glass-card" style="padding:16px;">';
  html += '<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">';
  html += '<div class="emoji-thumb" style="width:48px;height:48px;font-size:20px;"><i class="fa-solid ' + (ROLE_ICONS[a.role] || 'fa-user') + '"></i></div>';
  html += '<div><div style="font-weight:800;font-size:16px;">' + esc(a.name) + '</div><div style="font-size:12px;color:var(--text-dim);">' + translateRoleLabel(a.role) + '</div></div>';
  html += '</div>';
  html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:12.5px;">';
  html += '<div><span style="color:var(--text-dim);">Téléphone</span><br><strong>' + esc(a.phone || '—') + '</strong></div>';
  html += '<div><span style="color:var(--text-dim);">Email</span><br><strong>' + esc(a.email || '—') + '</strong></div>';
  html += '<div><span style="color:var(--text-dim);">Compte créé le</span><br><strong>' + fmtDateTime(a.createdAt) + '</strong></div>';
  var revealedLogins = (state.adminRevealedLogins && state.adminRevealedLogins.accountId === accountId) ? state.adminRevealedLogins.dates : null;
  html += '<div><span style="color:var(--text-dim);">Dernière connexion</span><br><strong>' + (revealedLogins ? fmtDateTime(revealedLogins.length ? revealedLogins[revealedLogins.length - 1] : null) : '—') + '</strong>' + (!revealedLogins ? ' <button class="link-btn" style="font-size:10.5px;" data-action="open-reveal-login-history" data-value="' + accountId + '"><i class="fa-solid fa-lock"></i> ' + (state.adminIsOwner ? 'Voir' : 'Voir (confirmation)') + '</button>' : '') + '</div>';
  if ((a.unclaimedParcelCount || 0) > 0) {
    var uc = a.unclaimedParcelCount;
    html += '<div style="grid-column:1/-1;margin-top:2px;padding:8px 10px;border-radius:10px;font-size:12px;font-weight:700;background:' + (uc >= 2 ? 'rgba(255,85,102,0.12);color:var(--danger)' : 'rgba(255,193,7,0.12);color:#a15c00') + ';"><i class="fa-solid fa-triangle-exclamation"></i> ' + uc + ' colis jamais récupéré' + (uc > 1 ? 's' : '') + ' au point de retrait' + (uc >= 2 ? ' — comportement répété, à surveiller' : '') + '</div>';
  }
  if (a.role === "vendeur") {
    var typeInfo = SELLER_TYPES[a.sellerType] || SELLER_TYPES.particulier;
    var repDetail = computeSellerReputation(a.id);
    html += '<div><span style="color:var(--text-dim);">Type de vendeur</span><br><strong>' + esc(typeInfo.label) + (a.sellerSector && SECTOR_TYPES[a.sellerSector] ? ' · ' + esc(translateSectorLabel(a.sellerSector)) : '') + '</strong></div>';
    html += '<div><span style="color:var(--text-dim);">Téléphone pro</span><br><strong>' + esc(a.shopPhone || '—') + '</strong></div>';
    html += '<div style="grid-column:1/3;"><span style="color:var(--text-dim);">Adresse</span><br><strong>' + esc(a.shopAddress || '—') + '</strong></div>';
    html += '<div style="grid-column:1/3;"><span style="color:var(--text-dim);">Position GPS de la boutique</span><br><strong>' + (a.shopLat != null && a.shopLng != null ? a.shopLat.toFixed(5) + ', ' + a.shopLng.toFixed(5) + ' · <a href="https://www.google.com/maps?q=' + a.shopLat + ',' + a.shopLng + '" target="_blank" style="color:var(--accent);">📍 Voir sur la carte</a>' : '— (pas encore renseignée)') + '</strong></div>';
    html += '<div style="grid-column:1/3;"><span style="color:var(--text-dim);">Réputation</span><br><strong>' + (repDetail.totalOrders >= 3 ? repDetail.stars.toFixed(1) + '/5 — ' + repDetail.label + ' (' + repDetail.deliveredOrders + '/' + repDetail.totalOrders + ' commandes réussies)' : 'Pas encore assez de commandes') + '</strong></div>';
  }
  if (a.relaisApplicationStatus === "approved") {
    html += '<div style="grid-column:1/3;"><span style="color:var(--text-dim);">Commune / Quartier</span><br><strong>' + esc(a.commune || '—') + ' / ' + esc(a.quartier || '—') + '</strong></div>';
    if (a.addressDetail) html += '<div style="grid-column:1/3;"><span style="color:var(--text-dim);">Précision</span><br><strong>' + esc(a.addressDetail) + '</strong></div>';
    html += '<div style="grid-column:1/3;"><span style="color:var(--text-dim);">Position GPS</span><br><strong>' + (a.shopLat != null ? a.shopLat.toFixed(5) + ', ' + a.shopLng.toFixed(5) : '—') + '</strong></div>';
  }
  html += '</div>';

  // ---- Mode Test à distance — visible uniquement dans SON profil une fois activé ----
  html += '<div class="glass-card" style="padding:14px;margin-top:10px;background:' + (a.testModeEnabled ? 'rgba(46,158,79,0.08)' : 'transparent') + ';">';
  html += '<div style="font-weight:800;font-size:13.5px;margin-bottom:6px;"><i class="fa-solid fa-flask"></i> Mode Test à distance</div>';
  html += '<div style="font-size:11px;color:var(--text-dim);margin-bottom:10px;">Une fois activé, un onglet "Test" apparaît dans le profil de cette personne — elle peut voir l\'état complet de son app et te l\'envoyer en un clic, sans que tu aies besoin de deviner ce qu\'elle voit.</div>';
  if (a.testModeEnabled) {
    html += '<div style="font-size:12px;color:var(--success);margin-bottom:8px;"><i class="fa-solid fa-circle-check"></i> Activé — visible dans son profil actuellement.</div>';
    html += '<button class="btn-secondary" style="width:100%;" data-action="toggle-user-test-mode" data-value="' + a.id + '">Désactiver le mode Test</button>';
  } else {
    html += '<button class="btn-primary" style="width:100%;" data-action="toggle-user-test-mode" data-value="' + a.id + '">Activer le mode Test pour ce compte</button>';
  }
  html += '</div>';
  if (state.adminIsOwner && !state.adminCountryScope) {
    var accountSubs = (state.pushSubscriptions || []).filter(function(s) { return s.accountId === a.id; });
    html += '<div class="glass-card" style="padding:14px;margin-top:10px;">';
    html += '<div style="font-weight:800;font-size:13.5px;margin-bottom:8px;"><i class="fa-solid fa-bell"></i> Notifications push</div>';
    if (accountSubs.length === 0) {
      html += '<div style="font-size:12px;color:var(--danger);">❌ Aucun abonnement enregistré — ce compte ne peut pas recevoir de vraie notification pour l\'instant (app fermée). Il doit ouvrir l\'app et activer les notifications dans Profil.</div>';
    } else {
      html += '<div style="font-size:12px;color:var(--accent);margin-bottom:8px;">✅ ' + accountSubs.length + ' appareil(s) abonné(s)</div>';
      for (var asi = 0; asi < accountSubs.length; asi++) {
        html += '<div style="font-size:10.5px;color:var(--text-dim);padding:3px 0;border-top:1px solid var(--border-color);">Abonné le ' + fmtDateTime(accountSubs[asi].createdAt) + '</div>';
        html += '<div style="font-size:9.5px;color:var(--text-faint);word-break:break-all;">Endpoint : ' + esc((accountSubs[asi].endpoint || '').slice(0, 60)) + '… · p256dh : ' + (accountSubs[asi].keys && accountSubs[asi].keys.p256dh ? accountSubs[asi].keys.p256dh.length + ' car.' : '❌ manquant') + ' · auth : ' + (accountSubs[asi].keys && accountSubs[asi].keys.auth ? accountSubs[asi].keys.auth.length + ' car.' : '❌ manquant') + '</div>';
      }
      html += '<button class="btn-secondary" style="width:100%;margin-top:10px;" data-action="send-test-push" data-value="' + a.id + '"><i class="fa-solid fa-paper-plane"></i> Envoyer une notification test</button>';
      html += '<button class="link-btn" style="width:100%;margin-top:8px;font-size:11px;" data-action="send-test-push-empty" data-value="' + a.id + '"><i class="fa-solid fa-vial"></i> Test diagnostic — envoi sans contenu</button>';
    }
    html += '</div>';

    // ---- Diagnostic Firebase natif (app Capacitor) — séparé du Web
    // Push ci-dessus, un compte peut avoir les deux à la fois. ----
    var accountFcm = (state.fcmTokens || []).filter(function(t) { return t.accountId === a.id; });
    html += '<div class="glass-card" style="padding:14px;margin-top:10px;">';
    html += '<div style="font-weight:800;font-size:13.5px;margin-bottom:8px;"><i class="fa-solid fa-fire"></i> Notifications Firebase natif (app Capacitor)</div>';
    if (accountFcm.length === 0) {
      html += '<div style="font-size:12px;color:var(--danger);">❌ Aucun jeton Firebase enregistré — ce compte n\'utilise pas encore l\'app Capacitor, ou ne s\'y est pas encore abonné.</div>';
    } else {
      html += '<div style="font-size:12px;color:var(--accent);margin-bottom:8px;">✅ ' + accountFcm.length + ' appareil(s) abonné(s)</div>';
      for (var afi = 0; afi < accountFcm.length; afi++) {
        html += '<div style="font-size:10.5px;color:var(--text-dim);padding:3px 0;border-top:1px solid var(--border-color);">Abonné le ' + fmtDateTime(accountFcm[afi].createdAt) + ' · jeton : ' + esc((accountFcm[afi].token || '').slice(0, 30)) + '…</div>';
      }
      html += '<button class="btn-secondary" style="width:100%;margin-top:10px;" data-action="send-test-push-fcm" data-value="' + a.id + '"><i class="fa-solid fa-paper-plane"></i> Envoyer une notification test (Firebase)</button>';
    }
    html += '</div>';
  }
  // ---- Diagnostic COMPLET des notifications : un bouton, un rapport ----
  html += '<div class="glass-card" style="padding:14px;margin-top:10px;border:1.5px solid var(--accent);">';
  html += '<div style="font-weight:800;font-size:13.5px;margin-bottom:6px;"><i class="fa-solid fa-stethoscope"></i> Diagnostic complet des notifications</div>';
  html += '<div style="font-size:11px;color:var(--text-dim);margin-bottom:10px;">Teste tout en une fois (jetons, abonnements, envois, et réglages du téléphone si lancé depuis l\'application). Lancez-le depuis l\'application installée sur le téléphone concerné, puis copiez le rapport.</div>';
  html += '<button class="btn-primary" style="width:100%;" data-action="run-full-push-diagnostic" data-value="' + a.id + '"><i class="fa-solid fa-play"></i> Lancer le diagnostic complet</button>';
  if (state.pushDiagReport && state.pushDiagReportFor === a.id) {
    html += '<div style="font-family:monospace;font-size:10.5px;white-space:pre-wrap;word-break:break-word;background:var(--bg-body);border-radius:8px;padding:10px;margin-top:10px;">' + esc(state.pushDiagReport) + '</div>';
    html += '<button class="btn-secondary" style="width:100%;margin-top:8px;" data-action="copy-push-diagnostic"><i class="fa-solid fa-copy"></i> Copier le rapport</button>';
  }
  html += '</div>';
  // ---- Sécurité (visible uniquement par l'administration) ----
  html += '<div class="glass-card" style="padding:14px;margin-top:10px;">';
  html += '<div style="font-weight:800;font-size:13.5px;margin-bottom:8px;"><i class="fa-solid fa-shield-halved"></i> Sécurité (réservé à l\'administration)</div>';
  html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:12.5px;margin-bottom:12px;">';
  html += '<div><span style="color:var(--text-dim);">Date de naissance</span><br><strong>' + (a.birthDate ? esc(a.birthDate) : 'Protégée côté serveur (credentials)') + '</strong></div>';
  html += '<div><span style="color:var(--text-dim);">Mot de passe</span><br><strong>' + (a.hasPassword ? '🔒 Défini (protégé, jamais affiché)' : '— (pas encore défini)') + '</strong></div>';
  html += '<div style="grid-column:1/3;"><span style="color:var(--text-dim);">Code secret de récupération</span><br><strong>' + (a.hasRecoveryCode ? '🔒 Défini (protégé, jamais affiché)' : '— (pas encore généré)') + '</strong></div>';
  html += '</div>';
  html += '<label class="field-label" style="margin-top:0;">Définir un nouveau mot de passe pour ce compte</label>';
  html += '<div style="display:flex;gap:8px;">';
  html += '<input class="input" type="text" id="admin-new-password-input" placeholder="Nouveau mot de passe" style="flex:1;" />';
  html += '<button class="btn-primary" data-action="admin-set-new-password" data-value="' + a.id + '">Enregistrer</button>';
  html += '</div>';
  html += '</div>';

  // ---- Nommer / retirer le rôle Agent Sourcing — direct, sans mot de
  // passe à créer : la personne se connecte ensuite avec juste son nom
  // et son numéro, comme n'importe quel compte sans mot de passe défini.
  if (state.adminIsOwner) {
    html += '<div class="glass-card" style="padding:14px;margin-top:10px;">';
    html += '<div style="font-weight:800;font-size:13.5px;margin-bottom:8px;"><i class="fa-solid fa-building-flag"></i> Pôle Sounsouni</div>';
    if (a.isSourcingAgent) {
      html += '<div style="font-size:12px;color:var(--success);margin-bottom:10px;"><i class="fa-solid fa-circle-check"></i> Ce compte est responsable d\'un Pôle Sounsouni (statut permanent, indépendant du rôle affiché en ce moment).</div>';
      html += '<button class="btn-secondary" style="color:var(--danger);border-color:var(--danger);" data-action="admin-remove-agent-role" data-value="' + a.id + '"><i class="fa-solid fa-xmark"></i> Retirer ce rôle</button>';
    } else {
      html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:10px;">Fait de ce compte le responsable d\'un Pôle Sounsouni — il pourra vérifier les paiements et suivre les commandes des vendeurs internationaux qui le choisissent à leur inscription.</div>';
      html += '<button class="btn-primary" data-action="admin-make-agent-sourcing" data-value="' + a.id + '"><i class="fa-solid fa-user-check"></i> Nommer responsable Pôle Sounsouni</button>';
    }
    html += '</div>';
  }
  // ---- Adresses personnelles enregistrées par ce compte (en tant
  // qu'acheteur) — distinctes de l'adresse de la boutique ci-dessus,
  // visibles quel que soit le rôle du compte.
  if (Array.isArray(a.savedAddresses) && a.savedAddresses.length > 0) {
    html += '<div class="glass-card" style="padding:14px;margin-top:10px;">';
    html += '<div style="font-weight:800;font-size:13.5px;margin-bottom:8px;"><i class="fa-solid fa-location-dot"></i> Adresses personnelles enregistrées (' + a.savedAddresses.length + ')</div>';
    for (var sai = 0; sai < a.savedAddresses.length; sai++) {
      var sAddr = a.savedAddresses[sai];
      html += '<div class="card-row" style="margin-bottom:6px;">';
      html += '<div style="flex:1;"><div style="font-weight:700;font-size:12px;">' + esc(sAddr.label || 'Adresse') + '</div>';
      html += '<div style="font-size:11px;color:var(--text-dim);">' + esc(sAddr.quartier || '—') + ' · ' + esc(sAddr.commune || '—') + (sAddr.repere ? ' — ' + esc(sAddr.repere) : '') + '</div>';
      if (sAddr.lat != null && sAddr.lng != null) {
        html += '<div style="font-size:10.5px;color:var(--text-dim);">📍 ' + sAddr.lat.toFixed(5) + ', ' + sAddr.lng.toFixed(5) + ' · <a href="https://www.google.com/maps?q=' + sAddr.lat + ',' + sAddr.lng + '" target="_blank" style="color:var(--accent);">Voir sur la carte</a></div>';
      }
      html += '</div></div>';
    }
    html += '</div>';
  } else {
    html += '<div class="glass-card" style="padding:14px;margin-top:10px;">';
    html += '<div style="font-weight:800;font-size:13.5px;margin-bottom:4px;"><i class="fa-solid fa-location-dot"></i> Adresses personnelles enregistrées</div>';
    html += '<div style="font-size:11.5px;color:var(--text-dim);">Aucune adresse enregistrée par ce compte pour l\'instant.</div>';
    html += '</div>';
  }
  if (a.relaisApplicationStatus === "approved") {
    var relaisOrders = state.orders.filter(function(o) { return o.deliveryMode === "relais" && o.relaisShopId === a.id; });

    html += renderRelaisEarningsSection(relaisOrders);

    html += renderAdminActivityDateFilter();
    var relaisOrdersFiltered = filterByAdminActivityDate(relaisOrders, 'createdAt');
    html += '<div style="font-weight:800;font-size:13.5px;margin:16px 0 8px;"><i class="fa-solid fa-clock-rotate-left"></i> Toutes les commandes (activité)' + (adminActivityDateActive() ? ' — période filtrée' : '') + '</div>';
    if (relaisOrdersFiltered.length === 0) {
      html += '<div style="font-size:11.5px;color:var(--text-dim);">Aucune activité' + (adminActivityDateActive() ? ' sur cette période' : ' pour l\'instant') + '.</div>';
    } else {
      var relaisOrdersSorted = relaisOrdersFiltered.slice().sort(function(x, y) { return y.createdAt - x.createdAt; });
      var relaisShown = adminActivityDateActive() ? relaisOrdersSorted : relaisOrdersSorted.slice(0, 20);
      for (var rs = 0; rs < relaisShown.length; rs++) {
        var ro3 = relaisShown[rs];
        html += '<div class="card-row" style="cursor:pointer;" data-action="open-admin-order" data-value="' + ro3.id + '"><div style="flex:1;"><div style="font-weight:700;font-size:12px;">#' + ro3.id.slice(-5).toUpperCase() + ' — ' + esc(ro3.status) + '</div><div style="font-size:10.5px;color:var(--text-dim);">' + fmtDateTime(ro3.createdAt) + '</div></div><div style="font-weight:700;font-size:12px;">' + orderMoney(ro3.total, ro3) + '</div></div>';
      }
      if (!adminActivityDateActive() && relaisOrdersSorted.length > 20) {
        html += '<div style="font-size:10.5px;color:var(--text-dim);margin-top:6px;">+ ' + (relaisOrdersSorted.length - 20) + ' commande(s) plus ancienne(s) — utilisez le filtre par période ci-dessus pour tout voir.</div>';
      }
    }
  }

  // ---- Livraisons effectuées (livreur) — même principe, avec filtre par
  // période, pour que l'admin (Groupe 1 ou Groupe 2) puisse vérifier
  // l'activité réelle d'un livreur sur une plage de dates précise. ----
  if (a.role === "livreur" || a.livreurApplicationStatus === "approved") {
    var livOrdersAll = state.orders.filter(function(o) { return o.livreurId === a.id && o.status === "Livrée"; });
    var livParcelsAll = state.externalParcels.filter(function(p) { return p.livreurId === a.id && p.status === "Livré"; });
    var livTotalEarnings = livOrdersAll.reduce(function(s, o) { return s + (o.deliveryFee || 0); }, 0) + livParcelsAll.reduce(function(s, p) { return s + (p.deliveryFee || 0); }, 0);

    html += '<div class="glass-card" style="padding:14px;margin-top:16px;">';
    html += '<div style="font-weight:800;font-size:13.5px;margin-bottom:6px;"><i class="fa-solid fa-truck-fast"></i> Activité de livraison</div>';
    html += '<div style="display:flex;justify-content:space-between;font-size:13px;padding:4px 0;"><span>Livraisons effectuées (total)</span><span style="font-weight:700;">' + (livOrdersAll.length + livParcelsAll.length) + '</span></div>';
    html += '<div style="display:flex;justify-content:space-between;font-size:13px;padding:4px 0;color:var(--accent);"><span>Gains cumulés (total)</span><span style="font-weight:800;">' + money(livTotalEarnings) + '</span></div>';
    html += '</div>';

    html += renderAdminActivityDateFilter();
    var livOrdersFiltered = filterByAdminActivityDate(livOrdersAll, 'createdAt');
    var livParcelsFiltered = filterByAdminActivityDate(livParcelsAll, 'createdAt');
    var livCombined = livOrdersFiltered.map(function(o) { return { type: 'order', id: o.id, at: o.createdAt, amount: o.deliveryFee || 0, label: '#' + o.id.slice(-5).toUpperCase(), country: o.country }; })
      .concat(livParcelsFiltered.map(function(p) { return { type: 'parcel', id: p.id, at: p.createdAt, amount: p.deliveryFee || 0, label: esc(p.trackingNumber || 'Colis externe'), country: null }; }))
      .sort(function(x, y) { return y.at - x.at; });

    html += '<div style="font-weight:800;font-size:13.5px;margin:16px 0 8px;"><i class="fa-solid fa-clock-rotate-left"></i> Détail des livraisons' + (adminActivityDateActive() ? ' — période filtrée' : '') + '</div>';
    if (livCombined.length === 0) {
      html += '<div style="font-size:11.5px;color:var(--text-dim);">Aucune livraison' + (adminActivityDateActive() ? ' sur cette période' : ' pour l\'instant') + '.</div>';
    } else {
      var livShown = adminActivityDateActive() ? livCombined : livCombined.slice(0, 20);
      for (var lc = 0; lc < livShown.length; lc++) {
        var lci = livShown[lc];
        var clickAttr = lci.type === 'order' ? ' style="cursor:pointer;" data-action="open-admin-order" data-value="' + lci.id + '"' : '';
        html += '<div class="card-row"' + clickAttr + '><div style="flex:1;"><div style="font-weight:700;font-size:12px;">' + (lci.type === 'order' ? lci.label : '📦 ' + lci.label) + '</div><div style="font-size:10.5px;color:var(--text-dim);">' + fmtDateTime(lci.at) + '</div></div><div style="font-weight:700;font-size:12px;color:var(--accent);">' + money(lci.amount, lci.country) + '</div></div>';
      }
      if (!adminActivityDateActive() && livCombined.length > 20) {
        html += '<div style="font-size:10.5px;color:var(--text-dim);margin-top:6px;">+ ' + (livCombined.length - 20) + ' livraison(s) plus ancienne(s) — utilisez le filtre par période ci-dessus pour tout voir.</div>';
      }
    }
  }
  if (a.role === "vendeur") {
    html += '<button class="btn-secondary" style="margin-top:12px;' + (a.verified ? 'border-color:#2e9e4f;color:#2e9e4f;' : '') + '" data-action="toggle-account-verified" data-value="' + a.id + '"><i class="fa-solid fa-shield-check"></i> ' + (a.verified ? 'Boutique vérifiée ✓ (retirer)' : 'Marquer comme boutique vérifiée') + '</button>';
  }
  // ---- Comptes en double sur ce numéro (avant la protection anti-doublon
  // qui bloque désormais toute nouvelle création) — permet de fusionner
  // les vieux comptes fantômes dans le compte principal choisi par l'Admin,
  // sans perdre leurs produits/commandes/messages/avis au passage.
  var samePhoneAll = state.accounts.filter(function(sp) { return sp.phone === a.phone; });
  if (samePhoneAll.length > 1) {
    html += '<div class="glass-card" style="padding:12px;margin-top:10px;background:rgba(255,166,0,0.08);">';
    html += '<div style="font-size:12.5px;font-weight:700;color:#c77700;margin-bottom:6px;"><i class="fa-solid fa-triangle-exclamation"></i> ' + samePhoneAll.length + ' comptes trouvés pour ce même numéro (' + esc(a.phone) + ')</div>';
    html += '<div style="font-size:11px;color:var(--text-dim);margin-bottom:10px;">Probablement des doublons créés avant la protection actuelle. Choisissez le compte à garder comme principal — tout le reste (produits, commandes, messages, avis, favoris) sera transféré dedans, puis les autres comptes seront supprimés.</div>';
    for (var spi = 0; spi < samePhoneAll.length; spi++) {
      var spAcc = samePhoneAll[spi];
      var spCounts = getAccountDataCounts(spAcc.id);
      html += '<div class="card-row" style="margin-bottom:6px;">';
      html += '<div style="flex:1;"><div style="font-weight:700;font-size:12.5px;">' + esc(spAcc.shopName || spAcc.name) + (spAcc.id === a.id ? ' <span style="color:var(--accent);">(cette fiche)</span>' : '') + '</div>';
      html += '<div style="font-size:10.5px;color:var(--text-dim);">' + translateRoleLabel(spAcc.role) + ' · Créé le ' + fmtDateTime(spAcc.createdAt) + ' · ' + spCounts.products + ' produit(s), ' + spCounts.orders + ' commande(s), ' + spCounts.conversations + ' conversation(s)</div></div>';
      html += '<button class="btn-secondary" style="flex:0;font-size:11px;padding:6px 10px;" data-action="admin-merge-into-account" data-value="' + spAcc.id + '"><i class="fa-solid fa-code-merge"></i> Garder celui-ci</button>';
      html += '</div>';
    }
    html += '</div>';
  }
  if (a.hasRefusalAlert) {
    html += '<div class="glass-card" style="padding:12px;margin-top:10px;background:rgba(255,166,0,0.08);">';
    html += '<div style="font-size:12.5px;font-weight:700;color:#c77700;margin-bottom:4px;"><i class="fa-solid fa-triangle-exclamation"></i> Signalement : ' + (a.livreurRefusalCount || 0) + ' refus du livreur à la récupération</div>';
    html += '<div style="font-size:11px;color:var(--text-dim);margin-bottom:8px;">Le produit récupéré ne correspondait pas à l\'annonce, à plusieurs reprises.</div>';
    html += '<button class="link-btn" style="font-size:11px;" data-action="dismiss-refusal-alert" data-value="' + a.id + '">Marquer comme examiné</button>';
    html += '</div>';
  }
  html += '<button class="btn-secondary" style="margin-top:8px;' + (a.banned ? 'border-color:#2e9e4f;color:#2e9e4f;' : 'color:var(--danger);border-color:var(--danger);') + '" data-action="toggle-account-banned" data-value="' + a.id + '"><i class="fa-solid fa-ban"></i> ' + (a.banned ? 'Compte banni (réactiver)' : 'Bannir ce compte') + '</button>';
  html += '<button class="btn-secondary" style="margin-top:8px;color:var(--danger);border-color:var(--danger);" data-action="admin-delete-account" data-value="' + a.id + '"><i class="fa-solid fa-trash"></i> Supprimer ce compte</button>';
  html += '</div>';

  // ---- Connexions ----
  var logins = ((state.adminRevealedLogins && state.adminRevealedLogins.accountId === accountId) ? state.adminRevealedLogins.dates : []).slice().reverse();
  html += renderAdminDetailSection('Connexions', 'fa-right-to-bracket', accountId, 'logins', logins, function(ts) {
    return '<div class="card-row" style="padding:8px 12px;"><i class="fa-solid fa-right-to-bracket" style="color:var(--text-dim);margin-right:8px;"></i>' + fmtDateTime(ts) + '</div>';
  }, revealedLogins ? 'Aucune connexion enregistrée.' : 'Appuie sur "Voir" ci-dessus pour charger l\'historique.');

  // ---- Commandes passées (acheteur) ----
  var myOrders = state.orders.filter(function(o) { return o.buyerId === accountId; }).sort(function(x, y) { return y.createdAt - x.createdAt; });
  html += renderAdminDetailSection('Commandes passées', 'fa-receipt', accountId, 'orders', myOrders, function(o) {
    return '<div class="card-row" style="cursor:pointer;" data-action="open-admin-order" data-value="' + o.id + '"><div style="flex:1;"><div style="font-weight:700;font-size:12.5px;">#' + o.id.slice(-5).toUpperCase() + '</div><div style="font-size:11px;color:var(--text-dim);">' + fmtDateTime(o.createdAt) + ' · ' + o.status + '</div></div><div style="font-weight:700;font-size:12.5px;">' + (o.total != null ? orderMoney(o.total, o) : '—') + '</div></div>';
  }, 'Aucune commande.');

  // ---- Conversations (messages acheteur ↔ vendeur) — pouvoir admin étendu ----
  var myProductConvs = state.conversations.filter(function(c) { return c.buyerId === accountId || c.sellerId === accountId; }).sort(function(x, y) { return y.lastMessageTime - x.lastMessageTime; });
  html += renderAdminDetailSection('Messages (acheteur ↔ vendeur)', 'fa-comments', accountId, 'productconvs', myProductConvs, function(c) {
    var prod = null;
    for (var cp = 0; cp < state.products.length; cp++) { if (state.products[cp].id === c.productId) { prod = state.products[cp]; break; } }
    var otherRole = c.buyerId === accountId ? 'Vendeur' : 'Acheteur';
    return '<div class="card-row" style="cursor:pointer;" data-action="open-admin-conversation-view" data-value="' + c.id + '"><div style="flex:1;"><div style="font-weight:700;font-size:12.5px;">' + esc(prod ? prod.name : 'Produit supprimé') + '</div><div style="font-size:11px;color:var(--text-dim);">' + otherRole + ' · ' + esc(c.lastMessage || 'Aucun message') + '</div></div><i class="fa-solid fa-chevron-right" style="color:var(--text-dim);"></i></div>';
  }, 'Aucune conversation.');

  // ---- Produits publiés (vendeur) ----
  var myProducts = state.products.filter(function(p) { return p.sellerId === accountId; });
  html += renderAdminDetailSection('Produits publiés', 'fa-box', accountId, 'products', myProducts, function(p) {
    return '<div class="card-row"><div style="flex:1;"><div style="font-weight:700;font-size:12.5px;">' + esc(p.name) + '</div><div style="font-size:11px;color:var(--text-dim);">' + money(p.price) + (p.itemType === "service" ? ' · Service' : '') + '</div></div>' +
      '<button class="link-btn" data-action="admin-edit-product" data-value="' + p.id + '"><i class="fa-solid fa-pen"></i></button>' +
      '<button class="link-btn" style="color:var(--danger);" data-action="admin-delete-product" data-value="' + p.id + '"><i class="fa-solid fa-trash"></i></button></div>';
  }, 'Aucun produit publié.');

  // ---- Réservations ----
  var myBookings = state.bookings.filter(function(b) { return b.buyerId === accountId || b.sellerId === accountId; }).sort(function(x, y) { return y.createdAt - x.createdAt; });
  html += renderAdminDetailSection('Réservations', 'fa-calendar-check', accountId, 'bookings', myBookings, function(b) {
    return '<div class="card-row"><div style="flex:1;"><div style="font-weight:700;font-size:12.5px;">' + esc(b.productName) + '</div><div style="font-size:11px;color:var(--text-dim);">' + fmtDateTime(b.createdAt) + ' · ' + b.status + '</div></div></div>';
  }, 'Aucune réservation.');

  // ---- Avis laissés ----
  var myReviews = state.reviews.filter(function(r) { return r.userId === accountId; }).sort(function(x, y) { return y.createdAt - x.createdAt; });
  html += renderAdminDetailSection('Avis laissés', 'fa-star', accountId, 'reviews', myReviews, function(r) {
    return '<div class="card-row"><div style="flex:1;"><div style="font-weight:700;font-size:12.5px;">' + '⭐'.repeat(r.rating) + '</div><div style="font-size:11px;color:var(--text-dim);">' + fmtDateTime(r.createdAt) + '</div></div></div>';
  }, 'Aucun avis laissé.');

  // ---- Boosts achetés ----
  var myBoosts = state.boosts.filter(function(b) { return b.sellerId === accountId; }).sort(function(x, y) { return y.createdAt - x.createdAt; });
  html += renderAdminDetailSection('Boosts achetés', 'fa-rocket', accountId, 'boosts', myBoosts, function(b) {
    return '<div class="card-row"><div style="flex:1;"><div style="font-weight:700;font-size:12.5px;">' + boostTargetLabel(b) + '</div><div style="font-size:11px;color:var(--text-dim);">' + fmtDateTime(b.createdAt) + ' · ' + b.days + ' j · ' + money(b.price) + '</div></div></div>';
  }, 'Aucun boost acheté.');

  // ---- Produits consultés ----
  var views = ((a.behavior && a.behavior.views) || []).slice().reverse();
  html += renderAdminDetailSection('Produits consultés', 'fa-eye', accountId, 'views', views, function(v) {
    var vid = typeof v === "string" ? v : v.productId;
    var vat = typeof v === "string" ? null : v.viewedAt;
    var prod = null;
    for (var vp = 0; vp < state.products.length; vp++) { if (state.products[vp].id === vid) { prod = state.products[vp]; break; } }
    return '<div class="card-row"><div style="flex:1;"><div style="font-weight:700;font-size:12.5px;">' + esc(prod ? prod.name : 'Produit supprimé') + '</div><div style="font-size:11px;color:var(--text-dim);">' + fmtDateTime(vat) + '</div></div></div>';
  }, 'Aucun produit consulté.');

  // ---- Messagerie avec ce compte ----
  var accConvDetail = null;
  for (var acd = 0; acd < state.adminConversations.length; acd++) { if (state.adminConversations[acd].accountId === accountId) { accConvDetail = state.adminConversations[acd]; break; } }
  var msgs = accConvDetail ? accConvDetail.messages : [];
  html += '<div style="font-weight:800;font-size:13.5px;margin:18px 0 8px;"><i class="fa-solid fa-comments"></i> Messagerie (' + msgs.length + ')</div>';
  if (msgs.length === 0) {
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:8px;">Aucun message échangé avec ce compte.</div>';
  } else {
    html += '<div style="max-height:220px;overflow-y:auto;background:var(--bg-body);border-radius:12px;padding:10px;margin-bottom:8px;">';
    var toShowMsgs = msgs.slice(-10);
    for (var mi = 0; mi < toShowMsgs.length; mi++) {
      var m2 = toShowMsgs[mi];
      var fromAdmin = m2.senderRole === "admin";
      html += '<div style="margin-bottom:8px;text-align:' + (fromAdmin ? 'right' : 'left') + ';">';
      html += '<div style="display:inline-block;max-width:80%;padding:6px 10px;border-radius:10px;font-size:12px;background:' + (fromAdmin ? 'var(--accent)' : 'var(--bg-card)') + ';color:' + (fromAdmin ? '#fff' : 'var(--text-primary)') + ';">' + esc(m2.message) + '</div>';
      html += '<div style="font-size:9.5px;color:var(--text-dim);margin-top:2px;">' + fmtDateTime(m2.createdAt) + '</div>';
      html += '</div>';
    }
    html += '</div>';
  }
  html += '<div style="display:flex;gap:8px;">';
  html += '<input class="input" id="admin-reply-input" placeholder="Écrire à ' + esc(a.name) + '…" />';
  html += '<button class="btn-primary" style="flex:0;width:auto;padding:0 16px;" data-action="send-admin-reply" data-value="' + accountId + '"><i class="fa-solid fa-paper-plane"></i></button>';
  html += '</div>';

  // ---- Adresses enregistrées ----
  html += '<div class="glass-card" style="padding:16px;margin-top:14px;">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:10px;"><i class="fa-solid fa-location-dot"></i> Adresses enregistrées</div>';
  var revealedAddr = (state.adminRevealedAddresses && state.adminRevealedAddresses.accountId === accountId) ? state.adminRevealedAddresses.addresses : null;
  if (!revealedAddr) {
    html += '<button class="link-btn" data-action="open-reveal-account-addresses" data-value="' + accountId + '"><i class="fa-solid fa-lock"></i> ' + (state.adminIsOwner ? 'Voir les adresses (mot de passe requis)' : 'Voir les adresses (confirmation requise)') + '</button>';
  } else if (revealedAddr.length === 0) {
    html += '<div style="font-size:12px;color:var(--text-dim);">Aucune adresse enregistrée.</div>';
  } else {
    for (var addrI = 0; addrI < revealedAddr.length; addrI++) {
      var addrItem = revealedAddr[addrI];
      html += '<div class="card-row" style="margin-bottom:6px;">';
      html += '<div style="flex:1;"><div style="font-weight:700;font-size:12.5px;">' + esc(addrItem.label) + '</div><div style="font-size:11px;color:var(--text-dim);">' + esc(addrItem.commune) + ', ' + esc(addrItem.quartier) + (addrItem.repere ? ' — ' + esc(addrItem.repere) : '') + '</div></div>';
      if (state.adminIsOwner) {
        html += '<button class="link-btn" style="padding:4px;" data-action="admin-edit-address" data-value="' + accountId + '" data-addr="' + addrItem.id + '"><i class="fa-solid fa-pen"></i></button>';
        html += '<button class="link-btn" style="padding:4px;color:var(--danger);" data-action="admin-delete-address" data-value="' + accountId + '" data-addr="' + addrItem.id + '"><i class="fa-solid fa-trash"></i></button>';
      }
      html += '</div>';
    }
  }
  html += '</div>';

  // ---- Conversations acheteur-vendeur de ce compte ----
  html += '<div class="glass-card" style="padding:16px;margin-top:14px;">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:10px;"><i class="fa-solid fa-comments"></i> Conversations</div>';
  var accConvs = state.conversations.filter(function(c) { return c.buyerId === accountId || c.sellerId === accountId; });
  if (accConvs.length === 0) {
    html += '<div style="font-size:12px;color:var(--text-dim);">Aucune conversation.</div>';
  } else {
    for (var cvI = 0; cvI < accConvs.length; cvI++) {
      var cv = accConvs[cvI];
      var revealedMsgs = (state.adminRevealedMessages && state.adminRevealedMessages.conversationId === cv.id) ? state.adminRevealedMessages.messages : null;
      html += '<div style="border-bottom:1px solid var(--border-color);padding:8px 0;">';
      html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:4px;">Conversation #' + cv.id.slice(-5).toUpperCase() + ' · ' + fmtDateTime(cv.lastMessageTime || cv.createdAt) + '</div>';
      if (!revealedMsgs) {
        html += '<button class="link-btn" data-action="open-reveal-conversation-messages" data-value="' + cv.id + '"><i class="fa-solid fa-lock"></i> ' + (state.adminIsOwner ? 'Voir les messages (mot de passe requis)' : 'Voir les messages (confirmation requise)') + '</button>';
      } else if (revealedMsgs.length === 0) {
        html += '<div style="font-size:11.5px;color:var(--text-dim);">Aucun message.</div>';
      } else {
        for (var mI = 0; mI < revealedMsgs.length; mI++) {
          var rm = revealedMsgs[mI];
          html += '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:4px 0;">';
          html += '<div style="font-size:12px;flex:1;"><strong>' + esc(rm.senderName || "") + '</strong> — ' + (rm.isVoice ? '🎤 Message vocal' : (function (sp) { return (sp.pid ? snsChatProductCard(sp.pid) : '') + esc(sp.text); })(snsSplitProductMsg(rm.message))) + (rm.editedByAdmin ? ' <span style="font-size:9.5px;color:var(--text-dim);">(modifié par Admin)</span>' : '') + '<div style="font-size:9.5px;color:var(--text-dim);">' + fmtDateTime(rm.createdAt) + '</div></div>';
          if (state.adminIsOwner) {
            html += '<div style="display:flex;gap:4px;flex-shrink:0;">';
            if (!rm.isVoice) html += '<button class="link-btn" style="padding:4px;" data-action="admin-edit-message" data-value="' + cv.id + '" data-msg="' + rm.id + '"><i class="fa-solid fa-pen"></i></button>';
            html += '<button class="link-btn" style="padding:4px;color:var(--danger);" data-action="admin-delete-message" data-value="' + cv.id + '" data-msg="' + rm.id + '"><i class="fa-solid fa-trash"></i></button>';
            html += '</div>';
          }
          html += '</div>';
        }
      }
      html += '</div>';
    }
  }
  html += '</div>';

  return html;
};
__lzPro.renderAdminClaude = function renderAdminClaude() {
  var acc = getSettingDoc("claude_access") || {};
  var on = acc.enabled === true;
  var logDoc = getSettingDoc("claude_log") || {};
  var entries = Array.isArray(logDoc.entries) ? logDoc.entries : [];
  var official = (state.products || []).filter(function(p) { return p.sellerId === "sounsouni-officiel"; }).length;
  var html = '<div class="seasonal-effects-panel" style="margin-bottom:12px;">';
  html += '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">';
  html += '<div style="font-weight:700;font-size:14px;"><i class="fa-solid fa-robot"></i> Accès de Claude</div>';
  html += '<div class="flex-row"><span style="font-size:12px;color:var(--text-dim);">' + (on ? 'Activé' : 'Coupé') + '</span>';
  html += '<div class="toggle-switch ' + (on ? 'active' : '') + '" data-action="toggle-claude-access"><div class="toggle-knob"></div></div></div></div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-top:6px;line-height:1.5;">Coupé = Claude ne peut plus rien lire ni rien faire, immédiatement.' + (acc.changedAt ? ' Dernier changement : ' + esc(new Date(acc.changedAt).toLocaleString("fr-FR")) + (acc.changedBy ? ' (' + esc(acc.changedBy) + ')' : '') + '.' : '') + '</div>';
  html += '</div>';
  html += '<div class="seasonal-effects-panel" style="margin-bottom:12px;font-size:12px;line-height:1.6;">';
  html += '<div style="font-weight:700;font-size:13px;margin-bottom:6px;">Ce que Claude peut faire</div>';
  html += '<div>✅ Voir l\'état de Sounsouni (commandes, paiements, articles, litiges) <b>sans</b> les données personnelles (téléphones, adresses, noms des clients).</div>';
  html += '<div>✅ Publier, modifier ou retirer les articles de la boutique <b>Sounsouni Officiel</b> (' + official + ' article' + (official > 1 ? 's' : '') + ' aujourd\'hui).</div>';
  html += '<div>✅ Gérer les pubs VIP et quelques réglages d\'affichage du marché.</div>';
  html += '<div style="margin-top:6px;">⛔ Jamais : toucher aux articles des autres vendeurs, aux comptes, aux mots de passe, à l\'argent ou à cet interrupteur.</div>';
  html += '</div>';
  html += '<div class="seasonal-effects-panel">';
  html += '<div style="font-weight:700;font-size:13px;margin-bottom:8px;">Journal (' + entries.length + ')</div>';
  if (!entries.length) html += '<div style="font-size:12px;color:var(--text-dim);">Aucune action pour le moment.</div>';
  for (var i = 0; i < entries.length && i < 60; i++) {
    var e = entries[i] || {};
    html += '<div style="display:flex;gap:8px;padding:7px 0;border-top:1px solid var(--border-color);font-size:12px;">';
    html += '<div style="flex:0 0 auto;color:var(--text-dim);min-width:92px;">' + esc(new Date(e.at || 0).toLocaleString("fr-FR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })) + '</div>';
    html += '<div style="min-width:0;"><b>' + esc(CLAUDE_OP_LABELS[e.op] || e.op || "") + '</b>' + (e.summary ? ' — ' + esc(e.summary) : '') + '</div></div>';
  }
  html += '</div>';
  return html;
};
__lzPro.renderAdminEffects = function renderAdminEffects() {
  var e = state.seasonalEffects;
  var fxOn = isMarketFxEnabled();
  var html = '<div class="seasonal-effects-panel" style="margin-bottom:12px;">';
  html += '<div style="display:flex;justify-content:space-between;align-items:center;">';
  html += '<div style="font-weight:700;font-size:14px;"><i class="fa-solid fa-wand-magic-sparkles"></i> Effets animés du marché</div>';
  html += '<div class="flex-row"><span style="font-size:12px;color:var(--text-dim);">' + (fxOn ? 'Activé' : 'Désactivé') + '</span>';
  html += '<div class="toggle-switch ' + (fxOn ? 'active' : '') + '" data-action="toggle-market-fx"><div class="toggle-knob"></div></div></div>';
  html += '</div>';
  html += '<div style="font-size:11px;color:var(--text-dim);margin-top:4px;">Reflets, pulsations, balayages et changement automatique des articles « À la une ». Pour tout le monde. Coupé = application plus légère sur les petits téléphones.</div>';
  html += '</div>';
  html += '<div class="seasonal-effects-panel">';
  html += '<div style="display:flex;justify-content:space-between;align-items:center;">';
  html += '<div style="font-weight:700;font-size:14px;"><i class="fa-solid fa-sparkles"></i> Effets saisonniers</div>';
  html += '<div class="flex-row"><span style="font-size:12px;color:var(--text-dim);">Activé</span>';
  html += '<div class="toggle-switch ' + (e.enabled ? 'active' : '') + '" data-action="toggle-seasonal"><div class="toggle-knob"></div></div></div>';
  html += '</div>';
  html += '<div style="font-size:11px;color:var(--text-dim);margin-top:4px;">Ajoute des animations sur toute la plateforme.</div>';
  html += '<div class="effect-options">';
  var effects = ['none', 'snow', 'hearts', 'fireworks', 'mali'];
  var labels = ['Aucun', '❄️ Neige', '❤️ Cœurs', '🎆 Feux', '🇲🇱 Mali'];
  for (var i = 0; i < effects.length; i++) {
    html += '<button class="' + (e.effect === effects[i] ? 'active' : '') + '" data-action="set-seasonal-effect" data-value="' + effects[i] + '">' + labels[i] + '</button>';
  }
  html += '</div></div>';
  html += '<div style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:var(--radius);padding:14px;box-shadow:var(--shadow);">';
  html += '<div style="font-weight:700;font-size:13px;margin-bottom:8px;">Calendrier des fêtes</div>';
  html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:11px;">';
  for (var j = 0; j < HOLIDAYS.length; j++) {
    var h = HOLIDAYS[j];
    html += '<div style="background:var(--bg-body);padding:6px 10px;border-radius:8px;display:flex;align-items:center;gap:6px;">';
    html += '<span>' + h.emoji + '</span>';
    html += '<span style="font-weight:600;">' + h.name + '</span>';
    html += '<span style="color:var(--text-dim);font-size:10px;">' + h.day + '/' + h.month + '</span>';
    html += '</div>';
  }
  html += '</div>';
  html += '<div style="font-size:10px;color:var(--text-dim);margin-top:8px;">Les effets sont recommandés selon les fêtes proches.</div>';
  html += '</div>';
  return html;
};
__lzPro.renderAdminParcelDetailModal = function renderAdminParcelDetailModal() {
  var p = null;
  for (var i = 0; i < state.externalParcels.length; i++) {
    if (state.externalParcels[i].id === state.adminParcelDetailId) { p = state.externalParcels[i]; break; }
  }
  if (!p) return '';
  var html = '<div class="modal-overlay" id="parcel-detail-overlay" data-action="close-admin-parcel-detail"><div class="modal-sheet">';
  html += '<button class="modal-close" data-action="close-admin-parcel-detail"><i class="fa-solid fa-xmark"></i></button>';
  html += '<div class="section-title" style="margin-bottom:10px;">' + esc(p.trackingNumber) + '</div>';
  html += '<div style="display:flex;justify-content:space-between;margin-bottom:10px;"><span style="font-size:12px;color:var(--text-dim);">' + esc(p.platform) + '</span><span class="status-pill">' + translateStatus(p.status) + '</span></div>';
  html += '<div class="glass-card" style="padding:12px;margin-bottom:12px;">';
  html += '<div style="font-size:11px;font-weight:800;color:var(--text-dim);margin-bottom:6px;">Destinataire</div>';
  html += '<div style="font-size:13px;font-weight:700;">' + esc(p.recipientName) + '</div>';
  html += '<div style="font-size:12px;color:var(--text-dim);">' + esc(p.recipientPhone) + '</div>';
  if (p.description) html += '<div style="font-size:11.5px;color:var(--text-dim);margin-top:6px;">' + esc(p.description) + '</div>';
  html += '</div>';
  html += '<button class="link-btn" style="font-size:11.5px;margin-bottom:12px;" data-action="open-admin-account-detail" data-value="' + p.relaisShopId + '"><i class="fa-solid fa-shop"></i> ' + esc(p.relaisShopName) + ' — voir le compte</button>';
  html += '<div style="background:var(--bg-body);border-radius:10px;padding:10px;">';
  html += '<div style="font-size:11px;font-weight:800;color:var(--text-dim);margin-bottom:6px;"><i class="fa-solid fa-clock-rotate-left"></i> ' + t("order_full_history") + '</div>';
  for (var h = 0; h < p.statusHistory.length; h++) {
    var step = p.statusHistory[h];
    html += '<div style="display:flex;justify-content:space-between;font-size:11.5px;padding:3px 0;' + (h > 0 ? 'border-top:1px dashed var(--border-color);' : '') + '">';
    html += '<span style="font-weight:700;">' + esc(step.status) + '</span><span style="color:var(--text-dim);white-space:nowrap;margin-left:8px;">' + fmtDateTime(step.at) + '</span>';
    html += '</div>';
  }
  html += '</div></div></div>';
  return html;
};
__lzPro.renderAdminSecurity = function renderAdminSecurity() {
  var ownerCreds = getAdminCredentials("owner");
  var html = '';

  // ---- Pièges à robots : alertes (Admin principal uniquement) ----
  if (state.adminIsOwner) {
    var alerts = state.securityAlerts || [];
    var dayAgo = Date.now() - 24 * 3600 * 1000;
    var last24 = alerts.filter(function(a) { return (a.at || 0) > dayAgo; }).length;
    html += '<div class="glass-card" style="padding:14px;margin-bottom:14px;">';
    html += '<div style="font-weight:800;font-size:13.5px;margin-bottom:4px;"><i class="fa-solid fa-spider"></i> Pièges à robots</div>';
    html += '<div style="font-size:11px;color:var(--text-dim);margin-bottom:10px;">Champs et collections pièges dans la base, champs invisibles et chronomètre dans les formulaires. Chaque tentative est bloquée puis listée ici.</div>';
    html += '<div style="font-size:12.5px;margin-bottom:8px;">' + (alerts.length ? '<strong>' + last24 + '</strong> alerte(s) ces dernières 24 h · ' + alerts.length + ' au total (200 dernières)' : '✅ Aucune tentative détectée.') + '</div>';
    alerts.slice(0, 30).forEach(function(a) {
      var icon = a.type === "formulaire" ? "fa-keyboard" : (a.type === "limite" ? "fa-gauge-high" : (a.type === "collection_piege" ? "fa-box-open" : "fa-user-secret"));
      html += '<div style="border-left:3px solid var(--danger);padding:6px 10px;margin-bottom:6px;background:var(--bg-body);border-radius:6px;">';
      html += '<div style="font-size:11px;color:var(--text-dim);"><i class="fa-solid ' + icon + '"></i> ' + fmtDateTime(a.at) + (a.ip && a.ip !== '?' ? ' · IP ' + esc(a.ip) : '') + '</div>';
      html += '<div style="font-size:12px;">' + esc(a.detail || a.type || '') + '</div>';
      html += '</div>';
    });
    html += '</div>';
  }

  if (state.adminIsOwner && !state.adminCountryScope) {
    var xrCc = adminIntlCountry();
    var xrCfg = getExchangeRateConfig(xrCc), xrSym = intlSym(xrCc);
    html += '<div class="glass-card" style="padding:14px;margin-bottom:16px;">';
    html += '<div style="font-weight:800;font-size:14px;margin-bottom:6px;"><i class="fa-solid fa-money-bill-transfer"></i> Taux de change → FCFA</div>';
    html += renderAdminIntlCountryPicker();
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:12px;">' + esc(intlCurrencyName(xrCc)) + ' → FCFA. Utilisé pour convertir les prix des vendeurs, agents et transitaires de ce pays. En mode automatique, le taux se met à jour tout seul une fois par jour.</div>';
    if (xrCfg.currency === "EUR") {
      html += '<div style="font-size:12px;color:var(--text-secondary);">Taux fixe : <b>1 € = 655,957 FCFA</b> (parité officielle, rien à régler).</div>';
    } else {
      html += '<div style="display:flex;gap:8px;margin-bottom:12px;">';
      html += '<button class="btn-secondary' + (xrCfg.mode === "auto" ? " active" : "") + '" style="flex:1;' + (xrCfg.mode === "auto" ? "border-color:var(--accent);color:var(--accent);" : "") + '" data-action="set-exchange-rate-mode" data-value="auto">Automatique</button>';
      html += '<button class="btn-secondary' + (xrCfg.mode === "manual" ? " active" : "") + '" style="flex:1;' + (xrCfg.mode === "manual" ? "border-color:var(--accent);color:var(--accent);" : "") + '" data-action="set-exchange-rate-mode" data-value="manual">Manuel</button>';
      html += '</div>';
      if (xrCfg.mode === "auto") {
        html += '<div style="font-size:12px;color:var(--text-secondary);">Taux actuel : <b>1 ' + xrSym + ' = ' + Number(getInrToXofRate(xrCc)).toFixed(2) + ' FCFA</b>';
        html += xrCfg.autoRateFetchedAt ? ' <span style="color:var(--text-dim);">(mis à jour ' + relativeTimeAgo(xrCfg.autoRateFetchedAt) + ')</span>' : ' <span style="color:var(--text-dim);">(pas encore récupéré — valeur de secours utilisée)</span>';
        html += '</div>';
      } else {
        html += '<label class="field-label" style="margin-top:0;">1 ' + esc(intlCurrencyName(xrCc)) + ' = combien de FCFA ?</label>';
        html += '<input class="input" type="number" step="0.01" id="manual-exchange-rate-input" value="' + xrCfg.manualRate + '" data-action-input="manual-exchange-rate" />';
      }
    }
    html += '</div>';
  }

  // ---- Diagnostic de taille — toujours visible, pour voir exactement ce
  // qui prend de la place, indépendamment des autres outils ci-dessous. ----
  var sizeDiag = computeStateSizeBreakdown();
  html += '<div class="glass-card" style="padding:14px;margin-bottom:16px;">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:6px;"><i class="fa-solid fa-chart-simple"></i> Diagnostic de taille</div>';
  html += '<div class="mono" style="font-size:20px;font-weight:700;color:var(--accent);margin-bottom:8px;">' + (sizeDiag.total > 1024 ? (sizeDiag.total / 1024).toFixed(2) + ' Mo' : sizeDiag.total + ' Ko') + '</div>';
  html += '<div style="font-size:10px;color:var(--text-dim);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:6px;">Les plus gros postes</div>';
  for (var sdi = 0; sdi < Math.min(sizeDiag.breakdown.length, 15); sdi++) {
    var sd = sizeDiag.breakdown[sdi];
    html += '<div style="display:flex;justify-content:space-between;font-size:12px;padding:3px 0;border-bottom:1px solid var(--border-color);"><span>' + esc(sd.key) + (sd.count != null ? ' (' + sd.count + ')' : '') + '</span><span style="font-weight:700;">' + (sd.sizeKB > 1024 ? (sd.sizeKB / 1024).toFixed(2) + ' Mo' : sd.sizeKB + ' Ko') + '</span></div>';
  }
  html += '</div>';

  // ---- Ce que le navigateur rapporte lui-même (rempli après coup, car
  // l'information est asynchrone — voir renderPendingStorageReport). ----
  html += '<div class="glass-card" style="padding:14px;margin-bottom:16px;" id="browser-storage-report" data-storage-report-pending="1">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:6px;"><i class="fa-solid fa-hard-drive"></i> Ce que le navigateur voit réellement</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);">Chargement…</div>';
  html += '</div>';

  // ---- Nettoyage des vieilles photos enregistrées en base64 (avant
  // Supabase Storage) — cause la plus fréquente de "stockage plein" sur
  // le téléphone. ----
  var embeddedPhotos = scanForEmbeddedPhotos();
  if (embeddedPhotos.length > 0) {
    var totalKB = embeddedPhotos.reduce(function(s, e) { return s + e.sizeKB; }, 0);
    html += '<div class="glass-card" style="padding:14px;margin-bottom:16px;border:1.5px solid var(--danger);">';
    html += '<div style="font-weight:800;font-size:14px;margin-bottom:6px;"><i class="fa-solid fa-broom"></i> Vieilles photos à nettoyer (' + embeddedPhotos.length + ')</div>';
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:10px;">Enregistrées directement dans les données avant la mise en place de Supabase Storage — environ ' + (totalKB > 1024 ? (totalKB / 1024).toFixed(1) + ' Mo' : totalKB + ' Ko') + ' à libérer. Les retirer efface la photo concernée (la personne peut en renvoyer une, stockée correctement cette fois).</div>';
    for (var epi = 0; epi < Math.min(embeddedPhotos.length, 10); epi++) {
      var ep = embeddedPhotos[epi];
      html += '<div style="display:flex;justify-content:space-between;font-size:12px;padding:3px 0;"><span>' + esc(ep.label) + ' — ' + esc(ep.field) + '</span><span style="color:var(--text-dim);">' + ep.sizeKB + ' Ko</span></div>';
    }
    if (embeddedPhotos.length > 10) html += '<div style="font-size:11px;color:var(--text-dim);margin-top:4px;">+ ' + (embeddedPhotos.length - 10) + ' autre(s)</div>';
    html += '<button class="btn-primary" style="width:100%;margin-top:10px;background:var(--danger);" data-action="clean-embedded-photos"><i class="fa-solid fa-trash"></i> Tout nettoyer</button>';
    html += '</div>';
  }

  // ---- Demandes de récupération de mot de passe ("code perdu") ----
  var recoveryReqs = (state.passwordRecoveryRequests || []).filter(function(r) { return r.status === "pending"; });
  html += '<div class="glass-card" style="padding:14px;margin-bottom:16px;' + (recoveryReqs.length > 0 ? 'border:1.5px solid var(--accent);' : '') + '">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:10px;"><i class="fa-solid fa-key"></i> Demandes de récupération de mot de passe (' + recoveryReqs.length + ')</div>';
  if (recoveryReqs.length === 0) {
    html += '<div style="font-size:12px;color:var(--text-dim);">Aucune demande en attente.</div>';
  } else {
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:10px;">Vérifiez l\'identité de la personne (appel téléphonique recommandé) avant de définir un nouveau mot de passe sur son compte.</div>';
    for (var rq = 0; rq < recoveryReqs.length; rq++) {
      var req = recoveryReqs[rq];
      html += '<div style="background:var(--bg-body);border-radius:10px;padding:10px;margin-bottom:8px;">';
      html += '<div style="font-size:12.5px;font-weight:700;">' + esc(req.name) + '</div>';
      html += '<div style="font-size:11px;color:var(--text-dim);margin-bottom:4px;">' + esc(req.phone || '—') + ' · ' + esc(req.email || '—') + ' · né(e) le ' + esc(req.birthDate || '—') + '</div>';
      html += '<div style="font-size:10.5px;color:var(--text-dim);margin-bottom:8px;">Demandé le ' + fmtDateTime(req.createdAt) + '</div>';
      html += '<div style="display:flex;gap:8px;">';
      html += '<button class="link-btn" style="font-size:11.5px;" data-action="open-admin-account-detail" data-value="' + req.accountId + '"><i class="fa-solid fa-user"></i> Voir le compte</button>';
      html += '<button class="link-btn" style="font-size:11.5px;color:var(--danger);" data-action="dismiss-recovery-request" data-value="' + req.id + '"><i class="fa-solid fa-xmark"></i> Ignorer</button>';
      html += '</div>';
      html += '</div>';
    }
  }
  html += '</div>';

  html += '<div class="glass-card" style="padding:14px;margin-bottom:16px;">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:6px;"><i class="fa-solid fa-crown"></i> Identifiants — Groupe 1 (Accès complet)</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:12px;">Le mot de passe est protégé — il ne s\'affiche jamais ici. Laisse le champ vide pour ne rien changer, ou tape un nouveau mot de passe pour le remplacer.</div>';
  html += '<label class="field-label" style="margin-top:0;">Nom d\'utilisateur</label>';
  html += '<input class="input" id="owner-cred-user" value="' + esc(ownerCreds.username) + '" data-action-input="owner-cred-username" />';
  html += '<label class="field-label">Nouveau mot de passe (laisser vide pour garder l\'actuel)</label>';
  html += '<div style="position:relative;"><input class="input" type="password" id="owner-cred-pass" value="" style="padding-right:44px;" placeholder="🔒 Protégé — tapez pour remplacer" data-action-input="owner-cred-password" /><button type="button" class="pw-eye-btn" data-action="toggle-pw-visibility" style="position:absolute;right:6px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--text-dim);padding:8px;"><i class="fa-solid fa-eye"></i></button></div>';
  html += '</div>';

  html += '<div class="glass-card" style="padding:14px;">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:6px;"><i class="fa-solid fa-user-tie"></i> Groupe 2 (Accès limité) — par numéro, sans mot de passe</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:12px;">Ajoute directement le numéro d\'un compte Sounsouni existant : dès qu\'il se connecte avec ce numéro, il peut basculer vers cet espace sans rien saisir. Retire le numéro pour couper l\'accès.</div>';
  html += '<div style="display:flex;gap:8px;margin-bottom:10px;">';
  html += '<input class="input" id="g2-global-phone" placeholder="Numéro (ex : 70 00 00 00)" data-format="phone" style="flex:1;" />';
  html += '<button class="btn-primary" style="flex:0;padding:0 16px;" data-action="add-group2-global"><i class="fa-solid fa-plus"></i></button>';
  html += '</div>';
  var g2List = state.group2GlobalWhitelist || [];
  if (g2List.length === 0) {
    html += '<div style="font-size:11.5px;color:var(--text-dim);">Aucun numéro autorisé pour l\'instant.</div>';
  } else {
    for (var g2i = 0; g2i < g2List.length; g2i++) {
      var g2w = g2List[g2i];
      var g2Acc = findAccountByPhone(g2w.phone);
      html += '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-top:1px solid var(--border-color);">';
      html += '<div><div style="font-weight:700;font-size:12.5px;">' + esc(g2Acc ? g2Acc.name : (g2w.name || "Compte")) + '</div><div style="font-size:11px;color:var(--text-dim);">' + esc(g2w.phone) + '</div></div>';
      html += '<button class="link-btn" style="color:var(--danger);" data-action="remove-group2-global" data-value="' + esc(g2w.id) + '"><i class="fa-solid fa-trash"></i></button>';
      html += '</div>';
    }
  }
  html += '</div>';

  html += '<div class="glass-card" style="padding:14px;margin-top:16px;">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:6px;"><i class="fa-solid fa-building-flag"></i> Pôle Sounsouni (Chine, Inde…) — par numéro, sans mot de passe</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:12px;">Section séparée du Groupe 2 : un numéro ajouté ici bascule directement vers l\'espace Pôle Sounsouni (jamais vers l\'Admin) via le même bouton "Administration".</div>';
  html += '<div style="display:flex;gap:8px;margin-bottom:10px;">';
  html += '<input class="input" id="sourcing-agent-phone" placeholder="Numéro (ex : 70 00 00 00)" data-format="phone" style="flex:1;min-width:0;" />';
  html += '<button class="btn-primary" style="flex:0;padding:0 16px;" data-action="add-sourcing-agent-whitelist"><i class="fa-solid fa-plus"></i></button>';
  html += '</div>';
  html += '<label class="field-label" style="margin-top:0;font-size:10.5px;">Pays du Pôle (il ne verra que les vendeurs de ce pays)</label>';
  html += '<select class="input" id="sourcing-agent-country" style="margin-bottom:10px;">' + intlAllCountries().map(function(cc) { return '<option value="' + esc(cc) + '">' + esc(intlFlagLabel(cc)) + '</option>'; }).join('') + '</select>';
  var saList = state.sourcingAgentWhitelist || [];
  if (saList.length === 0) {
    html += '<div style="font-size:11.5px;color:var(--text-dim);">Aucun numéro autorisé pour l\'instant.</div>';
  } else {
    for (var sai = 0; sai < saList.length; sai++) {
      var saw = saList[sai];
      var saAcc = findAccountByPhone(saw.phone);
      html += '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-top:1px solid var(--border-color);">';
      html += '<div style="min-width:0;"><div style="font-weight:700;font-size:12.5px;">' + esc(saAcc ? saAcc.name : (saw.name || "Compte")) + '</div><div style="font-size:11px;color:var(--text-dim);">' + esc(saw.phone) + ' · ' + esc(saw.country || (saAcc && saAcc.country) || INTL_DEFAULT_COUNTRY) + '</div></div>';
      html += '<button class="link-btn" style="color:var(--danger);" data-action="remove-sourcing-agent-whitelist" data-value="' + esc(saw.id) + '"><i class="fa-solid fa-trash"></i></button>';
      html += '</div>';
      html += '<div style="display:flex;gap:6px;margin:0 0 8px;min-width:0;"><select class="input" id="sa-country-' + esc(saw.id) + '" style="flex:1;min-width:0;font-size:12px;">' + intlAllCountries().map(function(cc) { return '<option value="' + esc(cc) + '"' + (cc === (saw.country || INTL_DEFAULT_COUNTRY) ? ' selected' : '') + '>' + esc(intlFlagLabel(cc)) + '</option>'; }).join('') + '</select><button class="btn-secondary" style="flex:0 0 auto;width:auto;padding:0 12px;font-size:12px;" data-action="set-sourcing-agent-country" data-value="' + esc(saw.id) + '">Changer le pays</button></div>';
    }
  }
  html += '</div>';

  // ---- Admins nationaux (expansion internationale) — réservé au Groupe 1
  // global uniquement, jamais visible par un admin national lui-même. ----
  if (state.adminIsOwner && !state.adminCountryScope) {
    var naSearch = (state.adminNationalSearch || "").toLowerCase().trim();
    var naListFiltered = state.nationalAdmins;
    if (naSearch) naListFiltered = naListFiltered.filter(function(na) { return na.country.toLowerCase().indexOf(naSearch) !== -1; });
    var naCollapsed = !!state.collapsedAdminSections.nationalAdminsList;
    html += '<div class="glass-card" style="padding:14px;margin-top:16px;">';
    html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">';
    html += '<div style="font-weight:800;font-size:14px;"><i class="fa-solid fa-earth-africa"></i> Admins nationaux (' + state.nationalAdmins.length + ')</div>';
    html += '<button class="link-btn" style="padding:6px;" data-action="toggle-admin-section" data-value="nationalAdminsList"><i class="fa-solid ' + (naCollapsed ? 'fa-chevron-down' : 'fa-chevron-up') + '"></i></button>';
    html += '</div>';
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:10px;">Un admin par pays étendu, avec le même pouvoir que toi mais limité à ce pays — et ses propres employés, à pouvoir limité comme les tiens.</div>';
    if (state.nationalAdmins.length > 5) html += '<input class="input" style="margin-bottom:12px;" placeholder="Rechercher un pays…" value="' + esc(state.adminNationalSearch || "") + '" data-action-input="admin-national-search" />';
    if (!naCollapsed) {
    for (var nai = 0; nai < naListFiltered.length; nai++) {
      var na = naListFiltered[nai];
      html += '<div style="background:var(--bg-body);border-radius:12px;padding:12px;margin-bottom:10px;">';
      html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><div style="font-weight:800;font-size:13px;">' + esc(na.country) + '</div><button class="link-btn" style="color:var(--danger);font-size:11px;" data-action="remove-national-admin" data-value="' + na.id + '"><i class="fa-solid fa-trash"></i></button></div>';
      html += '<label class="field-label" style="margin-top:0;font-size:10px;">Identifiants admin national (pouvoir complet, ce pays)</label>';
      html += '<input class="input" style="margin-bottom:6px;" value="' + esc(na.ownerUsername) + '" data-action-input="national-owner-username" data-config="' + na.id + '" placeholder="Nom d\'utilisateur" />';
      html += '<div style="position:relative;"><input class="input" type="password" value="" style="padding-right:44px;" placeholder="🔒 Protégé — tapez pour remplacer" data-action-input="national-owner-password" data-config="' + na.id + '" /><button type="button" class="pw-eye-btn" data-action="toggle-pw-visibility" style="position:absolute;right:6px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--text-dim);padding:8px;"><i class="fa-solid fa-eye"></i></button></div>';
      html += '<label class="field-label" style="font-size:10px;">Groupe 2 de ce pays — par numéro, sans mot de passe</label>';
      html += '<div style="display:flex;gap:8px;margin-bottom:8px;">';
      html += '<input class="input" id="g2-national-phone-' + na.id + '" placeholder="Numéro (ex : 70 00 00 00)" data-format="phone" style="flex:1;" />';
      html += '<button class="btn-primary" style="flex:0;padding:0 14px;" data-action="add-group2-national" data-value="' + na.id + '"><i class="fa-solid fa-plus"></i></button>';
      html += '</div>';
      var naG2List = na.employeeWhitelist || [];
      if (naG2List.length === 0) {
        html += '<div style="font-size:11px;color:var(--text-dim);margin-bottom:8px;">Aucun numéro autorisé pour l\'instant.</div>';
      } else {
        for (var nag2i = 0; nag2i < naG2List.length; nag2i++) {
          var nag2w = naG2List[nag2i];
          var nag2Acc = findAccountByPhone(nag2w.phone);
          html += '<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-top:1px solid var(--border-color);">';
          html += '<div><div style="font-weight:700;font-size:11.5px;">' + esc(nag2Acc ? nag2Acc.name : (nag2w.name || "Compte")) + '</div><div style="font-size:10px;color:var(--text-dim);">' + esc(nag2w.phone) + '</div></div>';
          html += '<button class="link-btn" style="color:var(--danger);" data-action="remove-group2-national" data-value="' + esc(nag2w.id) + '" data-config="' + na.id + '"><i class="fa-solid fa-trash"></i></button>';
          html += '</div>';
        }
      }
      html += '<label class="field-label" style="font-size:10px;"><i class="fa-solid fa-lock"></i> Statut (visible uniquement par toi)</label>';
      html += '<button class="vendor-hub-card" style="padding:10px;" data-action="toggle-national-partner" data-value="' + na.id + '"><i class="fa-solid ' + (na.isPartner ? 'fa-toggle-on' : 'fa-toggle-off') + '" style="color:' + (na.isPartner ? 'var(--accent)' : 'var(--text-dim)') + ';"></i><div><div class="vh-title" style="font-size:12px;">' + (na.isPartner ? 'Partenaire (touche une commission)' : 'Administrateur embauché (pas de commission)') + '</div></div></button>';
      if (na.isPartner) {
        html += '<label class="field-label" style="font-size:10px;">Sa part de commission (%)</label>';
        html += '<input class="input" type="number" value="' + (na.commissionRate != null ? na.commissionRate : '') + '" data-action-input="national-commission-rate" data-config="' + na.id + '" placeholder="Ex : 15" />';
      }
      html += '</div>';
    }
    }
    html += '<button class="btn-secondary" data-action="add-national-admin"><i class="fa-solid fa-plus"></i> Ajouter un admin national</button>';
    html += '</div>';
  }

  return html;
};
__lzPro.renderAdminInternational = function renderAdminInternational() {
  if (!state.adminIsOwner || state.adminCountryScope) return '<div class="empty-state"><i class="fa-solid fa-lock"></i><div class="title">Réservé au Groupe 1 global</div></div>';

  var selected = state.adminInternationalCountry || null;
  var intlCities = getInternationalCities();
  var countriesWithCities = [];
  for (var cwc0 = 0; cwc0 < intlCities.length; cwc0++) {
    if (countriesWithCities.indexOf(intlCities[cwc0].country) === -1) countriesWithCities.push(intlCities[cwc0].country);
  }
  var allCountries = ["Mali"].concat(countriesWithCities);
  var html = '';

  if (!selected) {
    // ---- Vue d'ensemble : tous les pays ----
    var totalVilles = intlCities.length;
    var totalQuartiers = intlCities.reduce(function(sum, c) { return sum + (c.quartiers || []).length; }, 0);
    html += '<div class="kpi-grid" style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-bottom:20px;">';
    html += '<div class="kpi" style="--kpi-color:var(--mc-cyan);background:var(--mc-panel);border:1px solid var(--mc-line);border-radius:10px;padding:14px;"><div style="font-size:9.5px;text-transform:uppercase;color:var(--mc-dim);letter-spacing:1px;">Pays configurés</div><div class="mono" style="font-size:22px;font-weight:700;">' + allCountries.length + '</div></div>';
    html += '<div class="kpi" style="--kpi-color:var(--mc-green);background:var(--mc-panel);border:1px solid var(--mc-line);border-radius:10px;padding:14px;"><div style="font-size:9.5px;text-transform:uppercase;color:var(--mc-dim);letter-spacing:1px;">Villes / Quartiers</div><div class="mono" style="font-size:22px;font-weight:700;">' + totalVilles + ' / ' + totalQuartiers + '</div></div>';
    html += '</div>';

    html += '<div style="font-size:11px;text-transform:uppercase;letter-spacing:2px;color:var(--mc-dim);font-weight:700;margin-bottom:10px;">Pays — touchez pour ouvrir</div>';
    html += '<div class="mc-tiles">';
    for (var aci = 0; aci < allCountries.length; aci++) {
      var acCountry = allCountries[aci];
      var acCities = intlCities.filter(function(c) { return c.country === acCountry; });
      var acFlag = "";
      for (var accc = 0; accc < COUNTRY_CODES.length; accc++) { if (COUNTRY_CODES[accc].country === acCountry) { acFlag = COUNTRY_CODES[accc].label.split(" ")[0]; break; } }
      var acNA = state.nationalAdmins.find(function(n) { return n.country === acCountry; });
      html += '<button class="mc-tile" data-action="open-admin-international-country" data-value="' + esc(acCountry) + '">';
      html += '<div class="mc-tile-icon" style="font-size:16px;">' + acFlag + '</div>';
      html += '<div class="mc-tile-name">' + esc(acCountry) + '</div>';
      html += '<div style="font-size:10px;color:var(--mc-dim);">' + acCities.length + ' ville(s)' + (acCountry !== "Mali" ? (acNA ? ' · admin actif' : ' · pas d\'admin') : '') + '</div>';
      html += '</button>';
    }
    html += '</div>';

    // ---- Tarifs de transport international (vendeurs internationaux) ----
    // En roupies (INR), comme les prix des vendeurs indiens — convertis en
    // FCFA au paiement avec le taux du jour. Le transport facturé = le plus
    // élevé entre le poids réel et le poids volumétrique (volume × 167),
    // multiplié par le tarif au kilo, avec un minimum par envoi.
    var isCc = adminIntlCountry(), isSym = intlSym(isCc);
    state._intlCtx = isCc;
    var isCfg = getInternationalShippingConfig(isCc);
    var tbl = isCfg.airTable || defaultInternationalShippingConfig().airTable;
    // Exemple chiffré : un colis de 5 kg, pour vérifier les réglages d'un coup d'œil.
    var ex = (function() { var row = tbl.find(function(r) { return r[0] >= 5; }) || tbl[tbl.length - 1]; var base = row[1]; var gst = Math.round(base * (Number(isCfg.gstPct) || 0) / 100); var mg = Math.round((base + gst) * (Number(isCfg.marginPct) || 0) / 100); var r = getInrToXofRate(isCc); return { base: base, gst: gst, mg: mg, xof: Math.round((base + gst + mg) * r) }; })();
    var num = function(id, label, val, step) { return '<div style="flex:1 1 120px;min-width:0;"><label class="field-label" style="margin-top:6px;font-size:10.5px;">' + label + '</label><input class="input" type="number" min="0" step="' + (step || 1) + '" id="' + id + '" value="' + esc(String(val)) + '" style="width:100%;min-width:0;" /></div>'; };
    html += '<div class="glass-card" style="padding:14px;margin-top:20px;">';
    html += '<div style="font-weight:800;font-size:14px;margin-bottom:6px;"><i class="fa-solid fa-plane"></i> Transport depuis ' + esc(intlFrom(isCc)) + ' (avion)</div>';
    html += renderAdminIntlCountryPicker();
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:8px;line-height:1.5;">Calcul colis par colis, livré à l\'aéroport de Bamako. Poids facturé = le plus élevé entre le poids réel et le poids de place (L × l × H ÷ 5 000), minimum 0,5 kg. Tableau du partenaire : 0,5 kg = ' + tbl[0][1].toLocaleString("fr-FR") + ' ' + isSym + ' … ' + tbl[tbl.length - 1][0] + ' kg = ' + tbl[tbl.length - 1][1].toLocaleString("fr-FR") + ' ' + isSym + ', puis un prix au kilo jusqu\'au poids maximum d\'un colis. Au-delà, la commande est partagée en plusieurs colis égaux, chacun calculé avec le tableau. Le bateau se fait sur devis.</div>';
    html += '<div style="display:flex;flex-wrap:wrap;gap:8px;">';
    html += num("intl-air-perkg", "Prix / kg au-delà du tableau (" + isSym + ")", isCfg.airPerKgAbove20);
    html += num("intl-air-max", "Poids maximum d'un colis (kg)", isCfg.airMaxKg);
    html += num("intl-air-gst", (isCc === INTL_DEFAULT_COUNTRY ? "Taxe indienne GST (%)" : "Taxe du pays de départ (%)"), isCfg.gstPct, 0.5);
    html += num("intl-air-margin", "Frais Sounsouni (%)", isCfg.marginPct, 0.5);
    var dutyNow = isCfg.customsDutyPct != null ? isCfg.customsDutyPct : (isCfg.customsPct || 0);
    html += num("intl-air-duty", "Droits de douane (%)", dutyNow, 0.5);
    html += num("intl-air-vat", "TVA Mali (%)", isCfg.vatPct != null ? isCfg.vatPct : 0, 0.5);
    html += '</div>';
    html += '<label class="field-label" style="font-size:10.5px;">Délai affiché au client</label><input class="input" id="intl-air-delay" value="' + esc(isCfg.delayText || "6 à 12 jours") + '" />';
    html += '<div style="font-size:11px;color:var(--text-dim);margin-top:6px;">Douane + TVA = <strong>' + ((Number(dutyNow) || 0) + (Number(isCfg.vatPct) || 0)) + ' %</strong> de la valeur des articles (sans le transport), ajoutés au prix du client.</div>';
    // Tableau du partenaire modifiable (quand ses prix changent)
    html += '<button class="link-btn" style="margin-top:10px;font-size:12px;" data-action="toggle-air-table-editor"><i class="fa-solid ' + (state.showAirTableEditor ? 'fa-chevron-up' : 'fa-table') + '"></i> ' + (state.showAirTableEditor ? 'Fermer le tableau' : 'Modifier le tableau des prix du partenaire (0,5 à 20 kg)') + '</button>';
    if (state.showAirTableEditor) {
      html += '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 10px;margin-top:8px;">';
      tbl.forEach(function(r, i) { html += '<div style="display:flex;align-items:center;gap:6px;min-width:0;"><span style="font-size:11.5px;width:44px;flex-shrink:0;">' + String(r[0]).replace(".", ",") + ' kg</span><input class="input" type="number" min="0" id="air-row-' + i + '" value="' + r[1] + '" style="flex:1;min-width:0;padding:6px 8px;font-size:12.5px;" /></div>'; });
      html += '</div>';
      html += '<div style="font-size:10.5px;color:var(--text-dim);margin-top:6px;">Prix en ' + esc(intlCurrencyName(isCc)) + ', sans la taxe du pays de départ. Appuie sur « Enregistrer » en bas pour garder les changements.</div>';
    }
    html += '<div style="font-size:11px;background:var(--bg-body);border-radius:10px;padding:8px 10px;margin-top:10px;line-height:1.5;"><strong>Exemple, colis de 5 kg :</strong> ' + ex.base.toLocaleString("fr-FR") + ' ' + isSym + ' + taxe ' + ex.gst.toLocaleString("fr-FR") + ' ' + isSym + ' + frais Sounsouni ' + ex.mg.toLocaleString("fr-FR") + ' ' + isSym + ' = <strong>' + ex.xof.toLocaleString("fr-FR") + ' FCFA</strong> (sans les articles ni la douane)</div>';
    // Bateau : un seul prix tout compris au m³ (FCFA), modifiable.
    html += '<div style="font-weight:800;font-size:14px;margin:16px 0 6px;"><i class="fa-solid fa-ship"></i> Transport par bateau</div>';
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:6px;line-height:1.5;">Prix tout compris par m³ : bateau ' + esc(isCc) + ' → Dakar avec les taxes du pays de départ, ports, camion Dakar → Bamako, transit et formalités. Vos frais Sounsouni (' + (isCfg.marginPct || 0) + ' %) et la douane + TVA s\'ajoutent comme pour l\'avion. 1 m³ ≈ 16 cartons moyens (50 × 40 × 30 cm).</div>';
    html += '<div style="display:flex;flex-wrap:wrap;gap:8px;">';
    html += num("intl-sea-price", "Prix par m³ (FCFA)", isCfg.seaPricePerM3Xof, 1000);
    html += num("intl-sea-min", "Minimum facturé (m³)", isCfg.seaMinM3, 0.05);
    html += num("intl-sea-kgm3", "Poids pour 1 m³ (kg)", isCfg.seaKgPerM3, 50);
    html += '</div>';
    html += '<div style="font-weight:800;font-size:14px;margin:16px 0 6px;"><i class="fa-solid fa-house"></i> Livraison à domicile à Bamako</div>';
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:6px;line-height:1.5;">Tarif normal de livraison du quartier du client, + un supplément pour les gros colis (et toujours pour le bateau). Compris dans la ligne « Livraison jusqu\'à chez vous ».</div>';
    html += '<div style="display:flex;flex-wrap:wrap;gap:8px;">';
    html += num("intl-home-heavykg", "Gros colis à partir de (kg)", isCfg.homeHeavyKg != null ? isCfg.homeHeavyKg : 30, 1);
    html += num("intl-home-extra", "Supplément gros colis (FCFA)", isCfg.homeHeavyExtraXof != null ? isCfg.homeHeavyExtraXof : 5000, 500);
    html += '</div>';
    html += '<label class="field-label" style="font-size:10.5px;">Délai bateau affiché au client</label><input class="input" id="intl-sea-delay" value="' + esc(isCfg.seaDelayText || "6 à 10 semaines") + '" />';
    html += '<div style="font-size:11px;color:var(--text-dim);margin:6px 0 4px;">Exemple, minimum facturé : ' + Number(Math.round((Number(isCfg.seaMinM3) || 0) * (Number(isCfg.seaPricePerM3Xof) || 0) * (1 + (Number(isCfg.marginPct) || 0) / 100))).toLocaleString("fr-FR") + ' FCFA de livraison (frais Sounsouni compris), hors douane.</div>';
    html += '<button class="btn-primary" style="margin-top:14px;" data-action="save-international-shipping-rates"><i class="fa-solid fa-floppy-disk"></i> Enregistrer les tarifs — ' + esc(isCc) + '</button>';
    html += '</div>';
    state._intlCtx = null;

    // ---- Service de géocodage (global, pas spécifique à un pays) ----
    var geoCfg = getGeocodingConfig();
    html += '<div class="glass-card" style="padding:14px;margin-top:20px;">';
    html += '<div style="font-weight:800;font-size:14px;margin-bottom:6px;"><i class="fa-solid fa-map-location-dot"></i> Service de géocodage</div>';
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:14px;">Utilisé pour suggérer automatiquement les quartiers d\'une nouvelle ville. Sans service choisi ici, OpenStreetMap (gratuit) est utilisé par défaut.</div>';
    html += '<label class="field-label" style="margin-top:0;">Service</label>';
    html += '<select class="input" style="margin-bottom:10px;" data-action-input="geocoding-provider">';
    html += '<option value="none"' + (geoCfg.provider === "none" || !geoCfg.provider ? ' selected' : '') + '>Aucun — OpenStreetMap gratuit</option>';
    html += '<option value="mapbox"' + (geoCfg.provider === "mapbox" ? ' selected' : '') + '>Mapbox</option>';
    html += '</select>';
    if (geoCfg.provider === "mapbox") {
      html += '<label class="field-label">Jeton d\'accès (public, commence par pk.)</label>';
      html += '<input class="input" id="geocoding-token-input" value="' + esc(geoCfg.token || '') + '" data-action-input="geocoding-token" placeholder="pk.eyJ1Ijoi..." />';
    }
    html += '</div>';

    html += '<button class="btn-secondary" style="margin-top:16px;width:100%;" data-action="open-admin-add-international-city"><i class="fa-solid fa-plus"></i> Ajouter une nouvelle ville</button>';
    return html;
  }

  // ---- Vue détaillée d'UN pays ----
  var selFlag = "";
  for (var sfi = 0; sfi < COUNTRY_CODES.length; sfi++) { if (COUNTRY_CODES[sfi].country === selected) { selFlag = COUNTRY_CODES[sfi].label.split(" ")[0]; break; } }
  html += '<button class="mc-back" style="margin-bottom:14px;" data-action="close-admin-international-country"><i class="fa-solid fa-arrow-left"></i> Retour aux pays</button>';
  html += '<div class="mc-module-title"><span style="font-size:18px;">' + selFlag + '</span><h2>' + esc(selected) + '</h2></div>';

  // ---- Mini centre de contrôle de ce pays — mêmes indicateurs que
  // l'accueil général, mais filtrés uniquement sur ce pays. ----
  var cOrders = state.orders.filter(function(o) { return (o.country || "Mali") === selected; });
  var cSalesToday = cOrders.filter(function(o) { var d = new Date(o.createdAt); var now = new Date(); return d.toDateString() === now.toDateString(); }).reduce(function(sum, o) { return sum + (o.total || 0); }, 0);
  var cLivreurs = state.accounts.filter(function(a) { return a.livreurApplicationStatus === "approved" && (a.country || "Mali") === selected; }).length;
  var cVendeurs = state.accounts.filter(function(a) { return a.role === "vendeur" && (a.country || "Mali") === selected; }).length;
  var cDisputes = state.disputes.filter(function(d) { return (d.country || "Mali") === selected && d.status === "En litige"; }).length;
  html += '<div class="kpi-grid" style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-bottom:16px;">';
  html += '<div style="background:var(--mc-panel);border:1px solid var(--mc-line);border-radius:10px;padding:12px;"><div style="font-size:9px;text-transform:uppercase;color:var(--mc-dim);letter-spacing:1px;">Ventes du jour</div><div class="mono" style="font-size:18px;font-weight:700;">' + money(cSalesToday, selected) + '</div></div>';
  html += '<div style="background:var(--mc-panel);border:1px solid var(--mc-line);border-radius:10px;padding:12px;"><div style="font-size:9px;text-transform:uppercase;color:var(--mc-dim);letter-spacing:1px;">Livreurs actifs</div><div class="mono" style="font-size:18px;font-weight:700;">' + cLivreurs + '</div></div>';
  html += '<div style="background:var(--mc-panel);border:1px solid var(--mc-line);border-radius:10px;padding:12px;"><div style="font-size:9px;text-transform:uppercase;color:var(--mc-dim);letter-spacing:1px;">Litiges actifs</div><div class="mono" style="font-size:18px;font-weight:700;">' + cDisputes + '</div></div>';
  html += '<div style="background:var(--mc-panel);border:1px solid var(--mc-line);border-radius:10px;padding:12px;"><div style="font-size:9px;text-transform:uppercase;color:var(--mc-dim);letter-spacing:1px;">Vendeurs actifs</div><div class="mono" style="font-size:18px;font-weight:700;">' + cVendeurs + '</div></div>';
  html += '</div>';

  if (selected !== "Mali") {
    var selNA = state.nationalAdmins.find(function(n) { return n.country === selected; });
    html += '<div class="glass-card" style="padding:14px;margin-bottom:16px;">';
    html += '<div style="font-weight:800;font-size:13px;margin-bottom:8px;"><i class="fa-solid fa-user-shield"></i> Admin national</div>';
    if (selNA) {
      html += '<div class="data-row" style="display:flex;justify-content:space-between;padding:6px 0;"><span style="color:var(--mc-dim);">Statut</span><span class="status-tag" style="background:var(--mc-green-dim);color:var(--mc-green);padding:3px 9px;border-radius:99px;font-size:10.5px;font-weight:700;">Actif</span></div>';
      html += '<div class="data-row" style="display:flex;justify-content:space-between;padding:6px 0;"><span style="color:var(--mc-dim);">Partenaire</span><span class="mono">' + (selNA.isPartner ? 'Oui — ' + (selNA.commissionRate || 0) + '%' : 'Non — admin embauché') + '</span></div>';
      html += '<div class="data-row" style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-top:1px solid var(--mc-line);margin-top:4px;"><span style="color:var(--mc-dim);"><i class="fa-solid fa-user-secret"></i> Filature (dans son pays)</span><button class="link-btn" style="font-size:11px;font-weight:700;color:' + (selNA.filatureEnabled ? 'var(--mc-green)' : 'var(--mc-dim)') + ';" data-action="toggle-national-admin-filature" data-value="' + esc(selNA.id) + '">' + (selNA.filatureEnabled ? 'Activée — désactiver' : 'Désactivée — activer') + '</button></div>';
      html += '<button class="link-btn" style="margin-top:8px;" data-action="set-admin-tab" data-value="security"><i class="fa-solid fa-arrow-right"></i> Gérer ses identifiants (Sécurité)</button>';
    } else {
      html += '<div style="font-size:12px;color:var(--mc-dim);margin-bottom:8px;">Aucun admin national pour ce pays.</div>';
      html += '<button class="link-btn" data-action="set-admin-tab" data-value="security"><i class="fa-solid fa-arrow-right"></i> En créer un (Sécurité)</button>';
    }
    html += '</div>';
  }

  // ---- Villes de ce pays ----
  var selCities = intlCities.filter(function(c) { return c.country === selected; });
  html += '<div class="glass-card" style="padding:14px;margin-bottom:16px;">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:6px;"><i class="fa-solid fa-city"></i> Villes</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:14px;">Quartiers proposés automatiquement via le service de géocodage réglé sur la vue d\'ensemble, à corriger avant d\'enregistrer.</div>';
  if (selected === "Mali") {
    html += '<div style="font-size:12px;color:var(--text-dim);">Bamako et les villes historiques du Mali restent gérées dans l\'onglet Quartiers.</div>';
  } else {
    for (var ici = 0; ici < selCities.length; ici++) {
      var ic = selCities[ici];
      html += '<div style="background:var(--bg-body);border-radius:12px;padding:12px;margin-bottom:10px;">';
      html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><div style="font-weight:800;font-size:13px;">' + esc(ic.city) + '</div><div style="display:flex;gap:12px;"><button class="link-btn" style="font-size:11px;" data-action="retry-international-city-quartiers" data-value="' + ic.id + '"><i class="fa-solid fa-arrows-rotate"></i></button><button class="link-btn" style="color:var(--danger);font-size:11px;" data-action="remove-international-city" data-value="' + ic.id + '"><i class="fa-solid fa-trash"></i></button></div></div>';
      html += '<label class="field-label" style="margin-top:0;font-size:10px;">Quartiers (un par ligne)</label>';
      html += '<textarea class="input" rows="4" data-action-input="intl-city-quartiers" data-config="' + ic.id + '">' + esc((ic.quartiers || []).join("\n")) + '</textarea>';
      html += '</div>';
    }
    html += '<label class="field-label" style="margin-top:0;">Nouvelle ville pour ' + esc(selected) + '</label>';
    html += '<input class="input" style="margin-bottom:6px;" id="new-intl-city-name" placeholder="Ex : Abidjan" />';
    html += '<input type="hidden" id="new-intl-city-country" value="' + esc(selected) + '" />';
    html += '<button class="btn-secondary" data-action="add-international-city"><i class="fa-solid fa-magnifying-glass-location"></i> Ajouter et suggérer les quartiers</button>';
  }
  html += '</div>';

  // ---- Paiement mobile money de ce pays ----
  var pCfg = getPaymentConfig(selected);
  var pSlug = countrySecretSlug(selected);
  html += '<div class="glass-card" style="padding:14px;margin-bottom:16px;">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:6px;"><i class="fa-solid fa-money-bill-transfer"></i> Paiement mobile money</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:14px;"><strong>Les clés se règlent dans Supabase</strong> (jamais ici) — les noms exacts s\'affichent selon ton choix.</div>';
  html += '<label class="field-label" style="margin-top:0;">Mode</label>';
  html += '<select class="input" style="margin-bottom:8px;" data-action-input="payment-mode" data-config="' + esc(selected) + '">';
  html += '<option value="none"' + (pCfg.mode === "none" ? ' selected' : '') + '>Aucun — paiement à la livraison seulement</option>';
  html += '<option value="aggregator"' + (pCfg.mode === "aggregator" ? ' selected' : '') + '>Agrégateur</option>';
  html += '<option value="individual"' + (pCfg.mode === "individual" ? ' selected' : '') + '>Chaque opérateur séparément</option>';
  html += '</select>';
  if (pCfg.mode === "aggregator") {
    html += '<label class="field-label">Agrégateur</label>';
    html += '<select class="input" style="margin-bottom:10px;" data-action-input="payment-aggregator" data-config="' + esc(selected) + '">';
    html += '<option value="cinetpay"' + (pCfg.aggregator === "cinetpay" ? ' selected' : '') + '>CinetPay</option>';
    html += '<option value="paydunya"' + (pCfg.aggregator === "paydunya" ? ' selected' : '') + '>PayDunya</option>';
    html += '<option value="flutterwave"' + (pCfg.aggregator === "flutterwave" ? ' selected' : '') + '>Flutterwave</option>';
    html += '<option value="ligdicash"' + (pCfg.aggregator === "ligdicash" ? ' selected' : '') + '>LigdiCash (Orange Money, Moov Money)</option>';
    html += '</select>';
    var secretNames = {
      cinetpay: ['CINETPAY_APIKEY_' + pSlug, 'CINETPAY_SITEID_' + pSlug],
      paydunya: ['PAYDUNYA_MASTERKEY_' + pSlug, 'PAYDUNYA_PRIVATEKEY_' + pSlug, 'PAYDUNYA_TOKEN_' + pSlug],
      flutterwave: ['FLUTTERWAVE_SECRETKEY_' + pSlug],
      ligdicash: ['LIGDICASH_API_KEY', 'LIGDICASH_AUTH_TOKEN']
    };
    var namesForAgg = secretNames[pCfg.aggregator] || secretNames.cinetpay;
    html += '<div style="font-size:10.5px;color:var(--text-dim);background:var(--bg-card);border-radius:8px;padding:8px;">Secrets Supabase à créer :<br>' + namesForAgg.map(function(n) { return '<code>' + n + '</code>'; }).join('<br>') + '</div>';
  } else if (pCfg.mode === "individual") {
    html += '<div style="font-size:10.5px;color:var(--text-dim);background:var(--bg-card);border-radius:8px;padding:8px;"><i class="fa-solid fa-triangle-exclamation"></i> Pas encore branché — chaque opérateur a sa propre API et un agrément séparé. Utilise un agrégateur en attendant.</div>';
  }
  html += '</div>';

  // ---- Tarifs de livraison de ce pays ----
  if (selected !== "Mali") {
    var dCfg = getInternationalDeliveryConfig(selected);
    html += '<div class="glass-card" style="padding:14px;">';
    html += '<div style="font-weight:800;font-size:14px;margin-bottom:6px;"><i class="fa-solid fa-route"></i> Tarifs de livraison</div>';
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:14px;">Distance réelle boutique-acheteur, comme au Mali.</div>';
    html += '<label class="field-label" style="margin-top:0;">Tarif par km (' + currencySymbol(dCfg.currency) + ')</label>';
    html += '<input class="input" style="margin-bottom:6px;" type="number" value="' + dCfg.perKm + '" data-action-input="intl-delivery-perkm" data-config="' + esc(selected) + '" />';
    html += '<label class="field-label">Minimum</label>';
    html += '<input class="input" style="margin-bottom:6px;" type="number" value="' + dCfg.minimum + '" data-action-input="intl-delivery-minimum" data-config="' + esc(selected) + '" />';
    html += '<label class="field-label">Arrondi à</label>';
    html += '<input class="input" type="number" value="' + dCfg.roundTo + '" data-action-input="intl-delivery-roundto" data-config="' + esc(selected) + '" />';
    html += '</div>';
  }

  return html;
};
__lzPro.renderAdminExternalParcelsTab = function renderAdminExternalParcelsTab() {
  var isOwner = state.adminIsOwner;
  var html = '';

  if (isOwner) {
    var pendingReqs = state.externalParcelChangeRequests.filter(function(r) { return r.status === "pending"; });
    if (pendingReqs.length > 0) {
      html += '<div class="glass-card" style="padding:14px;margin-bottom:16px;border:1.5px solid var(--accent);">';
      html += '<div style="font-weight:800;font-size:14px;margin-bottom:10px;"><i class="fa-solid fa-clock"></i> Demandes en attente (' + pendingReqs.length + ')</div>';
      for (var r = 0; r < pendingReqs.length; r++) {
        var req = pendingReqs[r];
        var reqParcel = state.externalParcels.find(function(p) { return p.id === req.parcelId; });
        html += '<div style="background:var(--bg-body);border-radius:10px;padding:10px;margin-bottom:8px;">';
        html += '<div style="font-size:12px;font-weight:700;">' + (req.type === "delete" ? "Suppression" : "Modification") + ' — ' + (reqParcel ? esc(reqParcel.trackingNumber) : "colis introuvable") + '</div>';
        html += '<div style="font-size:11px;color:var(--text-dim);margin-bottom:8px;">Demandé par ' + esc(req.requestedByName) + ' · ' + fmtDateTime(req.createdAt) + '</div>';
        html += '<div style="display:flex;gap:8px;">';
        html += '<button class="btn-primary" style="flex:1;padding:6px;font-size:12px;" data-action="approve-parcel-change-request" data-value="' + req.id + '">Approuver</button>';
        html += '<button class="btn-secondary" style="flex:1;padding:6px;font-size:12px;" data-action="reject-parcel-change-request" data-value="' + req.id + '">Rejeter</button>';
        html += '</div></div>';
      }
      html += '</div>';
    }
  }

  html += renderAdminTransitairesSection();
  html += renderExternalParcelFormSection();

  html += '<div class="glass-card" style="padding:14px;">';
  var parcelsCollapsed = !!state.collapsedAdminSections.parcelsList;
  html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><div style="font-weight:800;font-size:14px;"><i class="fa-solid fa-list"></i> Tous les colis (' + state.externalParcels.length + ')</div><button class="link-btn" style="padding:6px;" data-action="toggle-admin-section" data-value="parcelsList"><i class="fa-solid ' + (parcelsCollapsed ? 'fa-chevron-down' : 'fa-chevron-up') + '"></i></button></div>';
  if (state.externalParcels.length === 0) {
    html += '<div style="font-size:12px;color:var(--text-dim);">Aucun colis externe enregistré pour l\'instant.</div>';
  } else if (!parcelsCollapsed) {
    if (state.externalParcels.length > 8) html += '<input class="input" style="margin-bottom:10px;" placeholder="Rechercher (n° suivi, destinataire, plateforme)…" value="' + esc(state.adminParcelsSearch || "") + '" data-action-input="admin-parcels-search" />';
    var parcelsSearch = (state.adminParcelsSearch || "").toLowerCase().trim();
    var parcelsToShow = state.externalParcels;
    if (parcelsSearch) {
      parcelsToShow = state.externalParcels.filter(function(p) {
        return (p.trackingNumber || "").toLowerCase().indexOf(parcelsSearch) !== -1 ||
          (p.recipientName || "").toLowerCase().indexOf(parcelsSearch) !== -1 ||
          (p.platform || "").toLowerCase().indexOf(parcelsSearch) !== -1;
      });
    }
    for (var i = 0; i < parcelsToShow.length && i < 40; i++) {
      var p = parcelsToShow[i];
      html += '<div style="background:var(--bg-body);border-radius:10px;padding:10px;margin-bottom:8px;">';
      html += '<div style="display:flex;justify-content:space-between;"><span style="font-weight:700;font-size:12.5px;">' + esc(p.trackingNumber) + ' — ' + esc(p.platform) + '</span><span class="status-pill">' + translateStatus(p.status) + '</span></div>';
      html += '<div style="font-size:11px;color:var(--text-dim);margin-top:2px;">' + esc(p.recipientName) + ' · ' + esc(p.relaisShopName) + '</div>';
      html += '<div style="display:flex;gap:8px;margin-top:8px;">';
      html += '<button class="link-btn" style="font-size:11px;" data-action="set-admin-parcel-detail" data-value="' + p.id + '"><i class="fa-solid fa-eye"></i> Détail</button>';
      html += '<button class="link-btn" style="font-size:11px;" data-action="' + (isOwner ? "admin-edit-external-parcel" : "request-edit-external-parcel") + '" data-value="' + p.id + '"><i class="fa-solid fa-pen"></i> ' + (isOwner ? "Modifier" : "Demander une modification") + '</button>';
      html += '<button class="link-btn" style="font-size:11px;color:var(--danger);" data-action="' + (isOwner ? "admin-delete-external-parcel" : "request-delete-external-parcel") + '" data-value="' + p.id + '"><i class="fa-solid fa-trash"></i> ' + (isOwner ? "Supprimer" : "Demander la suppression") + '</button>';
      html += '</div></div>';
    }
  }
  html += '</div>';
  return html;
};
__lzPro.renderAdminExternalIntegration = function renderAdminExternalIntegration() {
  var html = '';
  html += renderWebhookPartnersSection();
  html += renderDashboardPartnersSection();
  html += renderApiPartnersSection();
  html += renderPlatformCommissionsSection();

  html += '<div class="glass-card" style="padding:14px;">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:8px;"><i class="fa-solid fa-box-open"></i> Colis externes enregistrés (' + state.externalParcels.length + ')</div>';
  if (state.externalParcels.length === 0) {
    html += '<div style="font-size:12px;color:var(--text-dim);">Aucun colis externe enregistré pour l\'instant.</div>';
  } else {
    for (var i = 0; i < state.externalParcels.length && i < 30; i++) {
      var p = state.externalParcels[i];
      html += '<div class="card-row" style="cursor:pointer;" data-action="open-external-parcel-admin-detail" data-value="' + p.id + '">';
      html += '<div style="flex:1;min-width:0;"><div style="font-weight:700;font-size:12px;">' + esc(p.trackingNumber) + ' — ' + esc(p.platform) + '</div><div style="font-size:10.5px;color:var(--text-dim);">' + esc(p.recipientName) + ' · ' + esc(p.relaisShopName) + '</div></div>';
      html += '<span class="status-pill">' + translateStatus(p.status) + '</span>';
      html += '</div>';
    }
  }
  html += '</div>';
  return html;
};
__lzPro.renderAdminAffiliation = function renderAdminAffiliation() {
  var stats = computeAdminStats();
  var cfgAdmin = getCommissionConfig();
  var totalRate = cfgAdmin.totalCommissionRate;
  var affRate = cfgAdmin.affiliateCommission;
  var platformKeep = Math.max(0, totalRate - affRate);
  var html = '<div style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:var(--radius);padding:14px;box-shadow:var(--shadow);margin-bottom:16px;">';
  html += '<div style="font-weight:700;font-size:14px;margin-bottom:10px;"><i class="fa-solid fa-hand-holding-dollar"></i> Paramètres de commission & parrainage</div>';
  html += '<label class="field-label" style="margin-top:0;">Commission totale (%) — prélevée sur chaque vente</label>';
  html += '<input class="input" type="number" id="total-commission-rate-input" value="' + (totalRate * 100) + '" min="0" max="100" step="0.5" />';
  html += '<label class="field-label">Part du parrain (%) — sur les ventes parrainées uniquement</label>';
  html += '<input class="input" type="number" id="affiliate-rate-input" value="' + (affRate * 100) + '" min="0" max="100" step="0.5" />';
  html += '<button class="btn-primary" style="margin-top:10px;" data-action="save-affiliate-rate"><i class="fa-solid fa-save"></i> Enregistrer</button>';
  html += '<div class="divider-dashed" style="margin:16px 0;"></div>';
  html += '<label class="field-label" style="margin-top:0;">Comment la commission s\'applique</label>';
  html += '<div style="display:flex;gap:10px;align-items:flex-start;background:var(--bg-body);border-radius:10px;padding:10px 12px;">';
  html += '<div class="toggle-switch ' + (cfgAdmin.commissionMode === "add" ? 'active' : '') + '" data-action="toggle-commission-mode"><div class="toggle-knob"></div></div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);">' + (cfgAdmin.commissionMode === "add"
    ? '<strong style="color:var(--text-primary);">Ajoutée au prix affiché.</strong> Le vendeur saisit le montant qu\'il veut recevoir net — la commission s\'ajoute par-dessus pour l\'acheteur, et le vendeur reçoit l\'intégralité de son prix demandé.'
    : '<strong style="color:var(--text-primary);">Retirée du prix affiché (par défaut).</strong> Le vendeur fixe un prix, l\'acheteur le paie tel quel, le vendeur reçoit (prix − commission).') + '</div>';
  html += '</div>';
  html += '<div style="margin-top:6px;font-size:10.5px;color:var(--text-dim);"><i class="fa-solid fa-triangle-exclamation"></i> Ne change rien aux commandes déjà passées — seulement les nouvelles publications et ventes à venir.</div>';
  html += '<div style="margin-top:12px;font-size:11.5px;color:var(--text-dim);background:var(--bg-body);padding:10px 12px;border-radius:10px;">';
  html += '<div>Sans parrainage : vous gardez <strong>' + (totalRate * 100).toFixed(1) + '%</strong></div>';
  html += '<div>Avec parrainage : le parrain reçoit <strong>' + (affRate * 100).toFixed(1) + '%</strong>, vous gardez <strong>' + (platformKeep * 100).toFixed(1) + '%</strong></div>';
  html += '</div>';
  html += '<div style="margin-top:12px;font-size:12px;color:var(--text-dim);">';
  html += '<div>💰 Total commissions de parrainage versées : <strong>' + money(stats.affiliateTotal || 0) + '</strong></div>';
  html += '<div>👥 Nombre total de parrainages : <strong>' + stats.affiliateReferrals + '</strong></div>';
  html += '</div>';
  html += '<div style="margin-top:10px;font-size:11px;color:var(--text-dim);"><i class="fa-solid fa-circle-info"></i> Le détail des gains par compte et des commissions accumulées se trouve maintenant dans le Tableau de bord.</div>';
  html += '</div>';
  return html;
};
__lzPro.renderAdminReviews = function renderAdminReviews() {
  var allReviews = state.reviews;
  if (allReviews.length === 0) {
    return '<div class="empty-state"><i class="fa-solid fa-star"></i><div class="title">Aucun avis</div></div>';
  }
  var reviewsSearch = (state.adminReviewsSearch || "").toLowerCase().trim();
  var filteredReviews = allReviews;
  if (reviewsSearch) {
    filteredReviews = allReviews.filter(function(r) {
      var prod = state.products.find(function(p) { return p.id === r.productId; });
      return (r.userName || "").toLowerCase().indexOf(reviewsSearch) !== -1 ||
        (r.comment || "").toLowerCase().indexOf(reviewsSearch) !== -1 ||
        (prod && prod.name.toLowerCase().indexOf(reviewsSearch) !== -1);
    });
  }
  var reviewsCollapsed = !!state.collapsedAdminSections.reviewsList;
  var html = '<div style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:var(--radius);padding:14px;box-shadow:var(--shadow);">';
  html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">';
  html += '<div style="font-weight:700;font-size:14px;">Tous les avis (' + filteredReviews.length + ')</div>';
  html += '<button class="link-btn" style="padding:6px;" data-action="toggle-admin-section" data-value="reviewsList"><i class="fa-solid ' + (reviewsCollapsed ? 'fa-chevron-down' : 'fa-chevron-up') + '"></i></button>';
  html += '</div>';
  html += '<input class="input" style="margin-bottom:12px;" placeholder="Rechercher (client, produit, texte de l\'avis)…" value="' + esc(state.adminReviewsSearch || "") + '" data-action-input="admin-reviews-search" />';
  if (!reviewsCollapsed) {
    var toShow = filteredReviews.slice(0, 20);
    for (var i = 0; i < toShow.length; i++) {
    var r = toShow[i];
    var product = null;
    for (var j = 0; j < state.products.length; j++) {
      if (state.products[j].id === r.productId) { product = state.products[j]; break; }
    }
    html += '<div class="review-item">';
    html += '<div class="review-header"><div><span class="reviewer-name">' + esc(r.userName) + '</span>';
    if (r.verified) html += '<span class="review-verified">✓ Avis vérifié</span>';
    html += '</div><span class="review-date">' + new Date(r.createdAt).toLocaleDateString('fr-FR') + '</span></div>';
    html += '<div class="review-stars">' + '⭐'.repeat(r.rating) + '☆'.repeat(5-r.rating) + '</div>';
    if (product) html += '<div style="font-size:11px;color:var(--text-dim);cursor:pointer;" data-action="admin-edit-product" data-value="' + product.id + '">Produit : <span style="text-decoration:underline;">' + esc(product.name) + '</span></div>';
    html += '<div class="review-text">' + esc(r.comment) + '</div>';
    html += '<button class="link-btn" style="color:var(--danger);font-size:11px;margin-top:6px;" data-action="admin-delete-review" data-value="' + r.id + '"><i class="fa-solid fa-trash"></i> Supprimer cet avis</button>';
    html += '</div>';
    }
  }
  html += '</div>';
  return html;
};
__lzPro.renderAdminOrderModal = function renderAdminOrderModal() {
  var o = null;
  for (var i = 0; i < state.orders.length; i++) {
    if (state.orders[i].id === state.adminOrderDetailId) {
      o = state.orders[i];
      break;
    }
  }
  if (!o) return '';
  var paymentLabels = { paiement_livraison: "Paiement à la livraison", orange_money: "Orange Money", moov_money: "Moov Money", portefeuille: "Portefeuille Sounsouni" };
  
  var html = '<div class="modal-overlay" id="admin-order-overlay" data-action="close-admin-order">';
  html += '<div class="modal-sheet">';
  html += '<button class="modal-close" data-action="close-admin-order"><i class="fa-solid fa-xmark"></i></button>';
  html += '<div class="section-title" style="margin-bottom:4px;">Commande #' + o.id.slice(-5).toUpperCase() + '</div>';
  html += snsImportTimeline(o, true);
  if (o.intlShipping) html += '<div style="margin:6px 0 10px;padding:8px 10px;border-radius:10px;background:rgba(27,94,32,.1);font-size:12.5px;font-weight:700;">🌍 Livraison internationale : ' + snsCountryFlag(o.intlShipping.from) + ' ' + esc(o.intlShipping.from) + ' → ' + snsCountryFlag(o.intlShipping.to) + ' ' + esc(o.intlShipping.to) + ' · ' + money(o.intlShipping.fee) + (o.intlShipping.delay ? ' · ' + esc(o.intlShipping.delay) : '') + '</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:16px;">' + new Date(o.createdAt).toLocaleString("fr-FR") + '</div>';
  
  // Stepper
  var flowForOrder = o.isInternational ? INTL_FULL_FLOW : (o.deliveryMode === "relais" ? RELAIS_STATUS_FLOW : STATUS_FLOW);
  html += '<div class="status-stepper" style="display:flex;align-items:flex-start;overflow-x:auto;">';
  for (var s = 0; s < flowForOrder.length; s++) {
    var sname = flowForOrder[s];
    var isDone = o.isInternational ? s <= intlStatusIndex(o.status) : s <= statusProgressIndex(o.status);
    html += '<div class="stepper-step" style="display:flex;flex-direction:column;align-items:center;gap:4px;flex-shrink:0;width:44px;">';
    html += '<div class="stepper-dot" style="width:24px;height:24px;border-radius:50%;background:' + (isDone ? 'rgba(46,204,113,0.15)' : 'var(--bg-body)') + ';border:1.5px solid ' + (isDone ? 'var(--success)' : 'var(--border-color)') + ';color:' + (isDone ? 'var(--success)' : 'var(--text-dim)') + ';display:flex;align-items:center;justify-content:center;font-size:10px;"><i class="fa-solid ' + STATUS_ICONS[sname] + '"></i></div>';
    html += '<div class="stepper-label" style="font-size:8.5px;font-weight:700;color:' + (isDone ? 'var(--text-primary)' : 'var(--text-dim)') + ';text-align:center;line-height:1.2;">' + translateStatus(sname) + '</div>';
    html += '</div>';
    if (s < flowForOrder.length - 1) {
      html += '<div class="stepper-line" style="flex:1;height:2px;background:' + (isDone ? 'var(--success)' : 'var(--border-color)') + ';margin-top:11px;min-width:8px;"></div>';
    }
  }
  html += '</div>';
  
  html += '<div style="font-weight:800;font-size:13.5px;margin:20px 0 8px;"><i class="fa-solid fa-box-open"></i> Articles</div>';
  if (!o.items) {
    html += '<button class="link-btn" data-action="open-reveal-order-details" data-value="' + o.id + '"><i class="fa-solid fa-lock"></i> ' + (state.adminIsOwner ? 'Voir les articles et montants (mot de passe requis)' : 'Voir les articles et montants (confirmation requise)') + '</button>';
    html += '</div></div>';
    return html;
  }
  for (var it = 0; it < o.items.length; it++) {
    var item = o.items[it];
    html += '<div style="display:flex;justify-content:space-between;font-size:13px;padding:6px 0;border-bottom:1px solid var(--border-color);">';
    html += '<div><div>' + item.qty + '× ' + esc(item.name) + itemVariant(item) + '</div>';
    html += '<div style="font-size:11px;color:var(--text-dim);"><i class="fa-solid fa-store"></i> ' + esc(item.sellerName) + '</div></div>';
    html += '<div style="font-weight:700;">' + (o.isInternational && o.exchangeRate ? money(Math.round(item.price * item.qty * o.exchangeRate)) : money(item.price * item.qty)) + '</div>';
    html += '</div>';
  }
  html += '<div style="display:flex;justify-content:space-between;font-size:13px;color:var(--text-secondary);margin-top:10px;"><span>Sous-total</span><span>' + orderMoney(o.subtotal, o) + '</span></div>';
  html += '<div style="display:flex;justify-content:space-between;font-size:13px;color:var(--text-secondary);margin-top:4px;"><span>Livraison</span><span>' + orderMoney(o.deliveryFee, o) + '</span></div>';
  html += '<div style="display:flex;justify-content:space-between;font-weight:800;font-size:15px;border-top:1px solid var(--border-color);margin-top:8px;padding-top:8px;"><span>Total</span><span style="color:var(--accent)">' + orderMoney(o.total, o) + '</span></div>';
  if (o.otp) {
    html += '<div style="margin-top:10px;padding:10px;background:var(--bg-body);border-radius:10px;font-size:12px;text-align:center;">🔑 Code OTP: <strong style="font-size:20px;letter-spacing:4px;">' + o.otp + '</strong></div>';
  }
  html += '<div style="font-weight:800;font-size:13.5px;margin:20px 0 8px;"><i class="fa-solid fa-phone"></i> Contacts</div>';
  var sellerMap = {};
  for (var si = 0; si < o.items.length; si++) {
    var it2 = o.items[si];
    sellerMap[it2.sellerId] = it2;
  }
  var sellerKeys = Object.keys(sellerMap);
  for (var sk = 0; sk < sellerKeys.length; sk++) {
    var seller = sellerMap[sellerKeys[sk]];
    html += '<a class="contact-row" href="tel:' + (seller.sellerPhone || '').replace(/\s/g, '') + '" style="display:flex;align-items:center;gap:12px;padding:10px 0;text-decoration:none;border-bottom:1px solid var(--border-color);">';
    html += '<div class="emoji-thumb"><i class="fa-solid fa-store"></i></div>';
    html += '<div style="flex:1;"><div style="font-weight:700;font-size:13px;">' + esc(seller.sellerName) + '</div><div style="font-size:11.5px;color:var(--text-dim);">Vendeur</div></div>';
    html += '<div style="font-weight:700;font-size:13px;color:var(--accent);">' + esc(seller.sellerPhone || "—") + '</div>';
    html += '</a>';
  }
  if (o.livreurPhone) {
    html += '<a class="contact-row" href="tel:' + o.livreurPhone.replace(/\s/g, '') + '" style="display:flex;align-items:center;gap:12px;padding:10px 0;text-decoration:none;border-bottom:1px solid var(--border-color);">';
    html += '<div class="emoji-thumb"><i class="fa-solid fa-truck-fast"></i></div>';
    html += '<div style="flex:1;"><div style="font-weight:700;font-size:13px;">' + esc(o.livreurName) + '</div><div style="font-size:11.5px;color:var(--text-dim);">Livreur</div></div>';
    html += '<div style="font-weight:700;font-size:13px;color:var(--accent);">' + esc(o.livreurPhone) + '</div>';
    html += '</a>';
  } else {
    html += '<div style="font-size:12.5px;color:var(--text-dim);margin-top:6px;">Pas encore pris en charge.</div>';
  }
  html += '<div style="font-weight:800;font-size:13.5px;margin:20px 0 8px;"><i class="fa-solid fa-truck"></i> Livraison</div>';
  if (o.isInternational) {
    html += '<div style="font-size:13px;color:var(--text-secondary);line-height:1.6;">' + esc(o.country || "") + " — " + esc(o.shippingMode || "") + (o.deliveryPoint ? " — " + esc(o.deliveryPoint) : "") + '</div>';
    if (o.commune || o.repere) {
      html += '<div style="font-size:13px;color:var(--text-secondary);line-height:1.6;"><i class="fa-solid fa-house"></i> Bamako, ' + esc(o.commune || o.zone || "") + (o.quartier ? ', ' + esc(o.quartier) : '') + (o.repere ? '<br/><i class="fa-solid fa-location-dot"></i> ' + esc(o.repere) : '') + '</div>';
      if (!o.repere) html += '<button class="link-btn" style="margin-top:6px;font-size:12px;" data-action="open-reveal-order-contact" data-value="' + o.id + '"><i class="fa-solid fa-lock"></i> Voir l\'adresse exacte</button>';
    }
    if (o.seaTransportXof != null) {
      var rowS = function(l, v) { return '<div style="display:flex;justify-content:space-between;gap:8px;font-size:12.5px;color:var(--text-secondary);margin-top:3px;"><span style="min-width:0;">' + l + '</span><span style="flex-shrink:0;">' + v + '</span></div>'; };
      html += '<div style="background:var(--bg-body);border-radius:10px;padding:8px 10px;margin-top:6px;">';
      html += '<div style="font-size:11px;font-weight:700;color:var(--text-dim);">Détail interne (non montré au client)</div>';
      html += rowS('Volume facturé', String(o.billableM3).replace('.', ',') + ' m³');
      if (o.billableWeightKg) html += rowS('Poids réel déclaré', String(o.billableWeightKg).replace('.', ',') + ' kg');
      html += rowS('Bateau + ports + camion (tout compris)', money(o.seaTransportXof));
      html += rowS('Frais Sounsouni', money(o.sounsouniFeeXof || 0));
      if (o.customsXof != null) html += rowS('Douane + TVA Mali', money(o.customsXof));
      if (o.homeDeliveryXof != null) html += rowS('Livraison à domicile (Bamako)', money(o.homeDeliveryXof));
      html += '</div>';
    }
    if (o.airTransportInr != null) {
      var rateO = Number(o.exchangeRate) || 0;
      var rowO = function(l, v) { return '<div style="display:flex;justify-content:space-between;gap:8px;font-size:12.5px;color:var(--text-secondary);margin-top:3px;"><span style="min-width:0;">' + l + '</span><span style="flex-shrink:0;">' + v + '</span></div>'; };
      var pk = Array.isArray(o.parcelsKg) && o.parcelsKg.length ? o.parcelsKg : (o.billableWeightKg ? [o.billableWeightKg] : []);
      html += '<div style="background:var(--bg-body);border-radius:10px;padding:8px 10px;margin-top:6px;">';
      html += '<div style="font-size:11px;font-weight:700;color:var(--text-dim);">Détail interne (non montré au client)</div>';
      if (o.billableWeightKg) html += rowO('Poids facturé', String(o.billableWeightKg).replace('.', ',') + ' kg');
      if (pk.length) html += rowO('Colis à préparer', pk.length + ' : ' + pk.map(function(k) { return String(k).replace('.', ',') + ' kg'; }).join(' + '));
      html += rowO('Transport + taxe du pays de départ', Number(o.airTransportInr).toLocaleString('fr-FR') + ' ' + orderIntlSym(o) + (rateO ? ' (' + money(Math.round(o.airTransportInr * rateO)) + ')' : ''));
      if (o.sounsouniFeeInr != null) html += rowO('Frais Sounsouni', Number(o.sounsouniFeeInr).toLocaleString('fr-FR') + ' ' + orderIntlSym(o) + (rateO ? ' (' + money(Math.round(o.sounsouniFeeInr * rateO)) + ')' : ''));
      if (o.customsXof != null) html += rowO('Douane + TVA Mali', money(o.customsXof));
      if (o.homeDeliveryXof != null) html += rowO('Livraison à domicile (Bamako)', money(o.homeDeliveryXof));
      if (rateO) html += rowO('Taux utilisé', '1 ' + orderIntlSym(o) + ' = ' + rateO.toFixed(2) + ' FCFA');
      html += '</div>';
    }
  } else if (o.repere) {
    html += '<div style="font-size:13px;color:var(--text-secondary);line-height:1.6;">' + o.city + ', ' + esc(o.zone) + '<br/><i class="fa-solid fa-location-dot"></i> ' + esc(o.repere) + '</div>';
  } else {
    html += '<div style="font-size:13px;color:var(--text-secondary);line-height:1.6;">' + o.city + ', ' + esc(o.zone) + '</div>';
    html += '<button class="link-btn" style="margin-top:6px;font-size:12px;" data-action="open-reveal-order-contact" data-value="' + o.id + '"><i class="fa-solid fa-lock"></i> ' + (state.adminIsOwner ? 'Voir l\'adresse exacte (mot de passe requis)' : 'Voir l\'adresse exacte (confirmation requise)') + '</button>';
  }
  html += '<div style="font-weight:800;font-size:13.5px;margin:20px 0 8px;"><i class="fa-solid fa-credit-card"></i> Paiement</div>';
  html += '<div style="font-size:13px;color:var(--text-secondary);">' + (paymentLabels[o.payment] || o.payment) + '</div>';
  html += '</div></div>';
  return html;
};
__lzPro.renderAdminGateModal = function renderAdminGateModal() {
  var html = '<div class="modal-overlay"><div class="modal-sheet" style="max-width:340px;">';
  html += '<button class="modal-close" data-action="close-admin-gate"><i class="fa-solid fa-xmark"></i></button>';
  html += '<div style="text-align:center;font-size:32px;margin-bottom:8px;">👑</div>';
  html += '<div class="section-title" style="text-align:center;font-size:18px;">' + t("ag_restricted_access") + '</div>';
  html += '<div style="font-size:12.5px;color:var(--text-dim);text-align:center;margin-bottom:18px;">' + t("ag_reserved_space") + ' ' + translateRoleLabel(state.pendingRole) + ' ' + t("ag_reserved_space_end") + '</div>';
  html += '<label class="field-label">' + t("ag_username") + '</label>';
  html += '<input class="input" value="' + esc(state.adminGateUser) + '" data-bind="adminGateUser" placeholder="' + t("ag_username_placeholder") + '" />';
  html += '<label class="field-label">' + t("pw_gate_login_label") + '</label>';
  html += '<div style="position:relative;">';
  html += '<input class="input" type="' + (state.adminGatePassVisible ? 'text' : 'password') + '" value="' + esc(state.adminGatePass) + '" data-bind="adminGatePass" placeholder="' + t("pw_gate_login_label") + '" style="padding-right:44px;" enterkeyhint="go" onkeydown="if(event.key===\'Enter\'){event.preventDefault();this.blur();var b=document.querySelector(\'[data-action=submit-admin-gate]\');if(b)b.click();}" />';
  html += '<button type="button" data-action="toggle-admin-pass-visible" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--text-dim);"><i class="fa-solid ' + (state.adminGatePassVisible ? 'fa-eye-slash' : 'fa-eye') + '"></i></button>';
  html += '</div>';
  if (state.adminGateError) {
    html += '<div style="color:var(--danger);font-size:12px;font-weight:700;margin-top:8px;">' + esc(state.adminGateError) + '</div>';
  }
  html += '<button class="btn-primary" style="margin-top:16px;" data-action="submit-admin-gate"><i class="fa-solid fa-unlock"></i> ' + t("ag_unlock") + '</button>';
  html += '</div></div>';
  return html;
};
__lzPro.handleAction = function (e, btn, action, value, gdl, guestCartBefore, gNudgeShown, actionLabel) {
  switch (action) {
case "admin-make-agent-sourcing": {
      var accToPromote = null;
      for (var atp = 0; atp < state.accounts.length; atp++) { if (state.accounts[atp].id === value) { accToPromote = state.accounts[atp]; break; } }
      if (accToPromote) {
        accToPromote.role = "agent_sourcing";
        accToPromote.isSourcingAgent = true;
        save();
        saveDoc("accounts", accToPromote);
        showToast("✅ " + accToPromote.name + " est maintenant responsable d'un Pôle Sounsouni.");
        render();
      }
      break;
    }
case "admin-remove-agent-role": {
      var accToDemote = null;
      for (var atd = 0; atd < state.accounts.length; atd++) { if (state.accounts[atd].id === value) { accToDemote = state.accounts[atd]; break; } }
      if (accToDemote) {
        accToDemote.role = "acheteur";
        accToDemote.isSourcingAgent = false;
        save();
        saveDoc("accounts", accToDemote);
        showToast("✅ Rôle Pôle Sounsouni retiré.");
        render();
      }
      break;
    }
case "agent-required-hint": {
      var agentsNowCount = state.accounts.filter(function(a) { return a.isSourcingAgent; }).length;
      showToast(agentsNowCount === 0 ? t("intl_no_agent_yet") : t("toast_choose_agent_first"));
      break;
    }
case "open-agent-order-detail": state.detailAgentOrderId = value; render(); break;
case "close-agent-order-detail": state.detailAgentOrderId = null; render(); break;
case "agent-inspect-order": {
      var orderToInspect = null;
      for (var oti = 0; oti < state.orders.length; oti++) { if (state.orders[oti].id === value) { orderToInspect = state.orders[oti]; break; } }
      if (orderToInspect) {
        orderToInspect.agentInspected = true;
        orderToInspect.agentInspectedAt = Date.now();
        save();
        secureOrderSaveDoc(orderToInspect);
        showToast(t("as_inspection_done"));
        render();
      }
      break;
    }
case "agent-advance-status": {
      var intlOrder = null;
      for (var aoi = 0; aoi < state.orders.length; aoi++) { if (state.orders[aoi].id === value) { intlOrder = state.orders[aoi]; break; } }
      if (!intlOrder) break;
      // La preuve d'envoi n'est saisissable qu'à la toute première étape —
      // on la récupère ici si le champ existe encore dans la page.
      var proofField = document.getElementById('agent-proof-' + value);
      if (proofField) intlOrder.agentProofNote = proofField.value;
      var curIdx = INTERNATIONAL_STATUS_FLOW.indexOf(intlOrder.status);
      if (curIdx === -1 || curIdx >= INTERNATIONAL_STATUS_FLOW.length - 1) break;
      var newStatus = INTERNATIONAL_STATUS_FLOW[curIdx + 1];
      if (newStatus === "Arrivé" && !state.adminUnlocked) { showToast("ℹ️ L'arrivée est enregistrée par l'équipe Sounsouni quand elle scanne le colis à Bamako."); break; }
      intlOrder.status = newStatus;
      intlOrder.statusHistory = intlOrder.statusHistory || [];
      intlOrder.statusHistory.push({ status: newStatus, at: Date.now(), note: null });
      save();
      secureOrderSaveDoc(intlOrder);
      addNotification("sms", "🌍 Commande #" + intlOrder.id.slice(-5).toUpperCase() + " : " + translateStatus(newStatus) + ".", intlOrder.buyerId, "orders");
      render();
      break;
    }
case "set-onboard-vendor-type": {
      state.onboardDraft.sellerType = value;
      if (value === "particulier") {
        // Même vérification que partout ailleurs — "Particulier" est le
        // seul type qui n'a pas d'étape de détails après, il appelait donc
        // la création du compte directement, en sautant complètement
        // l'écran d'accord sur la commission.
        state.onboardDraft.commissionConsentReturnStep = "vendorType";
        if (!state.onboardDraft.commissionConsent) {
          state.onboardStep = "commissionConsent";
          render();
        } else {
          registerAccount();
        }
      } else if (value === "restaurant") {
        state.onboardStep = "restaurantDetails";
        render();
      } else if (value === "agriculteur") {
        state.onboardStep = "agriculteurDetails";
        render();
      } else if (value === "entreprise") {
        state.onboardStep = "sectorChoice";
        render();
      } else if (value === "international") {
        state.onboardStep = "internationalDetails";
        render();
      }
      break;
    }
case "edit-relais-info": state.view = "relaisEditInfo"; render(); break;
case "save-relais-info": {
      if (!state.profile.commune) { showToast(t("toast_commune_required")); break; }
      if (!state.profile.quartier) { showToast(t("toast_neighborhood_required")); break; }
      var editReq = {
        id: uid(),
        accountId: state.profile.id,
        accountName: state.profile.name,
        changes: {
          shopName: state.profile.shopName,
          phone: state.profile.phone,
          commune: state.profile.commune,
          quartier: state.profile.quartier
        },
        status: "pending",
        createdAt: Date.now()
      };
      state.relaisEditRequests.push(editReq);
      save();
      // Même correctif que pour la candidature initiale : on attend que
      // la fiche existe côté serveur avant d'y attacher le GPS.
      var editSavePromise = saveDoc("relaisEditRequests", editReq);
      (editSavePromise || Promise.resolve()).then(function() {
        // Adresse détaillée et GPS proposés — envoyés à part, vers la
        // collection protégée dédiée, jamais dans "relaisEditRequests"
        // lui-même, qui reste largement synchronisé.
        callAdminAccessOperation({
          operation: "save_relais_edit_location",
          editRequestId: editReq.id,
          addressDetail: state.profile.addressDetail,
          shopLat: state.profile.shopLat,
          shopLng: state.profile.shopLng
        });
      });
      // Revient à l'état réellement approuvé du compte — évite d'afficher
      // les changements comme déjà actifs avant validation par l'admin.
      for (var revi = 0; revi < state.accounts.length; revi++) {
        if (state.accounts[revi].id === state.profile.id) { state.profile = { ...state.accounts[revi] }; break; }
      }
      state.view = "pointvente";
      render();
      showToast(t("toast_request_sent_changes_after_validation"));
      break;
    }
case "show-order-relais-map": state.showOrderRelaisMap = value; render(); break;
case "close-order-relais-map": state.showOrderRelaisMap = null; render(); break;
case "close-admin-gate": state.showAdminGate = false; state.pendingRole = null; state.adminGateChosenGroup = null; render(); break;
case "choose-admin-group": {
      state.adminGateChosenGroup = value;
      state.adminGateUser = "";
      state.adminGatePass = "";
      state.adminGateError = "";
      render();
      break;
    }
case "back-admin-group-choice": {
      state.adminGateChosenGroup = null;
      state.adminGateUser = "";
      state.adminGatePass = "";
      state.adminGateError = "";
      render();
      break;
    }
case "toggle-admin-pass-visible": state.adminGatePassVisible = !state.adminGatePassVisible; render(); break;
case "apply-livreur": applyToBecomeLivreur(); break;
case "open-become-relais": {
      // Le document de politique s'affiche D'ABORD, avant même le
      // formulaire — la personne doit explicitement accepter avant de
      // pouvoir candidater (voir "accept-relais-policy" plus bas).
      state.view = "relaisPolicy";
      state.showRoleMenu = false;
      render();
      break;
    }
case "accept-relais-policy": {
      if (!isPolicyBoxScrolledToBottom("relaisPolicyBox")) {
        var relaisBox = document.getElementById("relaisPolicyBox");
        if (relaisBox) relaisBox.scrollTo({ top: relaisBox.scrollHeight, behavior: "smooth" });
        showToast("📖 Merci de lire le document jusqu'en bas avant de continuer.");
        break;
      }
      state.relaisApplyDraft = { email: state.profile.email || "", shopName: "", commune: "", quartier: "", addressDetail: "", shopLat: null, shopLng: null, selfiePhotoUri: null, verificationDocs: [], useAutreQuartier: false, autreQuartierNom: "", autreQuartierLat: null, autreQuartierLng: null };
      state.view = "becomeRelais";
      render();
      break;
    }
case "close-become-relais": state.view = "market"; state.relaisApplyDraft = null; render(); break;
case "remove-relais-apply-selfie": state.relaisApplyDraft.selfiePhotoUri = null; render(); break;
case "remove-relais-apply-doc": {
      var raDocIdx = parseInt(value, 10);
      if (Array.isArray(state.relaisApplyDraft.verificationDocs)) state.relaisApplyDraft.verificationDocs.splice(raDocIdx, 1);
      render();
      break;
    }
case "capture-relais-apply-gps": {
      showToast(t("toast_locating"));
      getUserLocation().then(function(loc) {
        if (loc) {
          window._manualPinLatLng = { lat: loc.lat, lng: loc.lng };
          state.locationPickerTarget = "relais-apply";
          state.locationPickerIsConfirm = true;
          state.showLocationPicker = true;
          render();
        } else {
          showToast(geoErrorMessage());
          state.locationPickerTarget = "relais-apply";
          state.locationPickerIsConfirm = false;
          state.showLocationPicker = true;
          render();
        }
      });
      break;
    }
case "use-saved-address-relais": {
      var savedAddrRel = getSavedAddresses().find(function(a) { return a.id === value; });
      if (savedAddrRel) applyAddressToCheckout(savedAddrRel, "relais");
      break;
    }
case "add-new-relais-address": {
      state.checkoutForm.relaisUseNew = true;
      state.checkoutForm.relaisSavedAddressId = null;
      state.checkoutForm.relaisCommune = "";
      state.checkoutForm.relaisQuartier = "";
      state.checkoutForm.buyerLat = null;
      state.checkoutForm.buyerLng = null;
      state.checkoutForm.buyerGpsAccuracy = null;
      state.checkoutForm.relaisSaveAsked = false;
      render();
      break;
    }
case "change-relais-address": {
      state.checkoutForm.relaisSavedAddressId = null;
      state.checkoutForm.relaisUseNew = false;
      render();
      break;
    }
case "save-relais-address-yes": {
      var fRel = state.checkoutForm;
      var newAddrRel = { label: "Adresse " + (getSavedAddresses().length + 1), city: "Bamako", commune: fRel.relaisCommune, quartier: fRel.relaisQuartier, repere: "", lat: fRel.buyerLat, lng: fRel.buyerLng };
      callAddressesOperation({ operation: "save_my_address", address: newAddrRel }).then(function(res) {
        if (!res.success) { showToast("❌ Une erreur est survenue, réessayez."); return; }
        state.myAddresses = res.addresses || [];
        save();
        var savedOneRel = state.myAddresses[state.myAddresses.length - 1];
        fRel.relaisSavedAddressId = savedOneRel ? savedOneRel.id : null;
        fRel.relaisSaveAsked = true;
        showToast(t("toast_address_saved_future"));
        render();
      });
      break;
    }
case "save-relais-address-no": state.checkoutForm.relaisSaveAsked = true; render(); break;
case "submit-become-relais": submitBecomeRelais(); break;
case "submit-admin-gate": submitAdminGate(); break;
case "gx-open": gestionOpen(value); break;
case "gx-admin-reload": state.gxAdmin = null; render(); break;
case "gx-admin-mode": if (state.gxAdmin && state.gxAdmin.config) { state.gxAdmin.config.mode = value; render(); } break;
case "gx-admin-save": {
      var gxc = state.gxAdmin && state.gxAdmin.config; if (!gxc) break;
      var gxp = Number((document.getElementById("gx-admin-price") || {}).value) || 0, gxd = Number((document.getElementById("gx-admin-days") || {}).value) || 30;
      gestionAdminApi("admin_config", { mode: gxc.mode, price: gxp, days: gxd }).then(function(r) { if (r.success) { showToast("✅ " + t("gx_admin_saved")); state.gxAdmin = null; render(); } else showToast("❌ " + (r.error === "price_min_100" ? t("ligdi_err_too_low") : r.error)); });
      break;
    }
case "gx-admin-offer": gestionAdminApi("admin_set_plan", { companyId: value, plan: btn.dataset.plan }).then(function(r) { if (!r.success) showToast("❌ " + r.error); state.gxAdmin = null; render(); }); break;
case "gx-admin-pro": { var gxDays = Number(btn.dataset.days) || 0; if (!gxDays && !confirm("Retirer Gestion Pro à cette entreprise ?")) break; gestionAdminApi("admin_set_pro", { companyId: value, addDays: gxDays }).then(function(r) { showToast(r.success ? (gxDays ? "✅ Gestion Pro activée" : "Gestion Pro retirée") : "❌ " + r.error); state.gxAdmin = null; render(); }); break; }
case "adm-doc-open": admDocOpen(value); break;
case "adm-docs-reload": state.admDocs = null; render(); break;
case "gx-admin-add30": gestionAdminApi("admin_set_plan", { companyId: value, addDays: 30 }).then(function(r) { if (!r.success) showToast("❌ " + r.error); state.gxAdmin = null; render(); }); break;
case "gx-create": gestionCreate(); break;
case "gx-accept": gestionRespond(value, true); break;
case "gx-refuse": gestionRespond(value, false); break;
case "accept-vendor-consent-gate": {
      // L'accord vaut pour l'identité entière : toutes ses boutiques liées
      // (jusqu'à 3) sont marquées d'un coup, pas seulement celle active.
      refreshProfileFromAccounts();
      state.profile.vendorCommissionAccepted = true;
      var gateShops = [state.profile].concat(findLinkedAccounts(state.profile).filter(function(a) { return !!a.sellerType; }));
      for (var gsi = 0; gsi < gateShops.length; gsi++) {
        for (var gai = 0; gai < state.accounts.length; gai++) {
          if (state.accounts[gai].id === gateShops[gsi].id) {
            state.accounts[gai].vendorCommissionAccepted = true;
            saveDoc("accounts", state.accounts[gai]);
            break;
          }
        }
      }
      save();
      state.showVendorConsentGate = false;
      state.showShopPicker = true;
      render();
      break;
    }
case "decline-vendor-consent-gate": {
      state.showVendorConsentGate = false;
      showToast(t("toast_no_worries_continue"));
      render();
      break;
    }
case "close-vendor-hub": state.showVendorHub = false; render(); break;
case "open-vendor-hub-section": {
      state.showVendorHub = false;
      state.view = "seller";
      state.sellerTab = value; // "orders" | "products"
      state.sellerScreenOrigin = btn.dataset.origin === "shop" ? "shop" : null;
      render();
      break;
    }
case "back-to-vendor-hub": {
      if (state.sellerScreenOrigin === "shop") {
        state.sellerScreenOrigin = null;
        state.shopFilterSellerId = state.profile.id;
        state.shopPageOrigin = "vendorHub";
        state.view = "shop";
      } else {
        state.view = "market";
        state.showVendorHub = true;
      }
      render();
      break;
    }
case "view-relais-policy": state.view = "relaisPolicyView"; render(); break;
case "close-relais-policy-view": state.view = "pointvente"; render(); break;
case "close-seller-policy-view": state.view = "seller"; render(); break;
case "download-relais-policy": {
      downloadPolicyAsPdf("Contrat Point de retrait — Sounsouni", relaisPolicyBodyHtml(), "Contrat-Point-de-retrait-Sounsouni.pdf");
      break;
    }
case "download-seller-policy": {
      downloadPolicyAsPdf("Contrat Vendeur — Sounsouni", sellerPolicyBodyHtml(), "Contrat-Vendeur-Sounsouni.pdf");
      break;
    }
case "admin-set-new-password": {
      var newPwEl = document.getElementById('admin-new-password-input');
      var newPw = newPwEl ? newPwEl.value : "";
      if (!newPw || newPw.length < 4) { showToast(t("toast_password_min_4_chars")); break; }
      var targetAccId = value;
      setAccountPassword(targetAccId, newPw).then(function(ok) {
        if (!ok) { showToast("❌ Une erreur est survenue, réessayez."); return; }
        for (var apwi = 0; apwi < state.accounts.length; apwi++) {
          if (state.accounts[apwi].id === targetAccId) {
            state.accounts[apwi].hasPassword = true;
            break;
          }
        }
        if (state.passwordRecoveryRequests) {
          for (var arqi = 0; arqi < state.passwordRecoveryRequests.length; arqi++) {
            if (state.passwordRecoveryRequests[arqi].accountId === targetAccId && state.passwordRecoveryRequests[arqi].status === "pending") {
              state.passwordRecoveryRequests[arqi].status = "resolved";
              saveDoc("passwordRecoveryRequests", state.passwordRecoveryRequests[arqi]);
            }
          }
        }
        save();
        showToast(t("toast_new_password_set_account"));
        render();
      });
      break;
    }
case "open-reveal-relais-location": {
      state.revealPasswordContext = { type: "relais_location", applicationId: value };
      state.revealPasswordValue = "";
      state.revealPasswordError = "";
      render();
      break;
    }
case "open-reveal-relais-edit-location": {
      state.revealPasswordContext = { type: "relais_edit_location", editRequestId: value };
      state.revealPasswordValue = "";
      state.revealPasswordError = "";
      render();
      break;
    }
case "submit-admin-wallet-search": {
      var awsQuery = (state.adminWalletSearch || "").trim();
      if (!awsQuery) { state.adminWalletSearchResults = []; render(); break; }
      state.adminWalletSearchLoading = true;
      render();
      callWalletOperation({ operation: "admin_search_wallets", query: awsQuery }).then(function(res) {
        state.adminWalletSearchLoading = false;
        if (res.success) state.adminWalletSearchResults = res.results || [];
        else showToast("❌ Recherche impossible (accès Admin non reconnu ?).");
        render();
      });
      break;
    }
case "submit-admin-account-search": render(); break;
case "add-filature-watch": {
      var addPhoneEl = document.getElementById('filature-add-phone');
      var addPhoneVal = addPhoneEl ? addPhoneEl.value.trim() : "";
      var addPhoneDigits = addPhoneVal.replace(/\D/g, "");
      if (addPhoneDigits.length < 8) { showToast(t("toast_enter_valid_number")); break; }
      var resolvedWatchPhone = resolveWalletPhone(addPhoneVal);
      var matchedWatchAcc = findAccountByPhone(addPhoneVal);
      if (matchedWatchAcc) resolvedWatchPhone = matchedWatchAcc.phone;
      // Un admin national ne peut surveiller que des comptes DE SON PROPRE
      // PAYS — jamais le reste du monde, même s'il a accès à l'onglet.
      if (state.adminCountryScope && matchedWatchAcc && matchedWatchAcc.country !== state.adminCountryScope) {
        showToast(t("toast_account_not_your_country"));
        break;
      }
      var currentWatchlist = getFilatureWatchlist();
      if (currentWatchlist.some(function(p) { return normalizeWalletPhone(p) === normalizeWalletPhone(resolvedWatchPhone); })) {
        showToast(t("toast_number_already_watched"));
        break;
      }
      currentWatchlist.push(resolvedWatchPhone);
      saveFilatureWatchlist(currentWatchlist);
      showToast(t("toast_number_added_monitoring"));
      render();
      break;
    }
case "open-account-filature": {
      var ofWatchlist = getFilatureWatchlist();
      if (!ofWatchlist.some(function(p) { return normalizeWalletPhone(p) === normalizeWalletPhone(value); })) {
        ofWatchlist.push(value);
        saveFilatureWatchlist(ofWatchlist);
      }
      state.adminFilatureOpenPhone = normalizeWalletPhone(value);
      state.adminTab = "filature";
      state.adminAccountDetailId = null;
      render();
      break;
    }
case "remove-filature-watch": {
      var updatedWatchlist = getFilatureWatchlist().filter(function(p) { return normalizeWalletPhone(p) !== normalizeWalletPhone(value); });
      saveFilatureWatchlist(updatedWatchlist);
      showToast(t("toast_monitoring_stopped"));
      render();
      break;
    }
case "toggle-admin-filature-log": {
      var normValue = normalizeWalletPhone(value);
      if (state.adminFilatureOpenPhone === normValue) {
        state.adminFilatureOpenPhone = null;
        render();
        break;
      }
      state.adminFilatureOpenPhone = normValue;
      render();
      fetchAdminFilatureLog(normValue);
      break;
    }
case "toggle-admin-wallet": {
      if (state.adminWalletOpenId === value) {
        state.adminWalletOpenId = null;
        render();
        break;
      }
      state.adminWalletOpenId = value;
      state.adminWalletDetail = null;
      render();
      callWalletOperation({ operation: "admin_get_wallet_detail", targetAccountId: value }).then(function(res) {
        if (res.success) state.adminWalletDetail = { accountId: value, wallet: res.wallet };
        else showToast("❌ Détail indisponible (accès Admin non reconnu ?).");
        render();
      });
      break;
    }
case "admin-wallet-credit":
    case "admin-wallet-debit": {
      var adjInput = document.getElementById('admin-wallet-adjust-' + value);
      var adjAmount = adjInput ? parseFloat(adjInput.value) : NaN;
      if (isNaN(adjAmount) || adjAmount <= 0) { showToast(t("toast_enter_valid_amount")); break; }
      var signedAmount = action === "admin-wallet-credit" ? adjAmount : -adjAmount;
      callWalletOperation({ operation: "admin_adjust", targetAccountId: value, amount: signedAmount, reason: "Ajustement Admin" }).then(function(res) {
        if (!res.success) { showToast(res.error === "insufficient_balance" ? t("toast_insufficient_for_withdrawal") : "❌ Ajustement refusé."); return; }
        showToast(action === "admin-wallet-credit" ? (t("dt_amount_added") + money(adjAmount) + t("dt_added_period")) : (t("dt_amount_added") + money(adjAmount) + t("dt_removed_period")));
        // Rafraîchit le détail affiché et, si c'est SON PROPRE compte
        // (rare mais possible), son propre solde aussi.
        callWalletOperation({ operation: "admin_get_wallet_detail", targetAccountId: value }).then(function(detailRes) {
          if (detailRes.success) state.adminWalletDetail = { accountId: value, wallet: detailRes.wallet };
          var updatedRow = (state.adminWalletSearchResults || []).find(function(rw) { return rw.accountId === value; });
          if (updatedRow) updatedRow.balance = detailRes.wallet ? detailRes.wallet.balance : updatedRow.balance;
          render();
        });
      });
      break;
    }
case "admin-wallet-delete-txn": {
      var txnIdToDelete = btn.dataset.txn;
      callWalletOperation({ operation: "admin_delete_wallet_txn", targetAccountId: value, txnId: txnIdToDelete }).then(function(res) {
        if (!res.success) { showToast("❌ Suppression refusée."); return; }
        showToast(t("toast_transaction_deleted"));
        callWalletOperation({ operation: "admin_get_wallet_detail", targetAccountId: value }).then(function(detailRes) {
          if (detailRes.success) state.adminWalletDetail = { accountId: value, wallet: detailRes.wallet };
          render();
        });
      });
      break;
    }
case "admin-edit-address": {
      var addrAccId = value, addrId = btn.dataset.addr;
      var currentAddr = (state.adminRevealedAddresses && state.adminRevealedAddresses.accountId === addrAccId) ? state.adminRevealedAddresses.addresses.find(function(a) { return a.id === addrId; }) : null;
      if (!currentAddr) break;
      var newRepere = prompt("Nouveau repère :", currentAddr.repere || "");
      if (newRepere === null) break;
      callAdminAccessOperation({ operation: "save_address", targetAccountId: addrAccId, address: { id: currentAddr.id, label: currentAddr.label, commune: currentAddr.commune, quartier: currentAddr.quartier, repere: newRepere, lat: currentAddr.lat, lng: currentAddr.lng } }).then(function(res) {
        if (res.success) { state.adminRevealedAddresses = { accountId: addrAccId, addresses: res.addresses }; showToast("Adresse modifiée."); }
        else showToast("❌ Modification refusée.");
        render();
      });
      break;
    }
case "admin-delete-address": {
      var delAddrAccId = value, delAddrId = btn.dataset.addr;
      if (!confirm("Supprimer cette adresse ?")) break;
      callAdminAccessOperation({ operation: "delete_address", targetAccountId: delAddrAccId, addressId: delAddrId }).then(function(res) {
        if (res.success) { state.adminRevealedAddresses = { accountId: delAddrAccId, addresses: res.addresses }; showToast("Adresse supprimée."); }
        else showToast("❌ Suppression refusée.");
        render();
      });
      break;
    }
case "admin-edit-message": {
      var msgConvId = value, msgId = btn.dataset.msg;
      var currentMsgs = (state.adminRevealedMessages && state.adminRevealedMessages.conversationId === msgConvId) ? state.adminRevealedMessages.messages : [];
      var currentMsg = currentMsgs.find(function(m) { return m.id === msgId; });
      if (!currentMsg) break;
      var newText = prompt("Modifier ce message :", currentMsg.message || "");
      if (newText === null) break;
      callAdminAccessOperation({ operation: "edit_message", conversationId: msgConvId, messageId: msgId, newText: newText }).then(function(res) {
        if (res.success) { state.adminRevealedMessages = { conversationId: msgConvId, messages: res.messages }; showToast("Message modifié."); }
        else showToast("❌ Modification refusée.");
        render();
      });
      break;
    }
case "admin-delete-message": {
      var delMsgConvId = value, delMsgId = btn.dataset.msg;
      if (!confirm("Supprimer ce message ?")) break;
      callAdminAccessOperation({ operation: "delete_message", conversationId: delMsgConvId, messageId: delMsgId }).then(function(res) {
        if (res.success) { state.adminRevealedMessages = { conversationId: delMsgConvId, messages: res.messages }; showToast("Message supprimé."); }
        else showToast("❌ Suppression refusée.");
        render();
      });
      break;
    }
case "toggle-debug-tools": {
      state.debugToolsEnabled = !state.debugToolsEnabled;
      save();
      render();
      break;
    }
case "debug-search-order": {
      if (!state.debugOrderQuery) break;
      callAdminAccessOperation({ operation: "debug_get_order", orderQuery: state.debugOrderQuery }).then(function(res) {
        state.debugQueryResult = res.success ? res : { count: 0, results: [{ erreur: res.error || "échec" }] };
        render();
      });
      break;
    }
case "toggle-admin-collapsible-list": {
      state.adminSectionExpanded[value] = !state.adminSectionExpanded[value];
      if (state.adminSectionExpanded[value] && !state.adminSectionShown[value]) state.adminSectionShown[value] = 20;
      render();
      break;
    }
case "load-more-admin-section": {
      state.adminSectionShown[value] = (state.adminSectionShown[value] || 20) + 20;
      render();
      break;
    }
case "debug-search-order-local": {
      if (!state.debugOrderQuery) break;
      // Vérifie DIRECTEMENT dans les données déjà présentes sur ce
      // téléphone (state.orders) — sans appeler le serveur, sans jeton.
      // Sert à savoir si une commande manquante à l'écran est vraiment
      // absente localement (souci de synchronisation) ou bien présente
      // mais filtrée à l'affichage (souci de rendu) — reproduit ici
      // exactement le même test que renderSellerOrders().
      var q = String(state.debugOrderQuery).trim().toUpperCase();
      var matches = (state.orders || []).filter(function(o) { return o.id.toUpperCase().indexOf(q) !== -1; });
      var myId = state.profile ? state.profile.id : null;
      var results = matches.slice(0, 5).map(function(o) {
        var sellerIdsOk = Array.isArray(o.sellerIds) && myId && o.sellerIds.indexOf(myId) !== -1;
        var itemsFallbackOk = Array.isArray(o.items) && myId && o.items.some(function(it) { return it.sellerId === myId; });
        return {
          orderId: o.id,
          trouve_localement: true,
          sellerIds: o.sellerIds || null,
          mon_compte_actuel: myId,
          correspond_via_sellerIds: sellerIdsOk,
          correspond_via_items_repli: itemsFallbackOk,
          devrait_apparaitre_chez_moi: sellerIdsOk || itemsFallbackOk,
          nombre_items: Array.isArray(o.items) ? o.items.length : "items absent (" + typeof o.items + ")",
          status: o.status,
          vendorStatuses: o.vendorStatuses || null,
          createdAt: o.createdAt ? new Date(o.createdAt).toISOString() : null
        };
      });
      state.debugQueryResult = { count: matches.length, results: matches.length ? results : [{ trouve_localement: false, note: "Cette commande n'est PAS dans les " + (state.orders || []).length + " commandes actuellement en mémoire sur ce téléphone — problème de synchronisation, pas d'affichage." }] };
      render();
      break;
    }
case "debug-search-account": {
      if (!state.debugAccountQuery) break;
      callAdminAccessOperation({ operation: "debug_get_account", accountQuery: state.debugAccountQuery }).then(function(res) {
        state.debugQueryResult = res.success ? res : { count: 0, results: [{ erreur: res.error || "échec" }] };
        render();
      });
      break;
    }
case "debug-copy-result": {
      copyTextToClipboard(JSON.stringify(state.debugQueryResult ? state.debugQueryResult.results : {}, null, 2));
      showToast("Copié !");
      break;
    }
case "toggle-debug-logging": {
      state.debugLoggingEnabled = !state.debugLoggingEnabled;
      save();
      showToast(state.debugLoggingEnabled ? "Capture des erreurs activée." : "Capture des erreurs désactivée.");
      render();
      break;
    }
case "admin-translate-products": runProductTranslationBatch(); break;
case "moderation-approve":
    case "moderation-reject": {
      var modProd = null;
      for (var mdi = 0; mdi < state.products.length; mdi++) { if (state.products[mdi].id === value) { modProd = state.products[mdi]; break; } }
      if (!modProd) break;
      if (action === "moderation-approve") {
        modProd.moderationStatus = "approved";
        modProd.moderationReason = null;
        // Remise à zéro des signalements : il faudra de NOUVEAUX
        // signalements pour le remasquer, pas les anciens déjà examinés.
        modProd.reportedBy = [];
        modProd.reportReasons = [];
        modProd.reportCount = 0;
        addNotification("whatsapp", "✅ Votre article \"" + modProd.name + "\" a été validé et est de nouveau visible sur Sounsouni.", modProd.sellerId);
        showToast("✅ Article approuvé — de nouveau visible.");
      } else {
        modProd.moderationStatus = "rejected";
        addNotification("whatsapp", "❌ Votre article \"" + modProd.name + "\" a été retiré car il ne respecte pas les règles de Sounsouni (produits interdits par la loi malienne, contrefaçon, annonce trompeuse...). Contactez l'administration pour plus d'informations.", modProd.sellerId);
        showToast("Article refusé — masqué au public.");
      }
      save();
      saveDoc("products", modProd);
      render();
      break;
    }
case "copy-debug-log": {
      copyTextToClipboard(buildDebugLogText()).then(function(ok) {
        showToast(ok ? "✅ Copié — colle-le dans la conversation." : "❌ Impossible de copier, réessaie.");
      });
      break;
    }
case "clear-debug-log": {
      state.debugLog = [];
      save();
      showToast("Journal vidé.");
      render();
      break;
    }
case "admin-approve-diaspora":
    case "admin-reject-diaspora": {
      var approveIt = action === "admin-approve-diaspora";
      callWalletOperation({ operation: "admin_settle_diaspora_request", requestId: value, approve: approveIt }).then(function(res) {
        if (!res.success) { showToast("❌ Action refusée."); return; }
        state.adminDiasporaRequests = (state.adminDiasporaRequests || []).filter(function(r) { return r.id !== value; });
        showToast(approveIt ? "✅ Demande approuvée et créditée." : "Demande rejetée.");
        render();
      });
      break;
    }
case "admin-delete-cagnotte": {
      if (!confirm("Supprimer définitivement cette cagnotte ? Les cotisations déjà versées ne sont pas remboursées automatiquement.")) break;
      state.cagnottes = state.cagnottes.filter(function(c) { return c.id !== value; });
      save();
      deleteRemoteDoc("cagnottes", value);
      showToast(t("toast_pot_deleted"));
      render();
      break;
    }
case "admin-payout-catch-up": {
      var nb = unsettledDeliveredOrders().length;
      if (!nb) break;
      if (!confirm("Effectuer les versements de " + nb + " commande(s) livrée(s) ? (vendeurs et parrains — jamais deux fois)")) break;
      runPayoutCatchUp();
      break;
    }
case "open-admin-order": state.adminOrderDetailId = value; state.showAdminOrdersList = true; render(); break;
case "close-admin-order": state.adminOrderDetailId = null; render(); break;
case "toggle-show-all-seller-orders": state.showAllSellerOrders = !state.showAllSellerOrders; render(); break;
case "select-relais-shop":
      state.checkoutForm.relaisShopId = value;
      render();
      break;
case "set-seller-tab": {
      // On quitte "Publier un article" avec des changements non enregistrés
      // → on demande confirmation avant de vraiment changer d'onglet.
      if (state.sellerTab === "publish" && value !== "publish" && state.productDraftSnapshot != null && JSON.stringify(state.productDraft) !== state.productDraftSnapshot) {
        state.pendingSellerTabChange = value;
        state.showLeavePublishConfirm = true;
        render();
        break;
      }
      if (value === "publish" && state.profile && !state.profile.seenPublierGuide) {
        state.profile.seenPublierGuide = true;
        for (var spbi = 0; spbi < state.accounts.length; spbi++) {
          if (state.accounts[spbi].id === state.profile.id) { state.accounts[spbi].seenPublierGuide = true; break; }
        }
        save();
        state.activeTour = { tourKey: "publier", index: 0, single: false };
      }
      state.sellerTab = value;
      if (value === "publish") state.productDraftSnapshot = JSON.stringify(state.productDraft);
      if (value === "orders" && state.profile.hasNewSellerOrderAlert) {
        state.profile.hasNewSellerOrderAlert = false;
        for (var ssai = 0; ssai < state.accounts.length; ssai++) {
          if (state.accounts[ssai].id === state.profile.id) { state.accounts[ssai].hasNewSellerOrderAlert = false; saveDoc("accounts", state.accounts[ssai]); break; }
        }
        save();
      }
      render();
      break;
    }
case "set-admin-tab": state.adminTab = value; state.adminAccountDetailId = null; state.adminDetailMode = "full"; state.adminSubTab = null; render(); break;
case "set-admin-subtab": state.adminSubTab = value; render(); break;
case "set-admin-accounts-mode": state.adminAccountsMode = value; render(); break;
case "reset-admin-activity-date": state.adminActivityFrom = null; state.adminActivityTo = null; render(); break;
case "open-admin-international-country": state.adminInternationalCountry = value; render(); break;
case "close-admin-international-country": state.adminInternationalCountry = null; render(); break;
case "open-admin-add-international-city": {
      var newCountry = prompt("Pour quel pays ? (nom exact déjà utilisé ailleurs dans l'app, ex: Côte d'Ivoire)");
      if (!newCountry) break;
      state.adminInternationalCountry = newCountry.trim();
      render();
      break;
    }
case "open-admin-account-detail": {
      state.adminAccountDetailId = value;
      state.adminDetailMode = "full";
      state.adminGlobalSearch = "";
      // Ne force plus l'onglet "Comptes" — l'onglet d'origine (ex: Points
      // de vente) reste actif, pour que "Retour à la liste" y ramène
      // vraiment, au lieu de toujours atterrir sur Comptes.
      if (!state.adminTab) state.adminTab = "accounts";
      for (var oadi = 0; oadi < state.adminConversations.length; oadi++) {
        if (state.adminConversations[oadi].accountId === value && state.adminConversations[oadi].unreadForAdmin > 0) {
          state.adminConversations[oadi].unreadForAdmin = 0;
          saveDoc("adminConversations", state.adminConversations[oadi]);
          break;
        }
      }
      save();
      render();
      break;
    }
case "open-admin-relais-detail": {
      state.adminAccountDetailId = value;
      state.adminDetailMode = "relais";
      state.adminActivityFrom = null;
      state.adminActivityTo = null;
      render();
      break;
    }
case "open-admin-livreur-detail": {
      state.adminAccountDetailId = value;
      state.adminDetailMode = "livreur";
      state.adminActivityFrom = null;
      state.adminActivityTo = null;
      render();
      break;
    }
case "send-admin-broadcast": sendAdminBroadcast(state.adminBroadcastDraft); break;
case "send-admin-reply": {
      var replyInput = document.getElementById('admin-reply-input');
      if (replyInput && replyInput.value.trim()) {
        var targetAccount = null;
        for (var tai = 0; tai < state.accounts.length; tai++) { if (state.accounts[tai].id === value) { targetAccount = state.accounts[tai]; break; } }
        if (targetAccount) {
          var targetConv = getOrCreateAdminConversation(targetAccount.id, targetAccount.name);
          sendAdminConvMessage(targetConv.id, replyInput.value.trim(), true);
          replyInput.value = '';
        }
      }
      break;
    }
case "approve-relais-application": approveRelaisApplication(value); break;
case "approve-livreur-application": approveLivreurApplication(value); break;
case "reject-livreur-application": rejectLivreurApplication(value); break;
case "open-admin-products-list": state.showAdminProductsList = true; render(); break;
case "close-admin-products-list": state.showAdminProductsList = false; render(); break;
case "open-admin-orders-list": {
      state.adminOrdersListFilter = value || "all";
      state.showAdminOrdersList = true;
      state.adminOrderDetailId = null;
      render();
      break;
    }
case "close-admin-orders-list": state.showAdminOrdersList = false; state.adminOrderDetailId = null; render(); break;
case "open-admin-order-detail": {
      state.adminOrderDetailId = value;
      if (btn.dataset.openList) state.showAdminOrdersList = true;
      state.adminGlobalSearch = "";
      render();
      break;
    }
case "admin-order-back-to-list": state.adminOrderDetailId = null; render(); break;
case "admin-shop-unavailable": {
      var asuOrder = btn.dataset.order;
      var asuReason = prompt("Pourquoi cette boutique ne peut pas fournir ? (le client verra ce motif)", "Boutique injoignable / article indisponible");
      if (asuReason === null) break;
      if (!asuReason.trim()) { showToast(t("toast_explain_why_not_deliverable")); break; }
      if (!confirm("Retirer les articles de cette boutique de la commande ? Le client sera prévenu, les autres boutiques continuent.")) break;
      sellerRefuseItems(asuOrder, asuReason, value);
      break;
    }
case "admin-force-order-status": {
      var statusSelect = document.getElementById('admin-order-status-select');
      var newStatus = statusSelect ? statusSelect.value : null;
      var orderToChange = null;
      for (var oci = 0; oci < state.orders.length; oci++) { if (state.orders[oci].id === value) { orderToChange = state.orders[oci]; break; } }
      if (orderToChange && newStatus) {
        logOrderStatusChange(orderToChange, newStatus, "Modifié manuellement par l'administration");
        save();
        secureOrderSaveDoc(orderToChange, true);
        showToast(t("toast_status_updated"));
        render();
      }
      break;
    }
case "admin-delete-review": {
      if (!confirm("Supprimer définitivement cet avis ?")) break;
      state.reviews = state.reviews.filter(function(r) { return r.id !== value; });
      save();
      deleteRemoteDoc("reviews", value);
      showToast(t("toast_review_deleted"));
      render();
      break;
    }
case "admin-delete-order": {
      if (!confirm("Supprimer définitivement cette commande ? Cette action est irréversible.")) break;
      state.orders = state.orders.filter(function(o) { return o.id !== value; });
      save();
      var delOrderId = value;
      secureSocialWrite({ operation: "admin_delete_order", orderId: delOrderId }, function() { deleteRemoteDoc("orders", delOrderId); }, true);
      state.adminOrderDetailId = null;
      showToast(t("toast_order_deleted"));
      render();
      break;
    }
case "reject-relais-edit": {
      var editReqR = null;
      for (var erj = 0; erj < state.relaisEditRequests.length; erj++) { if (state.relaisEditRequests[erj].id === value) { editReqR = state.relaisEditRequests[erj]; break; } }
      if (!editReqR) break;
      editReqR.status = "rejected";
      save();
      saveDoc("relaisEditRequests", editReqR);
      addNotification("whatsapp", "❌ Votre demande de modification d'informations n'a pas été approuvée. Contactez l'administration pour plus de détails.", editReqR.accountId);
      showToast(t("toast_request_refused"));
      render();
      break;
    }
case "admin-add-commune": {
      var nameInput = document.getElementById('new-commune-name');
      var newCommuneName = nameInput ? nameInput.value.trim() : "";
      if (!newCommuneName) { showToast(t("toast_give_commune_name")); break; }
      var dataAC = getQuartiersData();
      if (dataAC[newCommuneName]) { showToast(t("toast_commune_exists")); break; }
      dataAC[newCommuneName] = [];
      saveQuartiersData(dataAC);
      showToast(t("toast_commune_added"));
      break;
    }
case "admin-remove-commune": {
      if (!confirm("Supprimer la commune \"" + value + "\" et tous ses quartiers ?")) break;
      var dataRC = getQuartiersData();
      delete dataRC[value];
      saveQuartiersData(dataRC);
      showToast(t("toast_commune_deleted"));
      break;
    }
case "admin-add-quartier-proche": {
      var qInputP = document.getElementById('new-quartier-proche-' + value);
      var newQNameP = qInputP ? qInputP.value.trim() : "";
      if (!newQNameP) { showToast(t("toast_give_neighborhood_name")); break; }
      var dataAQP = getQuartiersProchesData();
      if (!dataAQP[value]) dataAQP[value] = [];
      if (dataAQP[value].indexOf(newQNameP) !== -1) { showToast(t("toast_neighborhood_exists")); break; }
      dataAQP[value].push(newQNameP);
      saveQuartiersProchesData(dataAQP);
      showToast(t("toast_neighborhood_added"));
      break;
    }
case "admin-remove-quartier-proche": {
      var communeRQP = btn.dataset.commune;
      var dataRQP = getQuartiersProchesData();
      if (dataRQP[communeRQP]) {
        dataRQP[communeRQP] = dataRQP[communeRQP].filter(function(q) { return q !== value; });
        saveQuartiersProchesData(dataRQP);
        showToast(t("toast_neighborhood_deleted"));
      }
      break;
    }
case "admin-add-quartier": {
      var qInput = document.getElementById('new-quartier-' + value);
      var newQName = qInput ? qInput.value.trim() : "";
      if (!newQName) { showToast(t("toast_give_neighborhood_name")); break; }
      var dataAQ = getQuartiersData();
      if (!dataAQ[value]) dataAQ[value] = [];
      if (dataAQ[value].indexOf(newQName) !== -1) { showToast(t("toast_neighborhood_exists")); break; }
      dataAQ[value].push(newQName);
      saveQuartiersData(dataAQ);
      showToast(t("toast_neighborhood_added"));
      break;
    }
case "admin-remove-quartier": {
      var communeRQ = btn.dataset.commune;
      var dataRQ = getQuartiersData();
      if (dataRQ[communeRQ]) {
        dataRQ[communeRQ] = dataRQ[communeRQ].filter(function(q) { return q !== value; });
        saveQuartiersData(dataRQ);
        showToast(t("toast_neighborhood_deleted"));
      }
      break;
    }
case "admin-delete-product": deleteProduct(value); break;
case "admin-edit-product": {
      var prodToEdit = null;
      for (var pei = 0; pei < state.products.length; pei++) { if (state.products[pei].id === value) { prodToEdit = state.products[pei]; break; } }
      if (prodToEdit) {
        state.adminProductEditDraft = { id: prodToEdit.id, name: prodToEdit.name, price: prodToEdit.price, stock: prodToEdit.stock, description: prodToEdit.description || "",
          images: (prodToEdit.images || []).slice(),
          imagePositions: (prodToEdit.images || []).map(function(img, ii) { return getImagePosition(prodToEdit.imagePositions, ii); }),
          originalImages: (prodToEdit.images || []).slice(), uploadedImages: [] };
        state.showAdminProductEdit = true;
        render();
      }
      break;
    }
case "close-admin-product-edit": {
      // Photos envoyées pendant cette modification mais jamais enregistrées : on les efface.
      var apd = state.adminProductEditDraft;
      if (apd && apd.uploadedImages && apd.uploadedImages.length) deleteStorageFilesWithThumbs(apd.uploadedImages);
      state.showAdminProductEdit = false; state.adminProductEditDraft = null; render(); break;
    }
case "admin-remove-product-image": {
      var apd2 = state.adminProductEditDraft, ri2 = Number(value);
      if (apd2 && apd2.images && ri2 >= 0 && ri2 < apd2.images.length) { apd2.images.splice(ri2, 1); apd2.imagePositions.splice(ri2, 1); render(); }
      break;
    }
case "admin-main-product-image": {
      var apd3 = state.adminProductEditDraft, mi3 = Number(value);
      if (apd3 && apd3.images && mi3 > 0 && mi3 < apd3.images.length) {
        apd3.images.unshift(apd3.images.splice(mi3, 1)[0]);
        apd3.imagePositions.unshift(apd3.imagePositions.splice(mi3, 1)[0]);
        render();
      }
      break;
    }
case "open-admin-conversation-view": state.adminViewingConversationId = value; render(); break;
case "close-admin-conversation-view": state.adminViewingConversationId = null; render(); break;
case "save-admin-product-edit": {
      var draftToSave = state.adminProductEditDraft;
      if (!draftToSave || !draftToSave.name || !draftToSave.name.trim()) { showToast(t("toast_name_required")); break; }
      var prodToUpdate = null;
      for (var pui = 0; pui < state.products.length; pui++) { if (state.products[pui].id === draftToSave.id) { prodToUpdate = state.products[pui]; break; } }
      if (prodToUpdate) {
        prodToUpdate.name = draftToSave.name.trim();
        prodToUpdate.price = parseFloat(draftToSave.price) || 0;
        prodToUpdate.stock = parseInt(draftToSave.stock, 10) || 0;
        prodToUpdate.description = draftToSave.description || "";
        if (Array.isArray(draftToSave.images)) {
          var removedImgs = (draftToSave.originalImages || []).filter(function(u) { return draftToSave.images.indexOf(u) === -1; });
          prodToUpdate.images = draftToSave.images.slice();
          prodToUpdate.imagePositions = draftToSave.imagePositions.slice();
          if (removedImgs.length) deleteStorageFilesWithThumbs(removedImgs);
        }
        save();
        saveDoc("products", prodToUpdate);
        showToast(t("toast_product_updated"));
      }
      state.showAdminProductEdit = false;
      state.adminProductEditDraft = null;
      render();
      break;
    }
case "reject-relais-application": rejectRelaisApplication(value); break;
case "view-relais-docs-secure": {
      fetchVerificationDocument("relais_app_" + value).then(function(res) {
        if (res.success) {
          var imgs = [];
          if (res.selfiePhoto) imgs.push(res.selfiePhoto);
          if (res.verificationDocs) imgs = imgs.concat(res.verificationDocs);
          if (imgs.length === 0) { showToast("Aucune photo trouvée pour cette candidature."); return; }
          state.lightboxImages = imgs;
          state.lightboxIndex = 0;
          state.lightboxOpen = true;
          render();
        }
        // Si "needs_prompt" : la fenêtre de mot de passe s'est déjà
        // ouverte toute seule (voir fetchVerificationDocument) — rien
        // d'autre à faire ici.
      });
      break;
    }
case "admin-cancel-boost": {
      if (!confirm("Retirer ce boost actif ?")) break;
      state.boosts = state.boosts.filter(function(b) { return b.id !== value; });
      save();
      deleteRemoteDoc("boosts", value);
      showToast(t("toast_boost_removed"));
      render();
      break;
    }
case "clear-relais-date-filter": state.relaisDateFilterFrom = ""; state.relaisDateFilterTo = ""; render(); break;
case "clear-admin-global-search": state.adminGlobalSearch = ""; state.adminSearchTypeFilter = "all"; render(); break;
case "submit-admin-global-search": render(); break;
case "set-admin-search-filter": state.adminSearchTypeFilter = value; render(); break;
case "add-national-admin": {
      var countryList = COUNTRY_CODES.filter(function(c) { return c.country !== "Mali" && c.country !== "Autre"; }).map(function(c) { return c.country; });
      var chosenCountry = prompt("Pour quel pays ? (" + countryList.join(", ") + ")");
      if (!chosenCountry) break;
      var matchedCountry = countryList.find(function(c) { return c.toLowerCase() === chosenCountry.trim().toLowerCase(); });
      if (!matchedCountry) { showToast(t("toast_country_not_recognized")); break; }
      if (state.nationalAdmins.some(function(a) { return a.country === matchedCountry; })) { showToast(t("toast_national_admin_exists")); break; }
      addNationalAdmin(matchedCountry, function(password, na) {
        if (!password) { showToast("❌ Le compte a été créé, mais le mot de passe n'a pas pu être enregistré — réessayez de le définir depuis sa fiche."); render(); return; }
        alert("Admin national créé pour " + matchedCountry + " !\n\nIdentifiant : " + na.ownerUsername + "\nMot de passe : " + password + "\n\nNotez-le maintenant : il ne sera plus jamais affiché ensuite.");
        render();
      });
      break;
    }
case "remove-national-admin": {
      if (!confirm("Supprimer cet admin national et ses employés ?")) break;
      removeNationalAdmin(value);
      render();
      break;
    }
case "add-sourcing-agent-whitelist": {
      var saPhoneEl = document.getElementById('sourcing-agent-phone');
      var saPhoneVal = saPhoneEl ? saPhoneEl.value.trim() : "";
      if (saPhoneVal.replace(/\D/g, "").length < 8) { showToast(t("toast_enter_valid_number")); break; }
      var saResolvedPhone = saPhoneVal;
      var saMatchedAcc = findAccountByPhone(saPhoneVal);
      if (saMatchedAcc) saResolvedPhone = saMatchedAcc.phone;
      if (!state.sourcingAgentWhitelist) state.sourcingAgentWhitelist = [];
      if (state.sourcingAgentWhitelist.some(function(w) { return normalizeWalletPhone(w.phone) === normalizeWalletPhone(saResolvedPhone); })) {
        showToast(t("toast_number_already_authorized"));
        break;
      }
      var saCountryEl = document.getElementById('sourcing-agent-country');
      var saEntry = { id: uid(), phone: saResolvedPhone, name: saMatchedAcc ? saMatchedAcc.name : "", country: (saCountryEl && saCountryEl.value) || INTL_DEFAULT_COUNTRY };
      state.sourcingAgentWhitelist.push(saEntry);
      ensureIntlCountryActive(saEntry.country);
      save();
      saveDoc("sourcingAgentWhitelist", saEntry);
      showToast(t("toast_number_authorized_sourcing"));
      render();
      break;
    }
case "set-sourcing-agent-country": {
      var scEl = document.getElementById("sa-country-" + value);
      var scW = (state.sourcingAgentWhitelist || []).find(function(w) { return w.id === value; });
      if (!scEl || !scW) break;
      scW.country = scEl.value;
      ensureIntlCountryActive(scW.country);
      save(); saveDoc("sourcingAgentWhitelist", scW);
      showToast("✅ Pays du Pôle : " + scW.country);
      render();
      break;
    }
case "remove-sourcing-agent-whitelist": {
      state.sourcingAgentWhitelist = (state.sourcingAgentWhitelist || []).filter(function(w) { return w.id !== value; });
      save();
      deleteRemoteDoc("sourcingAgentWhitelist", value);
      // Retire aussi le statut permanent du compte correspondant, s'il en
      // a déjà un — sinon il resterait listé comme agent partout ailleurs
      // malgré son retrait de la liste blanche.
      for (var rwAcc = 0; rwAcc < state.accounts.length; rwAcc++) {
        if (state.accounts[rwAcc].isSourcingAgent && !isPhoneOnSourcingAgentWhitelist(state.accounts[rwAcc].phone)) {
          state.accounts[rwAcc].isSourcingAgent = false;
          saveDoc("accounts", state.accounts[rwAcc]);
        }
      }
      showToast(t("toast_access_removed"));
      render();
      break;
    }
case "toggle-national-admin-filature": {
      var naFilature = state.nationalAdmins.find(function(a) { return a.id === value; });
      if (naFilature) {
        naFilature.filatureEnabled = !naFilature.filatureEnabled;
        updateNationalAdmin(naFilature);
        showToast(naFilature.filatureEnabled ? "✅ Filature activée pour cet admin, dans son pays." : "Filature désactivée pour cet admin.");
      }
      render();
      break;
    }
case "open-external-parcel-admin-detail": state.adminParcelDetailId = value; render(); break;
case "set-admin-parcel-detail": {
      state.adminParcelDetailId = value;
      state.adminGlobalSearch = "";
      render();
      break;
    }
case "close-admin-parcel-detail": state.adminParcelDetailId = null; render(); break;
case "lock-admin": {
      state.adminUnlocked = false;
      state.adminIsOwner = false;
      state.adminCountryScope = null;
      state.adminGateChosenGroup = null;
      // Le rôle "à restaurer" a été mémorisé AVANT d'entrer en Admin — s'il
      // a changé depuis (ex : on vient d'approuver sa propre demande de
      // Point de Retrait pendant qu'on était dans l'Admin), il ne faut pas
      // écraser ce changement tout frais avec l'ancienne valeur mémorisée.
      // On part donc du rôle réellement actif sur le compte maintenant, et
      // on ne se rabat sur la valeur mémorisée que si rien n'a changé.
      refreshProfileFromAccounts();
      var roleToRestore = (state.profile && state.profile.role && state.profile.role !== "admin")
        ? state.profile.role
        : (state.adminPreviousRole || "acheteur");
      state.adminPreviousRole = null;
      applyRoleSwitch(roleToRestore);
      showToast(t("toast_admin_access_locked"));
      break;
    }
case "open-admin-search-scanner": {
      state.showScannerModal = true;
      state.scannerTargetInputId = null;
      state.scannerAutoConfirmAction = null;
      state.scannerAutoConfirmValue = null;
      state.scannerSearchMode = "admin";
      render();
      break;
    }
case "set-admin-intl-country": state.adminIntlCountry = value; state.showAirTableEditor = false; render(); break;
case "leave-agent-view-to-buyer": {
      // Utilisé par les 3 tableaux de bord opérationnels (Agent Sourcing,
      // Livreur, Point de vente) — bascule d'abord vers Acheteur, PUIS
      // ouvre le menu par-dessus le marché, pour que fermer le menu sans
      // rien choisir ne retombe jamais sur la page qu'on vient de quitter.
      switchRole("acheteur");
      state.showRoleMenu = true;
      render();
      break;
    }
case "toggle-admin-section": {
      if (!state.collapsedAdminSections) state.collapsedAdminSections = {};
      state.collapsedAdminSections[value] = !state.collapsedAdminSections[value];
      render();
      break;
    }
case "toggle-seller-category": {
      if (!state.collapsedSellerCategories) state.collapsedSellerCategories = {};
      // Replié par défaut (valeur absente = true) — un simple inverse ici
      // ouvrirait/fermerait normalement à chaque tap.
      var wasCollapsed = state.collapsedSellerCategories[value] !== false;
      state.collapsedSellerCategories[value] = wasCollapsed ? false : true;
      render();
      break;
    }
case "admin-delete-account": {
      var accToDelete = null;
      for (var adi = 0; adi < state.accounts.length; adi++) { if (state.accounts[adi].id === value) { accToDelete = state.accounts[adi]; break; } }
      if (accToDelete && confirm("Supprimer définitivement le compte \"" + accToDelete.name + "\" (et ses produits, portefeuille, gains) ? Cette action est irréversible.")) {
        deleteAccountCompletely(value);
        state.adminAccountDetailId = null;
        showToast(t("toast_account_deleted"));
        render();
      }
      break;
    }
case "admin-merge-into-account": {
      var mergePrimary = null;
      for (var mpi = 0; mpi < state.accounts.length; mpi++) { if (state.accounts[mpi].id === value) { mergePrimary = state.accounts[mpi]; break; } }
      if (mergePrimary) {
        var dupCountPreview = state.accounts.filter(function(a2) { return a2.phone === mergePrimary.phone && a2.id !== value; }).length;
        if (confirm("Fusionner " + dupCountPreview + " compte(s) en double dans \"" + (mergePrimary.shopName || mergePrimary.name) + "\" ? Les autres comptes de ce numéro seront supprimés après transfert de leurs produits, commandes, conversations et avis. Cette action est irréversible.")) {
          var mergeResult = mergeAccountsByPhone(value);
          state.adminAccountDetailId = value;
          showToast("✅ " + mergeResult.merged + " compte(s) fusionné(s) dans \"" + (mergePrimary.shopName || mergePrimary.name) + "\".");
          render();
        }
      }
      break;
    }
case "close-admin-account-detail": state.adminAccountDetailId = null; state.adminDetailMode = "full"; state.adminLinkedFromConv = null; render(); break;
case "toggle-admin-detail-section": {
      state.adminDetailExpanded[value] = !state.adminDetailExpanded[value];
      render();
      break;
    }
case "settle-relais-commission": {
      var shopId = value;
      var count = 0;
      for (var oi = 0; oi < state.orders.length; oi++) {
        var ord = state.orders[oi];
        if (ord.deliveryMode === "relais" && ord.relaisShopId === shopId && ord.status === "Livrée" && !ord.commissionSettled) {
          ord.commissionSettled = true;
          ord.commissionSettledAt = Date.now();
          secureOrderSaveDoc(ord);
          count++;
        }
      }
      save();
      showToast("✅ Reversement marqué comme effectué pour " + count + " commande(s).");
      render();
      break;
    }
case "save-relais-commission": {
      var rateInput = document.getElementById('relais-commission-input');
      if (rateInput) {
        var pct = parseFloat(rateInput.value);
        if (!isNaN(pct) && pct >= 0) saveRelaisCommissionRate(pct / 100);
        else showToast(t("toast_invalid_percentage"));
      }
      break;
    }
case "toggle-admin-commission-detail": state.adminCommissionDetailOpen = !state.adminCommissionDetailOpen; render(); break;
case "toggle-admin-affiliate-accounts": state.adminAffiliateAccountsOpen = !state.adminAffiliateAccountsOpen; render(); break;
case "toggle-pending-livreur-order": state.expandedPendingLivreurOrder = (state.expandedPendingLivreurOrder === value ? null : value); render(); break;
case "toggle-livreur-pending-history": state.showLivreurPendingHistory = !state.showLivreurPendingHistory; render(); break;
case "restore-livreur-pending-order": {
      var restoreOrder = null;
      for (var roi = 0; roi < state.orders.length; roi++) {
        if (state.orders[roi].id === value) { restoreOrder = state.orders[roi]; break; }
      }
      if (restoreOrder) {
        restoreOrder.livreurHistoryRestoredAt = Date.now();
        save();
        secureOrderSaveDoc(restoreOrder);
        showToast(t("toast_order_restored_active"));
      }
      render();
      break;
    }
case "seller-confirm-ready": sellerConfirmReady(btn.dataset.order); break;
case "open-sourcing-space": state.showRoleMenu = false; if (isCurrentProfileSourcingAgent()) applyRoleSwitch("agent_sourcing"); render(); window.scrollTo(0, 0); break;
case "open-transitaire-space": state.showRoleMenu = false; state.view = "transitaire"; render(); window.scrollTo(0, 0); break;
case "transit-open-form": state.showTransitForm = true; state.transitDraft = emptyTransitDraft(); render(); break;
case "transit-close-form": state.showTransitForm = false; state.transitDraft = null; render(); break;
case "transit-set-zone": if (state.transitDraft) state.transitDraft.zoneId = value; render(); break;
case "transit-set-payer": if (state.transitDraft) state.transitDraft.deliveryPaidBy = value; render(); break;
case "transit-toggle-finished": state.showTransitFinished = !state.showTransitFinished; render(); break;
case "transit-submit-parcel": {
      var trNew = announceTransitaireParcel(state.transitDraft || {});
      if (trNew) { state.showTransitForm = false; state.transitDraft = null; showToast("✅ Colis " + trNew.trackingNumber + " annoncé à Sounsouni."); render(); }
      break;
    }
case "transit-cancel-parcel": {
      var trC = findExternalParcel(value);
      if (!trC || trC.status !== "Annoncé") break;
      if (!confirm("Annuler le colis " + trC.trackingNumber + " ?")) break;
      trC.status = "Annulé"; trC.statusHistory = (trC.statusHistory || []).concat([{ status: "Annulé", at: Date.now(), note: null }]);
      saveExternalParcel(trC); render();
      break;
    }
case "transit-parcel-arrived": {
      var trA = findExternalParcel(value);
      if (trA && trA.customsBy === "destinataire" && trA.customsXof == null && !confirm("Aucun montant de douane saisi pour ce colis. Continuer quand même (douane = 0) ?")) break;
      markTransitParcelArrived(trA);
      showToast("✅ Colis arrivé — visible par les livreurs.");
      render();
      break;
    }
case "transit-lot-arrived": {
      var lotPs = (state.externalParcels || []).filter(function(p) { return p.transitaireId && p.status === "Annoncé" && ((p.transitairePhone || '') + '|' + (p.lotNumber || '')) === value; });
      var missingCustoms = lotPs.filter(function(p) { return p.customsBy === "destinataire" && p.customsXof == null; }).length;
      if (!confirm("Marquer " + lotPs.length + " colis comme arrivés à Bamako ?" + (missingCustoms ? "\n" + missingCustoms + " colis sans montant de douane (compté 0)." : ""))) break;
      lotPs.forEach(markTransitParcelArrived);
      showToast("✅ " + lotPs.length + " colis arrivés — visibles par les livreurs.");
      render();
      break;
    }
case "toggle-transitaire-open": state.openTransitaireId = state.openTransitaireId === value ? null : value; render(); break;
case "add-transitaire": {
      var ntPhoneEl = document.getElementById("new-transitaire-phone"), ntCountryEl = document.getElementById("new-transitaire-country");
      var ntPhone = ntPhoneEl ? ntPhoneEl.value.trim() : "";
      if (ntPhone.replace(/\D/g, "").length < 8) { showToast(t("toast_enter_valid_number")); break; }
      var ntAcc = findAccountByPhone(ntPhone);
      if (ntAcc) ntPhone = ntAcc.phone;
      var ntList = transitaireList().slice();
      if (ntList.some(function(x) { return normalizeWalletPhone(x.phone) === normalizeWalletPhone(ntPhone); })) { showToast(t("toast_number_already_authorized")); break; }
      ntList.push({ id: uid(), phone: ntPhone, name: ntAcc ? ntAcc.name : "", country: (ntCountryEl && ntCountryEl.value) || INTL_DEFAULT_COUNTRY, deliveryPayer: "choix", freightMode: "transitaire", commissionPct: 0, customsBy: "transitaire", active: true, createdAt: Date.now() });
      saveTransitaireList(ntList);
      ensureIntlCountryActive(ntList[ntList.length - 1].country);
      showToast("✅ Transitaire ajouté.");
      render();
      break;
    }
case "remove-transitaire": {
      var rtList = transitaireList().map(function(x) { return x.id === value ? Object.assign({}, x, { active: x.active === false }) : x; });
      saveTransitaireList(rtList); render();
      break;
    }
case "save-transitaire-settings": {
      var gv = function(id) { var el = document.getElementById(id + value); return el ? el.value : null; };
      var comm = parseFloat(gv("tr-comm-"));
      if (isNaN(comm) || comm < 0 || comm > 100) { showToast("❌ Commission entre 0 et 100 %."); break; }
      var stList = transitaireList().map(function(x) {
        if (x.id !== value) return x;
        return Object.assign({}, x, { name: (gv("tr-name-") || "").trim(), deliveryPayer: gv("tr-payer-") || "choix", freightMode: gv("tr-freight-") === "app" ? "app" : "transitaire", commissionPct: comm, customsBy: gv("tr-customs-") === "destinataire" ? "destinataire" : "transitaire", country: gv("tr-country-") || x.country });
      });
      saveTransitaireList(stList);
      showToast("✅ Réglages du transitaire enregistrés (valables pour ses prochains colis).");
      render();
      break;
    }
case "transitaire-mark-settled": {
      var stE = transitaireList().find(function(x) { return x.id === value; });
      if (!stE) break;
      var stBal = transitaireBalance(stE);
      if (!confirm("Confirmer le règlement de " + stBal.parcels.length + " colis ?\n" + (stBal.net >= 0 ? "Sounsouni a versé " : "Le transitaire a versé ") + money(Math.abs(stBal.net)) + ".")) break;
      var stAt = Date.now();
      stBal.parcels.forEach(function(p) { p.settled = true; p.settledAt = stAt; saveDoc("externalParcels", p); });
      save();
      showToast("✅ Compte réglé.");
      render();
      break;
    }
case "transit-add-zone": {
      var azCfg = getTransitaireConfig();
      azCfg.zones = azCfg.zones.concat([{ id: "z" + uid().slice(-6), name: "Nouvelle zone", kind: "relais", price: 1500, kgIncluded: 5, perKg: 300 }]);
      saveSettingsDoc(azCfg); render();
      break;
    }
case "transit-remove-zone": {
      var rzCfg = getTransitaireConfig();
      if (rzCfg.zones.length <= 1) break;
      rzCfg.zones = rzCfg.zones.filter(function(z, i) { return i !== Number(value); });
      saveSettingsDoc(rzCfg); render();
      break;
    }
case "save-transitaire-defaults": {
      var sdCfg = getTransitaireConfig();
      var numOf = function(id) { var el = document.getElementById(id); var v = el ? parseFloat(el.value) : NaN; return isNaN(v) || v < 0 ? null : v; };
      var bad = false;
      sdCfg.zones = sdCfg.zones.map(function(z, i) {
        var nm = document.getElementById("trz-name-" + i), kd = document.getElementById("trz-kind-" + i);
        var pr = numOf("trz-price-" + i), kg = numOf("trz-kg-" + i), pk = numOf("trz-perkg-" + i);
        if (pr == null || kg == null || pk == null) bad = true;
        return { id: z.id, name: (nm && nm.value.trim()) || z.name, kind: kd && kd.value === "domicile" ? "domicile" : "relais", price: pr || 0, kgIncluded: kg || 0, perKg: pk || 0 };
      });
      var cd = numOf("tr-call-days"), cm = numOf("tr-call-max"), cr = numOf("tr-call-retry");
      if (bad || !(cd >= 1) || !(cm >= 1) || !(cr >= 1)) { showToast("❌ Tous les champs doivent être des nombres valides."); break; }
      sdCfg.unclaimedCallDays = cd; sdCfg.maxCallAttempts = Math.round(cm); sdCfg.callRetryHours = cr;
      saveSettingsDoc(sdCfg);
      showToast("✅ Tarifs et règles enregistrés.");
      render();
      break;
    }
case "confirm-transit-home-delivery": {
      var hdIn = document.getElementById('parcel-retrait-input-' + value);
      if (hdIn) confirmExternalParcelRetrieval(value, hdIn.value.trim());
      break;
    }
case "open-admin-parcel-form": {
      state.adminExternalParcelForm = true;
      if (!state.adminExternalParcelEditId) state.externalParcelDraft = { trackingNumber: "", platform: "Alibaba", recipientName: "", recipientPhone: "", description: "", relaisShopId: "" };
      render();
      break;
    }
case "cancel-admin-parcel-form": {
      state.adminExternalParcelForm = false;
      state.adminExternalParcelEditId = null;
      state.externalParcelDraft = null;
      render();
      break;
    }
case "submit-admin-external-parcel": {
      if (state.adminExternalParcelEditId) {
        var relaisForEdit = state.accounts.find(function(a) { return a.id === state.externalParcelDraft.relaisShopId; });
        var changes = {
          trackingNumber: state.externalParcelDraft.trackingNumber,
          platform: state.externalParcelDraft.platform,
          recipientName: state.externalParcelDraft.recipientName,
          recipientPhone: state.externalParcelDraft.recipientPhone.replace(/\D/g, ""),
          description: state.externalParcelDraft.description,
          relaisShopId: relaisForEdit ? relaisForEdit.id : state.externalParcelDraft.relaisShopId,
          relaisShopName: relaisForEdit ? (relaisForEdit.shopName || relaisForEdit.name) : undefined
        };
        if (state.adminIsOwner) {
          var editParcel = state.externalParcels.find(function(p) { return p.id === state.adminExternalParcelEditId; });
          if (editParcel) { Object.assign(editParcel, changes); save(); saveDoc("externalParcels", editParcel); showToast(t("toast_parcel_modified")); }
        } else {
          requestExternalParcelChange(state.adminExternalParcelEditId, "edit", changes);
        }
        state.adminExternalParcelEditId = null;
        state.adminExternalParcelRequestMode = false;
      } else {
        registerExternalParcel(state.externalParcelDraft || {});
      }
      state.adminExternalParcelForm = false;
      state.externalParcelDraft = null;
      render();
      break;
    }
case "admin-edit-external-parcel": {
      var toEdit = state.externalParcels.find(function(p) { return p.id === value; });
      if (!toEdit) break;
      state.adminExternalParcelEditId = value;
      state.adminExternalParcelForm = true;
      state.externalParcelDraft = { trackingNumber: toEdit.trackingNumber, platform: toEdit.platform, recipientName: toEdit.recipientName, recipientPhone: toEdit.recipientPhone, description: toEdit.description, relaisShopId: toEdit.relaisShopId };
      render();
      break;
    }
case "admin-delete-external-parcel": {
      if (!confirm("Supprimer définitivement ce colis externe ?")) break;
      state.externalParcels = state.externalParcels.filter(function(p) { return p.id !== value; });
      save();
      deleteRemoteDoc("externalParcels", value);
      showToast(t("toast_parcel_deleted"));
      render();
      break;
    }
case "toggle-claude-access": toggleClaudeAccess(); break;
case "chat-seller": {
      var pChat = null;
      for (var pc = 0; pc < state.products.length; pc++) {
        if (state.products[pc].id === value) { pChat = state.products[pc]; break; }
      }
      if (pChat) {
        var convId = createConversation(pChat.id, pChat.sellerId);
        state.currentConversationId = convId;
        state.chatOpen = true;
        render();
        setTimeout(function() {
          var container = document.getElementById('chatMessages');
          if (container) container.scrollTop = container.scrollHeight;
        }, 100);
      }
      break;
    }
case "open-boost-modal": {
      state.boostTarget = { type: btn.dataset.targetType, id: value };
      state.showBoostModal = true;
      render();
      break;
    }
case "close-boost-modal": {
      state.showBoostModal = false;
      state.boostTarget = null;
      render();
      break;
    }
case "confirm-boost": {
      if (state.boostTarget) {
        activateBoost(state.boostTarget.type, state.boostTarget.id, parseInt(value, 10));
      }
      break;
    }
case "set-boost-mode": {
      var boostCfg = getBoostConfig();
      boostCfg.mode = value;
      saveBoostConfig(boostCfg);
      break;
    }
case "confirm-boost-payment": {
      var bp = null;
      for (var bpi = 0; bpi < state.boosts.length; bpi++) {
        if (state.boosts[bpi].id === value) { bp = state.boosts[bpi]; break; }
      }
      if (bp) {
        bp.status = "actif";
        bp.activatedAt = Date.now();
        bp.expiresAt = Date.now() + bp.days * 86400000;
        save();
        saveDoc("boosts", bp);
        showToast(t("toast_boost_confirmed"));
        render();
      }
      break;
    }
case "reject-boost-payment": {
      var br = null;
      for (var bri = 0; bri < state.boosts.length; bri++) {
        if (state.boosts[bri].id === value) { br = state.boosts[bri]; break; }
      }
      if (br) {
        br.status = "refuse";
        save();
        saveDoc("boosts", br);
        showToast(t("toast_boost_refused"));
        render();
      }
      break;
    }
case "add-boost-tier": {
      var addCfg = getBoostConfig();
      addCfg[value].push({ days: 1, price: 500 });
      saveBoostConfig(addCfg);
      break;
    }
case "remove-boost-tier": {
      var groupKey = btn.dataset.targetType;
      var rmCfg = getBoostConfig();
      rmCfg[groupKey].splice(parseInt(value, 10), 1);
      saveBoostConfig(rmCfg);
      break;
    }
case "save-boost-tiers": {
      var saveCfg = getBoostConfig();
      ['itemTiers', 'shopTiers'].forEach(function(groupKey) {
        for (var gi = 0; gi < saveCfg[groupKey].length; gi++) {
          var daysInput = document.getElementById('boost-days-' + groupKey + '-' + gi);
          var priceInput = document.getElementById('boost-price-' + groupKey + '-' + gi);
          var daysVal = daysInput ? parseInt(daysInput.value, 10) : saveCfg[groupKey][gi].days;
          var priceVal = priceInput ? parseInt(priceInput.value, 10) : saveCfg[groupKey][gi].price;
          saveCfg[groupKey][gi] = {
            days: isNaN(daysVal) ? saveCfg[groupKey][gi].days : daysVal,
            price: isNaN(priceVal) ? saveCfg[groupKey][gi].price : priceVal
          };
        }
      });
      saveBoostConfig(saveCfg);
      break;
    }
case "refuse-relais-product": refuseRelaisProduct(value); break;
case "close-livreur-refuse": state.showLivreurRefuseModal = false; state.livreurRefuseOrderId = null; state.livreurRefuseSellerId = null; state.livreurRefuseShopName = null; render(); break;
case "confirm-livreur-refuse": {
      var reasonInput = document.getElementById('livreur-refuse-reason');
      var reasonVal = reasonInput ? reasonInput.value.trim() : "";
      if (!reasonVal) { showToast(t("toast_explain_refusal_reason")); break; }
      livreurRefuseVendorItems(btn.dataset.order, value, reasonVal);
      state.showLivreurRefuseModal = false;
      state.livreurRefuseOrderId = null;
      state.livreurRefuseSellerId = null;
      state.livreurRefuseShopName = null;
      break;
    }
case "relais-not-collected": relaisNotCollected(value); break;
case "set-payout-operator": {
      if (!state.profile) break;
      state.profile.payoutOperator = value;
      if (!state.profile.payoutNumber) state.profile.payoutNumber = state.profile.phone || "";
      persistProfileToAccounts();
      showToast("✅ " + t("payout_saved"));
      render();
      break;
    }
case "save-payout-number": {
      var pin = document.getElementById("payout-number-input");
      var num = pin ? String(pin.value || "").replace(/[^0-9+]/g, "") : "";
      if (num.replace(/\D/g, "").length < 8) { showToast("❌ " + t("payout_number_invalid")); break; }
      state.profile.payoutNumber = num;
      persistProfileToAccounts();
      showToast("✅ " + t("payout_saved"));
      render();
      break;
    }
case "admin-load-payouts": loadAdminPayoutList(); break;
case "admin-save-payout-fees": saveAdminPayoutFees(); break;
case "admin-mark-payout": markAdminPayout(Number(value)); break;
  }
};
__lzPro.renderPublicDiagnosticPage = function renderPublicDiagnosticPage() {
  var st = window._productsLoadStatus || {};
  var visible = 0;
  try { visible = filteredProducts(true).length; } catch (e) { visible = "erreur : " + e.message; }
  var modCounts = {};
  (state.products || []).forEach(function(p) { var k = p.moderationStatus || "normal"; modCounts[k] = (modCounts[k] || 0) + 1; });
  var lines = [
    "Date : " + new Date().toLocaleString(),
    "Version : " + (window.SOUNSOUNI_VERSION || "?"),
    "Serveur configuré : " + (FIREBASE_ENABLED ? "oui" : "NON"),
    "Connecté : " + (state.profile ? "oui (" + (state.profile.role || "?") + ")" : "non (visiteur)"),
    "Application installée : " + (isNativeAppForGuest() ? "oui" : "non (site web)"),
    "",
    "--- Chargement des articles ---",
    "Étape : " + (st.step || "?"),
    "Durée : " + (st.ms != null ? st.ms + " ms" : "?"),
    "Articles reçus du serveur : " + (st.rows != null ? st.rows : "?"),
    "Erreur : " + (st.error || "aucune"),
    "Code : " + (st.code || "—"),
    "Repli (chargement complet) : " + (st.fallback ? ("reçus=" + st.fallback.rows + ", erreur=" + (st.fallback.error || "aucune") + ", " + st.fallback.ms + " ms") : "non utilisé"),
    "",
    "--- En mémoire sur cet appareil ---",
    "Articles en mémoire : " + (state.products || []).length,
    "Articles visibles au marché : " + visible,
    "Statuts : " + JSON.stringify(modCounts),
    "Comptes en mémoire : " + (state.accounts || []).length,
    "Erreurs au démarrage : " + ((window._bootStepErrors && window._bootStepErrors.length) ? window._bootStepErrors.join(" | ") : "aucune"),
    "Chargement ciblé : " + (window._personalSyncStatus ? ("commandes=" + window._personalSyncStatus.orders + ", notifications=" + window._personalSyncStatus.notifications + ", conversations=" + window._personalSyncStatus.conversations + (window._personalSyncStatus.full ? " (accès complet)" : " (personnel)") + " — via " + (window._personalSyncStatus.via || "?") + (window._personalSyncStatus.fallback ? " [repli : " + window._personalSyncStatus.fallback + "]" : "")) : "pas encore effectué"),
    "Signaux en direct : " + (Object.keys(_signalChannels).length ? (signalsWorking() ? "actifs (" + Object.keys(_signalChannels).join(", ") + ")" : "en connexion ou indisponibles — vérification toutes les 90 s") : "aucun (non connecté)"),
    "Catégorie : " + state.category + " · Recherche : \"" + (state.search || "") + "\"",
    "Filtre boutique : " + (state.shopFilterSellerId || "aucun") + " · Filtre secteur : " + (state.sectorFilter || "aucun")
  ];
  window._diagText = lines.join("\n");
  var html = '<div style="padding:18px;max-width:640px;margin:0 auto;">';
  html += '<div class="section-title" style="margin-bottom:10px;"><i class="fa-solid fa-stethoscope"></i> Diagnostic Sounsouni</div>';
  html += '<div style="display:flex;gap:8px;margin-bottom:12px;">';
  html += '<button class="btn-primary" style="flex:1;" data-action="diag-copy"><i class="fa-solid fa-copy"></i> Copier</button>';
  html += '<button class="btn-secondary" style="flex:1;" data-action="diag-retry"><i class="fa-solid fa-rotate"></i> Réessayer</button>';
  html += '</div>';
  html += '<div class="glass-card" style="padding:12px;font-family:monospace;font-size:11.5px;white-space:pre-wrap;word-break:break-word;">' + esc(window._diagText) + '</div>';
  html += '<button class="link-btn" style="margin-top:14px;" data-action="diag-close"><i class="fa-solid fa-arrow-left"></i> Retour au site</button>';
  html += '</div>';
  return html;
};
__lzPro.renderBoostDebugPanel = function renderBoostDebugPanel() {
  var html = '<div style="padding:16px;font-family:monospace;font-size:12px;line-height:1.6;background:#fff;min-height:100vh;">';
  html += '<div style="font-size:16px;font-weight:800;margin-bottom:14px;">🔍 Diagnostic articles boostés</div>';

  html += '<div style="background:#eee;padding:10px;border-radius:8px;margin-bottom:12px;">';
  html += '<b>État général</b><br>';
  html += 'Produits chargés (state.products) : <b>' + state.products.length + '</b><br>';
  html += 'Boosts chargés (state.boosts) : <b>' + state.boosts.length + '</b><br>';
  html += 'Catégorie active : <b>' + esc(state.category) + '</b><br>';
  html += 'Recherche active : <b>"' + esc(state.search) + '"</b><br>';
  html += 'Tri actif (marketFilters.sortBy) : <b>' + esc(state.marketFilters.sortBy) + '</b><br>';
  html += 'Filtre boutique : <b>' + (state.shopFilterSellerId || 'aucun') + '</b><br>';
  html += 'Filtre secteur : <b>' + (state.sectorFilter || 'aucun') + '</b><br>';
  html += 'En stock uniquement : <b>' + state.marketFilters.inStockOnly + '</b><br>';
  html += 'En promo uniquement : <b>' + state.marketFilters.onSaleOnly + '</b><br>';
  html += 'Prix min/max : <b>' + (state.marketFilters.priceMin || '-') + ' / ' + (state.marketFilters.priceMax || '-') + '</b>';
  html += '</div>';

  html += '<div style="background:#eee;padding:10px;border-radius:8px;margin-bottom:12px;">';
  html += '<b>Tous les boosts trouvés</b><br>';
  if (state.boosts.length === 0) {
    html += '<span style="color:#c0272d;">Aucun boost du tout dans state.boosts !</span>';
  }
  for (var i = 0; i < state.boosts.length; i++) {
    var b = state.boosts[i];
    var active = isBoostActive(b);
    html += '<div style="margin-top:8px;padding-top:8px;border-top:1px dashed #999;">';
    html += 'Cible : ' + b.targetType + ' → ' + b.targetId + '<br>';
    html += 'Statut : ' + esc(b.status) + (b.status === "actif" ? ' ✅' : ' ❌ (pas "actif")') + '<br>';
    html += 'Expire : ' + (b.expiresAt ? new Date(b.expiresAt).toLocaleString('fr-FR') + (b.expiresAt > Date.now() ? ' ✅' : ' ❌ EXPIRÉ') : '<span style="color:#c0272d;">aucune date !</span>') + '<br>';
    html += '<b>isBoostActive() : ' + (active ? '✅ true' : '❌ false') + '</b><br>';
    var prodInState = null;
    for (var j = 0; j < state.products.length; j++) { if (state.products[j].id === b.targetId) { prodInState = state.products[j]; break; } }
    html += 'Produit chargé localement (state.products) : ' + (prodInState ? '✅ oui — "' + esc(prodInState.name) + '"' : '❌ NON, absent de state.products') + '<br>';
    if (prodInState) {
      html += 'isProductBoosted() pour ce produit : ' + (isProductBoosted(prodInState) ? '✅ true' : '❌ false') + '<br>';
    }
    html += '</div>';
  }
  html += '</div>';

  html += '<div style="background:#eee;padding:10px;border-radius:8px;margin-bottom:12px;">';
  html += '<b>Résultat de filteredProducts() (ce que le Marché utilise vraiment)</b><br>';
  try {
    var filtered = filteredProducts(true);
    html += 'Nombre total après filtre : <b>' + filtered.length + '</b><br>';
    for (var k = 0; k < state.boosts.length; k++) {
      var bb = state.boosts[k];
      if (bb.targetType === "product") {
        var pos = -1;
        for (var m = 0; m < filtered.length; m++) { if (filtered[m].id === bb.targetId) { pos = m; break; } }
        html += 'Position de "' + bb.targetId + '" dans la liste finale : ' + (pos === -1 ? '<span style="color:#c0272d;">❌ ABSENT de la liste finale</span>' : '<span style="color:#1a7d1a;">✅ position ' + pos + '</span>') + '<br>';
      }
    }
  } catch (e) {
    html += '<span style="color:#c0272d;">❌ ERREUR pendant filteredProducts() : ' + esc(e.message) + '</span>';
  }
  html += '</div>';

  html += '<div style="font-size:11px;color:#666;margin-top:20px;">Fais une capture de TOUTE cette page (défile si besoin) et envoie-la.</div>';
  html += '</div>';
  return html;
};
__lzPro.renderPartnerDashboard = function renderPartnerDashboard() {
  var html = '<div style="min-height:100vh;background:var(--bg-body);padding:20px 16px;">';
  html += '<div style="text-align:center;margin-bottom:18px;font-weight:800;font-size:16px;">GE<span style="font-style:italic;font-weight:500;">market</span>S <span style="font-size:12px;font-weight:500;color:var(--text-dim);">— Espace partenaire</span></div>';

  var hasAnyEnabled = state.dashboardPartners.some(function(p) { return p.enabled; });
  if (!hasAnyEnabled) {
    html += '<div class="empty-state"><i class="fa-solid fa-lock"></i><div class="title">Cet accès n\'est pas activé pour le moment.</div></div></div>';
    return html;
  }

  if (!state.partnerDashboardUnlocked) {
    html += '<div class="glass-card" style="padding:18px;max-width:360px;margin:40px auto 0;">';
    html += '<label class="field-label" style="margin-top:0;">Nom d\'utilisateur</label>';
    html += '<input class="input" value="' + esc(state.partnerGateUser || '') + '" data-bind="partnerGateUser" placeholder="Nom d\'utilisateur" />';
    html += '<label class="field-label">Mot de passe</label>';
    html += '<div style="position:relative;"><input class="input" type="password" style="padding-right:44px;" value="' + esc(state.partnerGatePass || '') + '" data-bind="partnerGatePass" placeholder="Mot de passe" /><button type="button" class="pw-eye-btn" data-action="toggle-pw-visibility" style="position:absolute;right:6px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--text-dim);padding:8px;"><i class="fa-solid fa-eye"></i></button></div>';
    if (state.partnerGateError) html += '<div style="color:var(--danger);font-size:12px;font-weight:700;margin-top:8px;">' + esc(state.partnerGateError) + '</div>';
    html += '<button class="btn-primary" style="margin-top:16px;" data-action="submit-partner-gate"><i class="fa-solid fa-unlock"></i> Se connecter</button>';
    html += '</div></div>';
    return html;
  }

  var matchedPartner = state.dashboardPartners.find(function(p) { return p.id === state.partnerDashboardMatchedId; });
  var parcels = matchedPartner ? state.externalParcels.filter(function(p) { return p.platform === matchedPartner.platform; }) : [];
  html += '<div style="max-width:480px;margin:0 auto;">';
  if (matchedPartner) html += '<div style="font-size:12px;color:var(--text-dim);margin-bottom:4px;">Connecté en tant que ' + esc(matchedPartner.platform) + '</div>';
  html += '<div style="font-weight:800;font-size:15px;margin-bottom:12px;">Vos colis (' + parcels.length + ')</div>';
  if (parcels.length === 0) {
    html += '<div class="empty-state"><i class="fa-solid fa-box-open"></i><div class="title">Aucun colis enregistré pour l\'instant</div></div>';
  } else {
    for (var i = 0; i < parcels.length; i++) {
      var p = parcels[i];
      html += '<div class="glass-card" style="padding:12px;margin-bottom:10px;">';
      html += '<div style="display:flex;justify-content:space-between;font-weight:800;font-size:12.5px;"><span>' + esc(p.trackingNumber) + '</span><span class="status-pill">' + translateStatus(p.status) + '</span></div>';
      html += '<div style="font-size:11.5px;color:var(--text-dim);margin-top:2px;">' + esc(p.relaisShopName) + ' · ' + fmtDateTime(p.createdAt) + '</div>';
      html += '</div>';
    }
  }
  html += '<button class="link-btn" style="margin-top:10px;" data-action="logout-partner-dashboard">Se déconnecter</button>';
  html += '</div></div>';
  return html;
};
__lzPro.renderPublicRelaisPage = function renderPublicRelaisPage(relaisId) {
  var account = null;
  for (var i = 0; i < state.accounts.length; i++) {
    if (state.accounts[i].id === relaisId) { account = state.accounts[i]; break; }
  }
  var html = '<div style="min-height:100vh;background:var(--bg-body);padding:20px 16px;font-family:inherit;">';
  html += '<div style="text-align:center;margin-bottom:18px;">';
  html += '<div style="display:inline-flex;align-items:center;gap:6px;font-weight:800;font-size:16px;color:var(--text-primary);">Sounsouni</div>';
  html += '</div>';

  if (!account || account.relaisApplicationStatus !== "approved") {
    html += '<div class="empty-state"><i class="fa-solid fa-shop-slash"></i><div class="title">Ce Point de Retrait est introuvable</div></div>';
    html += '</div>';
    return html;
  }

  html += '<div class="glass-card" style="padding:18px;max-width:420px;margin:0 auto;">';
  if (account.shopCoverPhoto) {
    html += '<div style="width:100%;height:100px;border-radius:12px;overflow:hidden;margin-bottom:-32px;"><img loading="lazy" src="' + account.shopCoverPhoto + '" style="width:100%;height:100%;object-fit:cover;" /></div>';
  }
  if (account.shopProfilePhoto) {
    html += '<img loading="lazy" src="' + account.shopProfilePhoto + '" style="width:60px;height:60px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 10px;border:3px solid var(--bg-card);position:relative;" />';
  } else {
    html += '<div class="emoji-thumb" style="width:60px;height:60px;font-size:24px;margin:0 auto 10px;position:relative;border:3px solid var(--bg-card);"><i class="fa-solid fa-shop"></i></div>';
  }
  html += '<div style="font-weight:800;font-size:17px;text-align:center;">' + esc(account.shopName || account.name) + '</div>';
  html += '<div style="font-size:12px;color:var(--text-dim);text-align:center;margin-top:2px;">Point de Retrait Sounsouni</div>';

  html += '<div style="background:var(--bg-body);border-radius:10px;padding:12px;margin-top:16px;">';
  html += '<div style="font-size:11px;font-weight:800;color:var(--text-dim);margin-bottom:4px;"><i class="fa-solid fa-location-dot"></i> Adresse</div>';
  html += '<div style="font-size:13px;">' + esc(account.commune || '') + (account.quartier ? ' — ' + esc(account.quartier) : '') + '</div>';
  if (account.addressDetail) html += '<div style="font-size:12.5px;color:var(--text-dim);margin-top:2px;">' + esc(account.addressDetail) + '</div>';
  html += '</div>';

  if (account.shopLat != null && account.shopLng != null) {
    html += '<a href="https://www.google.com/maps/search/?api=1&query=' + account.shopLat + ',' + account.shopLng + '" target="_blank" class="btn-primary" style="display:block;text-align:center;margin-top:14px;text-decoration:none;"><i class="fa-solid fa-map-location-dot"></i> Ouvrir dans Google Maps</a>';
  }
  html += '<div style="font-size:11px;color:var(--text-dim);text-align:center;margin-top:16px;">Vous avez un colis à récupérer ici — présentez le code de retrait reçu par SMS.</div>';
  html += '</div></div>';
  return html;
};
__lzPro.renderOnboardStepVendorType = function renderOnboardStepVendorType(d) {
  // Venant du menu "Changer de rôle" (compte déjà existant), revenir en
  // arrière ne doit jamais ramener au formulaire d'inscription complet
  // (il n'y a pas d'étape "identité" dans ce parcours) — mais directement
  // là où la personne se trouvait avant, dans "Changer de rôle".
  var vtBackAction = d.isSecondAccountFlow
    ? ' data-action="cancel-onboard-to-role-menu"'
    : ' data-action="onboard-back-step" data-value="identity"';
  var html = '<button class="link-btn" style="margin-bottom:14px"' + vtBackAction + '><i class="fa-solid fa-arrow-left"></i> ' + t("relais_apply_back") + '</button>';
  // Même fond blanc opaque que l'étape "Vendeur International" juste après
  // — ce texte s'affichait directement sur la photo de fond de la carte
  // d'inscription, illisible par endroits selon la photo choisie.
  html += '<div style="background:rgba(255,255,255,0.94);border-radius:14px;padding:14px 16px;margin-bottom:10px;">';
  html += '<div class="section-title" style="margin-bottom:4px;font-weight:800;">' + t("vt_question") + '</div>';
  html += '<div style="font-size:11.5px;color:var(--text-primary);">' + t("vt_hint") + '</div>';
  html += '</div>';
  html += '<div style="display:flex;flex-direction:column;gap:10px;">';
  var types = [
    ["particulier", "fa-user", t("vt_particulier"), t("vt_particulier_sub")],
    ["restaurant", "fa-utensils", t("vt_restaurant"), t("vt_restaurant_sub")],
    ["agriculteur", "fa-seedling", t("vt_agriculteur"), t("vt_agriculteur_sub")],
    ["entreprise", "fa-building", t("vt_entreprise"), t("vt_entreprise_sub")],
    ["international", "fa-earth-asia", t("vt_international"), t("vt_international_sub")]
  ];
  // Les 4 premiers types supposent tous une présence physique en Afrique
  // de l'Ouest (commune/quartier, livraison locale) — les proposer à un
  // compte enregistré depuis un autre continent (ex : Inde) n'a aucun
  // sens et ne ferait que l'embrouiller. Un numéro sénégalais, ivoirien,
  // etc. reste "local" et garde les 5 options. Seul "Vendeur
  // International" reste pertinent pour un numéro hors Afrique.
  if (!isAfricanCountryCode(d.countryCode)) {
    types = types.filter(function(vt) { return vt[0] === "international"; });
  } else {
    // Inverse : un compte africain (Mali, Sénégal, etc.) n'a aucune
    // raison de voir "Vendeur International" — ce parcours (agent de
    // sourcing, MOQ, groupage) ne concerne que les comptes hors Afrique.
    types = types.filter(function(vt) { return vt[0] !== "international"; });
  }
  for (var vi = 0; vi < types.length; vi++) {
    var vt = types[vi];
    html += '<button type="button" class="vendor-hub-card" data-action="set-onboard-vendor-type" data-value="' + vt[0] + '">';
    html += '<i class="fa-solid ' + vt[1] + '"></i><div><div class="vh-title">' + vt[2] + '</div><div class="vh-sub">' + vt[3] + '</div></div><i class="fa-solid fa-chevron-right"></i>';
    html += '</button>';
  }
  html += '</div>';
  return html;
};
__lzPro.renderOnboardStepSectorDetails = function renderOnboardStepSectorDetails(d) {
  var sectorKey = (d.sellerSector && SECTOR_TYPES[d.sellerSector]) ? d.sellerSector : "boutique";
  var sector = SECTOR_TYPES[sectorKey];
  var html = '<button class="link-btn" style="margin-bottom:14px" data-action="onboard-back-step" data-value="sectorChoice"><i class="fa-solid fa-arrow-left"></i> ' + t("relais_apply_back") + '</button>';
  html += '<div class="section-title" style="margin-bottom:14px;"><i class="fa-solid ' + sector.icon + '"></i> ' + translateSectorLabel(sectorKey) + '</div>';
  html += '<label class="field-label">' + t("vo_establishment_name") + '</label>';
  html += '<input class="input" placeholder="Ex : \u00c9cole Avenir" value="' + esc(d.shopName || '') + '" data-bind="onboardDraft.shopName" />';
  if (d.sellerSector === "education") {
    html += '<label class="field-label">' + t("vo_domaine_enseigne") + '</label>';
    html += '<input class="input" placeholder="' + t("vo_domaine_placeholder") + '" value="' + esc(d.domaineEnseigne || '') + '" data-bind="onboardDraft.domaineEnseigne" />';
  } else if (d.sellerSector === "sante") {
    html += '<label class="field-label">' + t("vo_specialite") + '</label>';
    html += '<input class="input" placeholder="' + t("vo_specialite_placeholder") + '" value="' + esc(d.specialiteSante || '') + '" data-bind="onboardDraft.specialiteSante" />';
  } else if (d.sellerSector === "beaute") {
    html += '<label class="field-label">' + t("vo_services_offered") + '</label>';
    html += '<input class="input" placeholder="' + t("vo_services_beaute_placeholder") + '" value="' + esc(d.servicesBeaute || '') + '" data-bind="onboardDraft.servicesBeaute" />';
  } else if (d.sellerSector === "automobile") {
    html += '<label class="field-label">' + t("vo_services_auto_title") + '</label>';
    html += '<input class="input" placeholder="' + t("vo_services_auto_placeholder") + '" value="' + esc(d.servicesAuto || '') + '" data-bind="onboardDraft.servicesAuto" />';
  } else if (d.sellerSector === "hotellerie") {
    html += '<label class="field-label">' + t("vo_type_etablissement") + '</label>';
    html += '<input class="input" placeholder="' + t("vo_type_etablissement_placeholder") + '" value="' + esc(d.typeEtablissement || '') + '" data-bind="onboardDraft.typeEtablissement" />';
    html += '<label class="field-label">' + t("vo_nb_chambres") + '</label>';
    html += '<input class="input" type="number" placeholder="' + t("vo_nb_chambres_placeholder") + '" value="' + esc(d.nombreChambres || '') + '" data-bind="onboardDraft.nombreChambres" />';
  } else if (d.sellerSector === "decoration") {
    html += '<label class="field-label">' + t("vo_services_offered") + '</label>';
    html += '<input class="input" placeholder="' + t("vo_services_deco_placeholder") + '" value="' + esc(d.servicesDecoration || '') + '" data-bind="onboardDraft.servicesDecoration" />';
  } else if (d.sellerSector === "evenementiel") {
    html += '<label class="field-label">' + t("vo_services_offered") + '</label>';
    html += '<input class="input" placeholder="' + t("vo_services_event_placeholder") + '" value="' + esc(d.servicesEvenementiel || '') + '" data-bind="onboardDraft.servicesEvenementiel" />';
  }
  html += renderVendorContactFields(d);
  html += '<button class="btn-primary" style="margin-top:22px" data-action="complete-onboarding">' + t("vo_create_account") + ' <i class="fa-solid fa-arrow-right"></i></button>';
  return html;
};
__lzPro.renderBecomeRelais = function renderBecomeRelais() {
  var d = state.relaisApplyDraft;
  var gpsOk = d.shopLat != null && d.shopLng != null;
  var communeOptions = communeSelectOptionsHtml(d.commune, d.communeProche, "Choisir\u2026");
  var quartierListBr = resolveQuartierListForCommune(d.commune, d.communeProche);
  var html = '<button class="link-btn" style="margin-bottom:14px" data-action="close-become-relais"><i class="fa-solid fa-arrow-left"></i> ' + t("relais_apply_back") + '</button>';
  html += '<div class="section-title" style="margin-bottom:14px;">' + t("relais_apply_title") + '</div>';
  if (!state.profile.email) {
    html += '<label class="field-label">' + t("email_optional") + '</label>';
    html += '<input class="input" type="text" inputmode="email" autocomplete="email" placeholder="exemple@email.com" value="' + esc(d.email || '') + '" data-bind="relaisApplyDraft.email" />';
  }
  html += '<label class="field-label">' + t("relais_apply_shop_name") + '</label>' +
    '<input class="input" placeholder="' + t("relais_apply_shop_name_placeholder") + '" value="' + esc(d.shopName || '') + '" data-bind="relaisApplyDraft.shopName" />' +
    '<label class="field-label">' + t("shop_customize_commune") + ' *</label>' +
    '<select class="input" data-bind="relaisApplyDraft.commune" data-action-change="relais-apply-commune-changed">' + communeOptions + '</select>' +
    '<label class="field-label">' + t("shop_customize_quartier") + ' *</label>' +
    renderQuartierFieldWithToggle(d.commune, d.communeProche, d.quartier, "relaisApplyDraft.quartier", "relais-apply", "Choisir\u2026") +
    renderAutreQuartierField("relaisApply") +
    '<label class="field-label">' + t("relais_apply_precision") + '</label>' +
    '<input class="input" placeholder="' + t("relais_apply_precision_placeholder") + '" value="' + esc(d.addressDetail || '') + '" data-bind="relaisApplyDraft.addressDetail" />' +
    '<label class="field-label">' + t("relais_apply_gps_label") + '</label>' +
    '<button type="button" class="btn-secondary" style="margin-top:4px" data-action="capture-relais-apply-gps">' +
    '<i class="fa-solid fa-location-crosshairs"></i> ' + (gpsOk ? t("relais_apply_gps_recapture") : t("relais_apply_gps_locate")) +
    '</button>' +
    (gpsOk ? '<div style="font-size:11px;color:var(--text-dim);margin-top:6px">📍 ' + d.shopLat.toFixed(5) + ', ' + d.shopLng.toFixed(5) + '</div>' : '<div style="font-size:11px;color:var(--text-dim);margin-top:6px">' + t("relais_apply_gps_required") + '</div>') +
    renderGpsPasteField("relaisApplyDraft.shopLat", "relaisApplyDraft.shopLng") +
    '<label class="field-label">' + t("relais_apply_photo_label") + '</label>' +
    (d.selfiePhotoUri
      ? '<div style="position:relative;width:100%;height:110px;border-radius:10px;overflow:hidden;margin-top:4px;"><img loading="lazy" src="' + verifSrc(d.selfiePhotoUri) + '" style="width:100%;height:100%;object-fit:cover;" /><button type="button" data-action="remove-relais-apply-selfie" style="position:absolute;top:4px;right:4px;width:22px;height:22px;border-radius:50%;background:rgba(0,0,0,0.6);color:white;border:none;font-size:10px;"><i class="fa-solid fa-xmark"></i></button></div>'
      : '<div style="position:relative;margin-top:4px;"><div class="file-upload-btn" style="display:flex;align-items:center;justify-content:center;gap:8px;border:1.5px dashed var(--border-color);background:var(--bg-body);color:var(--text-secondary);font-size:13px;font-weight:700;padding:12px;border-radius:12px;"><i class="fa-solid fa-user"></i> ' + t("relais_apply_photo_upload") + '</div><input type="file" accept="image/*" data-action-file="relais-apply-selfie" style="position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;" /></div>') +
    '<label class="field-label">' + t("relais_apply_docs_label") + '</label>' +
    renderRelaisApplyDocsFields(d.verificationDocs || []) +
    '<div style="font-size:10.5px;color:var(--text-dim);margin-top:6px;">' + t("relais_apply_docs_hint") + '</div>';
  html += '<button class="btn-primary" style="margin-top:22px" data-action="submit-become-relais">' + t("relais_apply_submit") + ' <i class="fa-solid fa-arrow-right"></i></button>';
  return html;
};
__lzPro.renderOnboardStepProhibitedGoods = function renderOnboardStepProhibitedGoods(d) {
  if (d.sellerType === "international") {
    var T = INTL_PROHIBITED_TEXT[state.language] || INTL_PROHIBITED_TEXT.en;
    var h = '<button class="link-btn" style="margin-bottom:14px" data-action="onboard-back-step" data-value="internationalDetails"><i class="fa-solid fa-arrow-left"></i> ' + T.back + '</button>';
    h += '<div style="background:rgba(255,255,255,0.94);border-radius:14px;padding:12px 14px;margin-bottom:10px;"><div class="section-title" style="margin:0;font-weight:800;"><i class="fa-solid fa-scale-balanced"></i> ' + T.title + '</div></div>';
    h += '<div class="glass-card" style="padding:16px;font-size:13px;line-height:1.6;background:rgba(255,255,255,0.92);"><p style="margin:0 0 10px;">' + T.intro + '</p><ul style="margin:0 0 10px;padding-left:18px;">';
    T.items.forEach(function(it) { h += '<li>' + it + '</li>'; });
    h += '</ul><p style="margin:0;">' + T.outro + '</p></div>';
    h += '<label style="display:flex;gap:10px;align-items:flex-start;margin:16px 0;font-size:13px;background:rgba(255,255,255,0.94);border-radius:10px;padding:12px;cursor:pointer;"><input type="checkbox" id="prohibited-goods-checkbox" style="margin-top:3px;width:18px;height:18px;flex-shrink:0;" /><span>' + T.check + '</span></label>';
    h += '<button class="btn-primary" data-action="accept-prohibited-goods-consent"><i class="fa-solid fa-check"></i> ' + T.btn + '</button>';
    return h;
  }
  var backStep = d.prohibitedConsentReturnStep || "vendorType";
  if (backStep === "prohibitedGoodsConsent" || backStep === "commissionConsent") backStep = d.commissionConsentReturnStep || "vendorType";
  var html = '<button class="link-btn" style="margin-bottom:14px" data-action="onboard-back-step" data-value="' + backStep + '"><i class="fa-solid fa-arrow-left"></i> Retour</button>';
  html += '<div class="section-title" style="margin-bottom:14px;"><i class="fa-solid fa-scale-balanced"></i> Engagement du vendeur</div>';
  html += '<div class="glass-card" style="padding:16px;font-size:13px;line-height:1.6;background:rgba(255,255,255,0.92);">';
  html += '<p style="margin:0 0 10px;">Sur Sounsouni, il est strictement interdit de vendre des produits interdits par la loi malienne, notamment :</p>';
  html += '<ul style="margin:0 0 10px;padding-left:18px;">';
  html += '<li>armes, munitions et explosifs</li>';
  html += '<li>drogues et stupéfiants</li>';
  html += '<li>médicaments sans autorisation</li>';
  html += '<li>alcool et tabac</li>';
  html += '<li>produits contrefaits</li>';
  html += '<li>produits volés ou d\'origine douteuse</li>';
  html += '<li>tout autre produit dont la vente est interdite au Mali</li>';
  html += '</ul>';
  html += '<p style="margin:0;">Tout article interdit sera retiré, et le compte du vendeur pourra être suspendu. Le vendeur reste seul responsable des produits qu\'il met en vente.</p>';
  html += '</div>';
  html += '<label style="display:flex;gap:10px;align-items:flex-start;margin:16px 0;font-size:13px;background:rgba(255,255,255,0.94);border-radius:10px;padding:12px;cursor:pointer;">';
  html += '<input type="checkbox" id="prohibited-goods-checkbox" style="margin-top:3px;width:18px;height:18px;flex-shrink:0;" />';
  html += '<span>Je m\'engage à ne vendre aucun produit interdit par la loi malienne, et j\'accepte que mes articles et mon compte puissent être retirés en cas de non-respect.</span>';
  html += '</label>';
  html += '<button class="btn-primary" data-action="accept-prohibited-goods-consent"><i class="fa-solid fa-check"></i> Je m\'engage — Créer mon compte</button>';
  return html;
};
__lzPro.renderOnboardStepRelais = function renderOnboardStepRelais(d) {
  var gpsOk = d.shopLat != null && d.shopLng != null;
  var communeOptions = communeSelectOptionsHtml(d.commune, d.communeProche, "Choisir\u2026");
  var quartierListOb = resolveQuartierListForCommune(d.commune, d.communeProche);
  var html = '<button class="link-btn" style="margin-bottom:14px" data-action="onboard-back-step" data-value="identity"><i class="fa-solid fa-arrow-left"></i> ' + t("relais_apply_back") + '</button>';
  html += '<div class="section-title" style="margin-bottom:14px;">' + t("vo_relais_title") + '</div>';
  if (!d.email) {
    html += '<label class="field-label">' + t("email_optional") + '</label>';
    html += '<input class="input" type="text" inputmode="email" autocomplete="email" placeholder="exemple@email.com" value="' + esc(d.email || '') + '" data-bind="onboardDraft.email" />';
  }
  html += '<label class="field-label">' + t("relais_apply_shop_name") + '</label>' +
    '<input class="input" placeholder="' + t("relais_apply_shop_name_placeholder") + '" value="' + esc(d.shopName || '') + '" data-bind="onboardDraft.shopName" />' +
    '<label class="field-label">' + t("shop_customize_commune") + ' *</label>' +
    '<select class="input" data-bind="onboardDraft.commune" data-action-change="commune-changed">' + communeOptions + '</select>' +
    '<label class="field-label">' + t("shop_customize_quartier") + ' *</label>' +
    renderQuartierFieldWithToggle(d.commune, d.communeProche, d.quartier, "onboardDraft.quartier", "onboard", "Choisir\u2026") +
    renderAutreQuartierField("onboard") +
    '<label class="field-label">' + t("relais_apply_precision") + '</label>' +
    '<input class="input" placeholder="' + t("relais_apply_precision_placeholder") + '" value="' + esc(d.addressDetail || '') + '" data-bind="onboardDraft.addressDetail" />' +
    '<label class="field-label">' + t("relais_apply_gps_label") + '</label>' +
    '<button type="button" class="btn-secondary" style="margin-top:4px" data-action="capture-shop-gps">' +
    '<i class="fa-solid fa-location-crosshairs"></i> ' + (gpsOk ? t("relais_apply_gps_recapture") : t("vo_locate_activity")) +
    '</button>' +
    (gpsOk ? '<div style="font-size:11px;color:var(--text-dim);margin-top:6px">\ud83d\udccd ' + d.shopLat.toFixed(5) + ', ' + d.shopLng.toFixed(5) + '</div>' : '<div style="font-size:11px;color:var(--text-dim);margin-top:6px">' + t("relais_apply_gps_required") + '</div>') +
    renderGpsPasteField("onboardDraft.shopLat", "onboardDraft.shopLng") +
    '<label class="field-label">' + t("relais_apply_photo_label") + '</label>' +
    (d.selfiePhotoUri
      ? '<div style="position:relative;width:100%;height:110px;border-radius:10px;overflow:hidden;margin-top:4px;"><img loading="lazy" src="' + verifSrc(d.selfiePhotoUri) + '" style="width:100%;height:100%;object-fit:cover;" /><button type="button" data-action="remove-selfie-photo" style="position:absolute;top:4px;right:4px;width:22px;height:22px;border-radius:50%;background:rgba(0,0,0,0.6);color:white;border:none;font-size:10px;"><i class="fa-solid fa-xmark"></i></button></div>'
      : '<div style="position:relative;margin-top:4px;"><div class="file-upload-btn" style="display:flex;align-items:center;justify-content:center;gap:8px;border:1.5px dashed var(--border-color);background:var(--bg-body);color:var(--text-secondary);font-size:13px;font-weight:700;padding:12px;border-radius:12px;"><i class="fa-solid fa-user"></i> ' + t("relais_apply_photo_upload") + '</div><input type="file" accept="image/*" data-action-file="selfie-photo" style="position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;" /></div>') +
    '<label class="field-label">' + t("relais_apply_docs_label") + '</label>' +
    renderVerificationDocsFields(d.verificationDocs || []) +
    '<div style="font-size:10.5px;color:var(--text-dim);margin-top:6px;">' + t("relais_apply_docs_hint") + '</div>';
  html += '<button class="btn-primary" style="margin-top:22px" data-action="complete-onboarding">' + t("vo_create_account") + ' <i class="fa-solid fa-arrow-right"></i></button>';
  return html;
};
__lzPro.renderGestionRoleSection = function renderGestionRoleSection() {
  if (!state.profile) return "";
  var g = gestionState(), html = "";
  var canCreate = !!(state.profile.shopName || state.profile.sellerType) && !(g.companies || []).some(function(c) { return c.isOwner; });
  if (!(g.companies || []).length && !(g.invites || []).length && !canCreate) return "";
  html += '<div class="divider-dashed" style="margin:14px 0;"></div>';
  html += '<div style="font-size:11px;font-weight:700;color:var(--text-dim);margin-bottom:8px;"><i class="fa-solid fa-book"></i> ' + t("gx_title") + '</div>';
  (g.invites || []).forEach(function(c) {
    html += '<div class="glass-card" style="padding:10px 12px;margin-bottom:8px;border:1.5px solid var(--accent);">';
    html += '<div style="font-size:12.5px;margin-bottom:8px;"><b>' + esc(c.name) + '</b> ' + t("gx_invited_as") + ' <b>' + t("gx_r_" + c.role) + '</b></div>';
    html += '<div style="display:flex;gap:8px;"><button class="btn-primary" style="flex:1;padding:8px;font-size:13px;" data-action="gx-accept" data-value="' + esc(c.id) + '">' + t("gx_join") + '</button><button class="link-btn" style="flex:1;font-size:13px;" data-action="gx-refuse" data-value="' + esc(c.id) + '">' + t("gx_refuse") + '</button></div></div>';
  });
  (g.companies || []).forEach(function(c) {
    html += '<button type="button" class="card-row" style="width:100%;text-align:left;margin-bottom:6px;" data-action="gx-open" data-value="' + esc(c.id) + '">';
    html += '<div class="emoji-thumb" style="width:32px;height:32px;font-size:13px;"><i class="fa-solid fa-book"></i></div>';
    html += '<div style="flex:1;min-width:0;"><div style="font-weight:700;font-size:12px;">' + t("gx_r_" + c.role) + ' – ' + esc(c.name) + '</div><div style="font-size:10px;color:' + (c.expired ? 'var(--danger)' : 'var(--text-dim)') + ';">' + (c.expired ? t("gx_expired") : t("gx_sub")) + '</div></div>';
    html += '<i class="fa-solid fa-chevron-right" style="color:var(--text-dim);font-size:11px;"></i></button>';
  });
  if (canCreate) html += '<button type="button" class="link-btn" style="width:100%;text-align:center;font-size:12px;" data-action="gx-create"><i class="fa-solid fa-plus"></i> ' + t("gx_create") + '</button>';
  return html;
};
__lzPro.renderVitrineModal = function renderVitrineModal() {
  var d = state.vitrineDraft, me = state.profile; if (!me) return "";
  var slug = vtSlug(d.slug), bad = slug.length < 3 ? vt("short") : (vtSlugTaken(slug) ? vt("taken") : "");
  var th = VT_THEMES.filter(function(x) { return x.id === d.theme; })[0] || VT_THEMES[0];
  var link = "https://sounsouni.pro/" + slug;
  var live = window._vtLive && window._vtLive.boutiques && window._vtLive.boutiques[slug] === me.id;
  var html = '<div class="modal-overlay" data-action="close-vitrine"><div class="modal-sheet">';
  html += '<div style="position:sticky;top:-1px;z-index:5;display:flex;align-items:center;gap:10px;margin:-6px -4px 12px;padding:8px 4px;background:var(--bg-card,#fff);border-bottom:1px solid var(--border-color);"><button type="button" class="link-btn" style="margin:0;font-weight:700;font-size:15px;display:inline-flex;align-items:center;gap:8px;padding:8px 4px;" data-action="close-vitrine"><i class="fa-solid fa-arrow-left"></i> ' + t("seller_back") + '</button></div>';
  html += '<div class="section-title" style="margin-bottom:8px;"><i class="fa-solid fa-store"></i> ' + vt("title") + '</div>';
  html += '<div style="font-size:12.5px;color:var(--text-dim);line-height:1.5;margin-bottom:14px;">' + vt("intro") + '</div>';
  html += '<label class="field-label" style="margin-top:0;">' + vt("addr") + '</label>';
  html += '<div style="display:flex;align-items:center;border:1.5px solid ' + (bad ? 'var(--danger,#c0392b)' : 'var(--border-color)') + ';border-radius:12px;overflow:hidden;background:var(--bg-card,#fff);"><span style="padding:0 0 0 12px;font-size:13px;color:var(--text-dim);white-space:nowrap;">sounsouni.pro/</span>';
  html += '<input class="input" id="vt-slug" maxlength="40" style="border:0;margin:0;flex:1 1 auto;min-width:0;width:auto;padding-left:2px;" value="' + esc(d.slug) + '" data-vt="slug" /></div>';
  if (bad) html += '<div style="font-size:12px;color:var(--danger,#c0392b);margin-top:4px;">' + bad + '</div>';
  html += '<label class="field-label">' + vt("model") + '</label><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px;">';
  VT_THEMES.forEach(function(x) {
    var on = x.id === th.id;
    html += '<button type="button" data-action="vt-theme" data-value="' + x.id + '" style="cursor:pointer;border-radius:14px;padding:0;overflow:hidden;border:2.5px solid ' + (on ? 'var(--primary,#2e7d32)' : 'transparent') + ';background:' + x.bg + ';color:' + x.fg + ';text-align:left;">';
    html += '<div style="height:34px;background:' + (x.id === "elegance" || x.id === "minimal" || x.id === "nuit" ? x.bg : x.c[0]) + ';display:flex;align-items:flex-end;padding:4px 6px;"><span style="width:18px;height:18px;border-radius:5px;background:' + (x.id === "nuit" ? x.c[0] : x.id === "elegance" ? 'transparent;border:1px solid ' + x.c[0] : '#fff') + ';"></span></div>';
    html += '<div style="padding:6px 7px 8px;font-size:11.5px;font-weight:700;">' + vt("m_" + x.id) + (on ? ' ✓' : '') + '</div></button>';
  });
  html += '</div><label class="field-label">' + vt("color") + '</label><div style="display:flex;gap:10px;flex-wrap:wrap;">';
  th.c.forEach(function(c) {
    var on = (d.color || th.c[0]) === c;
    html += '<button type="button" aria-label="' + c + '" data-action="vt-color" data-value="' + c + '" style="width:40px;height:40px;border-radius:50%;cursor:pointer;background:' + c + ';border:3px solid ' + (on ? 'var(--text-primary)' : 'var(--border-color)') + ';"></button>';
  });
  html += '</div><label class="field-label">' + vt("bio") + '</label>';
  html += '<textarea class="input" id="vt-bio" rows="3" maxlength="400" style="resize:vertical;" placeholder="' + esc(vt("bioPh")) + '" data-vt="bio">' + esc(d.bio) + '</textarea>';
  html += '<label style="display:flex;align-items:center;gap:10px;margin:12px 0;font-size:13.5px;cursor:pointer;"><input type="checkbox" id="vt-on" data-vt="on"' + (d.on ? ' checked' : '') + ' style="width:20px;height:20px;"> ' + vt("on") + '</label>';
  if (vtMyCount() < 3) html += '<div style="font-size:12px;color:var(--text-dim);margin-bottom:10px;"><i class="fa-solid fa-circle-info"></i> ' + vt("min") + '</div>';
  html += '<button class="btn-primary" style="margin-bottom:10px;" data-action="vt-save"' + (bad ? ' disabled' : '') + '><i class="fa-solid fa-floppy-disk"></i> ' + vt("save") + '</button>';
  html += '<div style="display:flex;gap:8px;"><button class="btn-secondary" style="flex:1;min-width:0;" data-action="vt-open" data-value="' + esc(link) + '"><i class="fa-solid fa-arrow-up-right-from-square"></i> ' + vt("open") + '</button>';
  html += '<button class="btn-secondary" style="flex:1;min-width:0;" data-action="vt-copy" data-value="' + esc(link) + '"><i class="fa-solid fa-copy"></i> ' + vt("copy") + '</button></div>';
  if (!live && window._vtLive) html += '<div style="font-size:11.5px;color:var(--text-dim);margin-top:8px;text-align:center;">' + vt("wait") + '</div>';
  html += '</div></div>';
  return html;
};
__lzPro.renderMetaCatalogModal = function renderMetaCatalogModal() {
  var me = state.profile; if (!me) return "";
  var url = metaCatalogUrl(me.id);
  var html = '<div class="modal-overlay" data-action="close-meta-catalog"><div class="modal-sheet">';
  html += '<div style="position:sticky;top:-1px;z-index:5;display:flex;align-items:center;gap:10px;margin:-6px -4px 12px;padding:8px 4px;background:var(--bg-card,#fff);border-bottom:1px solid var(--border-color);"><button type="button" class="link-btn" style="margin:0;font-weight:700;font-size:15px;display:inline-flex;align-items:center;gap:8px;padding:8px 4px;" data-action="close-meta-catalog"><i class="fa-solid fa-arrow-left"></i> ' + t("seller_back") + '</button></div>';
  html += '<div class="section-title" style="margin-bottom:10px;"><i class="fa-brands fa-facebook"></i> ' + t("meta_title") + '</div>';
  html += '<div style="font-size:12.5px;color:var(--text-dim);line-height:1.5;margin-bottom:12px;">' + t("meta_intro") + '</div>';
  html += '<div style="font-weight:700;font-size:13px;margin-bottom:6px;">' + t("meta_link") + '</div>';
  html += '<div style="display:flex;gap:6px;margin-bottom:14px;"><input class="input" readonly style="flex:1 1 auto;width:auto;min-width:0;margin:0;font-size:12px;" value="' + esc(url) + '"><button class="btn-primary" style="flex:0 0 auto;width:auto;padding:0 16px;margin:0;" data-action="copy-meta-link"><i class="fa-solid fa-copy"></i></button></div>';
  html += '<div style="font-weight:700;font-size:13px;margin-bottom:6px;">' + t("meta_steps_title") + '</div><ol style="font-size:12.5px;line-height:1.55;padding-left:18px;margin:0 0 14px;">';
  for (var i = 1; i <= 5; i++) html += '<li>' + t("meta_step_" + i) + '</li>';
  html += '</ol><div style="font-size:11.5px;color:var(--text-dim);margin-bottom:14px;"><i class="fa-solid fa-circle-info"></i> ' + t("meta_note") + '</div>';
  html += '<div style="font-weight:700;font-size:13px;margin-bottom:6px;">' + t("meta_pixel_title") + '</div>';
  html += '<div style="font-size:12px;color:var(--text-dim);margin-bottom:6px;">' + t("meta_pixel_text") + '</div>';
  html += '<div style="display:flex;gap:6px;"><input class="input" id="meta-pixel-input" inputmode="numeric" maxlength="20" placeholder="123456789012345" style="flex:1 1 auto;width:auto;min-width:0;margin:0;" value="' + esc(me.metaPixelId || "") + '"><button class="btn-primary" style="flex:0 0 auto;width:auto;padding:0 16px;margin:0;" data-action="save-meta-pixel">' + t("ad_save") + '</button></div>';
  html += '</div></div>';
  return html;
};
__lzPro.renderEarningsModal = function renderEarningsModal() {
  var ledger = getEarnings(state.profile.phone);
  var html = '<div class="modal-overlay" id="earnings-overlay" data-action="close-earnings">';
  html += '<div class="modal-sheet">';
  html += '<button class="modal-close" data-action="close-earnings"><i class="fa-solid fa-xmark"></i></button>';
  html += '<button class="link-btn wallet-back-btn" style="margin-bottom:10px;" data-action="close-earnings"><i class="fa-solid fa-arrow-left"></i> ' + t("wallet_back") + '</button>';
  html += '<div class="section-title" style="margin-bottom:14px;"><i class="fa-solid fa-chart-line"></i> ' + t("earnings_title") + '</div>';
  html += '<div class="glass-card" style="padding:20px;text-align:center;margin-bottom:12px;background:linear-gradient(135deg,#6a4fb3,#9b6ff0);">';
  html += '<div style="font-size:12px;color:rgba(255,255,255,0.85);">' + t("earnings_total") + '</div>';
  html += '<div style="font-size:30px;font-weight:800;color:white;margin-top:4px;">' + money(ledger.total, state.profile.country) + '</div>';
  html += '</div>';
  html += '<div style="background:var(--bg-body);border:1px solid var(--border-color);border-radius:14px;padding:12px 14px;margin-bottom:16px;font-size:12px;color:var(--text-secondary);line-height:1.6;"><i class="fa-solid fa-circle-info" style="color:var(--primary);"></i> ' + t("earnings_explainer") + '</div>';
  html += '<div class="section-title" style="font-size:14px;margin-bottom:10px;">' + t("wallet_history") + '</div>';
  var etxns = (ledger.transactions || []).slice().reverse();
  if (etxns.length === 0) {
    html += '<div class="empty-state"><i class="fa-solid fa-receipt"></i><div class="title">' + t("earnings_none") + '</div></div>';
  } else {
    for (var ei = 0; ei < etxns.length; ei++) {
      var et = etxns[ei];
      html += '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--border-color);">';
      html += '<div><div style="font-weight:700;font-size:13px;">' + esc(walletReasonLabel(et)) + '</div><div style="font-size:11px;color:var(--text-dim);">' + fmtDateTime(et.createdAt) + '</div></div>';
      html += '<div style="font-weight:800;font-size:14px;color:var(--success);">+' + money(et.amount, state.profile.country) + '</div>';
      html += '</div>';
    }
  }
  html += '</div></div>';
  return html;
};
__lzPro.renderVendorHubModal = function renderVendorHubModal() {
  var html = '<div class="modal-overlay" id="vendor-hub-overlay" data-action="close-vendor-hub">';
  html += '<div class="modal-sheet">';
  html += '<button class="modal-close" data-action="close-vendor-hub"><i class="fa-solid fa-xmark"></i></button>';
  html += '<button class="link-btn vendor-hub-back-btn" style="margin-bottom:10px;" data-action="back-to-shop-picker"><i class="fa-solid fa-arrow-left"></i> ' + t("vh_back") + '</button>';
  html += '<div class="section-title" style="margin-bottom:4px;"><i class="fa-solid fa-store"></i> ' + t("vh_seller_space") + '</div>';
  html += '<div style="font-size:12px;color:var(--text-dim);margin-bottom:16px;">' + esc(state.profile.shopName || t("vh_my_shop_default")) + '</div>';
  html += '<div style="display:flex;flex-direction:column;gap:10px;">';
  html += '<button class="vendor-hub-card" data-action="open-vendor-hub-section" data-value="products"><i class="fa-solid fa-boxes-stacked"></i><div><div class="vh-title">' + t("vh_orders_products") + '</div><div class="vh-sub">' + t("vh_orders_products_sub") + '</div></div><i class="fa-solid fa-chevron-right"></i></button>';
  if (state.profile.verified) {
    html += '<div class="vendor-hub-card" style="background:var(--bg-body);cursor:default;"><i class="fa-solid fa-shield-check" style="color:#2e9e4f;"></i><div><div class="vh-title">' + t("vh_verified") + '</div><div class="vh-sub">' + t("vh_verified_sub") + '</div></div></div>';
  } else if (state.profile.verificationStatus === "pending") {
    html += '<div class="vendor-hub-card" style="background:var(--bg-body);cursor:default;"><i class="fa-solid fa-hourglass-half"></i><div><div class="vh-title">' + t("vh_verification_pending") + '</div><div class="vh-sub">' + t("vh_verification_pending_sub") + '</div></div></div>';
  } else {
    html += '<button class="vendor-hub-card" data-action="apply-for-verification" style="background:var(--bg-body);"><i class="fa-solid fa-shield-check"></i><div><div class="vh-title">' + t("vh_request_verification") + '</div><div class="vh-sub">' + t("vh_request_verification_sub") + '</div></div><i class="fa-solid fa-chevron-right"></i></button>';
  }
  // On ne filtre PAS sur ".role" ici — ce champ change à chaque bascule de
  // rôle (ce n'est pas une capacité permanente, on l'a déjà appris avec le
  // même piège pour les Points de Retrait) — mais sur "sellerType", qui lui
  // reste fixé une fois le compte créé, quel que soit le rôle actuellement
  // affiché sur ce compte.
  var vhLinkedAccounts = findLinkedAccounts(state.profile).filter(function(a) { return !!a.sellerType; });
  if (vhLinkedAccounts.length > 0) {
    for (var vhi = 0; vhi < vhLinkedAccounts.length; vhi++) {
      var vhAcc = vhLinkedAccounts[vhi];
      html += '<button class="vendor-hub-card" data-action="switch-to-linked-shop" data-value="' + vhAcc.id + '"><i class="fa-solid fa-right-left"></i><div><div class="vh-title">' + t("vh_switch_to") + ' ' + esc(vhAcc.shopName || vhAcc.name) + '</div><div class="vh-sub">' + translateRoleLabel(vhAcc.role) + ' — ' + t("vh_same_identity") + '</div></div><i class="fa-solid fa-chevron-right"></i></button>';
    }
  }
  html += '</div></div></div>';
  return html;
};
__lzPro.renderShopCustomize = function renderShopCustomize() {
  var a = state.profile;
  var myProducts = state.products.filter(function(p) { return p.sellerId === a.id; });
  var categoriesUsed = [];
  for (var i = 0; i < myProducts.length; i++) {
    if (categoriesUsed.indexOf(myProducts[i].category) === -1) categoriesUsed.push(myProducts[i].category);
  }
  var order = Array.isArray(a.shopCategoryOrder) ? a.shopCategoryOrder.filter(function(c) { return categoriesUsed.indexOf(c) !== -1; }) : [];
  for (var j = 0; j < categoriesUsed.length; j++) {
    if (order.indexOf(categoriesUsed[j]) === -1) order.push(categoriesUsed[j]);
  }

  var html = '<button class="link-btn" style="margin-bottom:14px;" data-action="close-shop-customize"><i class="fa-solid fa-arrow-left"></i> ' + t("shop_customize_back") + '</button>';
  html += '<div class="section-title" style="margin-bottom:14px;">' + t("shop_customize_title") + '</div>';

  html += '<label class="field-label" style="margin-top:0;">' + t("shop_customize_name") + '</label>';
  if (state.editingShopName) {
    html += '<div style="display:flex;gap:6px;align-items:center;margin-bottom:14px;">';
    html += '<input class="input" id="shop-name-edit-input" value="' + esc(a.shopName || '') + '" style="font-weight:800;" />';
    html += '<button class="link-btn" data-action="save-shop-name"><i class="fa-solid fa-check"></i></button>';
    html += '<button class="link-btn" style="color:var(--danger);" data-action="cancel-edit-shop-name"><i class="fa-solid fa-xmark"></i></button>';
    html += '</div>';
  } else {
    html += '<button type="button" class="card-row" style="width:100%;margin-bottom:14px;" data-action="edit-shop-name">';
    html += '<div style="flex:1;text-align:left;font-weight:700;font-size:14px;">' + esc(a.shopName || t("shop_customize_name_default")) + '</div>';
    html += '<i class="fa-solid fa-pen" style="font-size:12px;color:var(--text-dim);"></i>';
    html += '</button>';
  }

  html += '<label class="field-label">' + t("shop_customize_cover") + '</label>';
  html += '<div style="position:relative;width:100%;height:120px;border-radius:12px;overflow:hidden;background:var(--bg-body);margin-bottom:4px;">';
  if (a.shopCoverPhoto) {
    html += '<img loading="lazy" src="' + a.shopCoverPhoto + '" style="width:100%;height:100%;object-fit:cover;" />';
    html += '<button type="button" data-action="remove-shop-photo" data-value="cover" style="position:absolute;top:6px;right:6px;width:26px;height:26px;border-radius:50%;background:rgba(0,0,0,0.6);color:white;border:none;"><i class="fa-solid fa-xmark"></i></button>';
  } else {
    html += '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:var(--text-dim);"><i class="fa-solid fa-image" style="font-size:22px;"></i></div>';
  }
  html += '<input type="file" accept="image/*" data-action-file="shop-cover-photo" style="position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;" />';
  html += '</div>';
  html += '<div style="font-size:10.5px;color:var(--text-dim);margin-bottom:14px;">' + t("shop_customize_cover_hint") + '</div>';

  html += '<label class="field-label">' + t("shop_customize_profile_pic") + '</label>';
  html += '<div style="position:relative;width:84px;height:84px;border-radius:50%;overflow:hidden;background:var(--bg-body);margin-bottom:4px;">';
  if (a.shopProfilePhoto) {
    html += '<img loading="lazy" src="' + a.shopProfilePhoto + '" style="width:100%;height:100%;object-fit:cover;" />';
    html += '<button type="button" data-action="remove-shop-photo" data-value="profile" style="position:absolute;top:2px;right:2px;width:20px;height:20px;border-radius:50%;background:rgba(0,0,0,0.6);color:white;border:none;font-size:9px;"><i class="fa-solid fa-xmark"></i></button>';
  } else {
    html += '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:var(--text-dim);"><i class="fa-solid fa-store"></i></div>';
  }
  html += '<input type="file" accept="image/*" data-action-file="shop-profile-photo" style="position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;" />';
  html += '</div>';
  html += '<div style="font-size:10.5px;color:var(--text-dim);margin-bottom:18px;">' + t("shop_customize_profile_pic_hint") + '</div>';

  if (categoriesUsed.length > 1) {
    html += '<label class="field-label">' + t("shop_customize_category_order") + '</label>';
    html += '<div style="font-size:10.5px;color:var(--text-dim);margin-bottom:8px;">' + t("shop_customize_category_order_hint") + '</div>';
    for (var k = 0; k < order.length; k++) {
      html += '<div class="card-row">';
      html += '<div style="flex:1;font-weight:700;font-size:12.5px;">' + esc(order[k]) + '</div>';
      html += '<button class="link-btn" style="padding:4px 8px;" data-action="move-shop-category" data-value="' + k + '" data-dir="-1" ' + (k === 0 ? 'disabled' : '') + '><i class="fa-solid fa-arrow-up"></i></button>';
      html += '<button class="link-btn" style="padding:4px 8px;" data-action="move-shop-category" data-value="' + k + '" data-dir="1" ' + (k === order.length - 1 ? 'disabled' : '') + '><i class="fa-solid fa-arrow-down"></i></button>';
      html += '</div>';
    }
  }

  if (a.role === "vendeur") {
    var qDataEditShop = getQuartiersData();
    var communeNamesEditShop = Object.keys(qDataEditShop);
    var communeOptionsEditShop = '<option value="">' + t("shop_customize_choose") + '</option>';
    for (var ceci = 0; ceci < communeNamesEditShop.length; ceci++) {
      communeOptionsEditShop += '<option value="' + esc(communeNamesEditShop[ceci]) + '" ' + (a.shopCommune === communeNamesEditShop[ceci] ? 'selected' : '') + '>' + esc(communeNamesEditShop[ceci]) + '</option>';
    }
    var quartierOptionsEditShop = '<option value="">' + t("shop_customize_choose") + '</option>';
    if (a.shopCommune && qDataEditShop[a.shopCommune]) {
      var qListEditShop = qDataEditShop[a.shopCommune];
      for (var ceqi = 0; ceqi < qListEditShop.length; ceqi++) {
        quartierOptionsEditShop += '<option value="' + esc(qListEditShop[ceqi]) + '" ' + (a.shopQuartier === qListEditShop[ceqi] ? 'selected' : '') + '>' + esc(qListEditShop[ceqi]) + '</option>';
      }
    }
    html += '<div class="divider-dashed" style="margin:18px 0;"></div>';
    html += '<label class="field-label" style="margin-top:0;"><i class="fa-solid fa-location-dot"></i> ' + t("shop_customize_position") + '</label>';
    html += '<div style="font-size:10.5px;color:var(--text-dim);margin-bottom:10px;">' + t("shop_customize_position_hint") + '</div>';
    html += '<label class="field-label">' + t("shop_customize_commune") + '</label>';
    html += '<select class="input" data-bind="profile.shopCommune" data-action-change="shop-commune-changed">' + communeOptionsEditShop + '</select>';
    html += '<label class="field-label">' + t("shop_customize_quartier") + '</label>';
    html += '<select class="input" data-bind="profile.shopQuartier" ' + (!a.shopCommune ? 'disabled' : '') + '>' + quartierOptionsEditShop + '</select>';
    html += '<label class="field-label">' + t("shop_customize_landmark") + '</label>';
    html += '<input class="input" placeholder="' + t("shop_customize_landmark_placeholder") + '" value="' + esc(a.shopRepere || '') + '" data-bind="profile.shopRepere" />';
    html += '<button type="button" class="btn-secondary" style="margin-top:4px" data-action="capture-shop-gps-profile">';
    html += '<i class="fa-solid fa-location-crosshairs"></i> ' + ((a.shopLat != null && a.shopLng != null) ? 'Position capturée ✅ (recommencer)' : 'Localiser ma boutique');
    html += '</button>';
    html += '<button type="button" class="link-btn" style="width:100%;text-align:center;margin-top:6px;font-size:12px;" data-action="open-manual-location-picker" data-value="shop-profile"><i class="fa-solid fa-map-location-dot"></i> Choisir un autre point sur la carte</button>';
    if (a.shopLat != null && a.shopLng != null) {
      html += '<div style="font-size:11px;color:var(--success);margin-top:6px">📍 ' + a.shopLat.toFixed(5) + ', ' + a.shopLng.toFixed(5) + '</div>';
    }
    html += '<button class="btn-primary" style="margin-top:12px;" data-action="save-shop-position">' + t("shop_save_new_position") + '</button>';

    var myProductCount = state.products.filter(function(p) { return p.sellerId === a.id; }).length;
    html += '<div class="divider-dashed" style="margin:22px 0 14px;"></div>';
    html += '<label class="field-label" style="margin-top:0;color:var(--danger);"><i class="fa-solid fa-triangle-exclamation"></i> Zone dangereuse</label>';
    html += '<div style="font-size:10.5px;color:var(--text-dim);margin-bottom:10px;">Supprime cette boutique et redevient un compte Acheteur — utile si vous voulez créer un autre type de boutique (une seule est possible à la fois).' + (myProductCount > 0 ? ' Vos ' + myProductCount + ' article(s) publié(s) seront aussi supprimés définitivement.' : '') + '</div>';
    html += '<button class="btn-secondary" style="color:var(--danger);border-color:var(--danger);" data-action="delete-my-shop"><i class="fa-solid fa-trash"></i> Supprimer ma boutique</button>';
  }

  return html;
};
__lzPro.renderMyProductsGrid = function renderMyProductsGrid(myProducts) {
  var STALE_PRODUCT_DAYS = 30;
  var staleThreshold = Date.now() - STALE_PRODUCT_DAYS * 24 * 60 * 60 * 1000;
  var html = '<div class="product-grid">';
  for (var o = 0; o < myProducts.length; o++) {
    var p = myProducts[o];
    var isStale = (p.createdAt || 0) < staleThreshold;
    html += '<div class="product-card">';
    html += '<div class="product-image" style="height:110px;">';
    if (p.images && p.images.length > 0) {
      html += '<img loading="lazy" ' + snsThumbSrc(p.images[0]) + ' alt="' + esc(p.name) + '" style="width:100%;height:100%;object-fit:cover;object-position:' + imagePositionCss(p.imagePositions, 0) + ';" />';
    } else {
      html += '<span style="font-size:40px;">' + p.emoji + '</span>';
    }
    html += '<span class="price-tag" style="position:absolute;bottom:8px;right:8px;background:var(--accent);color:white;font-size:11px;font-weight:800;padding:4px 9px;border-radius:8px;">' + money(p.price) + '</span>';
    html += '</div>';
    html += '<div class="product-body">';
    html += '<div class="product-title">' + esc(p.name) + '</div>';
    if (p.stock <= 0) {
      html += '<span class="stock-badge out">' + t("stock_out") + '</span>';
    } else if (p.stock <= 5) {
      html += '<span class="stock-badge low">' + t("stock_low") + ' ' + p.stock + '</span>';
    } else {
      html += '<span class="stock-badge ok">' + t("stock_ok") + '</span>';
    }
    if (p.tieredPricing && p.tieredPricing.length > 0) {
      html += '<div style="font-size:9px;color:var(--text-dim);margin-top:4px;">' + t("mpg_tiered_pricing") + '</div>';
    }
    if (isProductBoosted(p)) {
      html += '<div class="boost-badge" style="margin-top:6px;"><i class="fa-solid fa-rocket"></i> ' + t("mpg_boost_active") + '</div>';
    }
    if (isStale) {
      html += '<div style="margin-top:8px;background:rgba(246,195,67,0.15);border:1px solid var(--gold);border-radius:8px;padding:8px;">';
      html += '<div style="font-size:11px;font-weight:700;margin-bottom:6px;"><i class="fa-solid fa-clock-rotate-left"></i> Cet article commence à dater — il risque de moins apparaître.</div>';
      html += '<button class="btn-secondary" style="width:100%;padding:8px;font-size:12px;" data-action="refresh-old-product" data-value="' + p.id + '"><i class="fa-solid fa-arrows-rotate"></i> Toujours disponible ? Actualiser</button>';
      html += '</div>';
    }
    // Retours des clients (j'aime/j'aime pas + avis) — visibles ici aussi
    // pour le vendeur, sans qu'il ait besoin d'aller voir sa fiche publique
    // comme un acheteur pour savoir comment son article est reçu.
    var mpgLikes = Array.isArray(p.likedBy) ? p.likedBy.length : 0;
    var mpgDislikes = Array.isArray(p.dislikedBy) ? p.dislikedBy.length : 0;
    var mpgReviewCount = getProductReviews(p.id).length;
    if (mpgLikes > 0 || mpgDislikes > 0 || mpgReviewCount > 0) {
      html += '<div style="display:flex;gap:8px;margin-top:6px;font-size:10.5px;color:var(--text-dim);flex-wrap:wrap;">';
      if (mpgLikes > 0) html += '<span><i class="fa-solid fa-thumbs-up"></i> ' + mpgLikes + '</span>';
      if (mpgDislikes > 0) html += '<span><i class="fa-solid fa-thumbs-down"></i> ' + mpgDislikes + '</span>';
      if (mpgReviewCount > 0) html += '<span>⭐ ' + getProductAverageRating(p.id).toFixed(1) + ' (' + mpgReviewCount + ' ' + t("mpg_reviews_count") + ')</span>';
      html += '</div>';
    }
    html += '<div style="display:flex;gap:12px;margin-top:8px;flex-wrap:wrap;">';
    html += '<button class="link-btn" data-action="edit-product" data-value="' + p.id + '"><i class="fa-solid fa-pen"></i> ' + t("mpg_edit") + '</button>';
    html += '<button class="link-btn" style="color:#a67c00" data-action="open-boost-modal" data-target-type="product" data-value="' + p.id + '"><i class="fa-solid fa-rocket"></i> ' + t("mpg_boost") + '</button>';
    html += '<button class="link-btn" style="color:var(--danger)" data-action="delete-product" data-value="' + p.id + '"><i class="fa-solid fa-trash"></i></button>';
    html += '</div>';
    html += '</div></div>';
  }
  html += '</div>';
  return html;
};
__lzPro.renderDigitalPublishFields = function renderDigitalPublishFields(d) {
  if (!d.digitalKind) d.digitalKind = d.category === "Formations & Cours en ligne" ? "link" : "file";
  var h = '<div style="margin-top:12px;padding:10px 12px;border-radius:12px;background:rgba(46,125,50,0.10);font-size:12px;line-height:1.5;"><i class="fa-solid fa-cloud-arrow-down"></i> ' + t("dig_pub_info") + '</div>';
  h += '<label class="field-label">' + t("dig_pub_how") + '</label>';
  h += '<div style="display:flex;gap:8px;flex-wrap:wrap;">';
  h += '<button type="button" class="chip ' + (d.digitalKind === "file" ? 'active' : '') + '" style="flex:1 1 130px;white-space:normal;text-align:center;" data-action="set-digital-kind" data-value="file"><i class="fa-solid fa-file-arrow-down"></i> ' + t("dig_pub_kind_file") + '</button>';
  h += '<button type="button" class="chip ' + (d.digitalKind === "link" ? 'active' : '') + '" style="flex:1 1 130px;white-space:normal;text-align:center;" data-action="set-digital-kind" data-value="link"><i class="fa-solid fa-link"></i> ' + t("dig_pub_kind_link") + '</button>';
  if (d.category === "Formations & Cours en ligne") h += '<button type="button" class="chip ' + (d.digitalKind === "lessons" ? 'active' : '') + '" style="flex:1 1 130px;white-space:normal;text-align:center;" data-action="set-digital-kind" data-value="lessons"><i class="fa-solid fa-chalkboard-user"></i> ' + lt("kind") + '</button>';
  h += '</div>';
  if (d.digitalKind === "lessons") {
    h += renderLessonsEditor(d);
  } else if (d.digitalKind === "file") {
    h += '<label class="field-label">' + t("dig_pub_file") + '</label>';
    if (d.digitalUploading) {
      h += '<div style="padding:12px;border-radius:12px;background:var(--bg-body);font-size:12.5px;"><i class="fa-solid fa-spinner fa-spin"></i> ' + t("dig_pub_uploading") + '</div>';
    } else {
      if (d.digitalFileName) h += '<div style="padding:10px 12px;border-radius:12px;background:var(--bg-body);font-size:12.5px;margin-bottom:6px;word-break:break-all;"><i class="fa-solid fa-circle-check" style="color:var(--success);"></i> ' + esc(d.digitalFileName) + (d.digitalFileSize ? ' · ' + (Math.round(Number(d.digitalFileSize) / 104857.6) / 10) + ' Mo' : '') + '</div>';
      h += '<div style="position:relative;">';
      h += '<div class="file-upload-btn" style="display:flex;align-items:center;justify-content:center;gap:8px;border:1.5px dashed var(--border-color);background:var(--bg-body);color:var(--text-secondary);font-size:13px;font-weight:700;padding:14px;border-radius:12px;"><i class="fa-solid fa-upload"></i> ' + (d.digitalFileName ? t("dig_pub_replace") : t("dig_pub_choose")) + '</div>';
      h += '<input id="digital-file-input" type="file" accept=".pdf,.epub,.mobi,.zip,.rar,.mp3,.m4a,.wav,.mp4,.mov,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.apk,.png,.jpg,.jpeg,.psd,.ai,.svg" data-action-file="digital-file" style="position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;" />';
      h += '</div>';
      h += '<div style="font-size:10.5px;color:var(--text-dim);margin-top:4px;">' + t("dig_pub_file_hint") + '</div>';
    }
  } else {
    h += '<label class="field-label">' + t("dig_pub_link") + '</label>';
    h += '<input class="input" type="url" inputmode="url" placeholder="https://…" value="' + esc(d.digitalLink || '') + '" data-bind="productDraft.digitalLink" />';
    h += '<div style="font-size:10.5px;color:var(--text-dim);margin-top:4px;"><i class="fa-solid fa-lock"></i> ' + t("dig_pub_link_hint") + '</div>';
  }
  var flds = DIGITAL_FIELDS_BY_CAT[d.category] || [];
  for (var i = 0; i < flds.length; i++) {
    var f = flds[i];
    h += '<label class="field-label">' + getSectorFieldLabel(f) + '</label><input class="input" placeholder="' + esc(t("ph_" + f) !== "ph_" + f ? t("ph_" + f) : "") + '" value="' + esc(d[f] || '') + '" data-bind="productDraft.' + f + '" />';
  }
  return h;
};
__lzPro.renderLessonsEditor = function renderLessonsEditor(d) {
  var L = d.lessons = d.lessons || [];
  var h = '<div style="font-size:11.5px;color:var(--text-dim);line-height:1.5;margin:8px 0;">' + lt("info") + '</div>';
  L.forEach(function(l, i) {
    h += '<div class="glass-card" style="padding:10px;margin-bottom:8px;">';
    h += '<div style="display:flex;align-items:center;gap:6px;margin-bottom:6px;"><b style="font-size:13px;flex:1;">' + lt("lesson") + ' ' + (i + 1) + '</b>';
    if (i > 0) h += '<button type="button" class="link-btn" aria-label="↑" data-action="lesson-up" data-value="' + i + '"><i class="fa-solid fa-arrow-up"></i></button>';
    h += '<button type="button" class="link-btn" style="color:var(--danger,#c0392b);" aria-label="×" data-action="lesson-del" data-value="' + i + '"><i class="fa-solid fa-trash"></i></button></div>';
    h += '<input class="input" placeholder="' + esc(lt("title")) + '" value="' + esc(l.title || "") + '" data-bind="productDraft.lessons.' + i + '.title" />';
    ["video", "pdf"].forEach(function(w) {
      var nm = l[w + "Name"] || (l[w] ? "✓" : "");
      h += '<div style="display:flex;align-items:center;gap:8px;margin-top:6px;"><span style="font-size:12px;font-weight:700;min-width:64px;">' + lt(w) + '</span>';
      if (l.up === w) h += '<span style="flex:1;font-size:12px;"><i class="fa-solid fa-spinner fa-spin"></i> ' + lt("uploading") + ' ' + (l.pct || 0) + ' %</span>';
      else {
        h += '<span style="flex:1;min-width:0;font-size:11.5px;color:var(--text-dim);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + (nm ? '<i class="fa-solid fa-circle-check" style="color:var(--success);"></i> ' + esc(nm) + (w === "video" && l.dur ? ' · ' + fmtDur(l.dur) : '') : '') + '</span>';
        h += '<span style="position:relative;flex:none;"><span class="chip" style="pointer-events:none;">' + (nm ? lt("replace") : lt("choose")) + '</span><input type="file" accept="' + (w === "video" ? "video/mp4,video/quicktime,video/webm,.mp4,.mov,.webm,.m4v" : "application/pdf,.pdf") + '" data-action-file="lesson-' + w + '" data-idx="' + i + '" style="position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer;" /></span>';
      }
      h += '</div>';
    });
    h += '<label style="display:flex;align-items:center;gap:8px;margin-top:8px;font-size:12.5px;cursor:pointer;"><input type="checkbox" ' + (l.free ? 'checked' : '') + ' data-action="lesson-free" data-value="' + i + '" style="width:18px;height:18px;"> ' + lt("free") + '</label>';
    h += '</div>';
  });
  h += '<button type="button" class="btn-secondary" style="width:100%;" data-action="lesson-add"><i class="fa-solid fa-plus"></i> ' + lt("add") + '</button>';
  return h;
};
__lzPro.renderPayoutCard = function renderPayoutCard(kind) {
  if (!state.profile) return "";
  var groups = {};
  if (kind === "relais") {
    (state.orders || []).forEach(function(o) {
      if (o.deliveryMode === "relais" && o.relaisShopId === state.profile.id && o.status === "Livrée" && !o.commissionSettled && Number(o.commissionAmount) > 0) {
        var dd = payoutDateFor(orderDeliveredAt(o), "relais");
        groups[dd] = (groups[dd] || 0) + Number(o.commissionAmount);
      }
    });
  } else {
    ((state.myEarnings && state.myEarnings.transactions) || []).forEach(function(tx) {
      if (tx && !tx.paidOutAt && Number(tx.amount) > 0) {
        var dd = payoutDateFor(Number(tx.createdAt) || 0, "seller");
        groups[dd] = (groups[dd] || 0) + Number(tx.amount);
      }
    });
  }
  var dates = Object.keys(groups).sort();
  var op = state.profile.payoutOperator || "";
  var html = '<div class="glass-card" style="padding:14px;margin-bottom:14px;">';
  html += '<div style="font-weight:800;font-size:13.5px;margin-bottom:6px;"><i class="fa-solid fa-coins"></i> ' + t("payout_card_title") + '</div>';
  if (dates.length) {
    dates.slice(0, 3).forEach(function(dd, i) {
      var gross = Math.round(groups[dd]);
      var fee = kind === "relais" ? 0 : payoutFeeFor(op, gross);
      html += '<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:12.5px;padding:4px 0;' + (i ? 'border-top:1px dashed var(--border-color);' : '') + '">';
      html += '<span>' + (i === 0 ? '<strong>' + t("payout_next") + '</strong> ' : '') + esc(fmtPayoutDate(dd)) + '</span>';
      html += '<strong style="color:var(--accent);">' + money(gross - fee) + '</strong></div>';
      if (fee) html += '<div style="font-size:10.5px;color:var(--text-dim);">' + money(gross) + ' − ' + money(fee) + ' ' + t("payout_fee_word") + '</div>';
    });
  } else {
    html += '<div style="font-size:12px;color:var(--text-dim);">' + t("payout_nothing") + '</div>';
  }
  html += '<div style="font-size:10.5px;color:var(--text-dim);margin-top:6px;">' + t(kind === "relais" ? "payout_rule_relais" : "payout_rule_seller") + '</div>';
  html += '<button class="link-btn" style="font-size:11.5px;margin-top:4px;" data-action="open-contract-view" data-value="' + (kind === "relais" ? "relais" : "vendeur") + '"><i class="fa-solid fa-file-contract"></i> Voir mon contrat</button>';
  // Moyen de réception
  html += '<div style="font-size:12px;font-weight:700;margin:12px 0 6px;">' + t("payout_receive_on") + '</div>';
  html += '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">';
  PAYOUT_OPERATORS.forEach(function(o) {
    html += '<button class="' + (op === o[0] ? 'btn-primary' : 'btn-secondary') + '" style="padding:6px 10px;font-size:12px;flex:1;min-width:90px;" data-action="set-payout-operator" data-value="' + o[0] + '">' + o[1] + '</button>';
  });
  html += '</div>';
  html += '<div style="display:flex;gap:6px;">';
  html += '<input class="input" id="payout-number-input" type="tel" style="flex:1;min-width:0;" placeholder="' + esc(t("payout_number_ph")) + '" value="' + esc(state.profile.payoutNumber || state.profile.phone || "") + '" />';
  html += '<button class="btn-secondary" style="flex:0;padding:8px 12px;font-size:12px;" data-action="save-payout-number">' + t("payout_save_btn") + '</button>';
  html += '</div>';
  if (!op) html += '<div style="font-size:11px;color:var(--danger);margin-top:6px;"><i class="fa-solid fa-circle-exclamation"></i> ' + t("payout_choose_operator") + '</div>';
  // Derniers versements reçus (vendeur)
  var pays = kind === "relais" ? [] : (((state.myEarnings && state.myEarnings.payouts) || []).slice(-3).reverse());
  if (pays.length) {
    html += '<div style="font-size:12px;font-weight:700;margin:12px 0 4px;">' + t("payout_history") + '</div>';
    pays.forEach(function(py) {
      html += '<div style="font-size:11.5px;color:var(--text-dim);">' + fmtDateTime(py.at) + ' · <strong>' + money(py.net) + '</strong>' + (py.reference ? ' · réf. ' + esc(py.reference) : '') + '</div>';
    });
  }
  html += '</div>';
  return html;
};
__lzPro.renderPointVente = function renderPointVente() {
  if (!state.profile) return '';
  var shopId = state.profile.id;
  var myOrders = state.orders.filter(function(o) { return o.deliveryMode === "relais" && o.relaisShopId === shopId; });
  var enRoute = myOrders.filter(function(o) { return o.status === "En route"; });
  var enBoutique = myOrders.filter(function(o) { return o.status === "En boutique"; });
  var livrees = myOrders.filter(function(o) { return o.status === "Livrée"; });

  var totalEncaisse = 0, commissionDue = 0, commissionReglee = 0;
  for (var i = 0; i < livrees.length; i++) {
    totalEncaisse += Number(livrees[i].total) || 0;
    if (livrees[i].commissionSettled) commissionReglee += livrees[i].commissionAmount || 0;
    else commissionDue += livrees[i].commissionAmount || 0;
  }

  var html = '<button class="link-btn" style="margin-bottom:14px;" data-action="leave-agent-view-to-buyer"><i class="fa-solid fa-bars"></i> ' + t("op_change_role") + '</button>';
  html += '<div style="display:flex;justify-content:space-between;align-items:center;">';
  html += '<div class="section-title" style="margin:0;">' + esc(state.profile.shopName || t("pv_default_name")) + '</div>';
  html += '<button class="link-btn" data-action="edit-relais-info"><i class="fa-solid fa-pen"></i> ' + t("pv_edit_info") + '</button>';
  html += '</div>';
  html += '<button class="btn-secondary" style="width:100%;margin:10px 0;" data-action="open-external-parcels"><i class="fa-solid fa-box-open"></i> ' + t("pv_external_parcels") + (state.externalParcels.filter(function(p){return p.relaisShopId===shopId && p.status!=="Retiré" && p.status!=="Retour à l\'expéditeur";}).length > 0 ? ' (' + state.externalParcels.filter(function(p){return p.relaisShopId===shopId && p.status!=="Retiré" && p.status!=="Retour à l\'expéditeur";}).length + ')' : '') + '</button>';
  html += renderPayoutCard("relais");
  html += '<button class="link-btn" style="width:100%;text-align:center;margin-bottom:10px;" data-action="view-relais-policy"><i class="fa-solid fa-file-lines"></i> Relire la politique d\'utilisation</button>';
  html += '<div class="stats-row">';
  html += '<div class="stat-card"><div class="stat-value">' + (enRoute.length + enBoutique.length) + '</div><div class="stat-label">' + t("pv_parcels_ongoing") + '</div></div>';
  html += '<div class="stat-card"><div class="stat-value">' + money(totalEncaisse) + '</div><div class="stat-label">' + t("pv_total_collected") + '</div></div>';
  html += '</div>';

  html += '<div class="glass-card" style="padding:14px;margin-bottom:18px">';
  html += '<div style="font-size:11px;color:var(--text-dim);text-transform:uppercase;font-weight:700;">Commission GEMS (' + (getRelaisCommissionRate() * 100).toFixed(0) + '% ' + t("pv_commission_title") + '</div>';
  html += '<div style="display:flex;justify-content:space-between;margin-top:8px;font-size:13.5px;"><span>' + t("pv_commission_due") + '</span><span style="font-weight:800;color:var(--accent)">' + money(commissionDue) + '</span></div>';
  html += '<div style="display:flex;justify-content:space-between;margin-top:4px;font-size:13.5px;color:var(--text-dim);"><span>' + t("pv_commission_paid") + '</span><span>' + money(commissionReglee) + '</span></div>';
  html += '<div style="font-size:10.5px;color:var(--text-dim);margin-top:8px;">' + t("pv_commission_note") + '</div>';
  html += '</div>';

  html += renderRelaisEarningsSection(myOrders);
  html += '<div class="divider-dashed" style="margin:18px 0;"></div>';

  // Colis à réceptionner (le livreur va arriver / est arrivé)
  html += '<div style="font-weight:800;font-size:13.5px;margin-bottom:10px"><i class="fa-solid fa-truck-ramp-box"></i> ' + t("pv_to_receive") + ' (' + enRoute.length + ')</div>';
  if (enRoute.length === 0) {
    html += '<div class="empty-state" style="padding:20px"><i class="fa-solid fa-inbox"></i><div class="title">' + t("pv_none_en_route") + '</div></div>';
  } else {
    for (var j = 0; j < enRoute.length; j++) {
      var o1 = enRoute[j];
      html += relaisOrderCard(o1, "depot");
    }
  }

  html += '<div class="divider-dashed"></div>';

  // Colis à remettre au client
  html += '<div style="font-weight:800;font-size:13.5px;margin:14px 0 10px"><i class="fa-solid fa-hand-holding-box"></i> ' + t("pv_to_give_client") + ' (' + enBoutique.length + ')</div>';
  if (enBoutique.length === 0) {
    html += '<div class="empty-state" style="padding:20px"><i class="fa-solid fa-box-open"></i><div class="title">' + t("pv_none_pickup") + '</div></div>';
  } else {
    for (var k = 0; k < enBoutique.length; k++) {
      var o2 = enBoutique[k];
      html += relaisOrderCard(o2, "retrait");
    }
  }

  // Colis à rendre au livreur (retours vers le vendeur)
  var aRendre = myOrders.filter(function(o) { return o.status === "Refusée au retrait" && o.returnStatus === "en_attente_retour"; });
  if (aRendre.length) {
    html += '<div style="font-weight:800;font-size:13.5px;margin:18px 0 10px"><i class="fa-solid fa-rotate-left"></i> ' + t("relais_to_return") + ' (' + aRendre.length + ')</div>';
    aRendre.forEach(function(ro) { html += relaisOrderCard(ro, "reprise"); });
  }

  if (livrees.length > 0) {
    html += '<div class="section-title" style="font-size:15px;margin-top:22px">' + t("pv_history") + ' (' + livrees.length + ')</div>';
    var recent = livrees.slice(0, 10);
    for (var m = 0; m < recent.length; m++) {
      var d2 = recent[m];
      html += relaisOrderCard(d2, "historique");
      html += '<div style="display:flex;justify-content:flex-end;margin:-4px 0 8px;"><span class="status-pill" style="font-size:10px;">' + (d2.commissionSettled ? t("pv_settled") : t("pv_not_settled")) + '</span></div>';
    }
  }

  return html;
};
__lzPro.renderSectionStyleAdminSection = function renderSectionStyleAdminSection(configId, title, extraDefaults, options) {
  options = options || {};
  var cfg = getSectionStyleConfig(configId, extraDefaults);
  var html = '<div class="glass-card" style="padding:14px;">';
  html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">';
  html += '<div style="font-weight:800;font-size:14px;">' + title + '</div>';
  html += '<div class="toggle-switch ' + (cfg.visible ? 'active' : '') + '" data-action="toggle-section-style-visible" data-value="' + configId + '"><div class="toggle-knob"></div></div>';
  html += '</div>';

  if (options.showTitleField) {
    html += '<label class="field-label" style="margin-top:0;">Texte du titre</label>';
    html += '<input type="text" id="title-' + configId + '" class="input" value="' + esc(cfg.title || "") + '" placeholder="' + esc(t(options.titleDefaultKey || "")) + '" data-action-input="section-style-title" data-config="' + configId + '" />';
    html += '<div style="font-size:11px;color:var(--text-dim);margin:4px 0 10px;">Laissez vide pour utiliser la traduction automatique selon la langue du visiteur. Un texte personnalisé restera affiché tel quel, dans toutes les langues. <span data-action="reset-section-style-title" data-value="' + configId + '" style="color:var(--accent);cursor:pointer;font-weight:700;">↺ Réinitialiser (auto)</span></div>';
  }

  if (options.showLogoSize) {
    html += '<label class="field-label" style="margin-top:0;">Taille du logo : ' + cfg.logoSize + 'px</label>';
    html += '<input type="range" min="16" max="60" value="' + cfg.logoSize + '" data-action-input="section-style-logosize" data-config="' + configId + '" style="width:100%;" />';
  }

  html += '<label class="field-label">Police</label>';
  html += '<div style="display:flex;gap:6px;">';
  [["system", "Standard"], ["serif", "Élégante"], ["rounded", "Arrondie"]].forEach(function(f) {
    html += '<button class="chip ' + (cfg.fontFamily === f[0] ? 'active' : '') + '" data-action="set-section-style-field" data-config="' + configId + '" data-field="fontFamily" data-value="' + f[0] + '">' + f[1] + '</button>';
  });
  html += '</div>';

  html += '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;">';
  html += '<div style="font-weight:700;font-size:13px;">Gras</div>';
  html += '<div class="toggle-switch ' + (cfg.bold ? 'active' : '') + '" data-action="toggle-section-style-bold" data-value="' + configId + '"><div class="toggle-knob"></div></div>';
  html += '</div>';

  html += '<label class="field-label">Taille du texte : ' + cfg.fontSize + 'px</label>';
  html += '<input type="range" min="11" max="26" value="' + cfg.fontSize + '" data-action-input="section-style-fontsize" data-config="' + configId + '" style="width:100%;" />';

  html += '<label class="field-label">Couleur du texte</label>';
  html += '<input type="color" value="' + cfg.textColor + '" data-action-input="section-style-textcolor" data-config="' + configId + '" style="width:100%;height:38px;border-radius:10px;border:1.5px solid var(--border-color);" />';

  if (options.showShapeColor) {
    html += '<label class="field-label">Couleur des formes</label>';
    html += '<input type="color" value="' + cfg.shapeColor + '" data-action-input="section-style-shapecolor" data-config="' + configId + '" style="width:100%;height:38px;border-radius:10px;border:1.5px solid var(--border-color);" />';
  }

  html += '<label class="field-label">Couleur du halo</label>';
  html += '<input type="text" id="glow-' + configId + '" placeholder="Ex : 212, 175, 55" value="' + cfg.glowColor + '" data-action-input="section-style-glowcolor" data-config="' + configId + '" class="input" />';

  html += '<label class="field-label">Effet</label>';
  html += '<div style="display:flex;flex-wrap:wrap;gap:6px;">';
  Object.keys(BRAND_FX_LABELS).forEach(function(fx) {
    html += '<button class="chip ' + (cfg.effect === fx ? 'active' : '') + '" data-action="set-section-style-field" data-config="' + configId + '" data-field="effect" data-value="' + fx + '">' + BRAND_FX_LABELS[fx] + '</button>';
  });
  html += '</div>';

  html += '<button class="link-btn" style="color:var(--danger);margin-top:12px;" data-action="reset-section-style" data-value="' + configId + '"><i class="fa-solid fa-rotate-left"></i> Réinitialiser</button>';
  html += '</div>';
  return html;
};
__lzPro.renderBrandImageAdminSection = function renderBrandImageAdminSection(configId, title, options) {
  options = options || {};
  var cfg = getBrandImageConfig(configId);
  var imgSrc = cfg.imageUrl || SOUGOUBA_BANNER_IMG;
  var html = '<div class="glass-card" style="padding:14px;">';
  html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">';
  html += '<div style="font-weight:800;font-size:14px;">' + title + '</div>';
  html += '<div class="toggle-switch ' + (cfg.enabled ? 'active' : '') + '" data-action="toggle-brand-image-enabled" data-value="' + configId + '"><div class="toggle-knob"></div></div>';
  html += '</div>';

  html += '<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">';
  html += '<img loading="lazy" src="' + imgSrc + '" style="width:64px;height:64px;border-radius:10px;object-fit:cover;flex-shrink:0;" />';
  html += '<div style="flex:1;position:relative;">';
  html += '<div class="file-upload-btn" style="text-align:center;border:1.5px dashed var(--border-color);background:var(--bg-body);color:var(--text-secondary);font-size:12px;font-weight:700;padding:10px;border-radius:10px;"><i class="fa-solid fa-image"></i> Changer la photo</div>';
  html += '<input type="file" accept="image/*" data-action-file="brand-image-' + configId + '" style="position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;" />';
  html += '</div>';
  html += '</div>';

  html += '<label class="field-label" style="margin-top:0;">Opacité : ' + Math.round(cfg.opacity * 100) + '%</label>';
  html += '<input type="range" min="10" max="100" value="' + Math.round(cfg.opacity * 100) + '" data-action-input="brand-image-opacity" data-config="' + configId + '" style="width:100%;" />';

  if (options.showOverlayToggle) {
    html += '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;">';
    html += '<div><div style="font-weight:700;font-size:13px;">Assombrir la photo</div><div style="font-size:10.5px;color:var(--text-dim);">Pour garder le texte lisible par-dessus</div></div>';
    html += '<div class="toggle-switch ' + (cfg.overlayEnabled ? 'active' : '') + '" data-action="toggle-brand-image-overlay" data-value="' + configId + '"><div class="toggle-knob"></div></div>';
    html += '</div>';
  }

  html += '<label class="field-label">Effet</label>';
  html += '<div style="display:flex;flex-wrap:wrap;gap:6px;">';
  Object.keys(BRAND_FX_LABELS).forEach(function(fx) {
    html += '<button class="chip ' + (cfg.effect === fx ? 'active' : '') + '" data-action="set-brand-image-field" data-config="' + configId + '" data-field="effect" data-value="' + fx + '">' + BRAND_FX_LABELS[fx] + '</button>';
  });
  html += '</div>';

  if (options.showFrameZoom) {
    html += '<label class="field-label">Cadrage / zoom de la photo : ' + cfg.frameZoom + '%</label>';
    html += '<input type="range" min="40" max="220" value="' + cfg.frameZoom + '" data-action-input="brand-image-framezoom" data-config="' + configId + '" style="width:100%;" />';
    html += '<div style="font-size:10.5px;color:var(--text-dim);margin-top:-6px;margin-bottom:10px;">En dessous de 100% : toute la photo est visible. Au-dessus : ça zoome et recadre.</div>';
  }
  if (options.showFrameHeight) {
    html += '<label class="field-label">Hauteur du cadre : ' + cfg.frameHeight + 'px</label>';
    html += '<input type="range" min="60" max="320" value="' + cfg.frameHeight + '" data-action-input="brand-image-frameheight" data-config="' + configId + '" style="width:100%;" />';
  }

  if (options.showFontSizeAndBold) {
    html += '<label class="field-label">Taille du texte : ' + cfg.fontSize + 'px</label>';
    html += '<input type="range" min="14" max="40" value="' + cfg.fontSize + '" data-action-input="brand-image-fontsize" data-config="' + configId + '" style="width:100%;" />';
    html += '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;">';
    html += '<div style="font-weight:700;font-size:13px;">Gras</div>';
    html += '<div class="toggle-switch ' + (cfg.bold ? 'active' : '') + '" data-action="toggle-brand-image-bold" data-value="' + configId + '"><div class="toggle-knob"></div></div>';
    html += '</div>';
  }

  html += '<label class="field-label">Couleur du texte</label>';
  html += '<input type="color" value="' + cfg.textColor + '" data-action-input="brand-image-textcolor" data-config="' + configId + '" style="width:100%;height:38px;border-radius:10px;border:1.5px solid var(--border-color);" />';

  html += '<label class="field-label">Couleur du halo (contraste)</label>';
  html += '<input type="text" id="glowcolor-' + configId + '" placeholder="Ex : 212, 175, 55 (doré)" value="' + cfg.glowColor + '" data-action-input="brand-image-glowcolor" data-config="' + configId + '" class="input" />';
  html += '<div style="font-size:10px;color:var(--text-dim);margin-top:4px;">Format : Rouge, Vert, Bleu — ex : 212, 175, 55 pour un doré, 255, 122, 26 pour un orange.</div>';

  html += '<button class="link-btn" style="color:var(--danger);margin-top:12px;" data-action="reset-brand-image" data-value="' + configId + '"><i class="fa-solid fa-rotate-left"></i> Réinitialiser cette image</button>';
  html += '</div>';
  return html;
};
__lzPro.renderWebhookPartnersSection = function renderWebhookPartnersSection() {
  var html = '<div class="glass-card" style="padding:14px;margin-bottom:16px;">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:6px;"><i class="fa-solid fa-plug"></i> Webhooks partenaires (' + state.webhookPartners.length + ')</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:12px;">Chaque partenaire a sa propre adresse — seuls ses colis à lui déclenchent un envoi vers son adresse, jamais mélangés avec un autre.</div>';
  for (var i = 0; i < state.webhookPartners.length; i++) {
    var w = state.webhookPartners[i];
    html += '<div style="background:var(--bg-body);border-radius:10px;padding:10px;margin-bottom:8px;">';
    html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">';
    html += '<div style="font-weight:800;font-size:12.5px;">' + esc(w.platform) + '</div>';
    html += '<div style="display:flex;gap:8px;align-items:center;"><div class="toggle-switch ' + (w.enabled ? 'active' : '') + '" data-action="toggle-webhook-partner" data-value="' + w.id + '"><div class="toggle-knob"></div></div><button class="link-btn" style="color:var(--danger);padding:2px;" data-action="remove-webhook-partner" data-value="' + w.id + '"><i class="fa-solid fa-trash"></i></button></div>';
    html += '</div>';
    html += '<input class="input" id="webhook-url-' + w.id + '" placeholder="https://partenaire.exemple.com/webhook" value="' + esc(w.url) + '" data-action-input="webhook-partner-url" data-config="' + w.id + '" style="margin-bottom:6px;" />';
    html += '<div style="position:relative;"><input class="input" id="webhook-token-' + w.id + '" type="password" style="padding-right:44px;" placeholder="🔒 Protégé — tapez pour remplacer (optionnel)" value="" data-action-input="webhook-partner-token" data-config="' + w.id + '" /><button type="button" class="pw-eye-btn" data-action="reveal-partner-secret" data-value="' + w.id + '" data-secret-type="authToken" style="position:absolute;right:6px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--text-dim);padding:8px;" title="Voir le jeton"><i class="fa-solid fa-eye"></i></button></div>';
    html += '<button class="btn-secondary" style="margin-top:8px;width:100%;font-size:12px;padding:6px;" data-action="test-webhook-partner" data-value="' + w.id + '"><i class="fa-solid fa-vial"></i> Envoyer un test</button>';
    if (w.lastTestResult) html += '<div style="font-size:10.5px;margin-top:6px;color:' + (w.lastTestResult === "success" ? "#2e9e4f" : "var(--danger)") + ';">' + (w.lastTestResult === "success" ? "✅ Test envoyé." : "❌ Échec.") + '</div>';
    html += '</div>';
  }
  html += '<button class="btn-primary" style="width:100%;" data-action="add-webhook-partner"><i class="fa-solid fa-plus"></i> Ajouter un partenaire webhook</button>';
  html += '</div>';
  return html;
};
__lzPro.renderDashboardPartnersSection = function renderDashboardPartnersSection() {
  var html = '<div class="glass-card" style="padding:14px;margin-bottom:16px;">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:6px;"><i class="fa-solid fa-table-columns"></i> Tableaux de bord partagés (' + state.dashboardPartners.length + ')</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:12px;">Chaque partenaire a ses propres identifiants et ne voit jamais que ses propres colis — rien ne se mélange entre partenaires.</div>';
  for (var i = 0; i < state.dashboardPartners.length; i++) {
    var d = state.dashboardPartners[i];
    html += '<div style="background:var(--bg-body);border-radius:10px;padding:10px;margin-bottom:8px;">';
    html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">';
    html += '<div style="font-weight:800;font-size:12.5px;">' + esc(d.platform) + '</div>';
    html += '<div style="display:flex;gap:8px;align-items:center;"><div class="toggle-switch ' + (d.enabled ? 'active' : '') + '" data-action="toggle-dashboard-partner" data-value="' + d.id + '"><div class="toggle-knob"></div></div><button class="link-btn" style="color:var(--danger);padding:2px;" data-action="remove-dashboard-partner" data-value="' + d.id + '"><i class="fa-solid fa-trash"></i></button></div>';
    html += '</div>';
    html += '<input class="input" id="dash-user-' + d.id + '" placeholder="Nom d\'utilisateur" value="' + esc(d.username) + '" data-action-input="dashboard-partner-username" data-config="' + d.id + '" style="margin-bottom:6px;" />';
    html += '<div style="position:relative;"><input class="input" id="dash-pass-' + d.id + '" type="password" style="padding-right:44px;" placeholder="🔒 Protégé — tapez pour remplacer" value="" data-action-input="dashboard-partner-password" data-config="' + d.id + '" /><button type="button" class="pw-eye-btn" data-action="toggle-pw-visibility" style="position:absolute;right:6px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--text-dim);padding:8px;"><i class="fa-solid fa-eye"></i></button></div>';
    if (d.enabled && d.username) {
      html += '<div style="font-size:10.5px;color:var(--text-dim);margin-top:8px;background:var(--bg-card);padding:6px;border-radius:6px;word-break:break-all;">Lien : ' + PUBLIC_SITE_URL + '/#partner-dashboard</div>';
    }
    html += '</div>';
  }
  html += '<button class="btn-primary" style="width:100%;" data-action="add-dashboard-partner"><i class="fa-solid fa-plus"></i> Ajouter un partenaire</button>';
  html += '</div>';
  return html;
};
__lzPro.renderApiPartnersSection = function renderApiPartnersSection() {
  var html = '<div class="glass-card" style="padding:14px;margin-bottom:16px;">';
  html += '<div style="font-weight:800;font-size:14px;margin-bottom:6px;"><i class="fa-solid fa-code"></i> API à interroger (' + state.apiPartners.length + ')</div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-bottom:12px;">Chaque partenaire a sa propre clé — impossible pour l\'un de consulter les colis d\'un autre, même avec un numéro de suivi deviné.</div>';
  for (var i = 0; i < state.apiPartners.length; i++) {
    var a = state.apiPartners[i];
    html += '<div style="background:var(--bg-body);border-radius:10px;padding:10px;margin-bottom:8px;">';
    html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">';
    html += '<div style="font-weight:800;font-size:12.5px;">' + esc(a.platform) + '</div>';
    html += '<div style="display:flex;gap:8px;align-items:center;"><div class="toggle-switch ' + (a.enabled ? 'active' : '') + '" data-action="toggle-api-partner" data-value="' + a.id + '"><div class="toggle-knob"></div></div><button class="link-btn" style="color:var(--danger);padding:2px;" data-action="remove-api-partner" data-value="' + a.id + '"><i class="fa-solid fa-trash"></i></button></div>';
    html += '</div>';
    html += '<div style="display:flex;gap:8px;">';
    html += '<input class="input" id="api-key-' + a.id + '" placeholder="🔒 Protégé — tapez pour remplacer" value="" data-action-input="api-partner-key" data-config="' + a.id + '" style="flex:1;" />';
    html += '<button class="btn-secondary" style="flex:0;padding:8px 12px;" data-action="reveal-partner-secret" data-value="' + a.id + '" data-secret-type="apiKey" title="Voir la clé"><i class="fa-solid fa-eye"></i></button>';
    html += '<button class="btn-secondary" style="flex:0;padding:8px 12px;" data-action="regenerate-api-partner-key" data-value="' + a.id + '"><i class="fa-solid fa-arrows-rotate"></i></button>';
    html += '</div>';
    if (a.enabled && a.hasApiKey) {
      html += '<div style="font-size:10.5px;color:var(--text-dim);margin-top:8px;background:var(--bg-card);padding:6px;border-radius:6px;">Appuyez sur 👁 pour voir le lien complet avec la clé, à donner au partenaire.</div>';
    }
    html += '</div>';
  }
  html += '<button class="btn-primary" style="width:100%;" data-action="add-api-partner"><i class="fa-solid fa-plus"></i> Ajouter un partenaire</button>';
  html += '</div>';
  return html;
};
__lzPro.renderVisitStatsCard = function renderVisitStatsCard() {
  loadVisitStats(false);
  var rows = state.visitStats || [];
  var today = new Date().toISOString().slice(0, 10);
  function sum(days) {
    var since = new Date(Date.now() - (days - 1) * 864e5).toISOString().slice(0, 10);
    var r = { v: 0, g: 0, m: 0, src: {} };
    rows.forEach(function(d) { if (!d || d.id < since) return; r.v += d.visitors || 0; r.g += d.guests || 0; r.m += d.members || 0; Object.keys(d.sources || {}).forEach(function(k) { r.src[k] = (r.src[k] || 0) + d.sources[k]; }); });
    var t0 = Date.now() - days * 864e5;
    r.acc = (state.accounts || []).filter(function(a) { var c = typeof a.createdAt === "number" ? a.createdAt : Date.parse(a.createdAt || ""); return c && c >= t0; }).length;
    return r;
  }
  var d1 = sum(1), d7 = sum(7), d30 = sum(30);
  var labels = { google: "Google", facebook: "Facebook / Instagram", whatsapp: "WhatsApp", tiktok: "TikTok", lien_article: "Lien d'article partagé", parrainage: "Lien de parrainage", autre_site: "Autre site", direct: "Direct / application" };
  var html = '<div class="glass-card" style="padding:14px;margin-bottom:14px;">';
  html += '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;"><div style="font-weight:800;font-size:13.5px;"><i class="fa-solid fa-users"></i> Visiteurs du site</div><button class="link-btn" style="font-size:11.5px;" data-action="refresh-visit-stats"><i class="fa-solid fa-rotate"></i></button></div>';
  html += '<div style="font-size:10.5px;color:var(--text-dim);margin:2px 0 10px;">1 visiteur = 1 téléphone ou ordinateur par jour (anonyme).</div>';
  html += '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;text-align:center;">';
  [["Aujourd'hui", d1], ["7 jours", d7], ["30 jours", d30]].forEach(function(c) {
    html += '<div style="background:var(--bg-body);border-radius:10px;padding:8px 4px;min-width:0;"><div style="font-size:10.5px;color:var(--text-dim);">' + c[0] + '</div><div style="font-weight:800;font-size:17px;">' + c[1].v + '</div><div style="font-size:10px;color:var(--text-dim);line-height:1.3;">' + c[1].g + ' non connectés<br>' + c[1].acc + ' inscriptions</div></div>';
  });
  html += '</div>';
  if (d30.g > 0) html += '<div style="font-size:11.5px;margin-top:8px;">Sur 30 jours : <strong>' + Math.round(100 * d30.acc / Math.max(1, d30.g)) + ' %</strong> des visiteurs non connectés ont créé un compte.</div>';
  var srcKeys = Object.keys(d30.src).sort(function(a, b) { return d30.src[b] - d30.src[a]; });
  if (srcKeys.length) {
    html += '<div style="font-size:11px;font-weight:700;color:var(--text-dim);margin-top:10px;">D\'où viennent-ils ? (30 jours)</div>';
    srcKeys.forEach(function(k) { var pc = Math.round(100 * d30.src[k] / Math.max(1, d30.v)); html += '<div style="display:flex;justify-content:space-between;gap:8px;font-size:11.5px;padding:2px 0;"><span>' + (labels[k] || k) + '</span><span style="font-weight:700;">' + d30.src[k] + ' (' + pc + ' %)</span></div>'; });
  } else if (!rows.length) {
    html += '<div style="font-size:11.5px;color:var(--text-dim);margin-top:8px;">Pas encore de visite comptée — les chiffres apparaissent dès les premières visites après la mise à jour.</div>';
  }
  html += '</div>';
  return html;
};
// ===== Admin : Pays & marchés =====
var SNS_AFRICA_MARKETS = ["Mali", "Sénégal", "Burkina Faso", "Côte d'Ivoire", "Niger", "Guinée", "Togo", "Bénin", "Mauritanie", "Cameroun", "Gabon", "Congo-Brazzaville", "Congo-Kinshasa", "Gambie", "Nigeria", "Sierra Leone"];
function admPaysCfg() { var c = snsCountryMarkets(); return { active: c.active.slice(), routes: c.routes.map(function (r) { return Object.assign({}, r); }) }; }
function admPaysSave(cfg, msg) {
  var doc = { id: "country_markets", active: cfg.active, routes: cfg.routes };
  var i = (state.settings || []).findIndex(function (x) { return x.id === "country_markets"; });
  if (i === -1) state.settings.push(doc); else state.settings[i] = doc;
  save(); saveDoc("settings", doc); if (msg) showToast(msg); render();
}
__lzPro.renderAdminPays = function () {
  var cfg = admPaysCfg(), owner = state.adminIsOwner && !(state.nationalAdmins || []).some(function (a) { return state.profile && a.accountId === state.profile.id; });
  var card = 'background:var(--bg-card);border:1px solid var(--border-color);border-radius:var(--radius);padding:14px;margin-bottom:14px;box-shadow:var(--shadow);min-width:0;';
  var html = '';
  // 1. Vue par pays
  html += '<div style="' + card + '"><div style="font-weight:800;font-size:14px;margin-bottom:6px;"><i class="fa-solid fa-eye"></i> Vue de l\'administration</div>';
  html += '<div style="font-size:12px;color:var(--text-dim);margin-bottom:8px;">Choisissez un pays : les commandes, comptes, vendeurs, vérifications et litiges de l\'Admin n\'afficheront que ce pays.</div><div style="display:flex;flex-wrap:wrap;gap:6px;">';
  if (owner) html += '<button class="chip ' + (!state.adminCountryScope ? 'active' : '') + '" data-action="adm-pays-scope" data-value="">🌍 Tous les pays</button>';
  cfg.active.forEach(function (c) { html += '<button class="chip ' + (state.adminCountryScope === c ? 'active' : '') + '" data-action="adm-pays-scope" data-value="' + esc(c) + '"' + (owner ? '' : ' disabled') + '>' + snsCountryFlag(c) + ' ' + esc(c) + '</button>'; });
  html += '</div></div>';
  // 2. Chiffres par pays
  var rows = cfg.active.concat(["Autres"]).map(function (c) {
    var isC = function (x) { var xc = x && x.country || "Mali"; return c === "Autres" ? cfg.active.indexOf(xc) === -1 : xc === c; };
    var acc = (state.accounts || []).filter(isC), sellers = acc.filter(function (a) { return a.shopName; }).length;
    var prods = (state.products || []).filter(isC).length, ords = (state.orders || []).filter(isC);
    var ca = ords.reduce(function (t, o) { return t + (Number(o.total) || 0); }, 0);
    return [c, acc.length, sellers, prods, ords.length, ca];
  });
  html += '<div style="' + card + '"><div style="font-weight:800;font-size:14px;margin-bottom:8px;"><i class="fa-solid fa-chart-column"></i> Chiffres par pays</div><div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;font-size:12px;"><tr style="color:var(--text-dim);text-align:left;"><th style="padding:4px;">Pays</th><th>Comptes</th><th>Boutiques</th><th>Articles</th><th>Commandes</th><th>Ventes</th></tr>';
  rows.forEach(function (r) { html += '<tr style="border-top:1px solid var(--border-color);"><td style="padding:6px 4px;font-weight:700;">' + (r[0] === "Autres" ? "🌍" : snsCountryFlag(r[0])) + ' ' + esc(r[0]) + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td><td>' + r[4] + '</td><td>' + money(r[5]) + '</td></tr>'; });
  html += '</table></div></div>';
  // 3. Pays ouverts
  html += '<div style="' + card + '"><div style="font-weight:800;font-size:14px;margin-bottom:6px;"><i class="fa-solid fa-flag"></i> Pays ouverts</div>';
  html += '<div style="font-size:12px;color:var(--text-dim);margin-bottom:8px;">Un pays ouvert a son propre marché : ses clients voient d\'abord les boutiques de leur pays. Tant qu\'un seul pays est ouvert, rien ne change dans l\'application.</div>';
  cfg.active.forEach(function (c) { html += '<div style="display:flex;align-items:center;gap:8px;padding:6px 0;border-top:1px solid var(--border-color);"><span style="flex:1;min-width:0;font-weight:700;">' + snsCountryFlag(c) + ' ' + esc(c) + ' <span style="font-weight:400;color:var(--text-dim);font-size:11px;">· ' + esc(currencyForCountry(c)) + '</span></span>' + (c === "Mali" ? '<span style="font-size:11px;color:var(--text-dim);">pays d\'origine</span>' : '<button class="link-btn" style="color:var(--danger);" data-action="adm-pays-remove" data-value="' + esc(c) + '"><i class="fa-solid fa-xmark"></i></button>') + '</div>'; });
  var opts = SNS_AFRICA_MARKETS.filter(function (c) { return cfg.active.indexOf(c) === -1; });
  if (opts.length) html += '<div style="display:flex;gap:6px;margin-top:8px;min-width:0;"><select class="input" id="adm-pays-new" style="flex:1;min-width:0;">' + opts.map(function (c) { return '<option>' + esc(c) + '</option>'; }).join("") + '</select><button class="btn-primary" style="width:auto;padding:0 14px;" data-action="adm-pays-add"><i class="fa-solid fa-plus"></i> Ouvrir</button></div>';
  html += '<div style="font-size:11.5px;color:var(--text-dim);margin-top:10px;line-height:1.45;">Villes, quartiers et prix de livraison sur place d\'un pays : module <b>International</b>. Paiement mobile du pays : réglage LigdiCash du pays. Responsable d\'un pays : Sécurité → administrateurs nationaux.</div></div>';
  // 4. Routes internationales
  html += '<div style="' + card + '"><div style="font-weight:800;font-size:14px;margin-bottom:6px;"><i class="fa-solid fa-route"></i> Livraison internationale</div>';
  html += '<div style="font-size:12px;color:var(--text-dim);margin-bottom:8px;">Une route permet aux clients d\'un pays d\'acheter les articles d\'un autre pays. Prix payé par le client = prix de base + prix par article.</div>';
  if (!cfg.routes.length) html += '<div style="font-size:12px;color:var(--text-dim);padding:6px 0;">Aucune route pour l\'instant.</div>';
  cfg.routes.forEach(function (r, i) {
    var sel = function (k) { return '<select class="input" data-pays-route="' + i + '" data-k="' + k + '" style="flex:1 1 120px;min-width:0;">' + cfg.active.map(function (c) { return '<option' + (r[k] === c ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join("") + '</select>'; };
    var inp = function (k, ph, type) { return '<label style="flex:1 1 90px;min-width:0;font-size:10.5px;color:var(--text-dim);">' + ph + '<input class="input" data-pays-route="' + i + '" data-k="' + k + '" type="' + (type || "number") + '" value="' + esc(r[k] == null ? "" : String(r[k])) + '" style="margin-top:2px;"></label>'; };
    html += '<div style="border-top:1px solid var(--border-color);padding:10px 0;"><div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">' + sel("from") + '<i class="fa-solid fa-arrow-right"></i>' + sel("to") + '<button class="link-btn" style="color:var(--danger);" data-action="adm-pays-route-del" data-value="' + i + '"><i class="fa-solid fa-trash"></i></button></div>';
    html += '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;">' + inp("fee", "Prix de base (F)") + inp("perItem", "Par article (F)") + inp("delay", "Délai (ex. 7-10 jours)", "text") + '</div>';
    html += '<label style="display:flex;align-items:center;gap:6px;font-size:12px;margin-top:6px;"><input type="checkbox" data-pays-route="' + i + '" data-k="enabled"' + (r.enabled !== false ? ' checked' : '') + '> Route active</label></div>';
  });
  html += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;"><button class="btn-secondary" style="flex:1 1 140px;" data-action="adm-pays-route-add"' + (cfg.active.length < 2 ? ' disabled' : '') + '><i class="fa-solid fa-plus"></i> Ajouter une route</button><button class="btn-primary" style="flex:1 1 140px;" data-action="adm-pays-save"><i class="fa-solid fa-save"></i> Enregistrer</button></div>';
  if (cfg.active.length < 2) html += '<div style="font-size:11.5px;color:var(--text-dim);margin-top:6px;">Ouvrez d\'abord un deuxième pays.</div>';
  html += '</div>';
  // Réglages des prix des articles importés (valables pour tous les fournisseurs étrangers)
  var P = window._snsImpPricing;
  if (P === undefined) { window._snsImpPricing = null; admImpCall({ op: "pricing_get" }).then(function (j) { if (j && j.pricing) { window._snsImpPricing = j.pricing; render(); } }); }
  html += '<div class="card-row" style="flex-direction:column;align-items:stretch;margin-top:12px;"><div style="font-weight:800;margin-bottom:4px;">🇨🇳 Prix des articles importés</div><div style="font-size:11.5px;color:var(--text-dim);margin-bottom:8px;">Prix affiché = (article + livraison fournisseur) × taux × (1 + marge) + part de livraison + frais fixes. Valable pour AliExpress et les futurs fournisseurs.</div>';
  if (!P) html += '<div style="font-size:12px;">Chargement…</div>';
  else {
    [["usdToXof", "Taux (F pour 1 $)"], ["margin", "Marge (0,20 = 20 %)"], ["shipPct", "Part livraison en plus (0,10 = 10 %)"], ["fixedFee", "Frais fixes Sounsouni (F)"], ["maxShipF", "Livraison max acceptée (F)"], ["maxDays", "Délai max accepté (jours)"], ["extraDays", "Jours ajoutés au délai affiché"]].forEach(function (f) {
      html += '<label style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12.5px;margin:3px 0;">' + f[1] + '<input type="number" step="any" data-imp-k="' + f[0] + '" value="' + esc(String(P[f[0]] == null ? "" : P[f[0]])) + '" style="width:110px;"></label>';
    });
    [["seaRatePerCbm", "Maritime : prix par m³ (F)"], ["seaMinCbm", "Maritime : minimum (m³)"], ["cnRatePerKg", "Fret aérien standard (F par kg)"], ["cnMinD", "Standard : délai total mini (jours)"], ["cnMaxD", "Standard : délai total maxi (jours)"], ["cnExpRatePerKg", "Fret aérien express (F par kg)"], ["cnExpMinD", "Express : délai total mini (jours)"], ["cnExpMaxD", "Express : délai total maxi (jours)"]].forEach(function (f) {
      html += '<label style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12.5px;margin:3px 0;">' + f[1] + '<input type="number" step="any" data-imp-k="' + f[0] + '" value="' + esc(String(P[f[0]] == null ? "" : P[f[0]])) + '" style="width:110px;"></label>';
    });
    html += '<button class="btn-primary" style="margin-top:8px;" data-action="adm-pays-imp-save"><i class="fa-solid fa-save"></i> Enregistrer les prix</button><div style="font-size:11px;color:var(--text-dim);margin-top:4px;">Les articles existants sont recalculés chaque nuit.</div>';
  }
  html += '</div>';
  var H = window._snsHub;
  if (H === undefined) { window._snsHub = null; admImpCall({ op: "hub_get" }).then(function (j) { if (j && j.hub) { window._snsHub = j.hub.cn || {}; render(); } }); }
  html += '<div class="card-row" style="flex-direction:column;align-items:stretch;margin-top:12px;"><div style="font-weight:800;margin-bottom:4px;">📦 Agent de réception en Chine</div><div style="font-size:11.5px;color:var(--text-dim);margin-bottom:8px;">Les commandes CJdropshipping sont livrées à cette adresse, puis envoyées en groupage vers Bamako. Écrire l\'adresse en chinois ou en pinyin, comme sur les colis.</div>';
  if (!H) html += '<div style="font-size:12px;">Chargement…</div>';
  else {
    [["name", "Nom"], ["phone", "Téléphone (Chine)"], ["province", "Province"], ["city", "Ville"], ["address", "Adresse complète"], ["zip", "Code postal"]].forEach(function (f) {
      html += '<label style="display:flex;flex-direction:column;gap:3px;font-size:12.5px;margin:3px 0;">' + f[1] + '<input data-hub-k="' + f[0] + '" value="' + esc(String(H[f[0]] || "")) + '" style="width:100%;box-sizing:border-box;"></label>';
    });
    html += '<button class="btn-primary" style="margin-top:8px;" data-action="adm-pays-hub-save"><i class="fa-solid fa-save"></i> Enregistrer l\'adresse</button>';
  }
  html += '</div>';
  html += admCaisseHtml();
  return html;
};
function admCaisseCall(body) {
  return fetch("https://oyavnyflqnvqiysgvefl.supabase.co/functions/v1/caisse-paiement", { method: "POST", headers: { "Content-Type": "application/json", "X-Session-Token": state.sessionToken || "" }, body: JSON.stringify(body) }).then(function (r) { return r.json(); }).catch(function () { return { success: false }; });
}
function admCaisseHtml() {
  var C = window._snsCaisseAdm;
  if (C === undefined) {
    window._snsCaisseAdm = null;
    Promise.all([admCaisseCall({ op: "settings_get" }), admCaisseCall({ op: "admin_list" })]).then(function (r) { window._snsCaisseAdm = { cfg: (r[0] && r[0].settings) || {}, items: (r[1] && r[1].items) || [] }; render(); });
  }
  var box = '<div class="card-row" style="flex-direction:column;align-items:stretch;margin-top:12px;">';
  var html = box + '<div style="font-weight:800;margin-bottom:4px;">🏦 Paiements au siège / banque à vérifier</div>';
  if (!C) return html + '<div style="font-size:12px;">Chargement…</div></div>';
  if (!C.items.length) html += '<div style="font-size:12px;color:var(--text-dim);">Aucun paiement en attente.</div>';
  C.items.forEach(function (it) {
    var ref = "SN-" + String(it.orderId).slice(-5).toUpperCase();
    var left = Math.round((it.deadline - Date.now()) / 3600000);
    html += '<div style="border-top:1px solid var(--border-color);padding:10px 0;">';
    html += '<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;"><b>' + ref + ' · ' + money(it.total) + '</b><span style="font-size:11.5px;color:' + (it.state === "submitted" ? '#1a7f37' : '#9a5b00') + ';">' + (it.state === "submitted" ? '📨 Reçu envoyé' : it.state === "rejected" ? '❌ Refusé, en attente' : '⏳ Pas encore de reçu') + (left > 0 ? ' · reste ' + left + ' h' : ' · délai dépassé') + '</span></div>';
    html += '<div style="font-size:12.5px;margin:2px 0 6px;">' + esc(it.buyerName || "") + (it.phone ? ' · <a href="tel:' + esc(it.phone) + '">📞 ' + esc(it.phone) + '</a>' : '') + '</div>' + (it.agentName ? '<div style="font-size:12px;background:rgba(127,127,127,.15);border-radius:8px;padding:5px 7px;margin-bottom:6px;">🧑‍💼 Commande de l\'agent <b>' + esc(it.agentName) + '</b> · ' + (it.agentPay === "om" ? "🟠 Orange Money direct" : it.agentPay === "banque" ? "🏦 Virement / versement" : "") + (it.payRef ? ' · N° : <b>' + esc(it.payRef) + '</b>' : '') + (it.agentPay === "om" ? '<br>✔ Vérifiez sur le téléphone Orange Money de Sounsouni : même montant, même numéro de transaction.' : '') + '</div>' : '');
    if (it.receiptUrl) {
      if (it.receiptType === "application/pdf") html += '<a href="' + esc(it.receiptUrl) + '" target="_blank" rel="noopener" class="btn-secondary" style="display:block;text-align:center;margin-bottom:6px;">📄 Ouvrir le reçu (PDF)</a>';
      else html += '<a href="' + esc(it.receiptUrl) + '" target="_blank" rel="noopener"><img src="' + esc(it.receiptUrl) + '" alt="Reçu" style="width:100%;max-height:340px;object-fit:contain;border-radius:10px;background:#f3f3f3;margin-bottom:6px;"></a>';
    }
    html += '<div style="display:flex;gap:6px;flex-wrap:wrap;">';
    html += '<button class="btn-primary" style="flex:1 1 120px;" data-action="adm-pays-cp-ok" data-value="' + esc(it.orderId) + '|caisse">✅ Payé à la caisse</button>';
    html += '<button class="btn-primary" style="flex:1 1 120px;" data-action="adm-pays-cp-ok" data-value="' + esc(it.orderId) + '|banque">✅ Payé par banque</button>';
    if (it.agentPay === "om") html += '<button class="btn-primary" style="flex:1 1 120px;" data-action="adm-pays-cp-ok" data-value="' + esc(it.orderId) + '|om">✅ Reçu sur Orange Money</button>';
    html += '<button class="btn-secondary" style="flex:1 1 100px;color:#b42318;" data-action="adm-pays-cp-no" data-value="' + esc(it.orderId) + '">❌ Refuser</button>';
    html += '</div></div>';
  });
  html += '<button class="btn-secondary" style="margin-top:8px;" data-action="adm-pays-cp-reload"><i class="fa-solid fa-rotate"></i> Actualiser</button></div>';
  var g = C.cfg || {};
  html += box + '<div style="font-weight:800;margin-bottom:4px;">🏦 Réglages du paiement au siège / banque</div>';
  [["bankName", "Nom de la banque"], ["holder", "Titulaire du compte"], ["account", "Numéro de compte (RIB)"], ["hours", "Heures de la caisse"], ["address", "Adresse de la caisse"], ["transferNote", "Note pour le virement (facultatif)"]].forEach(function (f) {
    html += '<label style="display:flex;flex-direction:column;gap:3px;font-size:12.5px;margin:3px 0;">' + f[1] + '<input data-cp-k="' + f[0] + '" value="' + esc(String(g[f[0]] || "")) + '" style="width:100%;box-sizing:border-box;"></label>';
  });
  [["minAmount", "Montant minimum (F)"], ["holdHours", "Commande gardée pendant (heures)"]].forEach(function (f) {
    html += '<label style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12.5px;margin:3px 0;">' + f[1] + '<input type="number" data-cp-k="' + f[0] + '" value="' + esc(String(g[f[0]] == null ? "" : g[f[0]])) + '" style="width:120px;"></label>';
  });
  html += '<button class="btn-primary" style="margin-top:8px;" data-action="adm-pays-cp-save"><i class="fa-solid fa-save"></i> Enregistrer</button></div>';
  return html;
}
function admImpCall(body) {
  return fetch("https://oyavnyflqnvqiysgvefl.supabase.co/functions/v1/aliexpress-callback", { method: "POST", headers: { "Content-Type": "application/json", "X-Session-Token": state.sessionToken || "" }, body: JSON.stringify(body) }).then(function (r) { return r.json(); }).catch(function () { return null; });
}
function admPaysReadRoutes(cfg) {
  document.querySelectorAll("[data-pays-route]").forEach(function (el) {
    var r = cfg.routes[Number(el.getAttribute("data-pays-route"))], k = el.getAttribute("data-k"); if (!r) return;
    if (k === "enabled") r.enabled = el.checked; else if (k === "fee" || k === "perItem") r[k] = Math.max(0, Math.round(Number(el.value) || 0)); else r[k] = el.value.trim();
  });
  return cfg;
}
function admPaysAction(e, btn, action, value) {
  if (action === "adm-pays-cp-reload") { window._snsCaisseAdm = undefined; render(); return; }
  if (action === "adm-pays-cp-save") { var cs = {}; document.querySelectorAll("[data-cp-k]").forEach(function (el) { cs[el.getAttribute("data-cp-k")] = el.value.trim(); }); admCaisseCall({ op: "settings_set", settings: cs }).then(function (j) { if (j && j.success) { if (window._snsCaisseAdm) window._snsCaisseAdm.cfg = j.settings; state._caisseCfg = j.settings; showToast("Réglages enregistrés"); render(); } else showToast("Échec"); }); return; }
  if (action === "adm-pays-cp-ok") { var pa = String(value).split("|"); if (!confirm("Confirmer que la commande SN-" + pa[0].slice(-5).toUpperCase() + " est bien payée (" + ({ caisse: "caisse", banque: "banque", om: "Orange Money Sounsouni" }[pa[1]] || pa[1]) + ") ?")) return; admCaisseCall({ op: "admin_decide", orderId: pa[0], decision: "approve", channel: pa[1] }).then(function (j) { showToast(j && j.success ? "✅ Paiement validé" : "Échec"); window._snsCaisseAdm = undefined; render(); }); return; }
  if (action === "adm-pays-cp-no") { var note = prompt("Pourquoi refuser ce reçu ? (le client sera prévenu — pensez à l'appeler)", "Reçu illisible ou montant incorrect"); if (note === null) return; admCaisseCall({ op: "admin_decide", orderId: value, decision: "reject", note: note }).then(function (j) { showToast(j && j.success ? "Reçu refusé, client prévenu" : "Échec"); window._snsCaisseAdm = undefined; render(); }); return; }
  if (action === "adm-pays-hub-save") { var cn = {}; document.querySelectorAll("[data-hub-k]").forEach(function (el) { cn[el.getAttribute("data-hub-k")] = el.value.trim(); }); if (!cn.address || !cn.phone) { showToast("Adresse et téléphone obligatoires"); return; } admImpCall({ op: "hub_set", cn: cn }).then(function (j) { if (j && j.success) { window._snsHub = j.hub.cn; showToast("Adresse enregistrée"); render(); } else showToast("Échec"); }); return; }
  if (action === "adm-pays-imp-save") { var np = {}; document.querySelectorAll("[data-imp-k]").forEach(function (el) { if (el.value !== "") np[el.getAttribute("data-imp-k")] = Number(String(el.value).replace(",", ".")); }); admImpCall({ op: "pricing_set", pricing: np }).then(function (j) { if (j && j.pricing) { window._snsImpPricing = j.pricing; showToast("Prix enregistrés"); render(); } else showToast("Échec"); }); return; }
  var cfg = admPaysCfg();
  if (action === "adm-pays-scope") { state.adminCountryScope = value || null; render(); return; }
  if (action === "adm-pays-add") { var el = document.getElementById("adm-pays-new"); if (el && el.value && cfg.active.indexOf(el.value) === -1) { cfg.active.push(el.value); admPaysSave(admPaysReadRoutes(cfg), el.value + " ouvert"); } return; }
  if (action === "adm-pays-remove") { if (value === "Mali") return; if (!confirm("Fermer le marché " + value + " ? Ses routes seront aussi supprimées.")) return; cfg = admPaysReadRoutes(cfg); cfg.active = cfg.active.filter(function (c) { return c !== value; }); cfg.routes = cfg.routes.filter(function (r) { return r.from !== value && r.to !== value; }); if (state.adminCountryScope === value) state.adminCountryScope = null; admPaysSave(cfg, value + " fermé"); return; }
  if (action === "adm-pays-route-add") { cfg = admPaysReadRoutes(cfg); cfg.routes.push({ from: "Mali", to: cfg.active.find(function (c) { return c !== "Mali"; }) || "Mali", fee: 15000, perItem: 1000, delay: "7-10 jours", enabled: true }); admPaysSave(cfg, null); return; }
  if (action === "adm-pays-route-del") { cfg = admPaysReadRoutes(cfg); cfg.routes.splice(Number(value), 1); admPaysSave(cfg, "Route supprimée"); return; }
  if (action === "adm-pays-save") { cfg = admPaysReadRoutes(cfg); var bad = cfg.routes.find(function (r) { return r.from === r.to; }); if (bad) { showToast("Une route doit relier deux pays différents"); return; } var seenR = {}, dup = cfg.routes.find(function (r) { var k = r.from + ">" + r.to; if (seenR[k]) return true; seenR[k] = 1; return false; }); if (dup) { showToast("La route " + dup.from + " → " + dup.to + " existe deux fois"); return; } admPaysSave(cfg, "Réglages des pays enregistrés"); return; }
}
(function () { var base = __lzPro.handleAction; __lzPro.handleAction = function (e, btn, action, value) { if (String(action).indexOf("adm-pays-") === 0) return admPaysAction(e, btn, action, value); return base.apply(this, arguments); }; })();
// ============================================================
// ESPACE AGENTS (03/12/2026) — comptable et informaticien du bureau.
// Tout passe par la fonction serveur « staff-space » : chaque agent ne reçoit
// que ce qui le concerne (jamais versements, marges, fournisseurs, réglages).
// ============================================================
function stfCall(body) {
  return fetch("https://oyavnyflqnvqiysgvefl.supabase.co/functions/v1/staff-space", { method: "POST", headers: { "Content-Type": "application/json", "X-Session-Token": (String(body && body.op || "").indexOf("adm_") === 0 && typeof secureWriteToken === "function" ? secureWriteToken() : state.sessionToken) || "" }, body: JSON.stringify(body) }).then(function (r) { return r.json(); }).catch(function () { return { success: false }; });
}
var STF = window._stf = window._stf || {};
function stfLoad(key, body, map) { if (STF[key] !== undefined) return STF[key]; STF[key] = null; stfCall(body).then(function (j) { STF[key] = j && j.success ? (map ? map(j) : j.items) : []; render(); }); return null; }
function stfAgo(t) { if (!t) return ""; var m = Math.round((Date.now() - t) / 60000); return m < 60 ? "il y a " + m + " min" : m < 1440 ? "il y a " + Math.round(m / 60) + " h" : new Date(t).toLocaleDateString("fr-FR"); }
// ----- Support technique (07/12/2026) -----
var STF_QUICK = [
  ["🔄 Mettre à jour", "Bonjour, une nouvelle version de Sounsouni est disponible. Ouvrez l'application : une fenêtre « Mise à jour disponible » apparaît, appuyez sur « Mettre à jour maintenant », puis sur « Mettre à jour » quand Android le demande. Vos données restent intactes."],
  ["🧹 Vider le cache", "Bonjour, pour régler ce problème : allez dans Paramètres du téléphone › Applications › Sounsouni › Stockage, appuyez sur « Vider le cache » (pas « Effacer les données »), puis rouvrez l'application."],
  ["🔁 Fermer et rouvrir", "Bonjour, fermez complètement l'application (bouton des applications ouvertes › « Tout fermer »), puis rouvrez-la. Dites-nous si le problème continue."],
  ["🔑 Code non reçu", "Bonjour, vérifiez que votre numéro est bien écrit avec l'indicatif (+223), attendez 2 minutes puis demandez un nouveau code. Si rien n'arrive, répondez-nous ici."],
  ["📶 Connexion", "Bonjour, ce problème vient souvent de la connexion internet. Essayez en Wi-Fi ou avec une autre connexion, puis réessayez."]
];
function stfBugHtml() {
  var B = stfLoad("bugs", { op: "bug_list" });
  if (!B) return '<div class="card-row">Chargement…</div>';
  if (!B.length) return stfCard('<div style="font-size:13px;">Aucun bug ces 4 derniers jours. 👍</div>');
  var h = '<div class="mc-module-sub">Erreurs et blocages envoyés automatiquement par les téléphones (4 derniers jours).</div>';
  B.forEach(function (g) {
    var tag = g.type === "stuck" ? '<span style="background:#c62828;color:#fff;border-radius:8px;padding:1px 7px;font-size:11px;font-weight:700;">BLOQUÉ</span>' : '<span style="background:#ef6c00;color:#fff;border-radius:8px;padding:1px 7px;font-size:11px;font-weight:700;">ERREUR</span>';
    var x = '<div style="display:flex;justify-content:space-between;gap:8px;">' + tag + '<span style="font-size:11.5px;color:var(--text-dim);">' + stfAgo(g.last) + '</span></div>' +
      '<div style="font-size:13px;font-weight:700;overflow-wrap:anywhere;">' + esc(g.message) + '</div>' +
      '<div style="font-size:12px;color:var(--text-dim);">' + g.n + ' fois · ' + g.nUsers + ' utilisateur' + (g.nUsers > 1 ? 's' : '') + (g.state ? ' · ' + (g.state === "fwd" ? '↗ transmis à Issa' : '✅ réglé') : '') + '</div>';
    g.items.forEach(function (it) {
      x += '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;border-top:1px solid var(--border-color);padding-top:5px;font-size:12px;"><div style="min-width:0;"><b>' + esc(it.name) + '</b> · ' + esc(it.phone) + ' · ' + esc(it.ver) + '<br><span style="color:var(--text-dim);">Page : ' + esc(it.view) + ' · ' + stfAgo(it.at) + '</span></div>' +
        (it.acc ? '<button class="btn-secondary" style="width:auto;padding:5px 9px;font-size:12px;flex:0 0 auto;" data-action="stf-umsg" data-value="' + esc(it.acc) + '|' + esc(it.name) + '">Écrire</button>' : '') + '</div>';
    });
    if (!g.state) x += '<div style="display:flex;gap:6px;"><button class="btn-primary" style="flex:1;padding:7px;font-size:12.5px;" data-action="stf-bug-ok" data-value="' + esc(g.key) + '">✅ Réglé</button><button class="btn-secondary" style="flex:1;padding:7px;font-size:12.5px;" data-action="stf-bug-fwd" data-value="' + esc(g.key) + '">↗ Transmettre à Issa</button></div>';
    h += stfCard(x, g.type === "stuck" && !g.state ? 'border-left:3px solid #c62828;' : '');
  });
  return h;
}
function stfVerHtml() {
  var V = stfLoad("vers", { op: "ver_list" }, function (j) { return j; });
  if (!V) return '<div class="card-row">Chargement…</div>';
  var h = stfCard('<div style="font-weight:800;">Application Android</div><div style="font-size:13px;color:#1a7f37;font-weight:700;">✓ À jour (version ' + V.latest + ') : ' + V.upToDate + '</div><div style="font-size:13px;color:#b42318;font-weight:700;">⚠ En retard : ' + V.late + '</div>' +
    (V.late ? '<button class="btn-primary" data-action="stf-ver-remind">🔔 Envoyer un rappel de mise à jour</button>' : '') + '<div style="font-size:11.5px;color:var(--text-dim);">Utilisateurs vus ces 30 derniers jours.</div>');
  if (V.list && V.list.length) {
    var x = '<div style="font-weight:800;">Utilisateurs en retard</div>';
    V.list.forEach(function (u) { x += '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;border-top:1px solid var(--border-color);padding-top:5px;font-size:12.5px;"><div><b>' + esc(u.name || "Utilisateur") + '</b> · version ' + u.build + '<br><span style="color:var(--text-dim);">vu ' + stfAgo(u.seen) + '</span></div><button class="btn-secondary" style="width:auto;flex:0 0 auto;padding:5px 9px;font-size:12px;" data-action="stf-umsg" data-value="' + esc(u.acc) + '|' + esc(u.name || "") + '">Aider</button></div>'; });
    h += stfCard(x);
  }
  return h;
}
var CPT_P = [["day", "Aujourd'hui"], ["7d", "7 jours"], ["month", "Ce mois"], ["prev", "Mois dernier"], ["year", "Cette année"]];
var CPT_MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
function cptRange(p) { if (/^m:\d{4}-\d{2}$/.test(p)) { var y = +p.slice(2, 6), mo = +p.slice(7, 9) - 1; return [new Date(y, mo, 1).getTime(), new Date(y, mo + 1, 1).getTime()]; } var n = new Date(), d0 = new Date(n.getFullYear(), n.getMonth(), n.getDate()).getTime(); if (p === "day") return [d0, 0]; if (p === "7d") return [d0 - 6 * 86400000, 0]; if (p === "prev") return [new Date(n.getFullYear(), n.getMonth() - 1, 1).getTime(), new Date(n.getFullYear(), n.getMonth(), 1).getTime()]; if (p === "year") return [new Date(n.getFullYear(), 0, 1).getTime(), 0]; return [new Date(n.getFullYear(), n.getMonth(), 1).getTime(), 0]; }
function stfCptHtml() {
  var per = state.cptPer || "month", r = cptRange(per), R = stfLoad("cpt_" + per, { op: "cpt_report", from: r[0], to: r[1] }, function (j) { return j; });
  var h = '<div style="display:flex;flex-wrap:wrap;gap:5px;margin:4px 0 10px;">' + CPT_P.map(function (p) { return '<button class="' + (p[0] === per ? 'btn-primary' : 'btn-secondary') + '" style="width:auto;flex:1 1 auto;padding:6px 10px;font-size:12px;" data-action="stf-cpt-per" data-value="' + p[0] + '">' + p[1] + '</button>'; }).join("") + '</div>';
  var nd = new Date(), opts = '<option value="">📅 Choisir un autre mois…</option>';
  for (var k = 0; k < 36; k++) { var dd = new Date(nd.getFullYear(), nd.getMonth() - k, 1), v = "m:" + dd.getFullYear() + "-" + String(dd.getMonth() + 1).padStart(2, "0"); opts += '<option value="' + v + '"' + (v === per ? ' selected' : '') + '>' + CPT_MOIS[dd.getMonth()] + ' ' + dd.getFullYear() + '</option>'; }
  h += '<select class="input" data-change="stf-cpt-month" style="width:100%;box-sizing:border-box;margin:-4px 0 10px;' + (per.indexOf("m:") === 0 ? 'border:2px solid var(--accent);font-weight:700;' : '') + '">' + opts + '</select>';
  if (!R) return h + '<div class="card-row">Chargement…</div>';
  if (!R.success) return h + stfCard("Erreur de chargement.");
  var T = R.totals, big = function (l, v, c) { return '<div style="flex:1 1 30%;min-width:0;"><div style="font-size:11px;color:var(--text-dim);">' + l + '</div><div style="font-size:15px;font-weight:800;color:' + c + ';overflow-wrap:anywhere;">' + money(v) + '</div></div>'; };
  h += stfCard('<div style="display:flex;gap:8px;flex-wrap:wrap;">' + big("Entrées", T.in, "#1a7f37") + big("Sorties", T.out + T.refunds, "#b42318") + big("Solde", T.balance, T.balance >= 0 ? "var(--accent)" : "#b42318") + '</div><div style="font-size:11.5px;color:var(--text-dim);">' + T.n + ' vente(s) payée(s)' + (T.refunds ? ' · remboursements : ' + money(T.refunds) : '') + '</div>');
  var lines = function (o) { var k = Object.keys(o || {}); return k.length ? k.map(function (x) { return '<div style="display:flex;justify-content:space-between;gap:8px;font-size:13px;"><span>' + esc(x) + '</span><b>' + money(o[x]) + '</b></div>'; }).join("") : '<div style="font-size:12.5px;color:var(--text-dim);">Rien sur cette période.</div>'; };
  var ACCS = [["Orange Money Sounsouni", "🟠"], ["Ligdicash", "💳"], ["Banque", "🏦"], ["Caisse espèces", "💵"]], BA = R.byAcc || {};
  h += stfCard('<div style="font-weight:800;">💰 Où est l\'argent</div>' + ACCS.map(function (a) { return '<div style="display:flex;justify-content:space-between;gap:8px;font-size:13px;border-top:1px solid var(--border-color);padding-top:5px;"><span>' + a[1] + ' ' + a[0] + '</span><b>' + money(BA[a[0]] || 0) + '</b></div>'; }).join("") + '<div style="display:flex;justify-content:space-between;font-size:14px;border-top:2px solid var(--border-color);padding-top:6px;"><b>Total</b><b>' + money(ACCS.reduce(function (s2, a) { return s2 + (BA[a[0]] || 0); }, 0)) + '</b></div><div style="font-size:11px;color:var(--text-dim);">Entrées de la période, moins les dépenses payées depuis chaque compte, plus ou moins les transferts.</div>' +
    '<div style="border-top:1px solid var(--border-color);padding-top:8px;font-weight:700;font-size:13px;">🔁 Transfert entre comptes</div><div style="display:flex;gap:6px;"><select id="cpt-tf" class="input" style="flex:1;min-width:0;box-sizing:border-box;">' + ACCS.map(function (a) { return '<option>' + a[0] + '</option>'; }).join("") + '</select><select id="cpt-tt" class="input" style="flex:1;min-width:0;box-sizing:border-box;">' + ACCS.map(function (a, i) { return '<option' + (i === 2 ? ' selected' : '') + '>' + a[0] + '</option>'; }).join("") + '</select></div><input id="cpt-ta" class="input" type="number" inputmode="numeric" placeholder="Montant FCFA" style="width:100%;box-sizing:border-box;"><button class="btn-secondary" data-action="stf-cpt-tr">Enregistrer le transfert</button>' +
    ((R.transfers || []).length ? R.transfers.slice(0, 6).map(function (t2) { return '<div style="display:flex;justify-content:space-between;font-size:12px;"><span>' + new Date(t2.at).toLocaleDateString("fr-FR") + ' · ' + esc(t2.from) + ' → ' + esc(t2.to) + '</span><b>' + money(t2.amount) + '</b></div>'; }).join("") : ''));
  h += stfCard('<div style="font-weight:800;">⬇️ Entrées par moyen de paiement</div>' + lines(R.byPay));
  h += stfCard('<div style="font-weight:800;">⬆️ Sorties</div>' + lines(R.outBy) +
    '<div style="border-top:1px solid var(--border-color);padding-top:8px;font-weight:700;font-size:13px;">➕ Ajouter une dépense</div><input id="cpt-lbl" class="input" placeholder="Ex. : transport des colis, loyer, carburant…" style="width:100%;box-sizing:border-box;"><div style="display:flex;gap:6px;"><input id="cpt-amt" class="input" type="number" inputmode="numeric" placeholder="Montant FCFA" style="flex:1;min-width:0;box-sizing:border-box;"><select id="cpt-cat" class="input" style="flex:1;min-width:0;box-sizing:border-box;"><option>Dépenses</option><option>Transport / livraison</option><option>Salaires</option><option>Loyer / charges</option><option>Achats fournisseurs</option><option>Remboursements clients</option></select></div><select id="cpt-acc" class="input" style="width:100%;box-sizing:border-box;"><option>Caisse espèces</option><option>Orange Money Sounsouni</option><option>Banque</option><option>Ligdicash</option></select><button class="btn-primary" data-action="stf-cpt-add">Enregistrer la dépense</button>');
  var sl = (R.sales || []).slice(0, state.cptMore ? 400 : 30);
  h += stfCard('<div style="display:flex;justify-content:space-between;align-items:center;"><b>🧾 Ventes payées</b><button class="btn-secondary" style="width:auto;flex:0 0 auto;padding:5px 9px;font-size:12px;" data-action="stf-cpt-csv">⬇ Excel</button></div>' + (sl.length ? sl.map(function (x) { return '<div style="display:flex;justify-content:space-between;gap:8px;border-top:1px solid var(--border-color);padding-top:5px;font-size:12.5px;"><div style="min-width:0;"><b>' + esc(x.ref) + '</b> · ' + esc(x.client) + '<br><span style="color:var(--text-dim);font-size:11.5px;">' + new Date(x.at).toLocaleDateString("fr-FR") + ' · ' + esc(x.pay) + ' · ' + esc(x.status) + '</span></div><b style="flex:0 0 auto;">' + money(x.amount) + '</b></div>'; }).join("") : '<div style="font-size:12.5px;color:var(--text-dim);">Aucune vente sur cette période.</div>') + ((R.sales || []).length > sl.length ? '<button class="btn-secondary" data-action="stf-cpt-more">Voir tout (' + R.sales.length + ')</button>' : ''));
  if ((R.refunds || []).length) h += stfCard('<b>↩️ Commandes payées puis annulées (à rembourser)</b>' + R.refunds.map(function (x) { return '<div style="display:flex;justify-content:space-between;font-size:12.5px;border-top:1px solid var(--border-color);padding-top:5px;"><span>' + esc(x.ref) + ' · ' + esc(x.client) + '</span><b>' + money(x.amount) + '</b></div>'; }).join(""), 'border-left:3px solid #b42318;');
  var ol = (R.out || []).slice(0, 40);
  if (ol.length) h += stfCard('<b>📤 Détail des sorties</b>' + ol.map(function (x) { return '<div style="display:flex;justify-content:space-between;gap:8px;font-size:12.5px;border-top:1px solid var(--border-color);padding-top:5px;"><div style="min-width:0;">' + esc(x.label) + (x.note ? ' · ' + esc(x.note) : '') + (x.ref ? ' · ' + esc(x.ref) : '') + '<br><span style="color:var(--text-dim);font-size:11.5px;">' + new Date(x.at).toLocaleDateString("fr-FR") + (x.by ? ' · ' + esc(x.by) : '') + '</span></div><div style="flex:0 0 auto;text-align:right;"><b>' + money(x.amount) + '</b>' + (x.manual && x.mine ? (x.pending ? '<br><span style="font-size:11px;color:#ef6c00;font-weight:700;">⏳ ' + esc(x.pending) + ' en attente de validation</span>' : '<br><button class="link-btn" style="font-size:11.5px;" data-action="stf-cpt-edit" data-value="' + esc(x.id) + '|' + esc(x.note) + '|' + x.amount + '|' + esc(x.cat || x.label) + '">✏️ Modifier</button> <button class="link-btn" style="color:#b42318;font-size:11.5px;" data-action="stf-cpt-del" data-value="' + esc(x.id) + '">🗑 Supprimer</button>') : '') + '</div></div>'; }).join(""));
  return h;
}
var CP_COL = { "Colis en retard / pas reçu": "#c62828", "Colis abîmé ou incomplet": "#ad1457", "Annuler une commande": "#ef6c00", "Retour / remboursement": "#5d4037", "Paiement Orange / Moov Money": "#6a1b9a", "Point de retrait / livreur": "#00838f" };
function stfCpHtml(CP, cur) {
  if (!CP) return '<div class="card-row">Chargement…</div>';
  var L = CP.filter(function (p) { return cur === "new" ? p.state === "new" : cur === "doing" ? (p.state === "doing" || p.state === "fwd") : p.state === "ok"; });
  if (!L.length) return stfCard('<div style="font-size:13px;">Rien ici pour le moment. 👍</div>');
  var h = "";
  L.forEach(function (p) {
    var o = p.order, x = '<div style="display:flex;justify-content:space-between;gap:6px;align-items:center;"><span style="background:' + (CP_COL[p.cat] || "#555") + ';color:#fff;border-radius:8px;padding:1px 7px;font-size:11px;font-weight:700;">' + esc(p.cat) + '</span><span style="font-size:11.5px;color:var(--text-dim);">' + stfAgo(p.at) + '</span></div>';
    x += '<div style="font-size:13.5px;"><b>' + esc(p.name || "Client") + '</b> · ' + esc(p.phone || "") + '</div>';
    if (o) x += '<div style="font-size:12px;color:var(--text-dim);">Commande ' + esc(o.ref) + (o.title ? ' · ' + esc(o.title) : '') + ' · ' + (o.paid ? 'payée' : 'non payée') + (o.pay ? ' (' + esc(o.pay) + ')' : '') + (o.status ? ' · ' + esc(o.status) : '') + (o.relais ? ' · Retrait : ' + esc(o.relais) : '') + (o.livreur ? ' · Livreur : ' + esc(o.livreur) : '') + '</div>';
    (p.messages || []).forEach(function (m) { x += '<div style="font-size:13px;border-radius:9px;padding:6px 8px;' + (m.from === "user" ? 'background:var(--bg-secondary,#f2f2f2);' : 'background:#fff3e8;color:#222;margin-left:18px;') + '">' + (m.from === "user" ? '' : '<b>' + esc(m.name || "Vous") + ' :</b> ') + esc(m.text || "(sans message)") + '</div>'; });
    if (p.state === "fwd") x += '<div style="font-size:12px;color:#6a1b9a;font-weight:700;">↗ Transmis à Issa' + (p.fwdNote ? ' : ' + esc(p.fwdNote) : '') + '</div>';
    if (p.state !== "ok") {
      x += '<textarea id="cp-t-' + esc(p.id) + '" class="input" rows="2" placeholder="Votre réponse au client…" style="width:100%;box-sizing:border-box;"></textarea>';
      x += '<div style="display:flex;flex-wrap:wrap;gap:6px;"><button class="btn-primary" style="flex:1;padding:7px;font-size:12.5px;" data-action="stf-pb-reply" data-value="' + esc(p.id) + '">Répondre</button><button class="btn-secondary" style="flex:1;padding:7px;font-size:12.5px;" data-action="stf-pb-ok" data-value="' + esc(p.id) + '">✅ Réglé</button>' + (p.state !== "fwd" ? '<button class="btn-secondary" style="flex:1 1 100%;padding:7px;font-size:12.5px;" data-action="stf-pb-fwd" data-value="' + esc(p.id) + '">↗ Transmettre à Issa</button>' : '') + '</div>';
    }
    h += stfCard(x, p.state === "new" ? 'border-left:3px solid ' + (CP_COL[p.cat] || "#555") + ';' : '');
  });
  return h;
}
function stfHead(title, sub) {
  var h = '<div class="mc-admin"><div class="mc-topbar"><div class="mc-brand"><div class="mc-dot"></div><div><h1>Sounsouni</h1><span>' + esc(title) + '</span></div></div>';
  h += '<div class="mc-clock mono" id="mc-clock">--:--:--</div><div class="mc-role">' + esc(state.staffName || "") + '</div>';
  h += '<button class="link-btn" style="color:var(--danger);" data-action="stf-exit" title="Quitter"><i class="fa-solid fa-right-from-bracket"></i></button></div>';
  h += '<div class="mc-body">' + (sub ? '<div class="mc-module-sub" style="margin-bottom:12px;">' + esc(sub) + '</div>' : '');
  return h;
}
function stfTabs(tabs) {
  var cur = state.staffTab && tabs.some(function (t) { return t[0] === state.staffTab; }) ? state.staffTab : tabs[0][0];
  state.staffTab = cur;
  var h = '<div class="mc-filter-row">';
  tabs.forEach(function (t) { h += '<div class="mc-filter-chip' + (t[0] === cur ? ' active' : '') + '" data-action="stf-tab" data-value="' + t[0] + '">' + t[1] + '</div>'; });
  return h + '</div>';
}
function stfCard(inner, extra) { return '<div class="card-row" style="flex-direction:column;align-items:stretch;gap:6px;' + (extra || '') + '">' + inner + '</div>'; }
function stfBtns(okAct, koAct, val, okLabel, koLabel) {
  return '<div style="display:flex;gap:6px;flex-wrap:wrap;"><button class="btn-primary" style="flex:1 1 110px;" data-action="' + okAct + '" data-value="' + esc(val) + '">' + okLabel + '</button><button class="btn-secondary" style="flex:1 1 110px;color:#b42318;" data-action="' + koAct + '" data-value="' + esc(val) + '">' + koLabel + '</button></div>';
}
__lzPro.renderStaffSpace = function () {
  if (!state.staffRole) return stfHead("Espace Agent") + '<div class="card-row">Votre accès agent n\'est pas actif. Demandez à la direction.</div></div></div>';
  var h, cur;
  if (state.staffRole === "compta") {
    h = stfHead("Espace Comptable", "Caisse du siège, reçus bancaires et comptabilité (entrées, sorties, solde).");
    h += stfTabs([["caisse", "🏦 Caisse et reçus"], ["cpt", "📊 Comptabilité"]]);
    cur = state.staffTab;
    if (cur === "caisse") {
      var C = STF.caisse;
      if (C === undefined) { STF.caisse = null; fetch("https://oyavnyflqnvqiysgvefl.supabase.co/functions/v1/caisse-paiement", { method: "POST", headers: { "Content-Type": "application/json", "X-Session-Token": state.sessionToken || "" }, body: '{"op":"admin_list"}' }).then(function (r) { return r.json(); }).then(function (j) { STF.caisse = j && j.items || []; render(); }).catch(function () { STF.caisse = []; render(); }); }
      if (!C) h += '<div class="card-row">Chargement…</div>';
      else if (!C.length) h += stfCard('<div style="font-size:13px;color:var(--text-dim);">Aucun reçu en attente. 👍</div>');
      else C.forEach(function (it) {
        var x = '<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;"><b>SN-' + esc(String(it.orderId).slice(-5).toUpperCase()) + ' · ' + money(it.total) + '</b><span style="font-size:11.5px;">' + (it.state === "submitted" ? "📩 Reçu envoyé" : "⏳ En attente du reçu") + '</span></div>';
        x += '<div style="font-size:12.5px;">' + esc(it.buyerName || "") + (it.phone ? ' · <a href="tel:' + esc(it.phone) + '">📞 ' + esc(it.phone) + '</a>' : '') + '</div>' + (it.agentName ? '<div style="font-size:12px;background:rgba(127,127,127,.15);border-radius:8px;padding:5px 7px;margin-bottom:6px;">🧑‍💼 Commande de l\'agent <b>' + esc(it.agentName) + '</b> · ' + (it.agentPay === "om" ? "🟠 Orange Money direct" : it.agentPay === "banque" ? "🏦 Virement / versement" : "") + (it.payRef ? ' · N° : <b>' + esc(it.payRef) + '</b>' : '') + (it.agentPay === "om" ? '<br>✔ Vérifiez sur le téléphone Orange Money de Sounsouni : même montant, même numéro de transaction.' : '') + '</div>' : '');
        if (it.receiptUrl) x += it.receiptType === "application/pdf" ? '<a class="btn-secondary" style="display:block;text-align:center;" target="_blank" rel="noopener" href="' + esc(it.receiptUrl) + '">📄 Ouvrir le reçu</a>' : '<a target="_blank" rel="noopener" href="' + esc(it.receiptUrl) + '"><img src="' + esc(it.receiptUrl) + '" alt="Reçu" style="width:100%;max-height:320px;object-fit:contain;border-radius:10px;background:#0001;"></a>';
        if (it.state === "submitted") x += '<div style="display:flex;gap:6px;flex-wrap:wrap;"><button class="btn-primary" style="flex:1 1 110px;" data-action="stf-cp-ok" data-value="' + esc(it.orderId) + '|caisse">✅ Payé caisse</button><button class="btn-primary" style="flex:1 1 110px;" data-action="stf-cp-ok" data-value="' + esc(it.orderId) + '|banque">✅ Payé banque</button>' + (it.agentPay === "om" ? '<button class="btn-primary" style="flex:1 1 110px;" data-action="stf-cp-ok" data-value="' + esc(it.orderId) + '|om">✅ Reçu Orange Money</button>' : '') + '<button class="btn-secondary" style="flex:1 1 90px;color:#b42318;" data-action="stf-cp-no" data-value="' + esc(it.orderId) + '">❌ Refuser</button></div>';
        h += stfCard(x);
      });
    } else h += stfCptHtml();
  } else if (state.staffRole === "commercial") {
    h = stfHead("Espace Commercial", "Commandes passées pour les clients qui écrivent sur WhatsApp.");
    h += stfTabs([["new", "➕ Nouvelle commande"], ["list", "📋 Mes commandes"]]);
    h += (state.staffTab === "list") ? stfComListHtml() : stfComNewHtml();
  } else if (state.staffRole === "colis") {
    h = stfHead("Gestion des colis", "Problèmes de commandes, colis, paiements et annulations signalés par les clients.");
    var CP = stfLoad("cp", { op: "cp_list" }) || null;
    var cnt = function (st) { return CP ? CP.filter(function (p) { return st === "new" ? p.state === "new" : st === "doing" ? (p.state === "doing" || p.state === "fwd") : p.state === "ok"; }).length : 0; };
    h += stfTabs([["new", "À traiter (" + cnt("new") + ")"], ["doing", "En cours (" + cnt("doing") + ")"], ["ok", "Réglés"]]);
    cur = state.staffTab;
    h += stfCpHtml(CP, cur);
  } else {
    // 07/12/2026 (décision d'Issa) : l'informaticien = support technique (bugs, versions, aide).
    h = stfHead("Support technique", "Bugs de l'application, versions des utilisateurs, demandes d'aide.");
    h += stfTabs([["bug", "🐞 Bugs"], ["ver", "📱 Versions"], ["aide", "💬 Demandes"]]);
    cur = state.staffTab;
    if (cur === "bug") h += stfBugHtml();
    else if (cur === "ver") h += stfVerHtml();
    else if (cur === "imp") {
      var P = stfLoad("imp", { op: "imp_list" });
      h += '<div class="mc-module-sub">Vérifiez : la photo correspond au nom ? la catégorie est juste ? le nom est clair ?</div>';
      if (!P) h += '<div class="card-row">Chargement…</div>';
      else if (!P.length) h += stfCard('<div style="font-size:13px;">Tous les articles récents sont contrôlés. 👍</div>');
      else P.forEach(function (p) {
        var x = '<div style="display:flex;gap:10px;align-items:flex-start;"><img src="' + esc(p.image) + '" loading="lazy" alt="" style="width:76px;height:76px;object-fit:cover;border-radius:10px;flex:0 0 76px;background:#0001;"><div style="min-width:0;flex:1;"><div style="font-weight:700;font-size:13px;overflow-wrap:anywhere;">' + esc(p.name) + '</div><div style="font-size:12px;color:var(--text-dim);">' + esc(p.category) + '</div><div style="font-size:12.5px;font-weight:800;">' + money(p.price) + '</div></div></div>';
        x += stfBtns("stf-imp-ok", "stf-imp-ko", p.id, "✓ Correct", "⚠️ Erreur");
        h += stfCard(x);
      });
    } else if (cur === "prob") {
      h += stfCard('<div style="font-weight:800;">Signaler un problème de l\'application</div><div style="font-size:12px;color:var(--text-dim);">Écrivez ce qui ne marche pas : quel écran, quel bouton, sur quel téléphone.</div><textarea id="stf-prob-text" class="input" rows="4" style="width:100%;box-sizing:border-box;"></textarea><button class="btn-primary" data-action="stf-prob-send"><i class="fa-solid fa-paper-plane"></i> Envoyer à la direction</button>');
    } else {
      var A = stfLoad("aide", { op: "aide_list" });
      if (!A) h += '<div class="card-row">Chargement…</div>';
      else if (!A.length) h += stfCard('<div style="font-size:13px;">Aucune demande d\'aide.</div>');
      else A.forEach(function (c) {
        var open = state.staffConv === c.id;
        var x = '<div style="display:flex;justify-content:space-between;gap:8px;cursor:pointer;" data-action="stf-aide-open" data-value="' + esc(c.id) + '"><b>' + esc(c.name || "Client") + '</b><span style="font-size:11.5px;color:var(--text-dim);">' + (c.unread ? '🔴 ' : '') + stfAgo(c.last) + '</span></div>';
        if (open) {
          c.messages.forEach(function (m) { var me = m.senderRole === "admin"; x += '<div style="align-self:' + (me ? 'flex-end' : 'flex-start') + ';max-width:85%;background:' + (me ? 'var(--accent)' : 'rgba(127,127,127,.22)') + ';color:' + (me ? '#fff' : 'inherit') + ';padding:6px 10px;border-radius:12px;font-size:12.5px;overflow-wrap:anywhere;">' + esc(m.message) + '</div>'; });
          var tc = c.tech || {};
          x += '<div style="font-size:11.5px;color:var(--text-dim);background:var(--bg-secondary,#f2f2f2);border-radius:8px;padding:5px 7px;">📱 ' + esc(tc.app || "Appareil inconnu") + (tc.build ? ' · version ' + tc.build : '') + (tc.ver ? ' · ' + esc(tc.ver) : '') + (tc.err ? '<br>⚠️ Dernière erreur : ' + esc(tc.err) + ' (' + stfAgo(tc.errAt) + ')' : '') + '</div>';
          x += '<div style="display:flex;flex-wrap:wrap;gap:4px;">' + STF_QUICK.map(function (q, qi) { return '<button class="btn-secondary" style="padding:4px 8px;font-size:11.5px;" data-action="stf-quick" data-value="' + qi + '">' + q[0] + '</button>'; }).join("") + '</div>';
          x += '<textarea id="stf-aide-text" class="input" rows="2" placeholder="Votre réponse…" style="width:100%;box-sizing:border-box;"></textarea><button class="btn-primary" data-action="stf-aide-send" data-value="' + esc(c.id) + '"><i class="fa-solid fa-paper-plane"></i> Répondre</button>';
        }
        h += stfCard(x);
      });
    }
  }
  h += '<button class="btn-secondary" style="margin-top:10px;width:100%;" data-action="stf-reload"><i class="fa-solid fa-rotate"></i> Actualiser</button>';
  return h + '</div></div>';
};
// ================= ESPACE COMMERCIAL (10/12/2026) =================
function comS() { if (!state.com) state.com = { step: 1, qty: 1, ship: "standard", recv: "siege", pay: "link", key: "" }; return state.com; }
function comPid(x) { x = String(x || "").trim(); var m = x.match(/\/p\/([^?#\s]+)/) || x.match(/[?&]product=([^&#\s]+)/); return m ? decodeURIComponent(m[1]) : (/^[\w-]{6,}$/.test(x) ? x : ""); }
function comLoadProduct(pid) {
  var c = comS(); c.pid = pid; c.prod = (state.products || []).find(function (p) { return p.id === pid; }) || null; c.key = ""; c.err = "";
  if (c.prod) { render(); return; }
  c.loading = true; render();
  sb.from("app_data").select("data").eq("collection", "products").eq("id", pid).maybeSingle().then(function (r) { c.loading = false; c.prod = r && r.data ? r.data.data : null; if (!c.prod) c.err = "Article introuvable : vérifiez le lien."; render(); }, function () { c.loading = false; c.err = "Pas de connexion."; render(); });
}
function comCalc() {
  var c = comS(), p = c.prod; if (!p) return null;
  var imp = snsIsImport(p), vs = imp ? snsImpVariants(p) : [{ c: (p.colors || [])[0] || "", s: (p.sizes || [])[0] || "" }];
  var v = vs.find(function (x) { return snsImpKey(x) === c.key; }) || (vs.length === 1 ? vs[0] : null);
  var qty = Math.max(1, Number(c.qty) || 1), ship = imp ? c.ship : "standard";
  var seaOk = imp && p.sea && Number(p.sea.price) > 0, seaMin = seaOk ? Number(p.sea.minQty) || 1 : 0;
  if (ship === "express" && !(Number(p.expressPrice) > 0)) ship = c.ship = "standard";
  if (ship === "sea" && (!seaOk || qty < seaMin)) ship = "standard";
  var unit = v ? getTieredPrice(p, qty, v.c || null, imp ? ship : undefined) : 0;
  var tr = imp && snsImpHasSplit(p) ? Math.min(unit, snsImpShip(p, ship)) : 0;
  var fee = 0, feeAuto = 0, siegeOk = p.sellerId === "sounsouni-officiel";
  if (c.recv === "siege" && !siegeOk) c.recv = "relais";
  if (c.recv === "relais") { var shop = (relaisShopsList() || []).find(function (x) { return x.id === c.relaisId; }); feeAuto = shop ? getDeliveryFee("Bamako", shop.commune || shop.relaisCommune || "", "relais") : 0; }
  else if (c.recv === "dom") feeAuto = c.commune && c.quartier ? getQuartierDeliveryFee(c.commune, c.quartier) : 0;
  fee = c.recv === "siege" ? 0 : (c.feeEdited ? Math.max(0, Number(c.fee) || 0) : feeAuto);
  return { p: p, imp: imp, vs: vs, v: v, qty: qty, ship: ship, unit: unit, tr: tr, seaOk: seaOk, seaMin: seaMin, fee: fee, feeAuto: feeAuto, siegeOk: siegeOk, sub: unit * qty, total: unit * qty + fee };
}
function stfComNewHtml() {
  var c = comS(), K = comCalc(), M = function (v) { return money(v); }, h = "";
  if (c.done) {
    var d = c.done;
    return stfCard('<div style="font-size:15px;font-weight:800;color:#1a7f37;">✅ Commande ' + esc(d.ref) + ' créée</div><div style="font-size:13px;">' + (d.pay === "link" ? "Envoyez maintenant au client son lien de paiement :" : "Le paiement attend la validation de la caisse. Envoyez au client son récapitulatif :") + '</div><textarea class="input" rows="7" style="width:100%;box-sizing:border-box;font-size:12.5px;" readonly>' + esc(d.msg) + '</textarea><button class="btn-primary" data-action="stf-com-wa">📲 Envoyer au client sur WhatsApp</button><button class="btn-secondary" data-action="stf-com-reset">➕ Nouvelle commande</button>');
  }
  var inp = function (id, val, ph, type) { return '<input id="' + id + '" class="input" ' + (type ? 'type="' + type + '" inputmode="' + (type === "tel" ? "tel" : "numeric") + '"' : '') + ' value="' + esc(val || "") + '" placeholder="' + esc(ph) + '" style="width:100%;box-sizing:border-box;" data-change="stf-com-f" data-f="' + id + '">'; };
  var x = '<div style="font-size:12px;color:var(--text-dim);">Nom du client</div>' + inp("cname", c.cname, "Ex. : Aminata Koné") + '<div style="font-size:12px;color:var(--text-dim);">Téléphone WhatsApp du client</div>' + inp("cphone", c.cphone, "+223 …", "tel");
  x += '<div style="font-size:12px;color:var(--text-dim);">Lien de l\'article (reçu sur WhatsApp)</div><div style="display:flex;gap:6px;"><input id="com-link" class="input" value="' + esc(c.link || "") + '" placeholder="sounsouni.pro/p/…" style="flex:1;min-width:0;box-sizing:border-box;"><button class="btn-secondary" style="width:auto;flex:0 0 auto;padding:8px 12px;" data-action="stf-com-find">OK</button></div>';
  if (c.loading) x += '<div style="font-size:12.5px;">Recherche de l\'article…</div>';
  if (c.err) x += '<div style="font-size:12.5px;color:#b42318;">' + esc(c.err) + '</div>';
  h += stfCard(x);
  if (!K) return h;
  var p = K.p, img = (p.images || [])[0];
  var y = '<div style="display:flex;gap:10px;align-items:center;">' + (img ? '<img src="' + esc(img) + '" style="width:54px;height:54px;object-fit:cover;border-radius:8px;flex:0 0 auto;">' : '') + '<b style="font-size:13.5px;">' + esc(p.name) + '</b></div>';
  if (K.vs.length > 1) {
    y += '<div style="font-size:12px;color:var(--text-dim);">Choix du client</div><div style="display:flex;flex-wrap:wrap;gap:5px;">' + K.vs.slice(0, 40).map(function (v) { var k = snsImpKey(v), on = c.key === k; var info = p.choiceInfo && p.choiceInfo[v.c] ? ' title="' + esc(p.choiceInfo[v.c]) + '"' : ''; return '<button' + info + ' class="' + (on ? 'btn-primary' : 'btn-secondary') + '" style="width:auto;padding:6px 10px;font-size:12px;" data-action="stf-com-key" data-value="' + esc(k) + '">' + esc(snsImpLabel(v)) + '</button>'; }).join("") + '</div>';
    if (K.v && p.choiceInfo && p.choiceInfo[K.v.c]) y += '<div style="font-size:12px;background:rgba(127,127,127,.15);border-radius:8px;padding:6px 8px;">ℹ️ ' + esc(p.choiceInfo[K.v.c]) + '</div>';
  }
  y += '<div style="display:flex;justify-content:space-between;align-items:center;"><span>Quantité</span><div style="display:flex;align-items:center;gap:6px;"><button class="btn-secondary" style="width:auto;padding:4px 12px;" data-action="stf-com-q" data-value="-1">−</button><b style="min-width:26px;text-align:center;">' + K.qty + '</b><button class="btn-secondary" style="width:auto;padding:4px 12px;" data-action="stf-com-q" data-value="1">+</button></div></div>';
  h += stfCard(y);
  if (K.imp) {
    var op = function (k, ic, lab, extra, ok) { var on = K.ship === k; return '<button class="' + (on ? 'btn-primary' : 'btn-secondary') + '" style="text-align:left;padding:8px 10px;' + (ok ? '' : 'opacity:.5;') + '" data-action="stf-com-ship" data-value="' + k + '"' + (ok ? '' : ' disabled') + '><b>' + ic + ' ' + lab + '</b> · ' + esc(snsImpDelay(p, k)) + '<br><span style="font-size:11.5px;">' + extra + '</span></button>'; };
    var z = '<b>Transport jusqu\'à Bamako</b>';
    z += op("express", "✈️", "Express", Number(p.expressPrice) > 0 ? "Prix par pièce : " + M(getTieredPrice(p, K.qty, K.v ? K.v.c || null : null, "express")) : "Pas disponible pour cet article", Number(p.expressPrice) > 0);
    z += op("standard", "✈️", "Standard", "Prix par pièce : " + M(getTieredPrice(p, K.qty, K.v ? K.v.c || null : null, "standard")), true);
    if (K.seaOk) z += op("sea", "🚢", "Bateau", "Prix par pièce : " + M(Number(p.sea.price)) + " · <b>Minimum : " + K.seaMin + " pièces</b>" + (K.qty < K.seaMin ? "<br>⚠️ Bateau possible à partir de " + K.seaMin + " pièces. Le client en veut " + K.qty + " : choisir Express ou Standard, ou augmenter la quantité." : ""), K.qty >= K.seaMin);
    h += stfCard(z);
  }
  var rb = function (k, lab) { return '<button class="' + (c.recv === k ? 'btn-primary' : 'btn-secondary') + '" style="text-align:left;padding:8px 10px;" data-action="stf-com-recv" data-value="' + k + '">' + lab + '</button>'; };
  var r = '<b>Réception à Bamako</b>' + (K.siegeOk ? rb("siege", "📍 Retrait au siège (Bougouba) · <b>Gratuit</b>") : '') + rb("relais", "🏪 Point de retrait") + rb("dom", "🛵 Livraison à domicile");
  if (c.recv === "relais") r += '<select class="input" data-change="stf-com-f" data-f="relaisId" style="width:100%;box-sizing:border-box;"><option value="">Choisir le point de retrait…</option>' + (relaisShopsList() || []).map(function (sh) { return '<option value="' + esc(sh.id) + '"' + (c.relaisId === sh.id ? ' selected' : '') + '>' + esc(sh.shopName || sh.name) + (sh.quartier ? ' — ' + esc(sh.quartier) : '') + '</option>'; }).join("") + '</select>';
  if (c.recv === "dom") {
    var cs = Object.keys(getQuartiersData() || {});
    r += '<select class="input" data-change="stf-com-f" data-f="commune" style="width:100%;box-sizing:border-box;"><option value="">Commune…</option>' + cs.map(function (k) { return '<option' + (c.commune === k ? ' selected' : '') + '>' + esc(k) + '</option>'; }).join("") + '</select>';
    if (c.commune) r += '<select class="input" data-change="stf-com-f" data-f="quartier" style="width:100%;box-sizing:border-box;"><option value="">Quartier…</option>' + (resolveQuartierListForCommune(c.commune, false) || []).map(function (q) { var n = typeof q === "string" ? q : q.name; return '<option' + (c.quartier === n ? ' selected' : '') + '>' + esc(n) + '</option>'; }).join("") + '</select>';
    r += inp("repere", c.repere, "Adresse / point de repère");
  }
  if (c.recv !== "siege") r += '<div style="font-size:12px;color:var(--text-dim);">Prix de la livraison (tarif de la zone : ' + M(K.feeAuto) + ')</div>' + inp("fee", c.feeEdited ? c.fee : K.feeAuto, "FCFA", "number") + (c.feeEdited && Number(c.fee) !== K.feeAuto ? '<div style="font-size:11.5px;color:#ef6c00;">✎ Tarif modifié par l\'agent : ce sera noté sur la commande.</div>' : '');
  h += stfCard(r);
  var ok = K.v && c.cname && c.cphone && (c.recv === "siege" || (c.recv === "relais" && c.relaisId) || (c.recv === "dom" && c.commune && c.quartier));
  var art = K.unit - K.tr;
  var t = '<b>Récapitulatif</b>' + (K.v ? '<div style="display:flex;justify-content:space-between;font-size:13px;"><span>Article ' + esc(snsImpLabel(K.v)) + ' × ' + K.qty + '</span><b>' + M(art * K.qty) + '</b></div>' : '') + (K.imp && K.tr ? '<div style="display:flex;justify-content:space-between;font-size:13px;"><span>Transport ' + ({ express: "Express", sea: "Bateau" }[K.ship] || "Standard") + '</span><b>' + M(K.tr * K.qty) + '</b></div>' : '') + '<div style="display:flex;justify-content:space-between;font-size:13px;"><span>' + (c.recv === "siege" ? "Retrait au siège" : c.recv === "relais" ? "Point de retrait" : "Livraison " + esc(c.quartier || "")) + '</span><b>' + (K.fee ? M(K.fee) : "Gratuit") + '</b></div><div style="display:flex;justify-content:space-between;font-size:15px;border-top:1px solid var(--border-color);padding-top:6px;"><b>Total à payer</b><b style="color:var(--accent);">' + M(K.total) + '</b></div>' + (K.imp ? '<div style="font-size:12px;color:var(--text-dim);">⏱ Arrivée à Bamako : ' + esc(snsImpDelay(p, K.ship)) + (c.recv === "dom" ? ", puis livraison" : "") + '</div>' : '');
  h += stfCard(t);
  var cfg = window._snsWaCfg || {};
  var pb = function (k, lab, sub) { return '<button class="' + (c.pay === k ? 'btn-primary' : 'btn-secondary') + '" style="text-align:left;padding:8px 10px;" data-action="stf-com-pay" data-value="' + k + '"><b>' + lab + '</b><br><span style="font-size:11.5px;">' + sub + '</span></button>'; };
  var pay = '<b>Paiement</b>' + pb("link", "🔗 Lien de paiement", "Le client paie lui-même (Orange / Moov). Confirmé tout seul.") + pb("om", "🟠 Orange Money direct", "Au numéro de Sounsouni : " + esc(cfg.omNumber || "(à régler dans l'administration)")) + pb("banque", "🏦 Virement / versement bancaire", "Photo du bordereau + référence");
  if (c.pay !== "link") pay += '<div style="font-size:12px;color:var(--text-dim);">' + (c.pay === "om" ? "N° de la transaction Orange Money" : "Référence du virement") + '</div>' + inp("ref", c.ref, c.pay === "om" ? "Ex. : PP261210.1834.C12345" : "Référence") + '<label class="btn-secondary" style="display:block;text-align:center;cursor:pointer;">📷 ' + (c.file ? "Capture ajoutée ✓ (changer)" : (c.pay === "om" ? "Ajouter la capture du SMS" : "Ajouter la photo du bordereau")) + '<input type="file" accept="image/*,application/pdf" data-com-file="1" style="display:none"></label>';
  h += stfCard(pay);
  h += '<button class="btn-primary" data-action="stf-com-create"' + (ok && !c.busy ? '' : ' disabled') + '>' + (c.busy ? "Création…" : c.pay === "link" ? "Créer la commande et le lien de paiement" : "Envoyer à la caisse pour validation") + '</button>';
  if (!ok) h += '<div style="font-size:11.5px;color:var(--text-dim);text-align:center;">Remplissez le nom, le téléphone, le choix et la réception.</div>';
  return h;
}
function stfComListHtml() {
  var L = stfLoad("com", { op: "com_list" });
  if (!L) return '<div class="card-row">Chargement…</div>';
  if (!L.length) return stfCard('<div style="font-size:13px;">Aucune commande pour le moment.</div>');
  return L.map(function (o) {
    var tag = o.paid ? ['#2e7d32', '✅ Payée'] : o.cash === "rejected" ? ['#b42318', '❌ Paiement refusé'] : o.agentPay === "link" ? ['#1565c0', '🔗 Lien envoyé'] : ['#ef6c00', '⏳ Paiement à valider'];
    if (o.status === "Annulée") tag = ['#555', 'Annulée'];
    return stfCard('<div style="display:flex;justify-content:space-between;gap:6px;align-items:center;"><b>' + esc(o.client) + '</b><span style="background:' + tag[0] + ';color:#fff;border-radius:8px;padding:1px 7px;font-size:11px;font-weight:700;">' + tag[1] + '</span></div><div style="font-size:12px;color:var(--text-dim);">' + esc(o.ref) + ' · ' + esc(o.item) + ' · ' + money(o.total) + ' · ' + stfAgo(o.at) + (o.note ? '<br>Motif : ' + esc(o.note) : '') + '</div>' + (o.token ? '<button class="btn-secondary" style="padding:6px;font-size:12px;" data-action="stf-com-resend" data-value="' + esc(o.id) + '.' + esc(o.token) + '|' + esc(o.phone) + '|' + esc(o.client) + '">📲 Renvoyer le lien au client</button>' : ''));
  }).join("");
}
function comCreate() {
  var c = comS(), K = comCalc(); if (!K || !K.v) return;
  var shop = c.recv === "relais" ? (relaisShopsList() || []).find(function (x) { return x.id === c.relaisId; }) : null;
  var p = K.p, oid = uid();
  var order = { id: oid, buyerId: "", buyerName: c.cname, country: "Mali", city: "Bamako", items: [{ productId: p.id, name: p.name, price: K.unit, qty: K.qty, color: K.v.c || null, size: K.v.s || null, impShip: K.imp && K.ship !== "standard" ? K.ship : null, sellerId: p.sellerId, sellerPhone: p.sellerPhone, sellerName: p.sellerName || p.shopName, refused: false }],
    subtotal: K.sub, deliveryFee: K.fee, total: K.total, payment: c.pay === "link" ? "ligdicash" : "siege_banque", status: "Nouvelle", statusHistory: [{ status: "Nouvelle", at: Date.now(), note: null }], createdAt: Date.now(),
    deliveryMode: c.recv === "siege" ? "siege" : c.recv === "relais" ? "relais" : "express", relaisShopId: shop ? shop.id : null, relaisShopName: shop ? (shop.shopName || shop.name) : null,
    zone: c.recv === "siege" ? "Siège Sounsouni — Bougouba" : c.recv === "relais" ? (shop ? (shop.quartier || shop.shopName || "") : "") : (c.quartier + ", " + c.commune), quartier: c.recv === "siege" ? "Bougouba" : c.recv === "dom" ? c.quartier : (shop && shop.quartier) || "", vendorStatuses: {} };
  order.vendorStatuses[p.sellerId] = "Nouvelle";
  c.busy = true; render();
  orderWriteRequest(order, { agentOrder: true, clientName: c.cname, clientPhone: c.cphone, agentPay: c.pay, payRef: c.ref || "", feeByAgent: !!(c.feeEdited && Number(c.fee) !== K.feeAuto), agentRepere: c.recv === "dom" ? c.repere || "" : "" }).then(function (res) {
    if (!res || !res.success) { c.busy = false; showToast("Échec : " + ((res && res.error) || "erreur")); render(); return; }
    var link = "https://sounsouni.pro/?cmd=" + oid + "." + res.payToken, ref = "SN-" + oid.slice(-5).toUpperCase(), total = res.newTotal || K.total;
    var msg = "Bonjour " + c.cname + " 👋\nVotre commande Sounsouni " + ref + " :\n• " + p.name + " — " + snsImpLabel(K.v) + " × " + K.qty + "\n" + (K.imp ? "• Transport : " + ({ express: "avion express", sea: "bateau" }[K.ship] || "avion standard") + " (" + snsImpDelay(p, K.ship) + ")\n" : "") + "• " + (c.recv === "siege" ? "Retrait au siège (Bougouba) : gratuit" : c.recv === "relais" ? "Point de retrait : " + (shop ? shop.shopName || shop.name : "") + " : " + money(K.fee) : "Livraison " + c.quartier + " : " + money(K.fee)) + "\n*Total : " + money(total) + "*\n\n" + (c.pay === "link" ? "👉 Payez ici (Orange Money / Moov Money), sans créer de compte :\n" : "Votre paiement est en cours de vérification. Suivez votre commande ici :\n") + link;
    var after = function () { c.busy = false; c.done = { ref: ref, msg: msg, pay: c.pay, phone: c.cphone }; delete STF.com; render(); };
    if (c.pay !== "link" && c.file) {
      fetch("https://oyavnyflqnvqiysgvefl.supabase.co/functions/v1/caisse-paiement", { method: "POST", headers: { "Content-Type": "application/json", "X-Session-Token": state.sessionToken || "" }, body: JSON.stringify({ op: "submit_receipt", orderId: oid, data: c.file }) }).then(function (r) { return r.json(); }).then(function (j) { if (!j || !j.success) showToast("Commande créée, mais la capture n'est pas partie : renvoyez-la."); after(); }, after);
    } else after();
  });
}
function stfAdminHtml() {
  var L = stfLoad("admList", { op: "adm_list" }), R = stfLoad("admRep", { op: "adm_report" }, function (j) { return j; });
  var h = stfCard('<div style="font-weight:800;">👥 Mes agents</div><div style="font-size:12px;color:var(--text-dim);">L\'agent crée d\'abord un compte normal dans l\'application, puis vous l\'ajoutez ici avec son numéro. Il ne voit que son espace : jamais les versements, les marges, les fournisseurs ni les réglages.</div>'
    + (L === null ? '<div>Chargement…</div>' : (L.length ? L.map(function (a) { return '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;border-top:1px solid var(--border-color);padding-top:6px;"><div><b>' + esc(a.name) + '</b><div style="font-size:12px;color:var(--text-dim);">' + ({ compta: "Comptable", info: "Informaticien", colis: "Gestionnaire colis", commercial: "Commercial" }[a.role] || a.role) + ' · ' + esc(a.phone || "") + '</div></div><button class="btn-secondary" style="color:#b42318;flex:0 0 auto;" data-action="stf-adm-remove" data-value="' + esc(a.accountId) + '">Retirer</button></div>'; }).join("") : '<div style="font-size:12.5px;">Aucun agent pour le moment.</div>'))
    + '<input id="stf-adm-phone" class="input" type="tel" placeholder="Numéro de téléphone de l\'agent" style="width:100%;box-sizing:border-box;"><select id="stf-adm-role" class="input" style="width:100%;box-sizing:border-box;"><option value="compta">Comptable</option><option value="info">Informaticien</option><option value="colis">Gestionnaire colis</option><option value="commercial">Commercial (commandes WhatsApp)</option></select><button class="btn-primary" data-action="stf-adm-add"><i class="fa-solid fa-user-plus"></i> Ajouter l\'agent</button>');
  var WA = window._snsWaCfg; if (!WA && !window._snsWaLoading) { window._snsWaLoading = true; snsWaCfg().then(function () { window._snsWaLoading = false; render(); }); }
  if (WA) h += stfCard('<b>📲 Commandes par WhatsApp</b><div style="font-size:12px;color:var(--text-dim);">Numéro des agents commerciaux (bouton « Discuter avec un agent… » des fiches)</div><input id="wa-phone" class="input" type="tel" value="' + esc(WA.phone || "") + '" style="width:100%;box-sizing:border-box;"><div style="font-size:12px;color:var(--text-dim);">Numéro Orange Money de Sounsouni (affiché aux agents et aux clients)</div><input id="wa-om" class="input" type="tel" value="' + esc(WA.omNumber || "") + '" placeholder="+223 …" style="width:100%;box-sizing:border-box;"><label style="display:flex;gap:8px;align-items:center;font-size:13px;"><input id="wa-on" type="checkbox"' + (WA.on !== false ? ' checked' : '') + '> Bouton WhatsApp actif sur les fiches</label><button class="btn-primary" data-action="stf-adm-wa-save">Enregistrer</button><div style="font-size:11.5px;color:var(--text-dim);">Les virements utilisent le compte bancaire réglé dans « Caisse ».</div>');
  var CJ = stfLoad("admCpt", { op: "adm_cpt_list" }, function (j) { return j; });
  if (CJ && CJ.success) {
    var cx = '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;"><b>🧾 Comptable : modifications et suppressions</b></div>';
    cx += '<label style="display:flex;align-items:center;gap:8px;font-size:13px;"><input type="checkbox" data-change="stf-adm-cpt-auto"' + (CJ.auto ? ' checked' : '') + '> Mode automatique (le comptable modifie sans attendre ; tout reste au journal)</label>';
    var who = function (r) { return r.before ? esc(r.before.label) + ' — ' + money(r.before.amount) : ''; };
    if ((CJ.pending || []).length) CJ.pending.forEach(function (r) { cx += '<div style="border-top:1px solid var(--border-color);padding-top:6px;font-size:13px;"><b>' + esc(r.kind) + '</b> demandée par ' + esc(r.name) + ' · ' + stfAgo(r.at) + '<br>' + who(r) + (r.after ? '<br>➡️ ' + esc(r.after.label) + ' — ' + money(r.after.amount) : '') + (r.why ? '<br><i>« ' + esc(r.why) + ' »</i>' : '') + '<div style="display:flex;gap:6px;margin-top:5px;"><button class="btn-primary" style="flex:1;padding:6px;font-size:12.5px;" data-action="stf-adm-cpt-ok" data-value="' + esc(r.id) + '">✅ Approuver</button><button class="btn-secondary" style="flex:1;padding:6px;font-size:12.5px;color:#b42318;" data-action="stf-adm-cpt-no" data-value="' + esc(r.id) + '">❌ Refuser</button></div></div>'; });
    else cx += '<div style="font-size:12.5px;color:var(--text-dim);">Aucune demande en attente.</div>';
    var jr = (CJ.journal || []).slice(0, state.admCptMore ? 150 : 8);
    cx += '<div style="font-weight:700;font-size:13px;margin-top:6px;">📒 Journal de tout ce que fait le comptable</div>';
    cx += jr.length ? jr.map(function (r) { return '<div style="display:flex;justify-content:space-between;gap:6px;font-size:12px;border-top:1px dashed var(--border-color);padding-top:4px;"><div style="min-width:0;"><b>' + esc(r.kind) + '</b> · ' + (r.before ? esc(r.before.label) + ' ' + money(r.before.amount) : '') + (r.after ? ' ➡️ ' + esc(r.after.label) + ' ' + money(r.after.amount) : '') + (r.why ? ' · « ' + esc(r.why) + ' »' : '') + '<br><span style="color:var(--text-dim);">' + new Date(r.at).toLocaleString("fr-FR") + ' · ' + esc(r.by) + '</span></div><span style="flex:0 0 auto;font-weight:700;color:' + (/refus/.test(r.status) ? '#b42318' : /attente/.test(r.status) ? '#ef6c00' : '#1a7f37') + ';">' + esc(r.status) + '</span></div>'; }).join("") : '<div style="font-size:12.5px;color:var(--text-dim);">Rien pour le moment.</div>';
    if ((CJ.journal || []).length > jr.length) cx += '<button class="btn-secondary" style="padding:6px;font-size:12.5px;" data-action="stf-adm-cpt-more">Voir tout le journal</button>';
    h += stfCard(cx, (CJ.pending || []).length ? 'border-left:3px solid #ef6c00;' : '');
  }
  var FW = stfLoad("admCp", { op: "adm_cp_list" });
  if (FW && FW.length) h += stfCard('<div style="font-weight:800;">↗ Problèmes transmis par la gestionnaire colis (' + FW.length + ')</div>' + FW.map(function (p) { return '<div style="border-top:1px solid var(--border-color);padding-top:6px;font-size:13px;"><b>' + esc(p.cat) + '</b> · ' + esc(p.name || "") + ' · ' + esc(p.phone || "") + (p.order ? '<br><span style="color:var(--text-dim);font-size:12px;">Commande ' + esc(p.order.ref) + ' · ' + (p.order.paid ? 'payée' : 'non payée') + '</span>' : '') + (p.fwdNote ? '<br>📝 ' + esc(p.fwdNote) : '') + '<br>« ' + esc(((p.messages || [])[0] || {}).text || "") + ' »<div><button class="btn-secondary" style="margin-top:4px;padding:5px 9px;font-size:12px;" data-action="stf-adm-cp-done" data-value="' + esc(p.id) + '">✅ Réglé</button></div></div>'; }).join(""), 'border-left:3px solid #6a1b9a;');
  h += stfCard('<div style="font-weight:800;">📋 Travail du jour</div>' + (!R ? '<div>Chargement…</div>' : (R.today && R.today.length ? R.today.map(function (p) { return '<div style="font-size:13px;">' + esc(p.name) + ' (' + ({ compta: "Comptable", info: "Informaticien", colis: "Gestionnaire colis", commercial: "Commercial" }[p.role] || p.role) + ') : <b>' + p.n + '</b> vérifications' + (p.flagged ? ' · ⚠️ ' + p.flagged + ' signalement(s)' : '') + '</div>'; }).join("") : '<div style="font-size:12.5px;color:var(--text-dim);">Rien aujourd\'hui pour le moment.</div>')));
  if (R && R.alerts && R.alerts.length) h += stfCard('<div style="font-weight:800;">⚠️ Signalements (7 jours)</div>' + R.alerts.map(function (a) { return '<div style="border-top:1px solid var(--border-color);padding-top:5px;font-size:12.5px;"><b>' + esc(a.kind === "probleme" ? "Problème appli" : a.kind === "article" ? "Article " + a.ref : "Paiement " + a.ref) + '</b> · ' + esc(a.name) + ' · ' + stfAgo(a.at) + (a.note ? '<div style="overflow-wrap:anywhere;">' + esc(a.note) + '</div>' : '') + '</div>'; }).join(""));
  h += '<button class="btn-secondary" style="width:100%;" data-action="stf-adm-reload"><i class="fa-solid fa-rotate"></i> Actualiser</button>';
  return h;
}
// ---------- Admin › Boutiques Chine (06/12/2026) ----------
function cnAdminHtml() {
  var tab = state.cnTab || "alert";
  if (state.cnOpen) {
    var D = stfLoad("cn_" + state.cnOpen, { op: "adm_cn_get", id: state.cnOpen }, function (j) { return j; });
    var h = '<button class="link-btn" data-action="stf-cn-back" style="margin-bottom:8px;"><i class="fa-solid fa-arrow-left"></i> Toutes les conversations</button>';
    if (!D) return h + stfCard('<div>Chargement…</div>');
    if (!D.success) return h + stfCard('<div>Conversation introuvable.</div>');
    var c = D.conv, p = D.product;
    h += stfCard('<div style="display:flex;gap:10px;align-items:center;">' + (p && p.image ? '<img src="' + esc(p.image) + '" alt="" style="width:52px;height:52px;border-radius:10px;object-fit:cover;flex:0 0 52px;">' : '') + '<div style="min-width:0;"><div style="font-weight:800;">' + esc(D.shop) + '</div><div style="font-size:12px;color:var(--text-dim);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(p ? p.name : "") + '</div></div></div>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;border-top:1px solid var(--border-color);padding-top:8px;"><div style="font-size:13px;font-weight:700;">🤖 Robot ' + (c.aiOff ? '<span style="color:#b42318;">désactivé</span>' : '<span style="color:#1a7f37;">activé</span>') + (c.closed ? ' · <span style="color:var(--text-dim);font-weight:600;">client ignoré (insultes)</span>' : '') + '</div>' +
      '<button class="' + (c.aiOff ? 'btn-primary' : 'btn-secondary') + '" style="padding:7px 12px;font-size:12.5px;" data-action="stf-cn-bot" data-value="' + esc(c.id) + '|' + (c.aiOff ? 1 : 0) + '">' + (c.aiOff ? 'Activer' : 'Désactiver') + '</button></div>');
    if (c.alert) h += stfCard('<div style="font-size:13px;"><b>⚠️ Alerte du robot :</b> ' + esc(c.alert) + '</div><button class="btn-secondary" style="font-size:12px;" data-action="stf-cn-clear" data-value="' + esc(c.id) + '">✓ Problème réglé</button>', 'border-left:3px solid #ef6c00;');
    var m = '<div style="display:flex;flex-direction:column;gap:6px;">';
    D.messages.forEach(function (x) {
      m += '<div style="align-self:' + (x.me ? 'flex-end' : 'flex-start') + ';max-width:85%;background:' + (x.me ? 'var(--accent,#1b5e20)' : '#eef1f4') + ';color:' + (x.me ? '#fff' : '#1a1a2e') + ';border-radius:12px;padding:7px 10px;font-size:13px;">' +
        '<div style="font-size:10.5px;opacity:.8;margin-bottom:2px;">' + (x.me ? (x.bot ? '🤖 Robot' : '✍️ Vous') : '👤 ' + esc(x.name || "Client")) + ' · ' + stfAgo(x.at) + '</div>' + (x.voice ? '🎤 Message vocal' : esc(x.text)) + (x.tr ? '<div style="border-top:1px dashed rgba(255,255,255,.5);margin-top:4px;padding-top:4px;font-size:12px;">🌐 ' + esc(x.tr) + '</div>' : '') + '</div>';
    });
    h += stfCard(m + '</div>');
    h += stfCard((c.aiOff ? '' : '<div style="font-size:12px;color:#b42318;">Désactivez d\'abord le robot pour répondre vous-même.</div>') + '<textarea id="stf-cn-text" class="input" rows="3" placeholder="Répondre au nom de ' + esc(D.shop) + ' (en anglais de préférence)…" style="width:100%;box-sizing:border-box;"' + (c.aiOff ? '' : ' disabled') + '></textarea><button class="btn-primary" data-action="stf-cn-send" data-value="' + esc(c.id) + '"' + (c.aiOff ? '' : ' disabled') + '><i class="fa-solid fa-paper-plane"></i> Envoyer</button>');
    return h;
  }
  var L = stfLoad("cnList", { op: "adm_cn_list" }, function (j) { return j; });
  var h2 = stfCard('<div style="font-weight:800;">🇨🇳 Boutiques Chine</div><div style="font-size:12px;color:var(--text-dim);">Les robots répondent seuls aux clients. Vous êtes prévenu seulement en cas d\'alerte.</div>');
  if (!L) return h2 + stfCard('<div>Chargement…</div>');
  h2 += stfCard('<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;"><div style="font-size:13px;font-weight:700;">🤖 Tous les robots : ' + (L.botOff ? '<span style="color:#b42318;">arrêtés</span>' : '<span style="color:#1a7f37;">en marche</span>') + '</div><button class="' + (L.botOff ? 'btn-primary' : 'btn-secondary') + '" style="padding:7px 12px;font-size:12.5px;" data-action="stf-cn-global" data-value="' + (L.botOff ? 1 : 0) + '">' + (L.botOff ? 'Tout activer' : 'Tout arrêter') + '</button></div>');
  var items = L.items || [], al = items.filter(function (i) { return i.alert; });
  h2 += '<div style="display:flex;gap:6px;margin:8px 0;"><button class="' + (tab === "alert" ? 'btn-primary' : 'btn-secondary') + '" style="flex:1;" data-action="stf-cn-tab" data-value="alert">⚠️ Alertes (' + al.length + ')</button><button class="' + (tab === "all" ? 'btn-primary' : 'btn-secondary') + '" style="flex:1;" data-action="stf-cn-tab" data-value="all">Toutes (' + items.length + ')</button></div>';
  var show = tab === "alert" ? al : items;
  if (!show.length) h2 += stfCard('<div style="font-size:13px;">' + (tab === "alert" ? 'Aucune alerte. 👍' : 'Aucune conversation.') + '</div>');
  show.forEach(function (i) {
    h2 += '<div class="card-row" style="flex-direction:column;align-items:stretch;gap:3px;cursor:pointer;' + (i.alert ? 'border-left:3px solid #ef6c00;' : '') + '" data-action="stf-cn-open" data-value="' + esc(i.id) + '">' +
      '<div style="display:flex;justify-content:space-between;gap:8px;"><b style="font-size:13.5px;">' + esc(i.shop) + ' · ' + esc(i.buyer) + '</b><span style="font-size:11px;color:var(--text-dim);white-space:nowrap;">' + stfAgo(i.at) + '</span></div>' +
      (i.alert ? '<div style="font-size:12px;color:#c2410c;font-weight:700;">⚠️ ' + esc(i.alert) + '</div>' : '') +
      '<div style="font-size:12px;color:var(--text-dim);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + (i.lastShop ? (i.lastBot ? '🤖 ' : '✍️ ') : '👤 ') + esc(i.last) + '</div>' +
      ((i.aiOff || i.closed) ? '<div style="font-size:11px;color:var(--text-dim);">' + (i.aiOff ? '🤖 Robot désactivé' : '') + (i.closed ? ' · client ignoré' : '') + '</div>' : '') + '</div>';
  });
  h2 += '<button class="btn-secondary" style="width:100%;margin-top:8px;" data-action="stf-cn-reload"><i class="fa-solid fa-rotate"></i> Actualiser</button>';
  return h2;
}
function cnAction(action, value) {
  var reloadOne = function (id) { delete STF["cn_" + id]; delete STF.cnList; render(); };
  if (action === "stf-cn-tab") { state.cnTab = value; render(); return; }
  if (action === "stf-cn-open") { state.cnOpen = value; delete STF["cn_" + value]; render(); window.scrollTo(0, 0); return; }
  if (action === "stf-cn-back") { state.cnOpen = null; delete STF.cnList; render(); return; }
  if (action === "stf-cn-reload") { delete STF.cnList; render(); return; }
  if (action === "stf-cn-global") { var on = value === "1"; if (!on && !confirm("Arrêter TOUS les robots ? Plus aucun client ne recevra de réponse automatique.")) return; stfCall({ op: "adm_cn_global", on: on }).then(function () { showToast(on ? "🤖 Robots activés" : "Robots arrêtés"); delete STF.cnList; render(); }); return; }
  if (action === "stf-cn-bot") { var pb = String(value).split("|"); stfCall({ op: "adm_cn_bot", id: pb[0], on: pb[1] === "1" }).then(function () { showToast(pb[1] === "1" ? "🤖 Robot activé : il reprend la conversation" : "Robot désactivé : vous pouvez répondre"); reloadOne(pb[0]); }); return; }
  if (action === "stf-cn-clear") { stfCall({ op: "adm_cn_clear", id: value }).then(function () { reloadOne(value); }); return; }
  if (action === "stf-cn-send") { var el = document.getElementById("stf-cn-text"), tx = el ? el.value.trim() : ""; if (!tx) return; stfCall({ op: "adm_cn_reply", id: value, text: tx }).then(function (j) { showToast(j && j.success ? "✅ Envoyé" : "Échec de l'envoi"); reloadOne(value); }); return; }
}

function stfAction(e, btn, action, value) {
  if (String(action).indexOf("stf-cn-") === 0) return cnAction(action, value);
  var drop = function (k) { delete STF[k]; render(); };
  if (action === "stf-exit") { state.view = "market"; render(); return; }
  if (action === "stf-tab") { state.staffTab = value; render(); return; }
  if (action === "stf-pb-reply") { var ec = document.getElementById("cp-t-" + value), tc2 = ec ? ec.value.trim() : ""; if (!tc2) { showToast("Écrivez la réponse"); return; } stfCall({ op: "cp_reply", id: value, text: tc2 }).then(function (j) { showToast(j && j.success ? "✅ Réponse envoyée au client" : "Échec"); delete STF.cp; render(); }); return; }
  if (action === "stf-pb-ok" || action === "stf-pb-fwd") { var nf = action === "stf-pb-fwd" ? prompt("Note pour Issa (ex. : client a payé, veut être remboursé) :") : ""; if (nf === null) return; stfCall({ op: "cp_state", id: value, state: action === "stf-pb-fwd" ? "fwd" : "ok", note: nf || "" }).then(function (j) { showToast(j && j.success ? (action === "stf-pb-fwd" ? "↗ Transmis à Issa" : "✅ Réglé") : "Échec"); delete STF.cp; render(); }); return; }
  if (action === "stf-cpt-per") { state.cptPer = value; state.cptMore = false; render(); return; }
  if (action === "stf-cpt-tr") { var tf = document.getElementById("cpt-tf").value, tt = document.getElementById("cpt-tt").value, ta = Number(document.getElementById("cpt-ta").value || 0); if (tf === tt || !(ta > 0)) { showToast("Choisissez deux comptes différents et un montant"); return; } stfCall({ op: "cpt_transfer_add", from: tf, to: tt, amount: ta }).then(function (j) { showToast(j && j.success ? "✅ Transfert enregistré" : "Échec"); Object.keys(STF).forEach(function (k) { if (k.indexOf("cpt_") === 0) delete STF[k]; }); render(); }); return; }
  if (action === "stf-cpt-more") { state.cptMore = true; render(); return; }
  if (action === "stf-cpt-add") { var la = (document.getElementById("cpt-lbl") || {}).value || "", am = Number((document.getElementById("cpt-amt") || {}).value || 0), ca = (document.getElementById("cpt-cat") || {}).value || "Dépenses", acx = (document.getElementById("cpt-acc") || {}).value || "Caisse espèces"; if (!la.trim() || !(am > 0)) { showToast("Écrivez la dépense et le montant"); return; } stfCall({ op: "cpt_exp_add", label: la.trim(), amount: am, cat: ca, acct: acx }).then(function (j) { showToast(j && j.success ? "✅ Dépense enregistrée" : "Échec"); Object.keys(STF).forEach(function (k) { if (k.indexOf("cpt_") === 0) delete STF[k]; }); render(); }); return; }
  if (action === "stf-cpt-edit") { var pe = String(value).split("|"); var nl = prompt("Nouveau libellé :", pe[1]); if (nl === null) return; var na = prompt("Nouveau montant (FCFA) :", pe[2]); if (na === null) return; var wy = prompt("Pourquoi cette modification ?") || ""; stfCall({ op: "cpt_exp_edit", id: pe[0], label: nl, amount: Number(na), cat: pe[3], why: wy }).then(function (j) { showToast(j && j.success ? (j.pending ? "⏳ Demande envoyée à la direction" : "✅ Modifiée") : (j && j.error === "already_pending" ? "Une demande est déjà en attente" : "Impossible")); Object.keys(STF).forEach(function (k) { if (k.indexOf("cpt_") === 0) delete STF[k]; }); render(); }); return; }
  if (action === "stf-cpt-del") { var wd = prompt("Pourquoi supprimer cette dépense ? (la direction doit valider)"); if (wd === null) return; stfCall({ op: "cpt_exp_del", id: value, why: wd }).then(function (j) { showToast(j && j.success ? (j.pending ? "⏳ Demande envoyée à la direction" : "Supprimée") : (j && j.error === "already_pending" ? "Une demande est déjà en attente" : "Impossible")); Object.keys(STF).forEach(function (k) { if (k.indexOf("cpt_") === 0) delete STF[k]; }); render(); }); return; }
  if (action === "stf-cpt-csv") { var Rc = STF["cpt_" + (state.cptPer || "month")]; if (!Rc || !Rc.sales) return; var q = function (v) { return '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"'; }; var rows = [["Type", "Date", "Référence", "Client / libellé", "Moyen / catégorie", "Statut", "Montant FCFA"]]; Rc.sales.forEach(function (x) { rows.push(["Entrée", new Date(x.at).toLocaleDateString("fr-FR"), x.ref, x.client, x.pay, x.status, x.amount]); }); (Rc.refunds || []).forEach(function (x) { rows.push(["Remboursement", new Date(x.at).toLocaleDateString("fr-FR"), x.ref, x.client, x.pay, "Annulée", -x.amount]); }); (Rc.out || []).forEach(function (x) { rows.push(["Sortie", new Date(x.at).toLocaleDateString("fr-FR"), x.ref || "", x.note || "", x.label, "", -x.amount]); }); var csv = "\ufeff" + rows.map(function (r) { return r.map(q).join(";"); }).join("\n"); var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" })); a.download = "comptabilite-sounsouni-" + (state.cptPer || "month") + ".csv"; document.body.appendChild(a); a.click(); a.remove(); return; }
  if (action === "stf-quick") { var tq = document.getElementById("stf-aide-text"); if (tq) { tq.value = STF_QUICK[Number(value)][1]; tq.focus(); } return; }
  if (action === "stf-bug-ok" || action === "stf-bug-fwd") { var nb = action === "stf-bug-fwd" ? (prompt("Note pour Issa (facultatif) :") || "") : ""; stfCall({ op: "bug_mark", key: value, state: action === "stf-bug-fwd" ? "fwd" : "ok", note: nb }).then(function () { showToast(action === "stf-bug-fwd" ? "↗ Transmis à Issa" : "✅ Marqué réglé"); delete STF.bugs; render(); }); return; }
  if (action === "stf-ver-remind") { if (!confirm("Envoyer un rappel de mise à jour à tous les utilisateurs en retard ?")) return; stfCall({ op: "ver_remind" }).then(function (j) { showToast(j && j.success ? "🔔 Rappel envoyé à " + j.sent + " utilisateur(s)" : "Échec"); }); return; }
  if (action === "stf-umsg") { var pu = String(value).split("|"); var tu = prompt("Message pour " + (pu[1] || "l'utilisateur") + " (il le recevra dans son aide Sounsouni) :"); if (!tu || !tu.trim()) return; stfCall({ op: "user_msg", acc: pu[0], text: tu.trim() }).then(function (j) { showToast(j && j.success ? "✅ Message envoyé" : "Échec"); delete STF.aide; }); return; }
  if (action === "stf-reload") { ["caisse", "ctrl", "imp", "aide", "bugs", "vers", "cp", "admCp", "admCpt"].concat(Object.keys(STF).filter(function (k) { return k.indexOf("cpt_") === 0; })).forEach(function (k) { delete STF[k]; }); render(); return; }
  if (action === "stf-cp-ok") { var pa = String(value).split("|"); if (!confirm("Confirmer que la commande SN-" + pa[0].slice(-5).toUpperCase() + " est payée (" + pa[1] + ") ?")) return; admCaisseCall({ op: "admin_decide", orderId: pa[0], decision: "approve", channel: pa[1] }).then(function (j) { showToast(j && j.success ? "✅ Paiement confirmé" : "Échec"); drop("caisse"); }); return; }
  if (action === "stf-cp-no") { var nt = prompt("Pourquoi refuser ce reçu ?", "Reçu illisible ou montant incorrect"); if (nt === null) return; admCaisseCall({ op: "admin_decide", orderId: value, decision: "reject", note: nt }).then(function () { showToast("Reçu refusé, client prévenu"); drop("caisse"); }); return; }
  if (action === "stf-ctrl-ok") { stfCall({ op: "ctrl_mark", orderId: value, ok: true }).then(function () { drop("ctrl"); }); return; }
  if (action === "stf-ctrl-ko") { var n1 = prompt("Quel est le problème ? (ex. argent non retrouvé, montant différent)"); if (!n1) return; stfCall({ op: "ctrl_mark", orderId: value, ok: false, note: n1 }).then(function () { showToast("Signalé à la direction"); drop("ctrl"); }); return; }
  if (action === "stf-imp-ok" || action === "stf-imp-ko") {
    var ok = action === "stf-imp-ok", n2 = "";
    if (!ok) { n2 = prompt("Quelle erreur ? (ex. mauvaise photo, mauvaise catégorie, nom incompréhensible)"); if (!n2) return; }
    if (STF.imp) STF.imp = STF.imp.filter(function (p) { return p.id !== value; }); render();
    stfCall({ op: "imp_mark", id: value, ok: ok, note: n2 }).then(function () { if (STF.imp && STF.imp.length < 5) drop("imp"); });
    return;
  }
  if (action === "stf-prob-send") { var el = document.getElementById("stf-prob-text"), tx = el ? el.value.trim() : ""; if (tx.length < 3) { showToast("Écrivez le problème"); return; } stfCall({ op: "prob_add", text: tx }).then(function (j) { showToast(j && j.success ? "✅ Envoyé à la direction" : "Échec"); if (el) el.value = ""; }); return; }
  if (action === "stf-aide-open") { state.staffConv = state.staffConv === value ? null : value; render(); return; }
  if (action === "stf-aide-send") { var ea = document.getElementById("stf-aide-text"), ta = ea ? ea.value.trim() : ""; if (!ta) return; stfCall({ op: "aide_reply", id: value, text: ta }).then(function (j) { showToast(j && j.success ? "✅ Réponse envoyée" : "Échec"); drop("aide"); }); return; }
  if (action === "stf-adm-reload") { delete STF.admList; delete STF.admRep; render(); return; }
  if (action === "stf-adm-wa-save") { stfCall({ op: "adm_wa_set", phone: document.getElementById("wa-phone").value, omNumber: document.getElementById("wa-om").value, on: document.getElementById("wa-on").checked }).then(function (j) { showToast(j && j.success ? "✅ Enregistré" : "Échec"); if (j && j.success) { window._snsWaCfg = Object.assign({}, window._snsWaCfg, j.cfg); } render(); }); return; }
  if (action === "stf-com-find") { var lk = (document.getElementById("com-link") || {}).value || ""; comS().link = lk; var pid0 = comPid(lk); if (!pid0) { showToast("Collez le lien de l'article"); return; } comLoadProduct(pid0); return; }
  if (action === "stf-com-key") { comS().key = value; render(); return; }
  if (action === "stf-com-q") { var cq = comS(); cq.qty = Math.max(1, Math.min(10000, (Number(cq.qty) || 1) + Number(value))); render(); return; }
  if (action === "stf-com-ship") { comS().ship = value; render(); return; }
  if (action === "stf-com-recv") { var cr = comS(); cr.recv = value; cr.feeEdited = false; render(); return; }
  if (action === "stf-com-pay") { comS().pay = value; if (!window._snsWaCfg) snsWaCfg().then(render); render(); return; }
  if (action === "stf-com-create") { comCreate(); return; }
  if (action === "stf-com-reset") { state.com = null; render(); return; }
  if (action === "stf-com-wa") { var dn = comS().done; if (dn) window.open("https://wa.me/" + String(dn.phone).replace(/\D/g, "").replace(/^(\d{8})$/, "223$1") + "?text=" + encodeURIComponent(dn.msg), "_blank"); return; }
  if (action === "stf-com-resend") { var rp = String(value).split("|"); window.open("https://wa.me/" + String(rp[1]).replace(/\D/g, "").replace(/^(\d{8})$/, "223$1") + "?text=" + encodeURIComponent("Bonjour " + rp[2] + " 👋\nVoici le lien de votre commande Sounsouni (paiement et suivi) :\nhttps://sounsouni.pro/?cmd=" + rp[0]), "_blank"); return; }
  if (action === "stf-adm-cpt-ok" || action === "stf-adm-cpt-no") { stfCall({ op: "adm_cpt_decide", id: value, ok: action === "stf-adm-cpt-ok" }).then(function (j) { showToast(j && j.success ? (action === "stf-adm-cpt-ok" ? "✅ Approuvé" : "❌ Refusé") : "Échec"); delete STF.admCpt; render(); }); return; }
  if (action === "stf-adm-cpt-more") { state.admCptMore = true; render(); return; }
  if (action === "stf-adm-cp-done") { stfCall({ op: "adm_cp_done", id: value }).then(function () { delete STF.admCp; render(); }); return; }
  if (action === "stf-adm-add") {
    var ph = (document.getElementById("stf-adm-phone") || {}).value || "", rl = (document.getElementById("stf-adm-role") || {}).value || "compta";
    stfCall({ op: "adm_add", phone: ph, role: rl }).then(function (j) {
      if (j && j.success) { showToast("✅ " + j.name + " ajouté(e)"); delete STF.admList; render(); }
      else showToast(j && j.error === "no_account" ? "Aucun compte avec ce numéro : l'agent doit d'abord s'inscrire" : j && j.error === "bad_phone" ? "Numéro invalide" : "Échec");
    }); return;
  }
  if (action === "stf-adm-remove") { if (!confirm("Retirer l'accès de cet agent ?")) return; stfCall({ op: "adm_remove", accountId: value }).then(function () { showToast("Accès retiré"); delete STF.admList; render(); }); return; }
}
(function () { var base = __lzPro.handleAction; __lzPro.handleAction = function (e, btn, action, value) { if (String(action).indexOf("stf-") === 0) return stfAction(e, btn, action, value); return base.apply(this, arguments); }; })();
window.__lzProReady = true;
