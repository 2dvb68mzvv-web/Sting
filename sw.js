// Service worker de STING (production) : copie hors ligne de toute l'appli.
// Les caches de production commencent par « sting-app- » : STING LAB partage le même domaine
// GitHub Pages et utilise ses propres caches (« sting-lab- »), qui ne sont jamais touchés ici.
// Ce fichier ne lit ni ne modifie jamais localStorage : les données des utilisateurs restent intactes.
importScripts('./movement-data.js');
const VERSION = '2026-12-26-1';
const PREFIX='sting-app-';
const CACHE=PREFIX+VERSION;
const tutorialImages=['accueil','programme-groupes','programme-exercices','programme-reglages','programme-superset','seance-lancer','seance-mode','seance-focus','seance-valider','seance-libre','seance-refaire','hyrox','repas-reste','repas-composer','corps','corps-courbe','bilans','sauvegarde','reglages'].map(n=>'./tutorial/'+n+'.webp');
const shell=['./index.html','./sting-theme.css','./muscle-map.css','./training-builder.css',
  './muscle-data.js','./muscle-ui.js','./muscle-anatomy.js','./movement-data.js','./program-coach.js','./training-builder.js',
  './foods.js','./off-catalog.js','./vendor/zxing-browser.min.js','./off-selection-v3.json.gz','./manifest.webmanifest?v=3',
  './sting-192.png?v=2','./sting-512.png?v=2','./movements/CREDITS.txt','./tutorial/spots.json',...tutorialImages,
  ...Object.keys(movementData).filter(id=>movementData[id].art!=='-').map(id=>'./movements/'+id+'.svg')];
const known=new Set(shell.map(path=>path.split('?')[0].slice(2)));

// Safari refuse de servir hors ligne une réponse issue d'une redirection : on en fait une copie « propre ».
async function clean(response){
  if(!response.redirected)return response;
  return new Response(await response.blob(),{status:response.status,statusText:response.statusText,headers:response.headers});
}

self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  // Un fichier manquant ne doit pas empêcher toute l'installation hors ligne.
  await Promise.all(shell.map(async path=>{
    try{const response=await fetch(new Request(path,{cache:'reload'}));if(response.ok)await cache.put(path==='./index.html'?new URL('index.html',self.registration.scope).href:path,await clean(response))}catch{}
  }));
  await self.skipWaiting();
})()));

self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith(PREFIX)&&name!==CACHE)await caches.delete(name);
  await self.clients.claim();
})()));

self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url),base=new URL(self.registration.scope);
  if(event.request.method!=='GET'||url.origin!==base.origin||!url.pathname.startsWith(base.pathname))return;
  const relative=url.pathname.slice(base.pathname.length),navigate=event.request.mode==='navigate';
  if(!navigate&&relative!==''&&!known.has(relative))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const page=navigate||relative===''||relative==='index.html';
    const key=page?new URL('index.html',base).href:new URL(relative+url.search,base).href;
    // Illustrations et images du tutoriel : cache d'abord (elles changent avec VERSION).
    if(relative.startsWith('movements/')||relative.startsWith('tutorial/')){const saved=await cache.match(key,{ignoreSearch:true});if(saved)return saved}
    // Tout le reste : réseau d'abord, puis copie hors ligne.
    try{
      const response=await clean(await fetch(event.request,{cache:'no-cache'}));
      if(response.ok)await cache.put(key,response.clone());
      return response;
    }catch(error){return await cache.match(key)||await cache.match(key,{ignoreSearch:true})||(page&&await cache.match(new URL('index.html',base).href))||Response.error()}
  })());
});
