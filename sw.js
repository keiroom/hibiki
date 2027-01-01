const cacheName='hibiki-shell-v2-01',shell=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-180.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(shell)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(let k of await caches.keys())if(k.startsWith('hibiki-shell-')&&k!==cacheName)await caches.delete(k);await self.clients.claim()})()))
self.addEventListener('fetch',e=>{
 let url=new URL(e.request.url)
 if(e.request.method!=='GET'||!shell.some(p=>new URL(p,self.registration.scope).href===url.origin+url.pathname))return
 e.respondWith(fetch(e.request).catch(async()=> (await caches.open(cacheName)).match(url.origin+url.pathname)))
})
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{let pages=await self.clients.matchAll({type:'window'});let open=pages.find(p=>p.url.startsWith(self.registration.scope));if(open)return open.focus();return self.clients.openWindow(self.registration.scope)})())})
