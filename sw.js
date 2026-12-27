/* Lost Colony: rad bez interneta. Služi i index.html i dev.html. */
const V='lost-colony-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>k.startsWith('lost-colony-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
const keyOf=r=>{const u=new URL(r.url);u.search=u.hash='';if(u.pathname.endsWith('/'))u.pathname+='index.html';return u.href};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const k=keyOf(r),page=r.mode==='navigate';
  e.respondWith((async()=>{const c=await caches.open(V),old=await c.match(k);if(old&&!page)return old;
    const net=fetch(page?k:r,{cache:'no-cache'}).then(async q=>{if(q.ok)await c.put(k,q.clone());return q});
    if(!old)return net;e.waitUntil(net.catch(()=>{}));
    const slow=new Promise(ok=>setTimeout(()=>ok(old.clone()),3000));
    return Promise.race([net.then(q=>q.ok?q:old.clone(),()=>old.clone()),slow])})())});
