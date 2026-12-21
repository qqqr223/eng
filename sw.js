// Мой английский — работа без интернета
const V='eng-app-v5', DICT='eng-dict-v1';
const SHELL=["./", "index.html", "content.js", "content2.js", "content3.js", "manifest.json", "fonts.css", "icon-180.png", "icon-192.png", "icon-512.png", "noto-sans-greek-400-normal.woff2", "noto-sans-latin-400-normal.woff2", "noto-sans-latin-ext-400-normal.woff2", "nunito-cyrillic-500-normal.woff2", "nunito-cyrillic-700-normal.woff2", "nunito-cyrillic-800-normal.woff2", "nunito-cyrillic-900-normal.woff2", "nunito-latin-500-normal.woff2", "nunito-latin-700-normal.woff2", "nunito-latin-800-normal.woff2", "nunito-latin-900-normal.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==DICT).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(/\/(en|ru)-[0-9a-z]+\.json$/.test(u.pathname)){
  e.respondWith(caches.open(DICT).then(async c=>{const hit=await c.match(r);if(hit)return hit;const res=await fetch(r);if(res.ok)c.put(r,res.clone());return res}));return}
 if(r.mode==='navigate'){
  e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));return}
 e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})));
});
