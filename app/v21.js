/* XACOBEUS LOVE · v21: más negocios para el peregrino.
   «Traslados» (mochila, bici, taxi, llegar al inicio, cajas para la bici) y «Útil» (salud, lavandería, material,
   comida, envíos, guías y visitas). Los negocios se ven en cualquier Camino que pase por su pueblo. */
var V21T={
"t_tras":["Traslados","Transfers","Transportes","Transferts","Transfers","Trasferimenti","荷物・送迎","운송","接送","Traslados"],
"t_util":["Útil","Useful","Útil","Pratique","Nützlich","Utile","便利","유용","实用","Útil"],
"tras_s":["Que te lleven la mochila o la bici a la próxima etapa, un taxi si te lesionas, cómo llegar al inicio y cajas para volver con la bici.","Have your backpack or bike taken to the next stage, a taxi if you get injured, getting to the start and boxes to take your bike home.","Levam-te a mochila ou a bicicleta à próxima etapa, um táxi se te lesionares, como chegar ao início e caixas para voltar com a bicicleta.","Faites porter votre sac ou votre vélo à l'étape suivante, un taxi en cas de blessure, rejoindre le départ et des cartons pour rentrer avec le vélo.","Rucksack oder Rad zur nächsten Etappe bringen lassen, Taxi bei Verletzung, Anreise zum Start und Kartons für die Heimreise mit dem Rad.","Zaino o bici portati alla tappa successiva, un taxi se ti infortuni, come arrivare alla partenza e scatole per tornare con la bici.","荷物や自転車を次のステージへ、けがの時のタクシー、出発地への行き方、自転車用の箱。","배낭이나 자전거를 다음 구간으로 보내기, 다쳤을 때 택시, 출발지 가는 법, 자전거 포장 상자.","把背包或自行车送到下一站、受伤时叫出租车、前往起点的交通以及装自行车的箱子。","Que che leven a mochila ou a bici á seguinte etapa, un taxi se te lesionas, como chegar ao inicio e caixas para volver coa bici."],
"util_s":["Lo que necesitas cada día en el Camino, a 4 km o menos: salud, lavandería, material, comida, envíos a casa, guías y visitas.","What you need every day on the Camino, within 4 km: health, laundry, gear, food, shipping home, guides and visits.","O que precisas todos os dias no Caminho, a 4 km ou menos: saúde, lavandaria, material, comida, envios para casa, guias e visitas.","Ce dont vous avez besoin chaque jour sur le Chemin, à moins de 4 km : santé, laverie, matériel, nourriture, envois, guides et visites.","Was du täglich auf dem Camino brauchst, höchstens 4 km entfernt: Gesundheit, Wäscherei, Ausrüstung, Essen, Versand nach Hause, Führungen und Besuche.","Ciò che ti serve ogni giorno sul Cammino, entro 4 km: salute, lavanderia, attrezzatura, cibo, spedizioni a casa, guide e visite.","巡礼路から4km以内の毎日必要なもの：健康、ランドリー、装備、食事、自宅への発送、ガイドと見学。","순례길 4km 이내에서 매일 필요한 것: 건강, 세탁, 장비, 음식, 집으로 배송, 가이드와 관람.","朝圣路4公里内每天所需：健康、洗衣、装备、饮食、寄回家、导游和参观。","O que precisas cada día no Camiño, a 4 km ou menos: saúde, lavandaría, material, comida, envíos á casa, guías e visitas."],
"c_mochila":["Traslado de mochila","Backpack transfer","Transporte de mochila","Transport de sac","Gepäcktransport","Trasporto zaino","荷物配送","배낭 운송","背包托运","Traslado de mochila"],
"c_bicitras":["Traslado de bici","Bike transfer","Transporte de bicicleta","Transport de vélo","Fahrradtransport","Trasporto bici","自転車輸送","자전거 운송","自行车托运","Traslado de bici"],
"c_taxi":["Taxi y furgoneta","Taxi and van","Táxi e carrinha","Taxi et navette","Taxi und Kleinbus","Taxi e furgone","タクシー・バン","택시·밴","出租车和面包车","Taxi e furgoneta"],
"c_inicio":["Llegar al inicio","Getting to the start","Chegar ao início","Rejoindre le départ","Anreise zum Start","Arrivare alla partenza","出発地への移動","출발지 가기","前往起点","Chegar ao inicio"],
"c_cajas":["Cajas para la bici","Bike boxes","Caixas para bicicleta","Cartons à vélo","Fahrradkartons","Scatole per bici","自転車用の箱","자전거 상자","自行车箱","Caixas para a bici"],
"c_fisio":["Fisio y masaje","Physio and massage","Fisioterapia e massagem","Kiné et massage","Physio und Massage","Fisioterapia e massaggi","理学療法・マッサージ","물리치료·마사지","理疗和按摩","Fisio e masaxe"],
"c_podo":["Podología","Podiatry","Podologia","Podologue","Fußpflege","Podologia","足の治療","발 관리","足病护理","Podoloxía"],
"c_farmacia":["Farmacia","Pharmacy","Farmácia","Pharmacie","Apotheke","Farmacia","薬局","약국","药店","Farmacia"],
"c_lavand":["Lavandería","Laundry","Lavandaria","Laverie","Wäscherei","Lavanderia","コインランドリー","세탁소","洗衣店","Lavandaría"],
"c_montana":["Tienda de montaña","Outdoor shop","Loja de montanha","Magasin de randonnée","Outdoor-Laden","Negozio di montagna","アウトドア店","아웃도어 매장","户外用品店","Tenda de montaña"],
"c_alqmat":["Alquiler de material","Gear rental","Aluguer de material","Location de matériel","Ausrüstungsverleih","Noleggio attrezzatura","用品レンタル","장비 대여","装备租赁","Aluguer de material"],
"c_super":["Súper y panadería","Supermarket and bakery","Supermercado e padaria","Supérette et boulangerie","Supermarkt und Bäckerei","Supermercato e panetteria","スーパー・パン屋","마트·빵집","超市和面包店","Súper e panadaría"],
"c_desayuno":["Desayuno temprano","Early breakfast","Pequeno-almoço cedo","Petit-déjeuner tôt","Frühes Frühstück","Colazione presto","早朝の朝食","이른 아침 식사","早餐（早开）","Almorzo cedo"],
"c_dieta":["Sin gluten, vegano, halal","Gluten-free, vegan, halal","Sem glúten, vegano, halal","Sans gluten, vegan, halal","Glutenfrei, vegan, halal","Senza glutine, vegano, halal","グルテンフリー・ヴィーガン・ハラール","글루텐프리·비건·할랄","无麸质、素食、清真","Sen glute, vegano, halal"],
"c_correos":["Envíos a casa","Shipping home","Envios para casa","Envois à la maison","Versand nach Hause","Spedizioni a casa","自宅への発送","집으로 배송","寄回家","Envíos á casa"],
"c_guia":["Guías y excursiones","Guides and tours","Guias e excursões","Guides et excursions","Führungen und Ausflüge","Guide ed escursioni","ガイド・ツアー","가이드·투어","导游和游览","Guías e excursións"],
"c_visitas":["Catedral y visitas","Cathedral and visits","Catedral e visitas","Cathédrale et visites","Kathedrale und Besuche","Cattedrale e visite","大聖堂と見学","대성당·관람","大教堂和参观","Catedral e visitas"],
"tras_rem":["🎒 ¿Mandas la mochila mañana? Resérvalo antes de las 20:00","🎒 Sending your backpack tomorrow? Book before 8 pm","🎒 Mandas a mochila amanhã? Reserva antes das 20:00","🎒 Vous envoyez votre sac demain ? Réservez avant 20 h","🎒 Rucksack morgen schicken? Bis 20 Uhr buchen","🎒 Mandi lo zaino domani? Prenota entro le 20:00","🎒 明日荷物を送る？20時までに予約","🎒 내일 배낭 보내요? 20시 전에 예약하세요","🎒 明天寄背包？请在20:00前预订","🎒 Mandas a mochila mañá? Resérvao antes das 20:00"],
"tras_rem_b":["🚲 ¿Mandas la bici o la mochila mañana? Resérvalo antes de las 20:00","🚲 Sending your bike or bag tomorrow? Book before 8 pm","🚲 Mandas a bicicleta ou a mochila amanhã? Reserva antes das 20:00","🚲 Vous envoyez vélo ou sac demain ? Réservez avant 20 h","🚲 Rad oder Gepäck morgen schicken? Bis 20 Uhr buchen","🚲 Mandi bici o zaino domani? Prenota entro le 20:00","🚲 明日自転車や荷物を送る？20時までに予約","🚲 내일 자전거나 짐을 보내요? 20시 전에 예약하세요","🚲 明天寄自行车或行李？请在20:00前预订","🚲 Mandas a bici ou a mochila mañá? Resérvao antes das 20:00"],
"c_oficial":["Tienda oficial XACOBEUS LOVE","Official XACOBEUS LOVE shop","Loja oficial XACOBEUS LOVE","Boutique officielle XACOBEUS LOVE","Offizieller XACOBEUS LOVE Shop","Negozio ufficiale XACOBEUS LOVE","XACOBEUS LOVE公式ショップ","XACOBEUS LOVE 공식 매장","XACOBEUS LOVE官方商店","Tenda oficial XACOBEUS LOVE"],
"tras_see":["Ver traslados","See transfers","Ver transportes","Voir les transferts","Transfers ansehen","Vedi trasferimenti","見る","보기","查看","Ver traslados"]};
(function(){var LG=["es","en","pt","fr","de","it","ja","ko","zh","gl"];for(var k in V21T)LG.forEach(function(l,i){if(L[l])L[l][k]=V21T[k][i]})})();

/* categorías: [código, icono, texto, búsqueda en Google Maps] */
var TRAS_K=[["mochila","🎒","c_mochila","transporte mochilas camino de santiago"],["bicitras","🚲","c_bicitras","transporte bicicletas"],["taxi","🚕","c_taxi","taxi"],["inicio","🚌","c_inicio","autobús estación aeropuerto"],["cajas","📦","c_cajas","cajas para bicicleta"]];
var UTIL_K=[["oficial","🐚","c_oficial","xacobeus love"],["fisio","💆","c_fisio","fisioterapia"],["podo","🦶","c_podo","podólogo"],["farmacia","💊","c_farmacia","farmacia"],["lavand","🧺","c_lavand","lavandería autoservicio"],["montana","🥾","c_montana","tienda de montaña"],["alqmat","🎽","c_alqmat","alquiler material montaña"],["super","🥖","c_super","supermercado panadería"],["desayuno","☕","c_desayuno","desayuno cafetería"],["dieta","🥗","c_dieta","restaurante vegano sin gluten"],["correos","📮","c_correos","correos envíos"],["guia","🧭","c_guia","guía turístico excursiones"],["visitas","⛪","c_visitas","visitas guiadas catedral"]];
var NEG_TABS={tras:{kind:"traslado",ico:"🎒",lbl:"t_tras",sub:"tras_s",fk:"trasF"},util:{kind:"util",ico:"🧰",lbl:"t_util",sub:"util_s",fk:"utilF"}};
function trasK(){return isBike()?[TRAS_K[1],TRAS_K[4],TRAS_K[0],TRAS_K[2],TRAS_K[3]]:TRAS_K}

/* los negocios se ven en cualquier Camino que pase por su pueblo (también en los Caminos completos) */
function townKey(s){return String(s||"").replace(/ \(en barco\)$/,"").trim().toLowerCase()}
var _negView21=negView;negView=function(tab){var T=townsList(S.me.camino).map(townKey),ci=camIdx(S.me.camino),o=R.neg;
 R.neg=(o||[]).map(function(x){if(camIdx(x.camino)===ci)return x;var i=T.indexOf(townKey(x.town));if(i<0&&x.lat==null)return x;
  var y={};for(var k in x)y[k]=x[k];y.camino=S.me.camino;if(i>-1)y.stage=Math.min(i+1,stagesOf(S.me.camino).length);return y});
 try{return _negView21.apply(this,arguments)}finally{R.neg=o}};

/* pestañas nuevas: se pintan con la misma lista de negocios que «Ocio», cambiando las categorías */
var _vAlb21=vAlb;vAlb=function(){var tab=S.albTab,cfg=NEG_TABS[tab];
 if(!cfg){_vAlb21.apply(this,arguments);addNegChips();return}
 S.albTab="ocio";var oK=OCIO_K,oN=R.neg,oF=S.ocioF,oS=L[S.lang].ocio_s;
 OCIO_K=tab==="tras"?trasK():UTIL_K;R.neg=(oN||[]).filter(function(x){return x.kind===cfg.kind}).map(function(x){var y={};for(var k in x)y[k]=x[k];y.kind="ocio";return y});
 S.ocioF=S[cfg.fk];L[S.lang].ocio_s=t(cfg.sub);
 try{_vAlb21.apply(this,arguments)}finally{OCIO_K=oK;R.neg=oN;S[cfg.fk]=S.ocioF;S.ocioF=oF;L[S.lang].ocio_s=oS;S.albTab=tab}
 document.querySelectorAll('#view [data-a]').forEach(function(b){b.classList.remove("on")});addNegChips();
 document.querySelectorAll("#view [data-nf]").forEach(function(b){b.onclick=function(){S[cfg.fk]=b.dataset.nf;S.negLim=30;save();vAlb()}})};
function addNegChips(){var bar=document.querySelector('#view [data-a="alb"]');bar=bar&&bar.parentNode;if(!bar)return;
 var after=bar.querySelector('[data-a="bici"]')||bar.querySelector('[data-a="ocio"]')||bar.querySelector('[data-a="aloj"]');
 ["util","tras"].forEach(function(k){if(bar.querySelector('[data-a="'+k+'"]'))return;var c=NEG_TABS[k];
  var h='<button class="chip'+(S.albTab===k?" on":"")+'" data-a="'+k+'">'+c.ico+' '+esc(t(c.lbl))+'</button>';
  if(after)after.insertAdjacentHTML("afterend",h);else bar.insertAdjacentHTML("beforeend",h);
  bar.querySelector('[data-a="'+k+'"]').onclick=function(){S.albTab=k;S.negLim=30;save();vAlb()}})}
/* en un Camino completo, las pestañas de negocios no se cambian al tramo final: enseñan los negocios de donde estás */
if(typeof _vAlb19==="function"){var _vAlb20b=vAlb;vAlb=function(){var f=fullOf(S.me.camino);
 if(f&&(NEG_TABS[S.albTab]||["aloj","ocio","bici"].indexOf(S.albTab)>-1)){var o=fullOf;fullOf=function(){return null};try{return _vAlb20b.apply(this,arguments)}finally{fullOf=o}}
 return _vAlb20b.apply(this,arguments)}}

/* recordatorio por la tarde en Compañeros: mandar la mochila o la bici a la etapa de mañana */
var _vComp21=vComp;vComp=function(){_vComp21.apply(this,arguments);var v=$("view"),h=new Date().getHours();
 if(!v||$("trasRem")||h<16||h>=20||(S.cSub||"people")!=="people"||S.mode==="date")return;var k=new Date().toDateString();if(S.trasRemOff===k)return;
 var bar='<div class="alban trem" id="trasRem"><span>'+esc(t(isBike()?"tras_rem_b":"tras_rem"))+'</span> <u id="trasGo">'+esc(t("tras_see"))+'</u> <b id="trasX" aria-label="✕">✕</b></div>';
 var anchor=$("alBan")||v.querySelector("h2");if(anchor)anchor.insertAdjacentHTML("afterend",bar);else v.insertAdjacentHTML("afterbegin",bar);
 $("trasGo").onclick=function(){S.albTab="tras";S.trasF=isBike()?"bicitras":"mochila";save();go("alb")};
 $("trasX").onclick=function(e){e.stopPropagation();S.trasRemOff=k;save();var r=$("trasRem");if(r)r.remove()}};
(function(){var s=document.createElement("style");s.textContent=
 ".trem{display:flex;gap:8px;align-items:center;flex-wrap:wrap;cursor:default}.trem span{flex:1 1 180px}.trem u{cursor:pointer;font-weight:800}.trem b{cursor:pointer;opacity:.7;padding:0 4px}";document.head.appendChild(s)})();
