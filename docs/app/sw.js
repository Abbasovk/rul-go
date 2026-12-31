// İnternetsiz işləmək üçün. Proqram faylları versiya ilə, şəkillər isə bir dəfə saxlanılır.
const V='b88e85e304', CORE='rg-'+V, IMG='rg-img-9604eca2';
self.addEventListener('install',e=>e.waitUntil(caches.open(CORE).then(c=>c.addAll(["./","app.css?v=b88e85e304","app.js?v=b88e85e304","manifest.webmanifest","credits.html","img/icon-192.png","img/icon-180.png","data/x_az.json?v=b88e85e304","data/x_ru.json?v=b88e85e304","data/x_en.json?v=b88e85e304","data/prices.json?v=b88e85e304","data/fines.json?v=b88e85e304","data/radars.json?v=b88e85e304"])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('rg-')&&n!==CORE&&n!==IMG).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url); if(e.request.method!=='GET'||u.origin!==location.origin) return;
  if(e.request.mode==='navigate'){ // əvvəl təzəsi, internet yoxdursa və ya zəifdirsə saxlanılan
    e.respondWith((async()=>{ const c=await caches.open(CORE), old=await c.match('./'); if(!old) return fetch(e.request);
      return Promise.race([fetch(e.request).then(r=>r.ok?r:old,()=>old),new Promise(r=>setTimeout(()=>r(old),2500))]).then(r=>r.clone()) })()); return }
  const pic=/\.(webp|png|jpg)$/.test(u.pathname);
  e.respondWith((async()=>{ const hit=await caches.match(e.request); if(hit) return hit;
    const r=await fetch(e.request); if(r.ok&&(pic||u.searchParams.get('v')===V)) (await caches.open(pic?IMG:CORE)).put(e.request,r.clone()); return r })());
});
// Səhifə açılandan sonra seçilmiş dilin şəkilləri yavaş-yavaş yüklənir.
self.addEventListener('message',e=>{ const l=e.data&&e.data.keep; if(!l) return;
  e.waitUntil((async()=>{ const c=await caches.open(IMG), have=new Set((await c.keys()).map(r=>r.url)); const need=l.map(x=>new URL(x,location).href).filter(x=>!have.has(x)); let bad=0;
    for(let i=0;i<need.length&&bad<6;i+=6) await Promise.all(need.slice(i,i+6).map(async x=>{ try{ const r=await fetch(x); if(r.ok) await c.put(x,r); else bad++ }catch(_){ bad++ } }));
    e.source&&e.source.postMessage({kept:bad===0}) })()) });
