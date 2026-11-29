const C='ilangua-v2';
const FILES=['./','./lecteur.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.allSettled(FILES.map(u=>c.add(u)))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
async function clean(r){if(!r.redirected)return r;return new Response(await r.blob(),{status:200,headers:{'Content-Type':r.headers.get('Content-Type')||'text/html'}})}
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);
  if(q.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith((async()=>{
    try{const r=await clean(await fetch(q));if(r.ok){const c=await caches.open(C);c.put(q,r.clone())}return r}
    catch(err){return (await caches.match(q,{ignoreSearch:true}))||(q.mode==='navigate'?(await caches.match('./lecteur.html'))||(await caches.match('./')):Response.error())}
  })());
});
