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
  gps_t:"📍 Your position (works without data, using GPS)",near:"You are near {p} · {k} km to {n}",need:"Tap «Where am I?» on the map to locate yourself",saving:"Saving…"},
 pt:{dl:"📥 Descarregar rota para sem rede",dl_s:"Guarda no telemóvel as etapas, as localidades, os serviços com o seu telefone e os avisos deste Caminho, para teres tudo mesmo sem sinal.",
  saved:"✅ Rota guardada a {d}: {e} etapas, {s} serviços, {a} avisos",upd:"🔄 Atualizar rota guardada",guide:"📖 Ver rota guardada",gpx:"🧭 Descarregar GPX (para mapas sem ligação)",
  gpx_s:"Abre-o com Organic Maps, OsmAnd ou Wikiloc, com o mapa da zona descarregado, para veres o trajeto sem rede.",
  ok:"Rota guardada no telemóvel ✅",off:"📴 Sem rede: a usar a rota guardada a {d}",nooff:"📴 Sem rede e sem rota guardada para este Caminho. Quando tiveres sinal, toca em «Descarregar rota».",
  g_t:"Rota guardada",st:"Etapa",serv:"Serviços",al:"Avisos",none:"Sem serviços guardados nesta localidade",back:"← Voltar ao mapa",sos:"🆘 Emergência 112",
  gps_t:"📍 A tua posição (funciona sem dados, com o GPS)",near:"Estás perto de {p} · faltam {k} km até {n}",need:"Toca em «Onde estou?» no mapa para te localizares",saving:"A guardar…"},
 fr:{dl:"📥 Télécharger l’itinéraire hors réseau",dl_s:"Enregistre sur votre téléphone les étapes, les villages, les services avec leur téléphone et les alertes de ce Chemin, pour tout avoir même sans réseau.",
  saved:"✅ Itinéraire enregistré le {d} : {e} étapes, {s} services, {a} alertes",upd:"🔄 Mettre à jour l’itinéraire",guide:"📖 Voir l’itinéraire enregistré",gpx:"🧭 Télécharger le GPX (cartes hors ligne)",
  gpx_s:"Ouvrez-le avec Organic Maps, OsmAnd ou Wikiloc, avec la carte de la zone téléchargée, pour voir le tracé sans réseau.",
  ok:"Itinéraire enregistré sur votre téléphone ✅",off:"📴 Pas de réseau : itinéraire enregistré le {d}",nooff:"📴 Pas de réseau et aucun itinéraire enregistré pour ce Chemin. Avec du réseau, touchez « Télécharger l’itinéraire ».",
  g_t:"Itinéraire enregistré",st:"Étape",serv:"Services",al:"Alertes",none:"Aucun service enregistré dans ce village",back:"← Retour à la carte",sos:"🆘 Urgences 112",
  gps_t:"📍 Votre position (sans données, avec le GPS)",near:"Vous êtes près de {p} · encore {k} km jusqu’à {n}",need:"Touchez « Où suis-je ? » sur la carte pour vous situer",saving:"Enregistrement…"},
 it:{dl:"📥 Scarica il percorso per quando non c’è campo",dl_s:"Salva sul telefono le tappe, i paesi, i servizi con il loro telefono e gli avvisi di questo Cammino, per avere tutto anche senza segnale.",
  saved:"✅ Percorso salvato il {d}: {e} tappe, {s} servizi, {a} avvisi",upd:"🔄 Aggiorna il percorso salvato",guide:"📖 Vedi il percorso salvato",gpx:"🧭 Scarica GPX (per mappe offline)",
  gpx_s:"Aprilo con Organic Maps, OsmAnd o Wikiloc, con la mappa della zona scaricata, per vedere il tracciato senza campo.",
  ok:"Percorso salvato sul telefono ✅",off:"📴 Senza campo: uso il percorso salvato il {d}",nooff:"📴 Senza campo e nessun percorso salvato per questo Cammino. Quando hai segnale, tocca «Scarica il percorso».",
  g_t:"Percorso salvato",st:"Tappa",serv:"Servizi",al:"Avvisi",none:"Nessun servizio salvato in questo paese",back:"← Torna alla mappa",sos:"🆘 Emergenze 112",
  gps_t:"📍 La tua posizione (senza dati, con il GPS)",near:"Sei vicino a {p} · mancano {k} km a {n}",need:"Tocca «Dove sono?» sulla mappa per localizzarti",saving:"Salvataggio…"},
 de:{dl:"📥 Route für Funklöcher herunterladen",dl_s:"Speichert die Etappen, Orte, Dienste mit Telefonnummer und Warnungen dieses Weges auf deinem Handy, damit du alles auch ohne Netz hast.",
  saved:"✅ Route gespeichert am {d}: {e} Etappen, {s} Dienste, {a} Warnungen",upd:"🔄 Gespeicherte Route aktualisieren",guide:"📖 Gespeicherte Route ansehen",gpx:"🧭 GPX herunterladen (für Offline-Karten)",
  gpx_s:"Öffne sie mit Organic Maps, OsmAnd oder Wikiloc, mit heruntergeladener Karte der Gegend, um den Weg ohne Netz zu sehen.",
  ok:"Route auf dem Handy gespeichert ✅",off:"📴 Kein Netz: gespeicherte Route vom {d}",nooff:"📴 Kein Netz und keine gespeicherte Route für diesen Weg. Mit Netz auf «Route herunterladen» tippen.",
  g_t:"Gespeicherte Route",st:"Etappe",serv:"Dienste",al:"Warnungen",none:"Keine gespeicherten Dienste in diesem Ort",back:"← Zurück zur Karte",sos:"🆘 Notruf 112",
  gps_t:"📍 Deine Position (ohne Daten, per GPS)",near:"Du bist bei {p} · noch {k} km bis {n}",need:"Tippe auf der Karte auf «Wo bin ich?», um dich zu orten",saving:"Wird gespeichert…"},
 ja:{dl:"📥 圏外用にルートをダウンロード",dl_s:"この巡礼路のステージ、町、電話番号付きのサービス、警告をスマホに保存し、電波がなくても使えるようにします。",
  saved:"✅ {d} に保存済み：{e} ステージ、{s} サービス、{a} 警告",upd:"🔄 保存したルートを更新",guide:"📖 保存したルートを見る",gpx:"🧭 GPXをダウンロード（オフライン地図用）",
  gpx_s:"Organic Maps、OsmAnd、Wikilocで開き、地域の地図をダウンロードしておけば、圏外でも道筋が見られます。",
  ok:"ルートをスマホに保存しました ✅",off:"📴 圏外：{d} に保存したルートを使用中",nooff:"📴 圏外で、この巡礼路の保存ルートがありません。電波があるときに「ルートをダウンロード」を押してください。",
  g_t:"保存したルート",st:"ステージ",serv:"サービス",al:"警告",none:"この町に保存されたサービスはありません",back:"← 地図に戻る",sos:"🆘 緊急通報 112",
  gps_t:"📍 現在地（データ不要・GPS）",near:"{p} の近くです · {n} まで残り {k} km",need:"地図の「現在地」を押して位置を確認してください",saving:"保存中…"},
 ko:{dl:"📥 신호 없는 곳을 위해 경로 다운로드",dl_s:"이 순례길의 구간, 마을, 전화번호가 있는 서비스와 경고를 휴대폰에 저장해 신호가 없어도 볼 수 있게 합니다.",
  saved:"✅ {d}에 저장됨: 구간 {e}개, 서비스 {s}개, 경고 {a}개",upd:"🔄 저장된 경로 업데이트",guide:"📖 저장된 경로 보기",gpx:"🧭 GPX 다운로드 (오프라인 지도용)",
  gpx_s:"Organic Maps, OsmAnd 또는 Wikiloc에서 열고 해당 지역 지도를 받아 두면 신호 없이도 경로를 볼 수 있습니다.",
  ok:"경로를 휴대폰에 저장했습니다 ✅",off:"📴 신호 없음: {d}에 저장한 경로 사용 중",nooff:"📴 신호가 없고 이 순례길의 저장된 경로가 없습니다. 신호가 있을 때 «경로 다운로드»를 누르세요.",
  g_t:"저장된 경로",st:"구간",serv:"서비스",al:"경고",none:"이 마을에 저장된 서비스가 없습니다",back:"← 지도로 돌아가기",sos:"🆘 긴급 112",
  gps_t:"📍 내 위치 (데이터 없이 GPS로)",near:"{p} 근처입니다 · {n}까지 {k} km",need:"지도에서 «내 위치»를 눌러 위치를 확인하세요",saving:"저장 중…"},
 zh:{dl:"📥 下载路线（无信号时使用）",dl_s:"把这条朝圣之路的各段、城镇、带电话的服务和警报保存到手机上，没有信号也能查看。",
  saved:"✅ 已于 {d} 保存：{e} 段，{s} 项服务，{a} 条警报",upd:"🔄 更新已保存的路线",guide:"📖 查看已保存的路线",gpx:"🧭 下载 GPX（离线地图用）",
  gpx_s:"用 Organic Maps、OsmAnd 或 Wikiloc 打开，并提前下载该地区地图，无信号时也能看到路线。",
  ok:"路线已保存到手机 ✅",off:"📴 无信号：正在使用 {d} 保存的路线",nooff:"📴 无信号，且没有这条路线的保存数据。有信号时请点「下载路线」。",
  g_t:"已保存的路线",st:"第",serv:"服务",al:"警报",none:"此城镇没有保存的服务",back:"← 返回地图",sos:"🆘 紧急电话 112",
  gps_t:"📍 你的位置（无需数据，使用 GPS）",near:"你在 {p} 附近 · 距 {n} 还有 {k} 公里",need:"在地图上点「我在哪」来定位",saving:"保存中…"}};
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
 h+='<div class="row" style="flex-wrap:wrap;gap:8px">'+(online()?'<button class="btn s g" id="offDl" style="white-space:normal;max-width:100%;text-align:left">'+(o?tx("upd"):tx("dl"))+'</button>':'')+(o?'<button class="btn s" id="offGuide">'+tx("guide")+'</button>':'')+'</div>'+
  '<div style="margin-top:10px"><button class="btn s" id="offGpx" style="white-space:normal;max-width:100%;text-align:left">'+tx("gpx")+'</button><div style="font-size:12px;color:var(--mut);margin-top:4px">'+tx("gpx_s")+'</div></div></div>';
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

/* al cambiar de modo, se quita la presentación del modo anterior si seguía en pantalla,
   para que nunca se quede la de otro modo (por ejemplo «En bici» al elegir «A pie») */
if(typeof setMode==="function"){var _setMode26=setMode;setMode=function(m){try{if(m!==curMode()){var o=document.getElementById("bkSplash");if(o){try{o.querySelectorAll("video").forEach(function(v){v.pause()})}catch(e){}o.remove()}}}catch(e){}
 return _setMode26.apply(this,arguments)};
 try{var w=document.getElementById("modeSw");if(w)[].forEach.call(w.querySelectorAll("button"),function(x){x.onclick=function(){setMode(x.dataset.m)}})}catch(e){}}

/* PERFIL: «Cómo haces el Camino» con las tres opciones (a pie, en bici y con perro) */
if(typeof vMe==="function"&&typeof setMode==="function"){var _vMe26=vMe;vMe=function(){var r=_vMe26.apply(this,arguments);
 try{var c=$("bkCard");if(c&&!$("bkD")){var seg=c.querySelector(".seg"),m=curMode();
  seg.insertAdjacentHTML("beforeend",'<button id="bkD">🐾 '+esc(t("dg_dog"))+'</button>');
  ["bkW","bkB","bkD"].forEach(function(id,i){var b=$(id);if(!b)return;b.className=(["walk","bike","dog"][i]===m?"on":"");
   b.onclick=function(){setMode(["walk","bike","dog"][i]);setTimeout(function(){try{vMe()}catch(e){}},50)}})}}catch(e){}
 return r}}
window.xlRuta={download:download,guide:guide,gpx:gpx,get:getOff};
})();
