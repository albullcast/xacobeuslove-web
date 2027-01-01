/* WalkerTraducer Mundial: con red, siempre la última versión; sin cobertura, la copia guardada. */
var C="xl-mundial-1",X="../x-c7db5ffdd4/",F=["./","manifest.webmanifest","icono-192.png",X+"m.html",X+"mundial.bin"];
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return Promise.all(F.map(function(u){return c.add(new Request(u,{cache:"no-cache"})).catch(function(){})}))}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf("xl-mundial-")===0&&x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var u=new URL(e.request.url),b=new URL("./",self.registration.scope).pathname,t=new URL(X+"mundial.bin",self.registration.scope).pathname;
 if(e.request.method!=="GET"||u.origin!==location.origin||u.pathname.indexOf(b)!==0&&u.pathname!==t)return;
 e.respondWith(fetch(e.request).then(function(r){if(r.ok){var c=r.clone();e.waitUntil(caches.open(C).then(function(x){return x.put(u.pathname,c)}))}return r}).catch(function(){return caches.match(u.pathname).then(function(m){return m||Response.error()})}))});
