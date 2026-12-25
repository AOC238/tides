// Keeps the app working with no signal. Files are fetched fresh when there is a connection; the saved copy is used when there isn't.
const V='tides-3',CORE=['./','index.html','app.js','tides.json','manifest.webmanifest','icons/favicon-48.png','icons/icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('tides-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url),own=u.origin===location.origin,font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(e.request.method!=='GET'||!own&&!font||u.pathname.endsWith('version.json'))return;
  const saved=()=>caches.match(e.request,{ignoreSearch:own}).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):undefined)),keep=r=>{if(r.ok||r.type==='opaque'){const c=r.clone();e.waitUntil(caches.open(V).then(s=>s.put(e.request,c)))}return r};
  e.respondWith(font?saved().then(r=>r||fetch(e.request).then(keep)):fetch(u.href,{cache:'no-cache'}).then(keep).catch(()=>saved().then(r=>r||Response.error())));
});
