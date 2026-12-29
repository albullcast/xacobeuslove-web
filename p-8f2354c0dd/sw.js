/* copia para usar sin cobertura; no toca la app de /app/ */
var C="xl-p-2";
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf("xl-p-")===0&&x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request,u=new URL(r.url);if(r.method!=="GET"||r.headers.has("range")||/\.(mp4|mp3)$/.test(u.pathname))return;
 if(u.origin!==location.origin&&!/(^|\.)(jsdelivr\.net|unpkg\.com|gstatic\.com|googleapis\.com)$/.test(u.hostname))return;
 e.respondWith(fetch(r).then(function(n){if(n&&(n.ok||n.type==="opaque")){var c=n.clone();caches.open(C).then(function(k){k.put(r,c)}).catch(function(){})}return n}).catch(function(){return caches.match(r).then(function(m){return m||Response.error()})}))});
/* avisos de reservas con la app cerrada; si está a la vista, solo se le dice que mire si hay novedades */
function mias(){return clients.matchAll({type:"window",includeUncontrolled:true}).then(function(l){return l.filter(function(c){return c.url.indexOf(self.registration.scope)===0})})}
self.addEventListener("push",function(e){var d={};try{d=e.data?e.data.json():{}}catch(x){}
 e.waitUntil(mias().then(function(l){l.forEach(function(c){c.postMessage({rsv:"pull"})});if(l.some(function(c){return c.visibilityState==="visible"}))return;
  return self.registration.showNotification(d.title||"XACOBEUSLOVE",{body:d.body||"",tag:d.tag||"rsv",renotify:true,icon:"/app/icon-192.png",badge:"/app/icon-192.png",vibrate:[80,40,80],data:{url:d.url||"./"}})}))});
self.addEventListener("notificationclick",function(e){e.notification.close();var u=new URL((e.notification.data&&e.notification.data.url)||"./",self.registration.scope),k=u.searchParams.get("z");
 e.waitUntil(mias().then(function(l){for(var i=0;i<l.length;i++)if("focus"in l[i]){if(k)l[i].postMessage({rsv:k,b:u.searchParams.get("b")});return l[i].focus()}return clients.openWindow(u.href)}))});