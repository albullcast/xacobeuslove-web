/* Guarda la app para abrirla sin cobertura. Con red, siempre la última versión. */
var C="xl-x-adc2c689ea",F=["./","m.html","app.bin","trad.bin","pie.bin","perro.bin","bici.bin"];
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return Promise.all(F.map(function(u){return c.add(new Request(u,{cache:"no-cache"})).catch(function(){})}))}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf("xl-x-")===0&&x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var u=new URL(e.request.url),b=new URL("./",self.registration.scope).pathname;if(e.request.method!=="GET"||u.origin!==location.origin||u.pathname.indexOf(b)!==0)return;
 var k=b+(u.pathname.slice(b.length)||"");e.respondWith(fetch(e.request).then(function(r){if(r.ok){var c=r.clone();e.waitUntil(caches.open(C).then(function(x){return x.put(k,c)}))}return r}).catch(function(){return caches.match(k).then(function(m){return m||Response.error()})}))});
