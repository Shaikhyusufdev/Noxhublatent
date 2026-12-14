const CACHE='nox-v3';
const FILES=['./','config.js','manifest.json','assets/logo.png','assets/splash.gif',
 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js',
 'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js',
 'https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@400;600;700&display=swap'];
const HOSTS=[location.host,'cdn.jsdelivr.net','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(FILES.map(f=>c.add(f)))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('nox-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Network first, cache when offline. Supabase data is not cached here.
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||!HOSTS.includes(u.host))return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    try{const r=await fetch(e.request);if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r}
    catch{return(await c.match(e.request,{ignoreVary:true}))||Response.error()}
  }));
});
