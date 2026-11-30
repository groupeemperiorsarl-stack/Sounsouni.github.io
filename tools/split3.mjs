import * as acorn from 'acorn';import fs from 'fs';
const R='/home/claude/sounsouni.github.io/js/';const P=R+'app.js';
let s=fs.readFileSync(P,'utf8');
const PRO=/^(renderShopCustomize|renderPointVente|renderBrandImageAdminSection|renderSectionStyleAdminSection|renderBoostDebugPanel|renderDigitalPublishFields|renderMyProductsGrid|renderPayoutCard|renderVendorHubModal|renderWebhookPartnersSection|renderDashboardPartnersSection|renderApiPartnersSection|renderLessonsEditor|renderVitrineModal|renderMetaCatalogModal|renderEarningsModal|renderGestionRoleSection|renderPartnerDashboard|renderVisitStatsCard|renderPublicDiagnosticPage|renderOnboardStepVendorType|renderOnboardStepSectorDetails|renderOnboardStepProhibitedGoods|renderOnboardStepRelais|renderBecomeRelais|renderPublicRelaisPage)$/;
const PLUS=/^(renderUserGuideModal|renderAffiliateProgramModal|renderCagnotte\w*|renderCreateCagnotte\w*|renderGiftCardModal|renderDiasporaModal|renderWalletModal|renderWalletTransfer\w*|renderPrivacyModal|renderFindAccountModal|renderForgotPasswordModal|renderAppDownloadContactModal|renderLigdiResultModal|renderTourOverlay|renderInternationalCheckout|renderOnboardStepInternational|renderExternalParcel\w*|renderBuyerBookings|renderLessonsProgramme|renderCarte\w*|renderChargePayment\w*)$/;
const ast=acorn.parse(s,{ecmaVersion:2022});
const cnt={};ast.body.filter(n=>n.type==='FunctionDeclaration').forEach(n=>cnt[n.id.name]=(cnt[n.id.name]||0)+1);
const sel=ast.body.filter(n=>n.type==='FunctionDeclaration'&&cnt[n.id.name]===1&&!n.async&&(PRO.test(n.id.name)||PLUS.test(n.id.name)));
let proAdd='',plus='window.__lzPlus = window.__lzPlus || {};\n';const names={pro:[],plus:[]};
for(const n of [...sel].sort((a,b)=>b.start-a.start)){const nm=n.id.name,isPro=PRO.test(nm),src=s.slice(n.start,n.end),ns=isPro?'__lzPro':'__lzPlus';
 if(isPro)proAdd=`__lzPro.${nm} = ${src};\n`+proAdd;else plus+=`__lzPlus.${nm} = ${src};\n`;
 names[isPro?'pro':'plus'].push(nm);
 s=s.slice(0,n.start)+`function ${nm}() { return window.${ns} && ${ns}.${nm} ? ${ns}.${nm}.apply(this, arguments) : ${isPro?'snsLazyPro()':'snsLazyPlus()'}; }`+s.slice(n.end);}
s=s.replace('// ===== Chargement à la demande de la partie « pro »',`// ===== Écrans clients moins fréquents (portefeuille, cagnottes, guide…) : js/app-plus.js,
// téléchargé discrètement quelques secondes après l'ouverture (ou dès qu'on en a besoin).
var _snsPlusLoading = false;
function snsLoadPlus() {
  if (window.__lzPlusReady || _snsPlusLoading) return;
  _snsPlusLoading = true;
  var sc = document.createElement("script");
  sc.src = "js/app-plus.js?v=" + encodeURIComponent(window.SOUNSOUNI_VERSION || "");
  sc.onload = function () { _snsPlusLoading = false; try { render(); } catch (e) {} };
  sc.onerror = function () { _snsPlusLoading = false; setTimeout(snsLoadPlus, 3000); };
  document.head.appendChild(sc);
}
function snsLazyPlus() { snsLoadPlus(); return snsLazyPro.loaderHtml(); }
setTimeout(function () { snsLoadPlus(); }, 4000);
// ===== Chargement à la demande de la partie « pro »`);
s=s.replace(`function snsLazyPro() {
  snsLoadPro();
  return '`,`function snsLazyPro() {
  snsLoadPro();
  return snsLazyPro.loaderHtml();
}
snsLazyPro.loaderHtml = function () {
  return '`);
fs.writeFileSync(P,s);
let pro=fs.readFileSync(R+'app-pro.js','utf8').replace('window.__lzProReady = true;\n',proAdd+'window.__lzProReady = true;\n');fs.writeFileSync(R+'app-pro.js',pro);
fs.writeFileSync(R+'app-plus.js','// Écrans clients moins fréquents de Sounsouni, chargés après l\'ouverture. Généré par tools/split-plus.mjs.\n'+plus+'window.__lzPlusReady = true;\n');
console.log('pro +',names.pro.length,'plus',names.plus.length,names.plus.join(','));
