/* XACOBEUSLOVE · v26 · DESCARGAR RUTA PARA SIN COBERTURA
   En el Mapa: botón para guardar en el móvil el Camino elegido (etapas, km, pueblos con sus coordenadas,
   servicios y negocios con su teléfono y avisos de Camino Alerta) y para bajar la ruta en GPX para
   apps de mapas sin conexión. Sin cobertura, la app usa lo guardado: guía de etapas, servicios y avisos. */
(function(){
var TX={
 es:{dl:"📥 Descargar ruta para sin cobertura",dl_s:"Guarda en el móvil las etapas, los pueblos, los servicios con su teléfono y los avisos de este Camino, para tenerlo todo aunque no haya señal.",
  saved:"✅ Ruta guardada el {d}: {e} etapas, {s} servicios, {a} avisos",upd:"🔄 Actualizar ruta guardada",guide:"📖 Ver ruta guardada",gpx:"🧭 Descargar GPX (para mapas sin conexión)",
  gpx_s:"Ábrelo con Organic Maps, OsmAnd o Wikiloc, con el mapa de la zona descargado, para ver el trazado sin cobertura.",
  ok:"Ruta guardada en el móvil ✅",off:"📴 Sin cobertura: usando la ruta guardada el {d}",nooff:"📴 Sin cobertura y sin ruta guardada para este Camino. Cuando tengas señal, pulsa «Descargar ruta».",
  g_t:"Ruta guardada",st:"Etapa",serv:"Servicios",al:"Avisos",none:"Sin servicios guardados en este pueblo",back:"← Volver al mapa",sos:"🆘 Emergencias 112",
  gps_t:"📍 Tu posición (funciona sin datos, con el GPS)",near:"Estás cerca de {p} · faltan {k} km hasta {n}",need:"Pulsa «¿Dónde estoy?» en el mapa para situarte",saving:"Guardando…"},
 gl:{dl:"📥 Descargar ruta para sen cobertura",dl_s:"Garda no móbil as etapas, as vilas, os servizos co seu teléfono e os avisos deste Camiño, para telo todo aínda que non haxa sinal.",
  saved:"✅ Ruta gardada o {d}: {e} etapas, {s} servizos, {a} avisos",upd:"🔄 Actualizar ruta gardada",guide:"📖 Ver ruta gardada",gpx:"🧭 Descargar GPX (para mapas sen conexión)",
  gpx_s:"Ábreo con Organic Maps, OsmAnd ou Wikiloc, co mapa da zona descargado, para ver o trazado sen cobertura.",
  ok:"Ruta gardada no móbil ✅",off:"📴 Sen cobertura: usando a ruta gardada o {d}",nooff:"📴 Sen cobertura e sen ruta gardada para este Camiño. Cando teñas sinal, preme «Descargar ruta».",
  g_t:"Ruta gardada",st:"Etapa",serv:"Servizos",al:"Avisos",none:"Sen servizos gardados nesta vila",back:"← Volver ao mapa",sos:"🆘 Emerxencias 112",
  gps_t:"📍 A túa posición (funciona sen datos, co GPS)",near:"Estás preto de {p} · faltan {k} km ata {n}",need:"Preme «Onde estou?» no mapa para situarte",saving:"Gardando…"},
 en:{dl:"📥 Download route for no signal",dl_s:"Saves the stages, towns, services with their phone numbers and alerts of this Camino on your phone, so you have everything even without signal.",
  saved:"✅ Route saved on {d}: {e} stages, {s} services, {a} alerts",upd:"🔄 Update saved route",guide:"📖 View saved route",gpx:"🧭 Download GPX (for offline maps)",
  gpx_s:"Open it with Organic Maps, OsmAnd or Wikiloc, with the area map downloaded, to see the track without signal.",
  ok:"Route saved on your phone ✅",off:"📴 No signal: using the route saved on {d}",nooff:"📴 No signal and no saved route for this Camino. When you have signal, tap «Download route».",
  g_t:"Saved route",st:"Stage",serv:"Services",al:"Alerts",none:"No saved services in this town",back:"← Back to map",sos:"🆘 Emergency 112",
  gps_t:"📍 Your position (works without data, using GPS)",near:"You are near {p} · {k} km to {n}",need:"Tap «Where am I?» on the map to locate yourself",saving:"Saving…"}};
function tx(k){var l=(typeof S!=="undefined"&&S.lang)||"es";return (TX[l]&&TX[l][k])||(l==="gl"?TX.es[k]:null)||(l==="es"?TX.es[k]:null)||TX.en[k]||TX.es[k]||k}
var PFX="xl_ruta_off:";
function keyOf(c){return PFX+camIdx(c)}
function getOff(c){try{return JSON.parse(localStorage.getItem(keyOf(c))||"null")}catch(e){return null}}
function fdate(ts){var d=new Date(ts),l=(typeof S!=="undefined"&&S.lang)||"es";try{return d.toLocaleDateString(l)+" "+d.toLocaleTimeString(l,{hour:"2-digit",minute:"2-digit"})}catch(e){return d.toLocaleString()}}
function online(){return navigator.onLine!==false}
function sameTown(a,b){return String(a||"").toLowerCase().trim()===String(b||"").toLowerCase().trim()}

async function download(c,btn){
 if(btn){btn.disabled=true;btn.textContent=tx("saving")}
 try{if(online()&&typeof cloud==="function"&&cloud()){try{if(typeof loadNeg==="function")await loadNeg()}catch(e){}try{if(typeof loadAlerts==="function")await loadAlerts()}catch(e){}}}catch(e){}
 var ci=camIdx(c),RS=stagesOf(c),T=townsList(c),co={};T.forEach(function(x){if(COORD[x])co[x]=COORD[x]});
 var neg=(R.neg||[]).filter(function(n){return (n.camino!=null&&camIdx(n.camino)===ci)||T.some(function(x){return sameTown(x,n.town)})})
  .map(function(n){return{name:n.name,kind:n.kind,category:n.category,town:n.town,stage:n.stage,phone:n.phone,price_eur:n.price_eur,url:n.url,lat:n.lat,lng:n.lng,description:n.description}});
 var al=(typeof alList==="function"?alList():(R.alerts||[])).filter(function(a){return camIdx(a.camino)===ci})
  .map(function(a){return{kind:a.kind,note:a.note,stage:a.stage,town:a.town,lat:a.lat,lng:a.lng,created_at:a.created_at,expires_at:a.expires_at}});
 var o={camino:c,ts:Date.now(),stages:RS.map(function(s){return{id:s.id,a:s.a,b:s.b,km:s.km}}),coords:co,neg:neg,alerts:al};
 try{localStorage.setItem(keyOf(c),JSON.stringify(o))}catch(e){}
 /* que el navegador no borre lo guardado y que la app entera quede en el móvil */
 try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
 try{if(window.caches){var cc=await caches.keys();var n=cc.filter(function(k){return k.indexOf("xl-app-")===0})[0];if(n){var cache=await caches.open(n);
  var urls=[].slice.call(document.scripts).map(function(s){return s.src}).concat([].slice.call(document.querySelectorAll('link[rel=stylesheet]')).map(function(l){return l.href})).filter(function(u){return u&&u.indexOf(location.origin)===0});
  await Promise.all(urls.map(function(u){return cache.match(u).then(function(m){if(!m)return cache.add(u).catch(function(){})})}))}}}catch(e){}
 toast(tx("ok"));if(typeof vMap==="function")vMap()}

function gpx(c){var T=townsList(c),pts=T.map(function(x){return COORD[x]?[x,COORD[x]]:null}).filter(Boolean);
 function e(s){return String(s).replace(/[&<>"]/g,function(ch){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch]})}
 var g='<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="XACOBEUSLOVE" xmlns="http://www.topografix.com/GPX/1/1">\n<metadata><name>'+e(camName(c))+'</name></metadata>\n'+
  pts.map(function(p,i){return'<wpt lat="'+p[1][0]+'" lon="'+p[1][1]+'"><name>'+e((i+1)+". "+p[0])+'</name></wpt>'}).join("\n")+
  '\n<trk><name>'+e(camName(c))+'</name><trkseg>\n'+pts.map(function(p){return'<trkpt lat="'+p[1][0]+'" lon="'+p[1][1]+'"/>'}).join("\n")+'\n</trkseg></trk>\n</gpx>\n';
 var b=new Blob([g],{type:"application/gpx+xml"}),a=document.createElement("a");a.href=URL.createObjectURL(b);
 a.download="XACOBEUSLOVE_"+camName(c).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^A-Za-z0-9]+/g,"_")+".gpx";document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500)}

function card(c){var o=getOff(c),h='<div class="card" id="offCard"><b>'+tx("dl")+'</b><div style="font-size:13px;color:var(--mut);margin:4px 0 8px">'+tx("dl_s")+'</div>';
 if(o)h+='<div style="font-size:13px;margin-bottom:8px">'+tx("saved").replace("{d}",fdate(o.ts)).replace("{e}",o.stages.length).replace("{s}",o.neg.length).replace("{a}",o.alerts.length)+'</div>';
 h+='<div class="row" style="flex-wrap:wrap;gap:8px">'+(online()?'<button class="btn s g" id="offDl">'+(o?tx("upd"):tx("dl"))+'</button>':'')+(o?'<button class="btn s" id="offGuide">'+tx("guide")+'</button>':'')+'</div>'+
  '<div style="margin-top:10px"><button class="btn s" id="offGpx">'+tx("gpx")+'</button><div style="font-size:12px;color:var(--mut);margin-top:4px">'+tx("gpx_s")+'</div></div></div>';
 return h}

function nearest(o){if(typeof GPS==="undefined"||!GPS)return null;var best=null,bd=1e9;o.stages.forEach(function(s,i){var p=o.coords[s.a];if(p){var d=kmTo(GPS,p);if(d<bd){bd=d;best=i}}});
 var last=o.stages[o.stages.length-1];if(last&&o.coords[last.b]&&kmTo(GPS,o.coords[last.b])<bd)return{p:last.b,k:0,n:last.b};
 if(best==null)return null;var s=o.stages[best],nb=o.coords[s.b];return{p:s.a,k:nb?Math.round(kmTo(GPS,nb)):s.km,n:s.b}}

function guide(c){var o=getOff(c),v=$("view");if(!o||!v)return;
 var h='<button class="btn s" id="offBack" style="margin-bottom:10px">'+tx("back")+'</button><h2>📖 '+tx("g_t")+'</h2><p class="sub">'+esc(camName(c))+' · '+fdate(o.ts)+'</p>'+
  '<a class="btn" href="tel:112" style="display:block;text-align:center;background:#C0392B !important;color:#fff !important;text-decoration:none;margin-bottom:10px">'+tx("sos")+'</a>';
 var nr=nearest(o);h+='<div class="card"><b>'+tx("gps_t")+'</b><div style="font-size:13px;margin-top:4px">'+(nr?esc(tx("near").replace("{p}",nr.p).replace("{k}",nr.k).replace("{n}",nr.n)):tx("need"))+'</div></div>';
 o.stages.forEach(function(s){var sv=o.neg.filter(function(n){return sameTown(n.town,s.b)||(n.stage!=null&&+n.stage===+s.id&&!n.town)}),
   al=o.alerts.filter(function(a){return +a.stage===+s.id||sameTown(a.town,s.a)||sameTown(a.town,s.b)});
  h+='<div class="card"><b>'+tx("st")+' '+s.id+' · '+esc(s.a)+' → '+esc(s.b)+'</b> <span class="tag">'+s.km+' km</span>';
  if(al.length)h+='<div style="margin-top:6px;font-size:13px;color:#A33"><b>⚠️ '+tx("al")+':</b> '+al.map(function(a){return esc((a.kind||"")+(a.note?": "+a.note:""))}).join(" · ")+'</div>';
  h+='<div style="margin-top:6px;font-size:13px"><b>'+tx("serv")+' · '+esc(s.b)+'</b>'+(sv.length?sv.map(function(n){return'<div style="margin-top:3px">'+esc(n.name)+(n.category?' <span style="color:var(--mut)">('+esc(n.category)+')</span>':'')+(n.price_eur?' · '+esc(n.price_eur)+' €':'')+(n.phone?' · <a href="tel:'+esc(String(n.phone).replace(/\s/g,""))+'">📞 '+esc(n.phone)+'</a>':'')+'</div>'}).join(""):'<div style="color:var(--mut)">'+tx("none")+'</div>')+'</div></div>'});
 v.innerHTML=h;$("offBack").onclick=function(){vMap()};window.scrollTo(0,0)}

/* sin cobertura: la app usa los servicios y avisos guardados */
function useOffline(){if(online())return;var o=getOff(S.me&&S.me.camino);if(!o)return;
 if(!R.neg||!R.neg.length)R.neg=o.neg.slice();
 if(!R.alerts||!R.alerts.length)R.alerts=o.alerts.slice()}

if(typeof vMap==="function"){var _vMap26=vMap;vMap=function(){var r=_vMap26.apply(this,arguments);
 try{if(S.mSub&&S.mSub!=="map")return r;var v=$("view");if(!v)return r;var c=S.me.camino,first=v.querySelector(".card");
  var ban="";if(!online()){var o=getOff(c);ban='<div class="card" style="background:#FFF6DD;border-left:4px solid #E0A526;font-size:13px">'+(o?tx("off").replace("{d}",fdate(o.ts)):tx("nooff"))+'</div>'}
  if(first)first.insertAdjacentHTML("afterend",ban+card(c));
  var b=$("offDl");if(b)b.onclick=function(){download(c,b)};var g=$("offGuide");if(g)g.onclick=function(){guide(c)};var x=$("offGpx");if(x)x.onclick=function(){gpx(c)}}catch(e){}
 return r}}
window.addEventListener("offline",function(){useOffline();try{if(S.tab==="map"||document.getElementById("offCard"))vMap()}catch(e){}});
window.addEventListener("online",function(){try{if(document.getElementById("offCard"))vMap()}catch(e){}});
setTimeout(useOffline,1500);
window.xlRuta={download:download,guide:guide,gpx:gpx,get:getOff};
})();
