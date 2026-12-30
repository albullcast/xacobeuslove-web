/* Página privada: copia para usarla sin cobertura. No toca la app de /app/ ni guarda nada de otros sitios. */
var C = "wt-e434b29ce457", F = ["./", "t.bin", "manifest.webmanifest"];
self.addEventListener("install", function(e){ e.waitUntil(caches.open(C).then(function(c){ return c.addAll(F).then(function(){ return c.add("/app/icon-192.png").catch(function(){}); }); })); self.skipWaiting(); });
self.addEventListener("activate", function(e){ e.waitUntil(caches.keys().then(function(k){ return Promise.all(k.filter(function(x){ return x.indexOf("wt-") === 0 && x !== C; }).map(function(x){ return caches.delete(x); })); }).then(function(){ return self.clients.claim(); })); });
self.addEventListener("fetch", function(e){
  var r = e.request, u = new URL(r.url);
  if(r.method !== "GET" || u.origin !== location.origin || (u.pathname.indexOf(new URL(self.registration.scope).pathname) !== 0 && u.pathname !== "/app/icon-192.png")) return;   /* lo demás, siempre en directo */
  var pagina = r.mode === "navigate" || /\/(index\.html)?$/.test(u.pathname), clave = pagina ? "./" : r;
  /* primero la red (así llegan las versiones nuevas); sin cobertura, la copia guardada */
  e.respondWith(fetch(r, {cache:"no-cache"}).then(function(n){ if(n && n.ok){ var cp = n.clone(); caches.open(C).then(function(c){ c.put(clave, cp); }).catch(function(){}); } return n; })
    .catch(function(){ return caches.match(clave, {ignoreSearch:true}).then(function(m){ return m || Response.error(); }); }));
});
