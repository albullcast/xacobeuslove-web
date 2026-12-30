var C="xl-p-4",VC="xl-video-1";
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf("xl-p-")===0&&x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
/* vídeos de la app: se bajan una vez y luego salen del móvil, también sin cobertura (el de MTX es muy grande y va siempre de la red) */
var VID=/\/media\/(intro|pie|perro|bici|obradoiro1|obradoiro2)\.mp4$/;
function trozo(m,rg){return m.blob().then(function(b){var n=b.size,q=/bytes=(\d+)-(\d*)/.exec(rg||""),a=q?+q[1]:0,z=q&&q[2]?Math.min(+q[2],n-1):n-1,h={"Content-Type":"video/mp4","Accept-Ranges":"bytes","Content-Length":String(z-a+1)};
 if(a>=n)return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+n}});if(q)h["Content-Range"]="bytes "+a+"-"+z+"/"+n;return new Response(b.slice(a,z+1,"video/mp4"),{status:q?206:200,headers:h})})}
function guarda(c,url,res){return c.put(url,res).then(function(){return c.keys()}).then(function(k){return Promise.all(k.filter(function(x){return x.url!==url&&new URL(x.url).pathname===new URL(url).pathname}).map(function(x){return c.delete(x)}))}).catch(function(){})}
var yendo={};
function video(e){var r=e.request,url=r.url,rg=r.headers.get("range"),cx=self.navigator&&navigator.connection;
 return caches.open(VC).then(function(c){return c.match(url).then(function(m){if(m)return trozo(m,rg);if(cx&&cx.saveData||yendo[url])return fetch(r);
  if(rg&&!/^bytes=0-$/.test(rg)){if(/^bytes=0-1$/.test(rg))return fetch(r);yendo[url]=1;e.waitUntil(new Promise(function(f){setTimeout(f,8000)}).then(function(){return fetch(url)}).then(function(n){return n.status===200?guarda(c,url,n):0}).catch(function(){}).then(function(){delete yendo[url]}));return fetch(r)}
  yendo[url]=1;return fetch(url).then(function(n){var t=+n.headers.get("content-length");if(n.status!==200||!t||!n.body){delete yendo[url];return n.status===200&&!rg?n:fetch(r)}
   e.waitUntil(guarda(c,url,n.clone()).then(function(){delete yendo[url]}));if(!rg)return n;
   return new Response(n.body,{status:206,headers:{"Content-Type":"video/mp4","Accept-Ranges":"bytes","Content-Length":String(t),"Content-Range":"bytes 0-"+(t-1)+"/"+t}})},function(x){delete yendo[url];throw x})})})}
self.addEventListener("fetch",function(e){var r=e.request,u=new URL(r.url);if(r.method==="GET"&&u.origin===location.origin&&VID.test(u.pathname)){e.respondWith(video(e));return}if(r.method!=="GET"||r.headers.has("range")||/\.(mp4|mp3)$/.test(u.pathname))return;
 if(u.origin!==location.origin&&!/(^|\.)(jsdelivr\.net|unpkg\.com|gstatic\.com|googleapis\.com)$/.test(u.hostname))return;
 e.respondWith(fetch(r).then(function(n){if(n&&(n.ok||n.type==="opaque")){var c=n.clone();caches.open(C).then(function(k){k.put(r,c)}).catch(function(){})}return n}).catch(function(){return caches.match(r).then(function(m){return m||Response.error()})}))});
function mias(){return clients.matchAll({type:"window",includeUncontrolled:true}).then(function(l){return l.filter(function(c){return c.url.indexOf(self.registration.scope)===0})})}
self.addEventListener("push",function(e){var d={};try{d=e.data?e.data.json():{}}catch(x){}
 e.waitUntil(mias().then(function(l){l.forEach(function(c){c.postMessage({k:"pull"})});if(l.some(function(c){return c.visibilityState==="visible"}))return;
  return self.registration.showNotification(d.title||"XACOBEUSLOVE",{body:d.body||"",tag:d.tag||"x",renotify:true,icon:"/app/icon-192.png",badge:"/app/icon-192.png",vibrate:[80,40,80],data:{url:d.url||"./"}})}))});
self.addEventListener("notificationclick",function(e){e.notification.close();var u=new URL((e.notification.data&&e.notification.data.url)||"./",self.registration.scope),k=u.searchParams.get("z");
 e.waitUntil(mias().then(function(l){for(var i=0;i<l.length;i++)if("focus"in l[i]){if(k)l[i].postMessage({k:k,b:u.searchParams.get("b")});return l[i].focus()}return clients.openWindow(u.href)}))});