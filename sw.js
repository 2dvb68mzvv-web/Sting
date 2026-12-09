// Service worker de STING (production).
// Les caches de production commencent par « sting-app- » : STING LAB partage le
// même domaine GitHub Pages et utilise ses propres caches, qui ne sont jamais touchés ici.
// Ce fichier ne lit ni ne modifie jamais localStorage : les données des utilisateurs
// restent intactes lors des mises à jour.
importScripts('./movement-data.js');
const VERSION='2026-12-09-3';
const PREFIX='sting-app-';
const CACHE=PREFIX+VERSION;
const shell=['./index.html','./sting-theme.css','./muscle-map.css','./training-builder.css',
  './muscle-data.js','./muscle-ui.js','./muscle-anatomy.js','./movement-data.js','./training-builder.js',
  './foods.js','./off-catalog.js','./off-selection-v3.json.gz','./manifest.webmanifest?v=3',
  './sting-192.png?v=2','./sting-512.png?v=2','./movements/CREDITS.txt',
  ...Object.keys(movementData).filter(id=>movementData[id].art!=='-').map(id=>'./movements/'+id+'.svg')];
const known=new Set(shell.map(path=>path.split('?')[0].slice(2)));

self.addEventListener('install',event=>event.waitUntil(
  caches.open(CACHE)
    .then(cache=>cache.addAll(shell.map(path=>new Request(path,{cache:'reload'}))))
    .then(()=>self.skipWaiting())
));

self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith(PREFIX)&&name!==CACHE)await caches.delete(name);
  await self.clients.claim();
})()));

self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url),base=new URL(self.registration.scope);
  if(event.request.method!=='GET'||url.origin!==base.origin||!url.pathname.startsWith(base.pathname))return;
  const relative=url.pathname.slice(base.pathname.length);
  if(relative!==''&&!known.has(relative))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const key=relative===''||relative==='index.html'?new URL('index.html',base).href:new URL(relative+url.search,base).href;
    // Illustrations : cache d'abord (elles changent uniquement avec VERSION).
    if(relative.startsWith('movements/')){const saved=await cache.match(key);if(saved)return saved}
    // Tout le reste : réseau d'abord, sans cache HTTP, puis copie hors ligne.
    try{
      const response=await fetch(event.request,{cache:'no-cache'});
      if(response.ok)await cache.put(key,response.clone());
      return response;
    }catch(error){return await cache.match(key)||await cache.match(key.split('?')[0])||Response.error()}
  })());
});
