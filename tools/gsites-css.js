// Пересобрать assets/gsites.css: облегчённая копия общего CSS Google Sites (полный: assets/5d04c169cd1d7386.css).
// Нужно после переноса новой страницы с Google Sites: остаются только правила для классов, которые есть на сайте.
// npm i --prefix /tmp/pc postcss postcss-selector-parser && NODE_PATH=/tmp/pc/node_modules node tools/gsites-css.js
const fs=require('fs'),path=require('path'),pc=require('postcss'),sp=require('postcss-selector-parser');
const R=path.join(__dirname,'..')+'/';
const use=new Set();
(function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){if(e.name==='.git')continue;const p=path.join(d,e.name);if(e.isDirectory())walk(p);
 else if(/\.(html|js)$/.test(e.name))for(const m of fs.readFileSync(p,'utf8').matchAll(/[\w-]+/g))use.add(m[0])}})(R);
const src=fs.readFileSync(R+'assets/5d04c169cd1d7386.css','utf8');
const root=pc.parse(src);let k=0,x=0;
const need=sel=>{ // нужен ли селектор: все классы/id (кроме :not/:is/:where/:has) встречаются на сайте
 let ok=true;sel.walk(n=>{if(n.type==='pseudo'&&/^:(not|is|where|has|matches|-webkit-any|-moz-any)$/.test(n.value)){n.nodes=[];return}});
 sel.walk(n=>{if((n.type==='class'||n.type==='id')&&!use.has(n.value))ok=false});return ok};
root.walkComments(c=>c.remove());
root.walkRules(r=>{if(r.parent.type==='atrule'&&/keyframes$/i.test(r.parent.name))return;
 let ok=true;try{ok=false;sp(a=>a.each(s=>{if(need(s))ok=true})).processSync(r.selector)}catch(e){ok=true}
 if(ok)k++;else{x++;r.remove()}});
const names=new Set();root.walkDecls(/animation/,d=>(d.value.match(/[\w-]+/g)||[]).forEach(v=>names.add(v)));
root.walkAtRules(a=>{if(/keyframes$/i.test(a.name)&&!names.has(a.params.trim())&&!use.has(a.params.trim()))a.remove()});
let ch=true;while(ch){ch=false;root.walkAtRules(a=>{if(a.nodes&&!a.nodes.length){a.remove();ch=true}})}
const out=root.toString();fs.writeFileSync(R+'assets/gsites.css',out);
console.log('оставлено правил',k,'убрано',x,'байт',src.length,'→',out.length,'gzip',require('zlib').gzipSync(out).length);
