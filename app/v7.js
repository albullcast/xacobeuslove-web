/* XACOBEUS LOVE · v7: alojamientos y ocio con datos reales de la base de datos, fáciles de usar */
var V7T={
"o_disco":["Discos y pubs", "Clubs & pubs", "Discotecas e pubs", "Boîtes et pubs", "Clubs & Pubs", "Discoteche e pub", "クラブ・パブ", "클럽·펍", "夜店和酒吧", "Discotecas e pubs"],
"o_evento":["Eventos y fiestas", "Events & fiestas", "Eventos e festas", "Événements et fêtes", "Events & Feste", "Eventi e feste", "イベント・祭り", "행사·축제", "活动和节庆", "Eventos e festas"],
"km_route":["a {n} km del Camino", "{n} km from the Camino", "a {n} km do Caminho", "à {n} km du Chemin", "{n} km vom Camino", "a {n} km dal Cammino", "カミーノから{n}km", "카미노에서 {n}km", "距朝圣路 {n} 公里", "a {n} km do Camiño"],
"on_route":["en el Camino", "on the Camino", "no Caminho", "sur le Chemin", "am Camino", "sul Cammino", "カミーノ沿い", "카미노 위", "在朝圣路上", "no Camiño"],
"t_ocio":["Ocio","Things to do","Lazer","Loisirs","Freizeit","Svago","レジャー","여가","休闲","Lecer"],
"aloj_s2":["Dónde dormir cerca de tu etapa. Toca «Llamar» o «Cómo llegar».","Where to sleep near your stage. Tap «Call» or «Directions».","Onde dormir perto da tua etapa. Toca «Ligar» ou «Como chegar».","Où dormir près de votre étape. Touchez « Appeler » ou « Itinéraire ».","Übernachten nahe deiner Etappe. Tippe auf «Anrufen» oder «Route».","Dove dormire vicino alla tua tappa. Tocca «Chiama» o «Indicazioni».","ステージ近くの宿。「電話」か「行き方」をタップ。","내 구간 근처 숙소. «전화» 또는 «길찾기»를 누르세요.","你这段路附近的住宿。点「打电话」或「路线」。","Onde durmir preto da túa etapa. Toca «Chamar» ou «Como chegar»."],
"ocio_s":["Qué hacer al llegar, a 4 km o menos del Camino: bares, pubs y discos, fiestas, vino, museos, actividades y descanso.", "What to do when you arrive, within 4 km of the Camino: bars, pubs and clubs, fiestas, wine, museums, activities and rest.", "O que fazer ao chegar, a 4 km ou menos do Caminho: bares, pubs e discotecas, festas, vinho, museus, atividades e descanso.", "Que faire à l'arrivée, à 4 km maximum du Chemin : bars, pubs et boîtes, fêtes, vin, musées, activités et repos.", "Was tun nach der Ankunft, höchstens 4 km vom Camino: Bars, Pubs und Clubs, Feste, Wein, Museen, Aktivitäten und Erholung.", "Cosa fare all'arrivo, entro 4 km dal Cammino: bar, pub e discoteche, feste, vino, musei, attività e relax.", "到着後の過ごし方（カミーノから4km以内）：バー、パブ・クラブ、祭り、ワイン、博物館、アクティビティ、休息。", "도착 후 할 일(카미노에서 4km 이내): 바, 펍·클럽, 축제, 와인, 박물관, 액티비티, 휴식.", "到达后做什么（距朝圣路4公里内）：酒吧、夜店、节庆、葡萄酒、博物馆、活动和休息。", "Que facer ao chegar, a 4 km ou menos do Camiño: bares, pubs e discotecas, festas, viño, museos, actividades e descanso."],
"f_all":["Todo","All","Tudo","Tout","Alle","Tutto","すべて","전체","全部","Todo"],
"aloj_hos":["Hostales","Hostels","Hostais","Hôtels simples","Hostals","Ostelli","オスタル","호스텔","旅舍","Hostais"],
"o_bar":["Bares y cafés","Bars & cafés","Bares e cafés","Bars et cafés","Bars & Cafés","Bar e caffè","バー・カフェ","바·카페","酒吧和咖啡馆","Bares e cafés"],
"o_bodega":["Vino","Wine","Vinho","Vin","Wein","Vino","ワイン","와인","葡萄酒","Viño"],
"o_museo":["Museos","Museums","Museus","Musées","Museen","Musei","博物館","박물관","博物馆","Museos"],
"o_act":["Actividades","Activities","Atividades","Activités","Aktivitäten","Attività","アクティビティ","액티비티","活动","Actividades"],
"o_spa":["Masajes","Massages","Massagens","Massages","Massagen","Massaggi","マッサージ","마사지","按摩","Masaxes"],
"o_tienda":["Tiendas","Shops","Lojas","Boutiques","Läden","Negozi","ショップ","상점","商店","Tendas"],
"call":["📞 Llamar","📞 Call","📞 Ligar","📞 Appeler","📞 Anrufen","📞 Chiama","📞 電話","📞 전화","📞 打电话","📞 Chamar"],
"howto":["🗺️ Cómo llegar","🗺️ Directions","🗺️ Como chegar","🗺️ Itinéraire","🗺️ Route","🗺️ Indicazioni","🗺️ 行き方","🗺️ 길찾기","🗺️ 路线","🗺️ Como chegar"],
"from_eur":["desde {n} €","from €{n}","desde {n} €","dès {n} €","ab {n} €","da {n} €","{n}€〜","{n}€부터","{n} 欧元起","desde {n} €"],
"neg_none":["Aún no hay sitios de este tipo en tu Camino. Búscalos en Google Maps:","No places of this kind on your Camino yet. Search Google Maps:","Ainda não há sítios deste tipo no teu Caminho. Procura no Google Maps:","Pas encore de lieux de ce type sur votre Chemin. Cherchez sur Google Maps :","Noch keine Orte dieser Art auf deinem Camino. Suche in Google Maps:","Ancora nessun posto di questo tipo sul tuo Cammino. Cerca su Google Maps:","この種類の場所はまだありません。Google マップで探す：","아직 이 종류의 장소가 없어요. Google 지도에서 찾기:","你的路线上还没有这类地点。在 Google 地图搜索：","Aínda non hai sitios deste tipo no teu Camiño. Búscaos en Google Maps:"],
"more_maps":["🔎 Ver más en Google Maps","🔎 More on Google Maps","🔎 Ver mais no Google Maps","🔎 Plus sur Google Maps","🔎 Mehr in Google Maps","🔎 Altro su Google Maps","🔎 Google マップでもっと見る","🔎 Google 지도에서 더 보기","🔎 在 Google 地图查看更多","🔎 Ver máis en Google Maps"]};
(function(){var LG=["es","en","pt","fr","de","it","ja","ko","zh","gl"];for(var k in V7T)LG.forEach(function(l,i){if(L[l])L[l][k]=V7T[k][i]})})();

var ALOJ_K=[["hotel","🏨","aloj_hot","hotel"],["rural","🏡","aloj_rur","casa rural"],["pension","🏠","aloj_pen","pensión"],["hostal","🛎️","aloj_hos","hostal"]];
var OCIO_K=[["bar","🍺","o_bar","bar"],["bodega","🍷","o_bodega","bodega vino"],["museo","🏛️","o_museo","museo"],["act","🧭","o_act","actividades turismo"],["disco","🪩","o_disco","pub discoteca"],["evento","🎉","o_evento","fiestas eventos"],["spa","💆","o_spa","masajes"],["tienda","🛍️","o_tienda","tienda"]];

async function loadNeg(){if(!cloud())return;var b="id,kind,category,name,town,camino,stage,price_eur,phone,url,description",q=await sb.from("negocios").select(b+",lat,lng,starts_at,ends_at,punto_venta").limit(1000);
 if(q.error)q=await sb.from("negocios").select(b+",lat,lng,starts_at,ends_at").limit(1000);
 if(q.error)q=await sb.from("negocios").select(b).limit(1000);if(!q.error)R.neg=q.data||[]}
/* distancia (km) de un punto a la ruta del Camino */
function kmToRoute(lat,lng,cam){var T=townsList(cam).map(function(x){return COORD[x]}).filter(Boolean),best=1e9,c=Math.cos(lat*Math.PI/180);
 function P(p){return[p[1]*111.32*c,p[0]*110.57]}var q=P([lat,lng]);
 for(var i=0;i<T.length;i++){var a=P(T[i]),b=P(T[i+1]||T[i]),dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy,u=L?Math.max(0,Math.min(1,((q[0]-a[0])*dx+(q[1]-a[1])*dy)/L)):0,x=a[0]+u*dx-q[0],y=a[1]+u*dy-q[1];best=Math.min(best,Math.sqrt(x*x+y*y))}return best}
function evOk(x){if(x.category!=="evento")return true;var now=Date.now(),s=x.starts_at?new Date(x.starts_at).getTime():0,e=x.ends_at?new Date(x.ends_at).getTime():s+6*3600000;return e>now&&s<now+45*86400000}
function evWhen(x){try{return new Date(x.starts_at).toLocaleString(S.lang==="gl"?"gl-ES":S.lang,{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}catch(e){return""}}
var _loadBiz7=loadBiz;loadBiz=async function(){await _loadBiz7();try{await loadNeg()}catch(e){}};

function mapsUrl(s){return"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(s)}
function telUrl(p){var d=String(p||"").replace(/[^\d+]/g,"");return d.length>=9?"tel:"+d:""}

var _vAlb7=vAlb;vAlb=function(){var tab=S.albTab;
 if(tab!=="aloj"&&tab!=="ocio"){_vAlb7();addOcioChip();return}
 S.albTab="alb";_vAlb7();S.albTab=tab;addOcioChip();
 var chips=document.querySelectorAll("#view .chips"),bar=chips[chips.length-1];if(!bar)return;
 bar.querySelectorAll("[data-a]").forEach(function(b){b.classList.toggle("on",b.dataset.a===tab)});
 while(bar.nextSibling)bar.parentNode.removeChild(bar.nextSibling);
 bar.insertAdjacentHTML("afterend",negView(tab));bindNeg(tab)};

function addOcioChip(){var a=document.querySelector('#view [data-a="aloj"]');if(!a||document.querySelector('#view [data-a="ocio"]'))return;
 a.insertAdjacentHTML("afterend",'<button class="chip'+(S.albTab==="ocio"?" on":"")+'" data-a="ocio">🎉 '+t("t_ocio")+'</button>');
 document.querySelector('#view [data-a="ocio"]').onclick=function(){S.albTab="ocio";S.negLim=30;save();vAlb()}}

function negView(tab){var oc=tab==="ocio",K=oc?OCIO_K:ALOJ_K,fk=oc?"ocioF":"alojF",f=S[fk]||"all",ci=camIdx(S.me.camino),me=S.me.stage||1;
 var all=(R.neg||[]).filter(function(x){if(camIdx(x.camino)!==ci||(oc?x.kind!=="ocio":x.kind==="ocio")||!evOk(x))return false;if(x.lat!=null&&x.lng!=null){if(x._kc!==S.me.camino){x._km=kmToRoute(+x.lat,+x.lng,S.me.camino);x._kc=S.me.camino}return x._km<=4}x._km=null;return true});
 var has={};all.forEach(function(x){has[oc?x.category:x.kind]=1});
 var K2=K.filter(function(k){return has[k[0]]});if(f!=="all"&&!has[f])f="all";
 var list=all.filter(function(x){return f==="all"||(oc?x.category:x.kind)===f}).sort(function(a,b){if(f==="evento")return new Date(a.starts_at)-new Date(b.starts_at);return Math.abs((a.stage||0)-me)-Math.abs((b.stage||0)-me)||(a.price_eur||0)-(b.price_eur||0)});
 var h='<p class="sub">'+t(oc?"ocio_s":"aloj_s2")+'</p>';
 if(K2.length>1)h+='<div class="chips nf">'+[["all","✨","f_all"]].concat(K2).map(function(k){return'<button class="chip'+(f===k[0]?" on":"")+'" data-nf="'+k[0]+'">'+k[1]+' '+t(k[2])+'</button>'}).join("")+'</div>';
 if(!list.length){var T=townsList(S.me.camino);h+='<p class="sub">'+t("neg_none")+'</p>';
  T.forEach(function(town,i){h+='<div class="card"><div class="row" style="margin-bottom:8px"><span class="dn">'+(i+1)+'</span><b class="grow">'+esc(town)+'</b></div><div class="agrid">'+K.map(function(k){return'<a class="btn s o" target="_blank" rel="noopener" href="'+mapsUrl(k[3]+" "+town)+'">'+k[1]+' '+t(k[2])+'</a>'}).join("")+'</div></div>'});return h}
 var lastTown=null,lim=S.negLim||30,more=list.length-lim;if(more>0)list=list.slice(0,lim);
 list.forEach(function(x){var k=K.filter(function(k){return k[0]===(oc?x.category:x.kind)})[0]||K[0],tel=telUrl(x.phone);
  if(x.town!==lastTown){lastTown=x.town;h+='<h3 class="ntown">📍 '+esc(x.town)+(x.stage===me?' <span class="tag g">'+t("you_here")+'</span>':'')+'</h3>'}
  h+='<div class="card neg"><div class="row"><div class="av" style="background:'+(oc?"var(--gold)":"var(--blue2)")+'">'+k[1]+'</div><div class="grow"><b>'+esc(x.name)+'</b><div style="font-size:13px;color:var(--mut)">'+t(k[2])+(x.price_eur!=null?' · '+t("from_eur").replace("{n}",esc(x.price_eur)):'')+(x._km!=null?' · '+(x._km<.3?t("on_route"):t("km_route").replace("{n}",x._km.toFixed(1).replace(".",/^(en|ja|ko|zh)$/.test(S.lang)?".":","))):'')+'</div>'+(x.category==="evento"&&x.starts_at?'<div class="evw">📅 '+esc(evWhen(x))+'</div>':'')+'</div></div>'+
   (x.description?'<p style="font-size:14px;margin:8px 0 0">'+esc(x.description)+'</p>':'')+
   '<div class="nbtn">'+(tel?'<a class="btn s g" href="'+tel+'">'+t("call")+'</a>':'')+'<a class="btn s o" target="_blank" rel="noopener" href="'+(x.lat!=null?mapsUrl(x.lat+","+x.lng):mapsUrl(x.name.replace(/ · prueba$/,"")+", "+x.town))+'">'+t("howto")+'</a></div></div>'});
 if(more>0)h+='<button class="btn o full" id="negMore" style="margin:4px 0 8px">⬇ +'+more+'</button>';
 var st=stageOf(S.me.camino,me),kf=K.filter(function(k){return k[0]===f})[0];
 h+='<a class="btn o full" style="margin-top:6px" target="_blank" rel="noopener" href="'+mapsUrl((kf?kf[3]:(oc?"qué hacer":"alojamiento"))+" "+st.b)+'">'+t("more_maps")+'</a>';
 return h}

function bindNeg(tab){var fk=tab==="ocio"?"ocioF":"alojF",nm=$("negMore");if(nm)nm.onclick=function(){var y=window.scrollY;S.negLim=(S.negLim||30)+40;vAlb();window.scrollTo(0,y)};
 document.querySelectorAll("#view [data-nf]").forEach(function(b){b.onclick=function(){S[fk]=b.dataset.nf;S.negLim=30;save();vAlb()}})}

(function(){var s=document.createElement("style");s.textContent=
 ".nbtn a.btn,.agrid a.btn{text-decoration:none}.ntown{font-size:16px;margin:16px 2px 8px}.nbtn{display:flex;gap:8px;margin-top:10px}.nbtn .btn{flex:1;text-align:center;padding:12px 8px;font-size:15px}"+
 ".evw{font-size:13px;font-weight:700;color:#7A1F3D;margin-top:2px}.chips.nf{margin:4px 0 10px}.card.neg .av{font-size:22px}";document.head.appendChild(s)})();

/* si la app ya arrancó en la pestaña de alojamientos u ocio, volver a pintarla con v7 */
try{if(S&&S.me&&S.tab==="alb"&&$("view")&&!$("app").classList.contains("hide"))vAlb()}catch(e){}
