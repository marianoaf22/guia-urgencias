// Sirve primero lo guardado en el teléfono; lo que falte, de la red.
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.pathname.endsWith('/version.json')||u.searchParams.has('v'))return;
 if(u.origin!==location.origin){if(/fonts\.g(oogleapis|static)\.com$/.test(u.hostname))e.respondWith(caches.match(r).then(h=>h||fetch(r).then(n=>{const c=n.clone();caches.open('letras').then(k=>k.put(r,c));return n})));return}
 const nav=r.mode==='navigate'&&r.destination==='document',key=nav?new URL('./index.html',self.registration.scope).href:u.origin+u.pathname;
 e.respondWith(caches.match(key,{ignoreSearch:true}).then(h=>h||fetch(r)))});
