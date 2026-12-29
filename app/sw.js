var C="xl-app-v201",F=["./","index.html","letras/cormorant.woff2","letras/manrope.woff2","textos.js?v=67","app.js?v=96","extra.js?v=103","v5t.js?v=67","v5.js?v=93","v6t.js?v=66","v6.js?v=93","v7.js?v=88","v8.js?v=78","v9.js?v=82","v10.js?v=83","v11.js?v=90","v12.js?v=88","v13.js?v=99","v14.js?v=94","v15.js?v=101","v16.js?v=102","v17.js?v=2","v18.js?v=12","v19.js?v=5","rutas.js?v=2","rutas2.js?v=1","v20.js?v=2","v21.js?v=2","v22.js?v=2","v23.js?v=11","v24.js?v=22","v25.js?v=20","v26.js?v=6","v27.js?v=1","v28.js?v=3","v29.js?v=1","v30.js?v=1","v31.js?v=2","v32.js?v=1","v33.js?v=1","v34.js?v=2","v35.js?v=1","v36.js?v=1","v37.js?v=3","v38.js?v=1","v39.js?v=1","v40.js?v=5","v41.js?v=1","v42.js?v=3","v44.js?v=1","estilo7.css?v=3","media/perro.jpg","media/bici_video.jpg","estilo6.css?v=4","media/intro-poster.jpg","media/bici1.jpg","media/camino1.jpg","media/camisetas.jpg","estilo4.css?v=62","estilo5.css?v=77","media/noise.webp","media/grain.webp","icon-192.png","apple-touch-icon.png","estilo1.css?v=60","estilo2.css?v=60","estilo3.css?v=60","manifest.webmanifest?v=81","icon.svg","privacidad.html","normas.html"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}));self.clients.claim()});
self.addEventListener("fetch",function(e){var r=e.request,u=new URL(r.url);
 if(r.method!=="GET")return;
 var own=u.origin===location.origin,lib=u.hostname==="cdn.jsdelivr.net"||u.hostname==="unpkg.com";
 if(!own&&!lib)return;
 if(own&&/\.(mp4|mp3)$/.test(u.pathname))return; /* vídeo: siempre de la red (admite saltos) */ /* Supabase y demás: siempre en directo, nunca de caché */
 if(own&&(r.mode==="navigate"||u.pathname.endsWith(".html"))){ /* páginas: primero red, si no hay conexión la copia guardada */
  e.respondWith(fetch(r).then(function(n){var cp=n.clone();caches.open(C).then(function(c){c.put(r,cp)});return n}).catch(function(){return caches.match(r).then(function(m){return m||caches.match("index.html")})}));return;}
 e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(n){var cp=n.clone();caches.open(C).then(function(c){c.put(r,cp)});return n})}));
});

/* notificaciones push */
self.addEventListener("push",function(e){var d={};try{d=e.data?e.data.json():{}}catch(x){d={title:"XACOBEUSLOVE",body:e.data?e.data.text():""}}
 e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(function(cs){if(cs.some(function(c){return c.visibilityState==="visible"}))return;return self.registration.showNotification(d.title||"XACOBEUSLOVE",{body:d.body||"",tag:d.tag||"xl",renotify:true,icon:"icon-192.png",badge:"icon-192.png",vibrate:[80,40,80],data:{url:d.url||"./"}})}))});
self.addEventListener("notificationclick",function(e){e.notification.close();var u=new URL((e.notification.data&&e.notification.data.url)||"./",self.registration.scope).href;
 e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(function(cs){for(var i=0;i<cs.length;i++){if(cs[i].url.indexOf(self.registration.scope)===0&&"focus"in cs[i])return cs[i].focus()}return clients.openWindow(u)}))});
