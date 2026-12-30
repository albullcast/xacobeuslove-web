var C="xl-p-5",VC="xl-video-1",CDN=/(^|\.)(jsdelivr\.net|unpkg\.com|gstatic\.com|googleapis\.com)$/;
/* al instalarse deja la app guardada para abrirla sin cobertura */
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(k){return Promise.all(["./","p.bin","v.html"].map(function(u){var x=new URL(u,self.registration.scope).href;return fetch(x,{cache:"no-cache"}).then(function(r){return r.ok?k.put(x,r):0}).catch(function(){})}))}))});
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
/* guardar una versión nueva quita la anterior del mismo archivo */
function sinq(x){var u=new URL(x);return u.origin+u.pathname}
function mete(k,url,n){return k.put(url,n).then(function(){return k.keys()}).then(function(l){return Promise.all(l.filter(function(q){return q.url!==url&&sinq(q.url)===sinq(url)}).map(function(q){return k.delete(q)}))}).catch(function(){})}
/* de fuera se pide de forma que se vea si ha ido bien: así nunca se guarda un error */
function pide(r){return new URL(r.url).origin===location.origin?fetch(r):fetch(r.url,{mode:"cors",credentials:"omit"}).catch(function(){return fetch(r)})}
/* lo que nunca cambia: del móvil */
function copia(e){var r=e.request;return caches.open(C).then(function(k){return k.match(r.url).then(function(m){return m||pide(r).then(function(n){if(n.ok)e.waitUntil(mete(k,r.url,n.clone()));return n})})})}
/* fotos e iconos: del móvil, y una vez al día se repasan por detrás */
function alterna(e){var r=e.request;return caches.open(C).then(function(k){return k.match(r.url).then(function(m){if(m&&Date.now()-new Date(m.headers.get("date")||0)<864e5)return m;
 var red=pide(r).then(function(n){if(n.ok)e.waitUntil(mete(k,r.url,n.clone()));return n});if(!m)return red;e.waitUntil(red.catch(function(){}));return m})})}
/* la puerta: sale al momento la copia del móvil y por detrás se deja la última para la próxima vez */
function puerta(e){var r=e.request,key=sinq(r.url);return caches.open(C).then(function(k){return k.match(key).then(function(m){var red=fetch(r.url,{cache:"no-cache"}).then(function(n){if(n.ok)e.waitUntil(k.put(key,n.clone()).catch(function(){}));return n});
 if(!m)return red;e.waitUntil(red.catch(function(){}));return m})})}
/* la app: manda la red, pero si tarda más de segundo y medio sale la copia del móvil; lo que llegue tarde queda para la próxima vez */
function carrera(e){var r=e.request,u=new URL(r.url),ya=u.searchParams.has("f"),key=u.origin===location.origin?sinq(r.url):r.url;
 return caches.open(C).then(function(k){var red=pide(r).then(function(n){if(n.ok){var c=n.clone();e.waitUntil(k.put(key,c).catch(function(){}))}return n});
  return k.match(key).then(function(m){if(!m||ya)return red;return new Promise(function(si){var t=setTimeout(function(){si(m)},1500);red.then(function(n){clearTimeout(t);si(n.ok?n:m)},function(){clearTimeout(t);si(m)});e.waitUntil(red.catch(function(){}))})})})}
self.addEventListener("fetch",function(e){var r=e.request,u=new URL(r.url),own=u.origin===location.origin,p=u.pathname;if(r.method!=="GET")return;
 if(own&&VID.test(p)){e.respondWith(video(e));return}
 if(r.headers.has("range")||/\.(mp4|mp3|txt)$/.test(p)||(own?p.indexOf("/t-")===0:!CDN.test(u.hostname)))return;
 if(r.mode==="navigate"){e.respondWith(puerta(e));return}
 if(/\.woff2$/.test(p)||(own?u.searchParams.has("v")&&!/\.html$/.test(p):/@\d+\.\d+\.\d+\//.test(p)))e.respondWith(copia(e));
 else if(/\.(bin|html|webmanifest)$/.test(p)||!own)e.respondWith(carrera(e));
 else e.respondWith(alterna(e))});
function mias(){return clients.matchAll({type:"window",includeUncontrolled:true}).then(function(l){return l.filter(function(c){return c.url.indexOf(self.registration.scope)===0&&c.url.indexOf("/v.html")<0})})}
self.addEventListener("push",function(e){var d={};try{d=e.data?e.data.json():{}}catch(x){}
 e.waitUntil(mias().then(function(l){l.forEach(function(c){c.postMessage({k:"pull"})});if(l.some(function(c){return c.visibilityState==="visible"}))return;
  return self.registration.showNotification(d.title||"XACOBEUSLOVE",{body:d.body||"",tag:d.tag||"x",renotify:true,icon:"/app/icon-192.png",badge:"/app/icon-192.png",vibrate:[80,40,80],data:{url:d.url||"./"}})}))});
self.addEventListener("notificationclick",function(e){e.notification.close();var u=new URL((e.notification.data&&e.notification.data.url)||"./",self.registration.scope),k=u.searchParams.get("z");
 e.waitUntil(mias().then(function(l){for(var i=0;i<l.length;i++)if("focus"in l[i]){if(k)l[i].postMessage({k:k,b:u.searchParams.get("b")});return l[i].focus()}return clients.openWindow(u.href)}))});
