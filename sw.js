/* Keeps the app working offline. The page itself is always fetched fresh when there is a connection.
   Change DATA when the book files are replaced, so devices fetch the new ones. */
const PAGE='page-1',DATA='books-1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(PAGE).then(c=>c.addAll(['./','art.js','manifest.webmanifest','icon-192.png'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>k!==PAGE&&k!==DATA).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const keep=async(n,q,r)=>{if(r.ok||r.type==='opaque')await(await caches.open(n)).put(q,r.clone()).catch(()=>{});return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 const data=u.pathname.endsWith('.json'),font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(data||font)e.respondWith(caches.match(q).then(r=>r||fetch(q).then(r=>keep(DATA,q,r))));
 else if(u.origin===location.origin)e.respondWith(fetch(q).then(r=>keep(PAGE,q,r)).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
