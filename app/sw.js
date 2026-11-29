var C="xl-app-v50",F=["./","index.html","textos.js?v=50","app.js?v=50","extra.js?v=50","v5t.js?v=50","v5.js?v=50","estilo1.css?v=50","estilo2.css?v=50","estilo3.css?v=50","manifest.webmanifest","icon.svg","privacidad.html","normas.html"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}));self.clients.claim()});
self.addEventListener("fetch",function(e){var r=e.request,u=new URL(r.url);
 if(r.method!=="GET")return;
 var own=u.origin===location.origin,lib=u.hostname==="cdn.jsdelivr.net";
 if(!own&&!lib)return; /* Supabase y demás: siempre en directo, nunca de caché */
 if(own&&(r.mode==="navigate"||u.pathname.endsWith(".html"))){ /* páginas: primero red, si no hay conexión la copia guardada */
  e.respondWith(fetch(r).then(function(n){var cp=n.clone();caches.open(C).then(function(c){c.put(r,cp)});return n}).catch(function(){return caches.match(r).then(function(m){return m||caches.match("index.html")})}));return;}
 e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(n){var cp=n.clone();caches.open(C).then(function(c){c.put(r,cp)});return n})}));
});
