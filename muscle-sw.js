const CACHE='sting-lab-shell-muscles-v1';
const shell=['./index.html','./lab-theme.css','./muscle-map.css','./muscle-data.js','./muscle-ui.js','./muscle-anatomy.js','./foods.js','./off-catalog.js','./manifest.webmanifest?v=3','./sting-192.png?v=2','./sting-512.png?v=2'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(shell))));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url),base=new URL(self.registration.scope);
  if(event.request.method!=='GET'||url.origin!==base.origin)return;
  const relative=url.pathname.slice(base.pathname.length);
  if(!url.pathname.startsWith(base.pathname)||(!shell.some(path=>path.split('?')[0]==='./'+relative)&&relative!==''))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const key=relative===''?new URL('index.html',base).href:event.request;
    try{
      const response=await fetch(event.request);
      if(response.ok)await cache.put(key,response.clone());
      return response;
    }catch(error){return await cache.match(key)||Response.error()}
  })());
});
