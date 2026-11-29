/* XACOBEUS LOVE · v7: alojamientos y ocio con datos reales de la base de datos, fáciles de usar */
var V7T={
"t_ocio":["Ocio","Things to do","Lazer","Loisirs","Freizeit","Svago","レジャー","여가","休闲","Lecer"],
"aloj_s2":["Dónde dormir cerca de tu etapa. Toca «Llamar» o «Cómo llegar».","Where to sleep near your stage. Tap «Call» or «Directions».","Onde dormir perto da tua etapa. Toca «Ligar» ou «Como chegar».","Où dormir près de votre étape. Touchez « Appeler » ou « Itinéraire ».","Übernachten nahe deiner Etappe. Tippe auf «Anrufen» oder «Route».","Dove dormire vicino alla tua tappa. Tocca «Chiama» o «Indicazioni».","ステージ近くの宿。「電話」か「行き方」をタップ。","내 구간 근처 숙소. «전화» 또는 «길찾기»를 누르세요.","你这段路附近的住宿。点「打电话」或「路线」。","Onde durmir preto da túa etapa. Toca «Chamar» ou «Como chegar»."],
"ocio_s":["Qué hacer al llegar: bares, vino, museos, actividades y descanso.","What to do when you arrive: bars, wine, museums, activities and rest.","O que fazer ao chegar: bares, vinho, museus, atividades e descanso.","Que faire à l'arrivée : bars, vin, musées, activités et repos.","Was tun nach der Ankunft: Bars, Wein, Museen, Aktivitäten und Erholung.","Cosa fare all'arrivo: bar, vino, musei, attività e relax.","到着後の過ごし方：バー、ワイン、博物館、アクティビティ、休息。","도착 후 할 일: 바, 와인, 박물관, 액티비티, 휴식.","到达后做什么：酒吧、葡萄酒、博物馆、活动和休息。","Que facer ao chegar: bares, viño, museos, actividades e descanso."],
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
var OCIO_K=[["bar","🍺","o_bar","bar"],["bodega","🍷","o_bodega","bodega vino"],["museo","🏛️","o_museo","museo"],["act","🧭","o_act","actividades turismo"],["spa","💆","o_spa","masajes"],["tienda","🛍️","o_tienda","tienda"]];

async function loadNeg(){if(!cloud())return;var q=await sb.from("negocios").select("id,kind,category,name,town,camino,stage,price_eur,phone,url,description").limit(1000);if(!q.error)R.neg=q.data||[]}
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
 document.querySelector('#view [data-a="ocio"]').onclick=function(){S.albTab="ocio";save();vAlb()}}

function negView(tab){var oc=tab==="ocio",K=oc?OCIO_K:ALOJ_K,fk=oc?"ocioF":"alojF",f=S[fk]||"all",ci=camIdx(S.me.camino),me=S.me.stage||1;
 var all=(R.neg||[]).filter(function(x){return camIdx(x.camino)===ci&&(oc?x.kind==="ocio":x.kind!=="ocio")});
 var has={};all.forEach(function(x){has[oc?x.category:x.kind]=1});
 var K2=K.filter(function(k){return has[k[0]]});if(f!=="all"&&!has[f])f="all";
 var list=all.filter(function(x){return f==="all"||(oc?x.category:x.kind)===f}).sort(function(a,b){return Math.abs((a.stage||0)-me)-Math.abs((b.stage||0)-me)||(a.price_eur||0)-(b.price_eur||0)});
 var h='<p class="sub">'+t(oc?"ocio_s":"aloj_s2")+'</p>';
 if(K2.length>1)h+='<div class="chips nf">'+[["all","✨","f_all"]].concat(K2).map(function(k){return'<button class="chip'+(f===k[0]?" on":"")+'" data-nf="'+k[0]+'">'+k[1]+' '+t(k[2])+'</button>'}).join("")+'</div>';
 if(!list.length){var T=townsList(S.me.camino);h+='<p class="sub">'+t("neg_none")+'</p>';
  T.forEach(function(town,i){h+='<div class="card"><div class="row" style="margin-bottom:8px"><span class="dn">'+(i+1)+'</span><b class="grow">'+esc(town)+'</b></div><div class="agrid">'+K.map(function(k){return'<a class="btn s o" target="_blank" rel="noopener" href="'+mapsUrl(k[3]+" "+town)+'">'+k[1]+' '+t(k[2])+'</a>'}).join("")+'</div></div>'});return h}
 var lastTown=null;
 list.forEach(function(x){var k=K.filter(function(k){return k[0]===(oc?x.category:x.kind)})[0]||K[0],tel=telUrl(x.phone);
  if(x.town!==lastTown){lastTown=x.town;h+='<h3 class="ntown">📍 '+esc(x.town)+(x.stage===me?' <span class="tag g">'+t("you_here")+'</span>':'')+'</h3>'}
  h+='<div class="card neg"><div class="row"><div class="av" style="background:'+(oc?"var(--gold)":"var(--blue2)")+'">'+k[1]+'</div><div class="grow"><b>'+esc(x.name)+'</b><div style="font-size:13px;color:var(--mut)">'+t(k[2])+(x.price_eur!=null?' · '+t("from_eur").replace("{n}",esc(x.price_eur)):'')+'</div></div></div>'+
   (x.description?'<p style="font-size:14px;margin:8px 0 0">'+esc(x.description)+'</p>':'')+
   '<div class="nbtn">'+(tel?'<a class="btn s g" href="'+tel+'">'+t("call")+'</a>':'')+'<a class="btn s o" target="_blank" rel="noopener" href="'+mapsUrl(x.name.replace(/ · prueba$/,"")+", "+x.town)+'">'+t("howto")+'</a></div></div>'});
 var st=stageOf(S.me.camino,me),kf=K.filter(function(k){return k[0]===f})[0];
 h+='<a class="btn o full" style="margin-top:6px" target="_blank" rel="noopener" href="'+mapsUrl((kf?kf[3]:(oc?"qué hacer":"alojamiento"))+" "+st.b)+'">'+t("more_maps")+'</a>';
 return h}

function bindNeg(tab){var fk=tab==="ocio"?"ocioF":"alojF";
 document.querySelectorAll("#view [data-nf]").forEach(function(b){b.onclick=function(){S[fk]=b.dataset.nf;save();vAlb()}})}

(function(){var s=document.createElement("style");s.textContent=
 ".nbtn a.btn,.agrid a.btn{text-decoration:none}.ntown{font-size:16px;margin:16px 2px 8px}.nbtn{display:flex;gap:8px;margin-top:10px}.nbtn .btn{flex:1;text-align:center;padding:12px 8px;font-size:15px}"+
 ".chips.nf{margin:4px 0 10px}.card.neg .av{font-size:22px}";document.head.appendChild(s)})();

/* si la app ya arrancó en la pestaña de alojamientos u ocio, volver a pintarla con v7 */
try{if(S&&S.me&&S.tab==="alb"&&$("view")&&!$("app").classList.contains("hide"))vAlb()}catch(e){}
