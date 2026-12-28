/* copia para usar sin cobertura; no toca la app de /app/ */
var C="xl-p-1";
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf("xl-p-")===0&&x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request,u=new URL(r.url);if(r.method!=="GET"||r.headers.has("range")||/\.(mp4|mp3)$/.test(u.pathname))return;
 if(u.origin!==location.origin&&!/(^|\.)(jsdelivr\.net|unpkg\.com|gstatic\.com|googleapis\.com)$/.test(u.hostname))return;
 e.respondWith(fetch(r).then(function(n){if(n&&(n.ok||n.type==="opaque")){var c=n.clone();caches.open(C).then(function(k){k.put(r,c)}).catch(function(){})}return n}).catch(function(){return caches.match(r).then(function(m){return m||Response.error()})}))});
self.addEventListener("notificationclick",function(e){e.notification.close();e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(function(l){for(var i=0;i<l.length;i++)if(l[i].url.indexOf(self.registration.scope)===0&&"focus"in l[i])return l[i].focus();return clients.openWindow(self.registration.scope)}))});
