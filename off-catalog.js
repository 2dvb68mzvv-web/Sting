// Open Food Facts (ODbL): https://world.openfoodfacts.org/data
// 1. Catalogue V3 nettoyé (noms et valeurs vérifiés, doublons retirés).
// 2. Index complet off-fr-v1 (≈ 904 000 produits) en secours pour les codes absents du V3.
const stingProducts=(()=>{
const root=document.currentScript.src;
const curatedUrl=new URL('off-selection-v3.json.gz',root);
const fullUrl=new URL('off-fr-v1/',root);
const norm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
let pending;
function loadCurated(){return pending||(pending=(async()=>{
 const res=await fetch(curatedUrl);if(!res.ok)throw Error('Catalogue indisponible');
 const bytes=new Uint8Array(await res.arrayBuffer());
 const raw=bytes[0]===31&&bytes[1]===139?await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).json():JSON.parse(new TextDecoder().decode(bytes));
 if(!Array.isArray(raw))throw Error('Catalogue invalide');
 const products=[],codes=new Map();
 for(const x of raw){const v=[x.kcal_100g,x.proteines_100g,x.glucides_100g,x.lipides_100g];if(!x.nom||!x.code_barres||v.some(n=>typeof n!=='number'||!Number.isFinite(n)||n<0))continue;
  const p={code:String(x.code_barres),name:x.nom,brand:x.marque||'',portion:x.portion||'',v};products.push(p);codes.set(p.code,p);for(const alias of (Array.isArray(x.codes_barres)?x.codes_barres:[]))codes.set(String(alias),p);}
 return {products,codes};
})().catch(e=>{pending=null;throw e}))}
const chunks=new Map();
function loadChunk(file){
 if(chunks.has(file))return chunks.get(file);
 const request=fetch(new URL(file+'.json',fullUrl)).then(r=>{if(!r.ok)throw Error('Catalogue local indisponible');return r.json()}).catch(e=>{chunks.delete(file);throw e});
 chunks.set(file,request);if(chunks.size>16)chunks.delete(chunks.keys().next().value);return request;
}
const parse=([code,name,brand,kcal,protein,carbs,fat,portion=''])=>({code,name,brand,portion,v:[kcal,protein,carbs,fat]});
function variants(code){const keys=[code];if(code.length===12)keys.push('0'+code);if(code.startsWith('0')&&code.length>=13)keys.push(code.slice(1));return [...new Set(keys)]}
async function fullByCode(code){
 const index=await loadChunk('index');
 for(const key of variants(code)){
  const suffix=key.slice(-3);if(!index.codes.includes(suffix))continue;
  const entry=(await loadChunk('code-'+suffix))[key];
  if(entry===null)return {excluded:true};
  if(entry){const [prefix,position]=entry,row=(await loadChunk('name-'+prefix))[position];if(row?.[0]!==key)throw Error('Catalogue local incohérent');return {product:parse(row)}}
 }
 return {};
}
async function search(terms,words){if(!terms.length)return [];const {products}=await loadCurated();const q=terms.join(' ');return products.filter(p=>{const w=words(p.name).concat(words(p.brand));return terms.every(t=>w.some(x=>x.startsWith(t)))}).sort((a,b)=>Number(!norm(a.name).startsWith(q))-Number(!norm(b.name).startsWith(q))||a.name.localeCompare(b.name,'fr'))}
async function byCode(code){
 try{const {codes}=await loadCurated();for(const k of variants(code)){const p=codes.get(k);if(p)return {product:{...p,code:k}}}}catch{}
 try{return await fullByCode(code)}catch{return {}}
}
return {search,byCode};
})();
