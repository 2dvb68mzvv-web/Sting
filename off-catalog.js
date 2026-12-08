// Open Food Facts (ODbL): https://world.openfoodfacts.org/data
const stingProducts=(()=>{
const url=new URL('STING_OFF_selection_V3%20(10).json.gz',document.currentScript.src);
let pending;
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function load(){return pending||(pending=(async()=>{
const res=await fetch(url);if(!res.ok)throw Error('Catalogue indisponible');
const bytes=new Uint8Array(await res.arrayBuffer());
const stream=new Blob([bytes]).stream();
const raw=bytes[0]===31&&bytes[1]===139?await new Response(stream.pipeThrough(new DecompressionStream('gzip'))).json():JSON.parse(new TextDecoder().decode(bytes));
if(!Array.isArray(raw))throw Error('Catalogue invalide');
const products=[],codes=new Map();
for(const x of raw){const v=[x.kcal_100g,x.proteines_100g,x.glucides_100g,x.lipides_100g];if(!x.nom||!x.code_barres||v.some(n=>typeof n!=='number'||!Number.isFinite(n)||n<0))continue;
const p={code:String(x.code_barres),name:x.nom,brand:x.marque||'',portion:x.portion||'',v};products.push(p);codes.set(p.code,p);for(const alias of (Array.isArray(x.codes_barres)?x.codes_barres:[]))codes.set(String(alias),p);}
return {products,codes};
})().catch(e=>{pending=null;throw e}))}
async function search(terms,words){if(!terms.length)return [];const {products}=await load();return products.filter(p=>{const w=words(p.name).concat(words(p.brand));return terms.every(t=>w.some(x=>x.startsWith(t)))}).sort((a,b)=>{const q=terms.join(' ');return Number(!norm(a.name).startsWith(q))-Number(!norm(b.name).startsWith(q))||a.name.localeCompare(b.name,'fr')})}
async function byCode(code){const {codes}=await load();const keys=[code];if(code.length===12)keys.push('0'+code);if(code.startsWith('0'))keys.push(code.slice(1));for(const k of keys){const p=codes.get(k);if(p)return {product:{...p,code:k}}}return {}}
return {search,byCode};
})();
