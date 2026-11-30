import * as acorn from 'acorn';import fs from 'fs';
const P='/home/claude/sounsouni.github.io/js/app.js';const s=fs.readFileSync(P,'utf8');
const ast=acorn.parse(s,{ecmaVersion:2022,sourceType:'script'});
const RE=/^(renderAdmin|renderSeller|renderLivreur|renderDriver|renderCourier|renderTransit|renderAgent|renderRelais)/;
const fns=ast.body.filter(n=>n.type==='FunctionDeclaration'&&RE.test(n.id.name));
// skip names declared twice
const count={};ast.body.filter(n=>n.type==='FunctionDeclaration').forEach(n=>count[n.id.name]=(count[n.id.name]||0)+1);
const keep=fns.filter(n=>count[n.id.name]===1 && !n.async && !n.generator);
let out=s,lazy='window.__lzPro = window.__lzPro || {};\n';
for(const n of [...keep].sort((a,b)=>b.start-a.start)){
  const name=n.id.name,src=s.slice(n.start,n.end);
  lazy=`__lzPro.${name} = ${src};\n`+lazy.replace('window.__lzPro = window.__lzPro || {};\n','');
  lazy='window.__lzPro = window.__lzPro || {};\n'+lazy.replace(/^window\.__lzPro = window\.__lzPro \|\| \{\};\n/,'');
  out=out.slice(0,n.start)+`function ${name}() { return window.__lzPro && __lzPro.${name} ? __lzPro.${name}.apply(this, arguments) : snsLazyPro(); }`+out.slice(n.end);
}
fs.writeFileSync(P,out);fs.writeFileSync('/home/claude/sounsouni.github.io/js/app-pro.js','// Partie « pro » de Sounsouni (Admin, Vendeur, Livreur, Transitaire, Agent, Relais)\n// chargée seulement quand on ouvre ces espaces. Généré par tools/split-pro.mjs.\n'+lazy+'window.__lzProReady = true;\n');
console.log('moved',keep.length,'of',fns.length,'core KB',Math.round(out.length/1024),'pro KB',Math.round(lazy.length/1024));
