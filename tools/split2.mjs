import * as acorn from 'acorn';import * as walk from 'acorn-walk';import fs from 'fs';
const P='/home/claude/sounsouni.github.io/js/app.js',PP='/home/claude/sounsouni.github.io/js/app-pro.js';
const s=fs.readFileSync(P,'utf8');const ast=acorn.parse(s,{ecmaVersion:2022});
let sw=null;walk.simple(ast,{SwitchStatement(n){if(n.discriminant.name==='action'&&(!sw||n.cases.length>sw.cases.length))sw=n}});
const lab=c=>c.test&&c.test.type==='Literal'?String(c.test.value):'';
const RE=/(admin|adm-|seller|vendor|livreur|transit|agent|relais|sourcing|gx-|filature|debug|moderation|payout|versement|boost|claude-|gestion|pointvente|^pv-|courier|driver)/;
const EXCL=/(open-seller-shop|view-seller|follow|contact-seller|open-shop|seller-profile|become-seller|start-seller|choose-seller|seller-type|seller-sector)/;
const endsJump=c=>{const L=c.consequent[c.consequent.length-1];if(!L)return false;if(/Break|Return|Throw/.test(L.type))return true;if(L.type==='BlockStatement'){const l2=L.body[L.body.length-1];return !!(l2&&/Break|Return|Throw/.test(l2.type))}return false};
const groups=[];let cur=[];for(const c of sw.cases){cur.push(c);if(endsJump(c)){groups.push(cur);cur=[]}}if(cur.length)groups.push(cur);
const declares=(g,name)=>{let f=false;g.forEach(c=>walk.simple(c,{VariableDeclarator(d){if(d.id.name===name)f=true}}));return f};
const pro=groups.filter(g=>g.every(c=>c.test)&&g.some(c=>RE.test(lab(c)))&&!g.some(c=>EXCL.test(lab(c)))&&!declares(g,'loc'));
const labels=[];let body='';let out=s;
for(const g of [...pro].sort((a,b)=>b[0].start-a[0].start)){const a=g[0].start,b=g[g.length-1].end;body=s.slice(a,b)+'\n'+body;g.forEach(c=>labels.push(lab(c)));out=out.slice(0,a)+out.slice(b)}
// insert dispatcher before switch
const swStart=out.indexOf('  switch (action) {\n    case "go": {');if(swStart<0)throw 'nosw';
out=out.slice(0,swStart)+'  if (SNS_PRO_ACTIONS[action]) snsRunProAction(e, btn, action, value, gdl, guestCartBefore, gNudgeShown, actionLabel);\n  else'+out.slice(swStart+1);
const map='var SNS_PRO_ACTIONS = {'+labels.sort().map(l=>JSON.stringify(l)+':1').join(',')+'};\n';
const helper=map+`function snsRunProAction(e, btn, action, value, gdl, guestCartBefore, gNudgeShown, actionLabel) {
  if (window.__lzProReady) return __lzPro.handleAction(e, btn, action, value, gdl, guestCartBefore, gNudgeShown, actionLabel);
  window._snsProPending = function () { try { __lzPro.handleAction(e, btn, action, value, gdl, guestCartBefore, gNudgeShown, actionLabel); } catch (x) { console.error(x); } };
  snsLoadPro();
}
`;
out=out.replace('// ===== Chargement à la demande de la partie « pro »',helper+'// ===== Chargement à la demande de la partie « pro »');
out=out.replace('sc.onload = function () { _snsProLoading = false; try { render(); } catch (e) {} };','sc.onload = function () { _snsProLoading = false; var pend = window._snsProPending; window._snsProPending = null; if (pend) pend(); try { render(); } catch (e) {} };');
fs.writeFileSync(P,out);
let pro2=fs.readFileSync(PP,'utf8').replace('window.__lzProReady = true;\n','');
pro2+='__lzPro.handleAction = function (e, btn, action, value, gdl, guestCartBefore, gNudgeShown, actionLabel) {\n  switch (action) {\n'+body+'  }\n};\nwindow.__lzProReady = true;\n';
fs.writeFileSync(PP,pro2);console.log('moved cases',labels.length,'KB',Math.round(body.length/1024));
