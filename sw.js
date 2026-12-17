const CACHE='poem-v8';
const CORE=["./","index.html","archive.html","poet.html","search.html","marks.html","manifest.json","index.json","app.webmanifest","assets/style.css?v=8","assets/footnotes.js?v=8","assets/fonts.css","assets/icon.svg","assets/icons/icon-192.png","assets/icons/icon-512.png","assets/fonts/J7aRnpd8CGxBHpUgtLMA7w.woff2","assets/fonts/J7aRnpd8CGxBHpUrtLMA7w.woff2","assets/fonts/J7aRnpd8CGxBHpUutLM.woff2","assets/fonts/J7acnpd8CGxBHp2VkaY6zp5yGw.woff2","assets/fonts/J7acnpd8CGxBHp2VkaY_zp4.woff2","assets/fonts/J7acnpd8CGxBHp2VkaYxzp5yGw.woff2","days/day-001.html","days/day-002.html","days/day-003.html","days/day-004.html","days/day-005.html","days/day-006.html","days/day-007.html","days/day-008.html","days/day-009.html","days/day-010.html","days/day-011.html","days/day-012.html","days/day-013.html","days/day-014.html","days/day-015.html","days/day-016.html","days/day-017.html","days/day-018.html","days/day-019.html","days/day-020.html","days/day-021.html","days/day-022.html","days/day-023.html","days/day-024.html","days/day-025.html","days/day-026.html","days/day-027.html","days/day-028.html","days/day-029.html","days/day-030.html","days/day-031.html","days/day-032.html","days/day-033.html","days/day-034.html","days/day-035.html","days/day-036.html","days/day-037.html","days/day-038.html","days/day-039.html","days/day-040.html","days/day-041.html","days/day-042.html","days/day-043.html","days/day-044.html","days/day-045.html","days/day-046.html","days/day-047.html","days/day-048.html","days/day-049.html","days/day-050.html","days/day-051.html","days/day-052.html","days/day-053.html","days/day-054.html","days/day-055.html","days/day-056.html","days/day-057.html","days/day-058.html","days/day-059.html","days/day-060.html","days/day-061.html","days/day-062.html","days/day-063.html","days/day-064.html","days/day-065.html","days/day-066.html","days/day-067.html"];
// ملفات البيانات والصفحات: شبكة أولًا (طازجة دومًا)، تُحفظ نسخة احتياطية للعمل دون إنترنت فقط
const NET_FIRST=/(^|\/)(index\.json|manifest\.json|[^/]+\.html)(\?|$)/;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))));});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const ks=await caches.keys();await Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim();})());});
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET') return;
  const url=new URL(req.url); if(url.origin!==location.origin) return;
  if(NET_FIRST.test(url.pathname+url.search)){
    e.respondWith(caches.open(CACHE).then(c=>fetch(req).then(res=>{ if(res&&res.status===200) c.put(req,res.clone()); return res; }).catch(()=>c.match(req))));
    return;
  }
  e.respondWith(caches.open(CACHE).then(c=>c.match(req).then(hit=>{const net=fetch(req).then(res=>{if(res&&res.status===200)c.put(req,res.clone());return res;}).catch(()=>hit);return hit||net;})));
});
