(function KD_ROOM_SW(){
  const C='kd-phongthi',HOME=new URL('./',self.location.href).href;
  self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add(HOME)).catch(()=>{}))});
  self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
  self.addEventListener('fetch',e=>{const r=e.request;if(r.mode!=='navigate')return;
    e.respondWith((async()=>{const c=await caches.open(C),ac=new AbortController(),t=setTimeout(()=>ac.abort(),8000);
      try{const res=await fetch(r.url,{cache:'no-cache',signal:ac.signal});clearTimeout(t);if(res.ok&&!res.redirected)c.put(HOME,res.clone()).catch(()=>{});
        if(res.redirected)return Response.redirect(res.url);return res}
      catch(x){clearTimeout(t);return (await c.match(HOME))||fetch(r.url)}})())});
})()