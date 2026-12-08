/* XACOBEUSLOVE · v18: el Camino en bici. Un interruptor «A pie / En bici» y toda la app cambia:
   compañeros solo ciclistas, quedadas para rodar, servicios para bici, avisos de tramos malos y la regla de los 200 km */
var V18T={
"bk_walk":["A pie","On foot","A pé","À pied","Zu Fuß","A piedi","徒歩","도보","步行","A pé"],
"bk_bike":["En bici","By bike","De bicicleta","À vélo","Mit dem Rad","In bici","自転車","자전거","骑行","En bici"],
"bk_on":["🚲 Modo bici: verás a otros ciclistas, quedadas y servicios para bici","🚲 Bike mode: you'll see other cyclists, rides and bike services","🚲 Modo bicicleta: verás outros ciclistas, encontros e serviços para bicicleta","🚲 Mode vélo : vous verrez d'autres cyclistes, sorties et services vélo","🚲 Radmodus: du siehst andere Radfahrer, Touren und Rad-Services","🚲 Modalità bici: vedrai altri ciclisti, uscite e servizi per bici","🚲 自転車モード：他のサイクリスト、ライド、自転車サービスを表示","🚲 자전거 모드: 다른 자전거 순례자, 라이딩, 자전거 서비스를 보여줘요","🚲 骑行模式：显示其他骑行者、骑行聚会和自行车服务","🚲 Modo bici: verás outros ciclistas, quedadas e servizos para bici"],
"bk_off":["🥾 Modo a pie: verás a otros peregrinos a pie","🥾 On-foot mode: you'll see other walking pilgrims","🥾 Modo a pé: verás outros peregrinos a pé","🥾 Mode à pied : vous verrez d'autres pèlerins à pied","🥾 Fußmodus: du siehst andere Pilger zu Fuß","🥾 Modalità a piedi: vedrai altri pellegrini a piedi","🥾 徒歩モード：歩く巡礼者を表示","🥾 도보 모드: 걷는 순례자를 보여줘요","🥾 步行模式：显示其他步行朝圣者","🥾 Modo a pé: verás outros peregrinos a pé"],
"bk_how":["Cómo haces el Camino","How you do the Camino","Como fazes o Caminho","Comment vous faites le Chemin","Wie du den Weg machst","Come fai il Cammino","巡礼の方法","순례 방법","你的朝圣方式","Como fas o Camiño"],
"bk_how_s":["En bici solo te juntas con ciclistas; a pie, con caminantes. Las citas +18 son para todos.","By bike you only match with cyclists; on foot, with walkers. Dating 18+ is for everyone.","De bicicleta só te juntas com ciclistas; a pé, com caminhantes. Os encontros +18 são para todos.","À vélo, vous ne croisez que des cyclistes ; à pied, des marcheurs. Les rencontres 18+ sont pour tous.","Mit dem Rad triffst du nur Radfahrer, zu Fuß nur Wanderer. Dating 18+ ist für alle.","In bici ti abbini solo con ciclisti; a piedi, con camminatori. Gli incontri 18+ sono per tutti.","自転車なら自転車の人と、徒歩なら歩く人とマッチ。18+の出会いは全員が対象。","자전거면 자전거 순례자와, 도보면 걷는 사람과 연결돼요. 18+ 만남은 모두에게 열려 있어요.","骑行只匹配骑行者，步行只匹配步行者。18+ 约会对所有人开放。","En bici só te xuntas con ciclistas; a pé, con camiñantes. As citas +18 son para todos."],
"bk_ride":["🚲 Rodar juntos","🚲 Ride together","🚲 Pedalar juntos","🚲 Rouler ensemble","🚲 Zusammen radeln","🚲 Pedalare insieme","🚲 一緒に走る","🚲 함께 라이딩","🚲 一起骑行","🚲 Rodar xuntos"],
"bk_svc":["Bici","Bike","Bicicleta","Vélo","Rad","Bici","自転車","자전거","自行车","Bici"],
"bk_svc_s":["Talleres, alquiler y sitios para guardar y lavar la bici, a 4 km o menos del Camino.","Workshops, rentals and places to store and wash your bike, within 4 km of the Camino.","Oficinas, aluguer e sítios para guardar e lavar a bicicleta, a 4 km ou menos do Caminho.","Ateliers, location et lieux pour garer et laver le vélo, à moins de 4 km du Chemin.","Werkstätten, Verleih und Orte zum Abstellen und Waschen des Rads, höchstens 4 km vom Weg.","Officine, noleggio e posti per lasciare e lavare la bici, entro 4 km dal Cammino.","巡礼路から4km以内の修理店、レンタル、駐輪・洗車場所。","순례길 4km 이내의 수리점, 대여점, 자전거 보관·세척 장소.","距朝圣路 4 公里内的维修店、租车点和存放清洗处。","Talleres, aluguer e sitios para gardar e lavar a bici, a 4 km ou menos do Camiño."],
"bk_taller":["Taller de bicis","Bike workshop","Oficina de bicicletas","Atelier vélo","Fahrradwerkstatt","Officina bici","自転車修理","자전거 수리점","自行车维修","Taller de bicis"],
"bk_alq":["Alquiler de bicis","Bike rental","Aluguer de bicicletas","Location de vélos","Fahrradverleih","Noleggio bici","レンタサイクル","자전거 대여","自行车租赁","Aluguer de bicis"],
"bk_guarda":["Guardar y lavar la bici","Bike storage and wash","Guardar e lavar a bicicleta","Garage et lavage vélo","Abstellen und Waschen","Deposito e lavaggio bici","駐輪・洗車","자전거 보관·세척","存车与清洗","Gardar e lavar a bici"],
"bk_cmp":["En bici, la Compostela pide los últimos 200 km (a pie son 100). Sella tu credencial al menos dos veces al día.","By bike, the Compostela requires the last 200 km (100 on foot). Stamp your credential at least twice a day.","De bicicleta, a Compostela exige os últimos 200 km (a pé são 100). Carimba a credencial pelo menos duas vezes por dia.","À vélo, la Compostela exige les 200 derniers km (100 à pied). Tamponnez au moins deux fois par jour.","Mit dem Rad braucht die Compostela die letzten 200 km (zu Fuß 100). Mindestens zwei Stempel pro Tag.","In bici la Compostela richiede gli ultimi 200 km (a piedi 100). Timbra almeno due volte al giorno.","自転車のコンポステーラは最後の200km（徒歩は100km）が必要。1日2回以上スタンプを。","자전거는 마지막 200km(도보는 100km)가 필요해요. 하루 두 번 이상 스탬프를 받으세요.","骑行需完成最后 200 公里（步行 100 公里）才能获得证书。每天至少盖两次章。","En bici, a Compostela pide os últimos 200 km (a pé son 100). Sela a credencial polo menos dúas veces ao día."],
"bk_card":["EN BICI","BY BIKE","DE BICICLETA","À VÉLO","MIT DEM RAD","IN BICI","自転車巡礼","자전거 순례","骑行朝圣","EN BICI"],
"al_bike":["🚲 Tramo malo para bici","🚲 Bad stretch for bikes","🚲 Troço mau para bicicleta","🚲 Tronçon difficile à vélo","🚲 Schlechter Abschnitt fürs Rad","🚲 Tratto difficile in bici","🚲 自転車に不向きな区間","🚲 자전거에 나쁜 구간","🚲 不适合骑行的路段","🚲 Tramo malo para bici"]};
(function(){var LG=["es","en","pt","fr","de","it","ja","ko","zh","gl"];for(var k in V18T)LG.forEach(function(l,i){if(L[l])L[l][k]=V18T[k][i]})})();

function isBike(){return!!(S&&S.me&&S.me.bike)}
var BK_SVG='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5.5" cy="16.5" r="3.5"/><circle cx="18.5" cy="16.5" r="3.5"/><path d="M5.5 16.5 9 9h6l3.5 7.5M9 9 12 16.5h-1M14 6h2l-1 3"/></svg>';
var WK_SVG='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13" cy="4.5" r="1.8"/><path d="M10 21l2-6-2-3 1-5 4 3 3 1M12 15l3 2 1 4M8 12l2-5"/></svg>';

/* ---------- interruptor ---------- */
function setBike(on){if(!S.me||!!S.me.bike===!!on)return;S.me.bike=!!on;S.me.bikeAt=Date.now();save();buzz(12);toast(t(on?"bk_on":"bk_off"));
 if(cloud())sb.from("profiles").update({bike:!!on}).eq("id",ME_ID).then(function(){},function(){});
 bikeHdr();go(S.tab==="conv"?"chat":S.tab)}
function bikeHdr(){document.body.classList.toggle("bike",isBike());var sos=$("sosBtn");if(!sos)return;var b=$("bikeT");
 if(!b){sos.insertAdjacentHTML("beforebegin",'<button id="bikeT" class="bkt"></button>');b=$("bikeT");b.onclick=function(){setBike(!isBike())}}
 b.innerHTML=(isBike()?BK_SVG:WK_SVG)+'<span>'+esc(t(isBike()?"bk_bike":"bk_walk"))+'</span>';b.setAttribute("aria-label",t("bk_how")+": "+t(isBike()?"bk_bike":"bk_walk"));b.classList.toggle("on",isBike())}
var _drawNav18=drawNav;drawNav=function(){var r=_drawNav18.apply(this,arguments);bikeHdr();return r};

/* ---------- perfiles ---------- */
var _mapProfile18=mapProfile;mapProfile=function(r){var p=_mapProfile18(r);if(r&&r.bike)p.bike=true;return p};
var _rowToMe18=rowToMe;rowToMe=function(r,o){var m=_rowToMe18(r,o);m.bike=r.bike!=null?!!r.bike:!!(o&&o.bike);return m};
var _loadPeople18=loadPeople;loadPeople=async function(){var r=await _loadPeople18.apply(this,arguments);
 try{var ids=R.people.filter(function(p){return p.remote&&/^[0-9a-f-]{36}$/.test(p.id)}).map(function(p){return p.id}).slice(0,150);
  if(ids.length){var q=await sb.from("profiles").select("id,bike").in("id",ids).eq("bike",true);if(!q.error)(q.data||[]).forEach(function(x){var p=person(x.id);if(p)p.bike=true})}}catch(e){}return r};
(function ownBike(n){if(!(window.S&&S.me&&cloud())){if(n<30)setTimeout(function(){ownBike(n+1)},1000);return}
 sb.from("profiles").select("bike").eq("id",ME_ID).maybeSingle().then(function(q){if(!(q&&!q.error&&q.data)||!!q.data.bike===!!S.me.bike)return;
  /* cambiado en este móvil hace poco: manda el móvil; si no, manda la nube (cambio hecho en otro móvil) */
  if(S.me.bikeAt&&Date.now()-S.me.bikeAt<7*864e5){sb.from("profiles").update({bike:!!S.me.bike}).eq("id",ME_ID).then(function(){},function(){});return}
  S.me.bike=!!q.data.bike;save();bikeHdr();if(["comp","map","alb"].indexOf(S.tab)>-1)go(S.tab)},function(){})})(0);
/* ciclistas de prueba */
PEOPLE.forEach(function(p){if(["p2","p5","p8"].indexOf(p.id)>-1)p.bike=true});

/* ---------- compañeros: bici con bici, a pie con a pie ---------- */
function sameWay(p){return!!p.bike===isBike()}
var _deck18=deck;deck=function(){var d=_deck18.apply(this,arguments);if(!S.me||S.mode==="date")return d;var u=S._undoId;return d.filter(function(p){return sameWay(p)||p.id===u})};
if(typeof likesFor==="function"){var _likesFor18=likesFor;likesFor=function(mode){var L0=_likesFor18.apply(this,arguments);return mode==="date"?L0:L0.filter(function(l){var p=person(l.id);return p&&sameWay(p)})}}
/* en bici se avanza más: «tu etapa» con una de margen */
sameStage=function(p){return S.me&&camIdx(p.cam||S.me.camino)===camIdx(S.me.camino)&&Math.abs((p.st||1)-(S.me.stage||1))<=(isBike()?1:0)};
var _vComp18=vComp;vComp=function(){_vComp18.apply(this,arguments);
 document.querySelectorAll("#stack .pc").forEach(function(c){var p=person(c.dataset.id),ph=c.querySelector(".ph");if(!p||!p.bike||!ph)return;var f=ph.querySelector(".fitb");
  if(!f){ph.insertAdjacentHTML("beforeend",'<div class="fitb"></div>');f=ph.querySelector(".fitb")}if(!f.querySelector(".bkb"))f.insertAdjacentHTML("afterbegin",'<span class="bkb">🚲 '+esc(t("bk_bike"))+'</span>')});
 if(isBike()&&S.tab==="comp"&&(S.cSub||"people")==="meet")meetIcons()};

/* ---------- quedadas ---------- */
var BIKE_DEMO={id:"mb1",title:{es:"Rodada a Arzúa por pista",en:"Ride to Arzúa on gravel",gl:"Rodada a Arzúa por pista",pt:"Pedalada até Arzúa por pista",fr:"Sortie vélo vers Arzúa",de:"Radtour nach Arzúa",it:"Pedalata verso Arzúa",ja:"砂利道でアルスアまでライド",ko:"비포장길로 아르수아까지 라이딩",zh:"沿砂石路骑行到阿尔苏阿"},type:"bike",place:"Praza de Portomarín",when:"08:00",n:4,by:"Iker"};
var _allMeets18=allMeets;allMeets=function(){var a=_allMeets18.apply(this,arguments);if(!cloud()&&a.indexOf(BIKE_DEMO)<0)a=a.concat([BIKE_DEMO]);
 return a.filter(function(m){return isBike()?m.type!=="walk":m.type!=="bike"})};
function meetIcons(){var cards=document.querySelectorAll("#view .card"),ms=allMeets();ms.forEach(function(m,i){if(m.type!=="bike"||!cards[i])return;var av=cards[i].querySelector(".av");if(av){av.textContent="🚲";av.style.background="var(--panel2,#132B47)"}})}
var _modal18=modal;modal=function(){var r=_modal18.apply(this,arguments);var q=$("qY");
 if(q&&isBike()&&!q.querySelector('[value="bike"]')){var w=q.querySelector('[value="walk"]');if(w){w.value="bike";w.textContent=t("bk_ride").replace(/^\S+\s/,"")}}return r};

/* ---------- servicios para bici ---------- */
var BICI_K=[["taller","🔧","bk_taller","taller bicicletas"],["alquiler","🚲","bk_alq","alquiler bicicletas"],["guarda","🅿️","bk_guarda","aparcamiento bicicletas"]];
var _vAlb18=vAlb;vAlb=function(){var tab=S.albTab;
 if(tab==="bici"&&!isBike())tab=S.albTab="alb";
 if(tab!=="bici"){_vAlb18.apply(this,arguments);addBikeChip();return}
 S.albTab="ocio";var oK=OCIO_K,oN=R.neg,oF=S.ocioF,oS=L[S.lang].ocio_s;
 OCIO_K=BICI_K;R.neg=(oN||[]).filter(function(x){return x.kind==="bici"}).map(function(x){var y={};for(var k in x)y[k]=x[k];y.kind="ocio";return y});S.ocioF=S.biciF;L[S.lang].ocio_s=t("bk_svc_s");
 try{_vAlb18.apply(this,arguments)}finally{OCIO_K=oK;R.neg=oN;S.biciF=S.ocioF;S.ocioF=oF;L[S.lang].ocio_s=oS;S.albTab="bici"}
 document.querySelectorAll('#view [data-a]').forEach(function(b){b.classList.remove("on")});addBikeChip();
 document.querySelectorAll("#view [data-nf]").forEach(function(b){b.onclick=function(){S.biciF=b.dataset.nf;S.negLim=30;save();vAlb()}})};
function addBikeChip(){if(!isBike())return;var o=document.querySelector('#view [data-a="ocio"]')||document.querySelector('#view [data-a="aloj"]');if(!o||document.querySelector('#view [data-a="bici"]'))return;
 o.insertAdjacentHTML("afterend",'<button class="chip'+(S.albTab==="bici"?" on":"")+'" data-a="bici">🚲 '+t("bk_svc")+'</button>');
 document.querySelector('#view [data-a="bici"]').onclick=function(){S.albTab="bici";S.negLim=30;save();vAlb()}}

/* ---------- avisos: tramo malo para bici ---------- */
if(typeof AL_KINDS!=="undefined"&&AL_KINDS.indexOf("bike")<0){AL_KINDS.splice(Math.max(0,AL_KINDS.length-1),0,"bike");AL_HOURS.bike=72}

/* ---------- credencial y tarjeta ---------- */
if(typeof vCred==="function"){var _vCred18=vCred;vCred=function(){var r=_vCred18.apply(this,arguments);if(isBike()&&!$("bkCmp")){var bt=$("crHere");if(bt)bt.insertAdjacentHTML("beforebegin",'<div class="demo" id="bkCmp">🚲 '+esc(t("bk_cmp"))+'</div>')}return r}}
if(typeof pilgrimCard==="function"){var _pc18=pilgrimCard;pilgrimCard=async function(){if(!isBike())return _pc18.apply(this,arguments);var o=L[S.lang].cd_on;L[S.lang].cd_on=t("bk_card");try{return await _pc18.apply(this,arguments)}finally{L[S.lang].cd_on=o}}}

/* ---------- perfil: elegir cómo haces el Camino ---------- */
var _vMe18=vMe;vMe=function(){_vMe18.apply(this,arguments);var v=$("view");if(!v||$("bkCard"))return;var a=v.querySelector(".card");
 var h='<div class="card" id="bkCard"><b class="h3" style="margin:0">'+t("bk_how")+'</b><p class="sub" style="margin:4px 0 10px">'+t("bk_how_s")+'</p><div class="seg" role="group" aria-label="'+esc(t("bk_how"))+'"><button id="bkW" class="'+(isBike()?"":"on")+'">🥾 '+t("bk_walk")+'</button><button id="bkB" class="'+(isBike()?"on":"")+'">🚲 '+t("bk_bike")+'</button></div></div>';
 if(a)a.insertAdjacentHTML("afterend",h);else v.insertAdjacentHTML("afterbegin",h);
 $("bkW").onclick=function(){setBike(false)};$("bkB").onclick=function(){setBike(true)}};

(function(){var s=document.createElement("style");s.textContent=
 ".bkt{display:flex;align-items:center;gap:6px;height:38px;padding:0 12px;border-radius:999px;border:1px solid var(--line2,rgba(232,211,162,.34));background:rgba(244,238,225,.06);color:var(--ivory2,#D9D2C3);font:700 12px var(--sans,system-ui);flex:none;margin-right:6px}"+
 ".bkt.on{background:rgba(201,164,92,.18);border-color:var(--gold,#C9A45C);color:var(--gold2,#E3C27E)}.bkt svg{flex:none}"+
 "@media(max-width:440px){.bkt span{display:none}.bkt{padding:0;width:40px;justify-content:center}}"+
 "#bkCard .seg{margin:0}";document.head.appendChild(s)})();
setTimeout(bikeHdr,0);

/* =================== averías, etapa en bici, kit y ayuda entre ciclistas =================== */
var V18B={
"al_bikehelp":["🔧 Ciclista con avería pide ayuda","🔧 Cyclist with a breakdown needs help","🔧 Ciclista com avaria pede ajuda","🔧 Cycliste en panne demande de l'aide","🔧 Radfahrer mit Panne braucht Hilfe","🔧 Ciclista in panne chiede aiuto","🔧 故障したサイクリストが助けを求めています","🔧 고장 난 자전거 순례자가 도움을 요청해요","🔧 自行车故障的骑行者求助","🔧 Ciclista con avaría pide axuda"],
"bk_fix":["🔧 Avería","🔧 Breakdown","🔧 Avaria","🔧 Panne","🔧 Panne","🔧 Guasto","🔧 故障","🔧 고장","🔧 故障","🔧 Avaría"],
"bk_fix_t":["¿Qué le pasa a tu bici?","What's wrong with your bike?","O que se passa com a bicicleta?","Que se passe-t-il avec votre vélo ?","Was ist mit deinem Rad?","Cosa ha la tua bici?","自転車のどこが故障？","자전거에 무슨 문제가 있나요?","你的自行车怎么了？","Que lle pasa á túa bici?"],
"bk_f_tube":["Pinchazo","Flat tyre","Furo","Crevaison","Platten","Foratura","パンク","펑크","爆胎","Furado"],
"bk_f_chain":["Cadena","Chain","Corrente","Chaîne","Kette","Catena","チェーン","체인","链条","Cadea"],
"bk_f_brake":["Frenos","Brakes","Travões","Freins","Bremsen","Freni","ブレーキ","브레이크","刹车","Freos"],
"bk_f_other":["Otra","Other","Outra","Autre","Andere","Altro","その他","기타","其他","Outra"],
"bk_tip_tube":["1. Saca la rueda y la cubierta con los desmontables. 2. Busca lo que pinchó (espina, cristal) y quítalo. 3. Pon cámara nueva o parche e infla. ¿Sin cámara? Pide una a otro ciclista.","1. Remove the wheel and lever off the tyre. 2. Find and remove what caused it (thorn, glass). 3. Fit a new tube or patch and inflate. No spare? Ask another cyclist.","1. Tira a roda e o pneu com as alavancas. 2. Procura o que furou (espinho, vidro) e retira-o. 3. Põe câmara nova ou remendo e enche. Sem câmara? Pede a outro ciclista.","1. Retirez la roue et le pneu avec les démonte-pneus. 2. Trouvez et ôtez la cause (épine, verre). 3. Chambre neuve ou rustine, puis gonflez. Pas de chambre ? Demandez à un cycliste.","1. Rad ausbauen, Reifen mit Hebern abziehen. 2. Ursache (Dorn, Glas) finden und entfernen. 3. Neuer Schlauch oder Flicken, aufpumpen. Kein Ersatz? Frag andere Radler.","1. Smonta la ruota e il copertone con le leve. 2. Trova e togli la causa (spina, vetro). 3. Camera nuova o toppa e gonfia. Senza camera? Chiedila a un altro ciclista.","1. 車輪を外しタイヤレバーでタイヤを外す。2. 原因（とげ、ガラス）を取り除く。3. 新しいチューブかパッチで修理し空気を入れる。予備がなければ他の人に頼もう。","1. 바퀴를 빼고 타이어 레버로 타이어를 벗겨요. 2. 원인(가시, 유리)을 찾아 제거해요. 3. 새 튜브나 패치 후 바람을 넣어요. 예비 튜브가 없으면 다른 라이더에게 부탁하세요.","1. 拆下车轮，用撬胎棒取下外胎。2. 找出并清除扎胎物（刺、玻璃）。3. 换新内胎或补胎后打气。没有备胎？向其他骑行者求助。","1. Saca a roda e a cuberta cos desmontables. 2. Busca o que furou (espiña, cristal) e quítao. 3. Pon cámara nova ou parche e incha. Sen cámara? Pídella a outro ciclista."],
"bk_tip_chain":["¿Se salió? Pon el plato pequeño y recolócala a mano girando los pedales hacia atrás. ¿Se rompió? Quita el eslabón dañado con el tronchacadenas y une con un eslabón rápido.","Came off? Shift to the small ring and guide it back by hand, pedalling backwards. Broken? Remove the damaged link with a chain tool and join with a quick link.","Saiu? Põe o prato pequeno e recoloca-a à mão rodando os pedais para trás. Partiu? Tira o elo danificado com o saca-correntes e une com um elo rápido.","Déraillée ? Petit plateau et remettez-la à la main en pédalant en arrière. Cassée ? Retirez le maillon abîmé au dérive-chaîne et joignez avec une attache rapide.","Abgesprungen? Aufs kleine Blatt schalten und rückwärts kurbelnd auflegen. Gerissen? Defektes Glied mit Kettennieter entfernen, mit Kettenschloss verbinden.","Uscita? Metti la corona piccola e rimettila a mano pedalando all'indietro. Rotta? Togli la maglia danneggiata con lo smagliacatena e unisci con una maglia rapida.","外れた場合は小さいギアにして、ペダルを逆回ししながら手で戻す。切れた場合はチェーンカッターで壊れたコマを外し、ミッシングリンクでつなぐ。","빠졌다면 작은 체인링으로 바꾸고 페달을 뒤로 돌리며 손으로 걸어요. 끊어졌다면 체인툴로 손상된 링크를 빼고 퀵링크로 연결해요.","掉链：换到小盘，倒转踏板用手挂回。断链：用截链器取下坏链节，用快扣连接。","Saíu? Pon o prato pequeno e recolócaa á man xirando os pedais cara atrás. Rompeu? Quita o elo danado co tronzacadeas e une cun elo rápido."],
"bk_tip_brake":["Mira que las pastillas no estén gastadas y que la rueda vaya centrada. Si frenan poco, baja las cuestas a pie hasta el taller más cercano.","Check the pads aren't worn and the wheel is centred. If they barely brake, walk the descents to the nearest workshop.","Vê se as pastilhas não estão gastas e a roda centrada. Se travam pouco, desce as descidas a pé até à oficina mais próxima.","Vérifiez l'usure des plaquettes et le centrage de la roue. S'ils freinent peu, descendez à pied jusqu'à l'atelier le plus proche.","Prüfe Beläge auf Verschleiß und ob das Rad mittig läuft. Bremst es kaum, schiebe bergab bis zur nächsten Werkstatt.","Controlla che le pastiglie non siano consumate e la ruota centrata. Se frenano poco, scendi a piedi fino all'officina più vicina.","パッドの摩耗とホイールの中心を確認。効きが弱いなら、下り坂は押して最寄りの修理店へ。","패드 마모와 바퀴 정렬을 확인해요. 잘 안 들으면 내리막은 끌고 가장 가까운 수리점으로 가요.","检查刹车片是否磨损、车轮是否居中。刹车不灵就推车下坡，去最近的维修店。","Mira que as pastillas non estean gastadas e que a roda vaia centrada. Se frean pouco, baixa as costas a pé ata o taller máis próximo."],
"bk_tip_other":["Explica la avería al pedir ayuda: los ciclistas de tu tramo o un taller cercano pueden echarte una mano.","Describe the breakdown when asking for help: cyclists on your stretch or a nearby workshop can help.","Explica a avaria ao pedir ajuda: ciclistas do teu troço ou uma oficina próxima podem ajudar.","Décrivez la panne en demandant de l'aide : cyclistes de votre tronçon ou atelier proche pourront aider.","Beschreibe die Panne, wenn du um Hilfe bittest: Radler auf deinem Abschnitt oder eine Werkstatt helfen.","Descrivi il guasto chiedendo aiuto: i ciclisti del tuo tratto o un'officina vicina possono aiutarti.","助けを求めるときに故障内容を書こう。近くのサイクリストや修理店が助けてくれます。","도움을 요청할 때 고장을 설명하세요. 근처 라이더나 수리점이 도와줄 수 있어요.","求助时说明故障情况：你所在路段的骑行者或附近维修店可以帮忙。","Explica a avaría ao pedir axuda: os ciclistas do teu tramo ou un taller próximo poden botarche unha man."],
"bk_help":["📢 Pedir ayuda a ciclistas cerca","📢 Ask nearby cyclists for help","📢 Pedir ajuda a ciclistas perto","📢 Demander de l'aide aux cyclistes proches","📢 Radler in der Nähe um Hilfe bitten","📢 Chiedi aiuto ai ciclisti vicini","📢 近くのサイクリストに助けを求める","📢 근처 라이더에게 도움 요청","📢 向附近骑行者求助","📢 Pedir axuda a ciclistas preto"],
"bk_help_ok":["Aviso enviado: los ciclistas de tu tramo lo verán en Camino Alerta","Alert sent: cyclists on your stretch will see it in Camino Alert","Aviso enviado: os ciclistas do teu troço vão vê-lo no Alerta do Caminho","Alerte envoyée : les cyclistes de votre tronçon la verront","Hinweis gesendet: Radler auf deinem Abschnitt sehen ihn","Avviso inviato: i ciclisti del tuo tratto lo vedranno","送信しました：同じ区間のサイクリストに表示されます","전송했어요: 내 구간 라이더에게 보여요","已发送：你所在路段的骑行者会看到","Aviso enviado: os ciclistas do teu tramo verano en Camiño Alerta"],
"bk_shops":["🔧 Talleres cerca de mí","🔧 Workshops near me","🔧 Oficinas perto de mim","🔧 Ateliers près de moi","🔧 Werkstätten in der Nähe","🔧 Officine vicino a me","🔧 近くの修理店","🔧 내 근처 수리점","🔧 附近维修店","🔧 Talleres preto de min"],
"bk_kit_t":["Lleva siempre","Always carry","Leva sempre","Emportez toujours","Immer dabei","Porta sempre","必携品","항상 챙기세요","务必携带","Leva sempre"],
"bk_kit":["Cámara de repuesto y parches, bomba, desmontables, multiherramienta con tronchacadenas, eslabón rápido, luces y casco.","Spare tube and patches, pump, tyre levers, multitool with chain breaker, quick link, lights and helmet.","Câmara suplente e remendos, bomba, alavancas, multiferramenta com saca-correntes, elo rápido, luzes e capacete.","Chambre de rechange et rustines, pompe, démonte-pneus, multi-outil avec dérive-chaîne, attache rapide, éclairage et casque.","Ersatzschlauch und Flicken, Pumpe, Reifenheber, Multitool mit Kettennieter, Kettenschloss, Licht und Helm.","Camera di scorta e toppe, pompa, leve, multiattrezzo con smagliacatena, maglia rapida, luci e casco.","予備チューブとパッチ、ポンプ、タイヤレバー、チェーンカッター付きマルチツール、ミッシングリンク、ライト、ヘルメット。","예비 튜브와 패치, 펌프, 타이어 레버, 체인툴 포함 멀티툴, 퀵링크, 라이트, 헬멧.","备用内胎和补胎片、打气筒、撬胎棒、带截链器的多功能工具、快扣、车灯和头盔。","Cámara de reposto e parches, bomba, desmontables, multiferramenta con tronzacadeas, elo rápido, luces e casco."],
"bk_alb":["En muchos albergues públicos los peregrinos a pie tienen prioridad: si vas en bici, llega con plan B o reserva.","In many public hostels walkers have priority: by bike, have a plan B or book ahead.","Em muitos albergues públicos os peregrinos a pé têm prioridade: de bicicleta, leva plano B ou reserva.","Dans beaucoup d'auberges publiques, les marcheurs sont prioritaires : à vélo, prévoyez un plan B ou réservez.","In vielen öffentlichen Herbergen haben Fußpilger Vorrang: mit dem Rad Plan B oder reservieren.","In molti albergues pubblici i pellegrini a piedi hanno la precedenza: in bici, prevedi un piano B o prenota.","多くの公営アルベルゲでは徒歩巡礼者が優先。自転車なら代替案か予約を。","많은 공립 알베르게는 도보 순례자가 우선이에요. 자전거라면 대안을 마련하거나 예약하세요.","许多公立庇护所优先接待步行朝圣者：骑行请准备备选方案或提前预订。","En moitos albergues públicos os peregrinos a pé teñen prioridade: se vas en bici, leva plan B ou reserva."],
"bk_day":["Tu etapa en bici: {a} → {b} · {km} km","Your bike stage: {a} → {b} · {km} km","A tua etapa de bicicleta: {a} → {b} · {km} km","Votre étape à vélo : {a} → {b} · {km} km","Deine Radetappe: {a} → {b} · {km} km","La tua tappa in bici: {a} → {b} · {km} km","自転車の区間：{a} → {b}・{km} km","자전거 구간: {a} → {b} · {km} km","你的骑行路段：{a} → {b} · {km} 公里","A túa etapa en bici: {a} → {b} · {km} km"]};
(function(){var LG=["es","en","pt","fr","de","it","ja","ko","zh","gl"];for(var k in V18B)LG.forEach(function(l,i){if(L[l])L[l][k]=V18B[k][i]})})();
if(typeof AL_KINDS!=="undefined"&&AL_KINDS.indexOf("bikehelp")<0){AL_KINDS.splice(Math.max(0,AL_KINDS.length-1),0,"bikehelp");AL_HOURS.bikehelp=3}

/* etapa sugerida en bici: se juntan etapas a pie hasta 45 km o más */
function bikeDay(){var st=stagesOf(S.me.camino),i=Math.min(Math.max(S.me.stage||1,1),st.length)-1,km=0,j=i;while(j<st.length){km+=+st[j].km||0;if(km>=45)break;j++}j=Math.min(j,st.length-1);return{a:st[i].a,b:st[j].b,km:km}}
function bikeDayCard(){if(!isBike()||S.tab!=="comp"||(S.cSub||"people")!=="people"||$("bkDay"))return;var a=document.querySelector("#view .ftb")||$("stack")||document.querySelector("#view .card.empty");if(!a)return;var d=bikeDay();
 a.insertAdjacentHTML("beforebegin",'<div class="bkday" id="bkDay"><span>🚲 '+esc(tf("bk_day",{a:d.a,b:d.b,km:d.km}))+'</span><button class="btn s o" id="bkFixB">'+t("bk_fix")+'</button></div>');
 $("bkFixB").onclick=bikeFix;if(typeof fitStack==="function")fitStack()}
var _vComp18b=vComp;vComp=function(){_vComp18b.apply(this,arguments);bikeDayCard()};

/* avería: guía rápida + pedir ayuda + talleres */
function bikeFix(){var ks=[["tube","bk_f_tube"],["chain","bk_f_chain"],["brake","bk_f_brake"],["other","bk_f_other"]],sel="tube";
 function draw(){modal('<h2>'+t("bk_fix_t")+'</h2><div class="chips">'+ks.map(function(k){return'<button class="chip'+(sel===k[0]?" on":"")+'" data-bf="'+k[0]+'">'+t(k[1])+'</button>'}).join("")+'</div>'+
  '<div class="card" style="font-size:15px;line-height:1.55">'+esc(t("bk_tip_"+sel))+'</div>'+
  '<label for="bfN">'+t("al_note")+'</label><input id="bfN" maxlength="140">'+
  '<br><br><button class="btn full" id="bfHelp">'+t("bk_help")+'</button><br><br><button class="btn o full" id="bfShop">'+t("bk_shops")+'</button>'+
  '<div class="demo" style="margin-top:14px"><b>'+t("bk_kit_t")+':</b> '+esc(t("bk_kit"))+'</div><button class="btn o full" id="bfX">'+t("close")+'</button>');
  document.querySelectorAll("[data-bf]").forEach(function(b){b.onclick=function(){sel=b.dataset.bf;draw()}});
  $("bfX").onclick=closeModal;$("bfShop").onclick=bikeShops;$("bfHelp").onclick=function(){bikeHelp(sel,($("bfN").value||"").trim(),this)}}
 draw()}
function nearestTown(g){var T=townsList(S.me.camino),best=Math.max(0,Math.min((S.me.stage||1)-1,T.length-1)),bd=1e9;if(g)T.forEach(function(x,i){var c=COORD[x];if(!c)return;var d=kmTo(g,c);if(d<bd){bd=d;best=i}});return{i:best,town:T[best]}}
function bikeHelp(kind,note,btn){btn.disabled=true;
 function send(g){var n=nearestTown(g),lbl=t("bk_f_"+kind),a={kind:"bikehelp",note:(lbl+(note?" · "+note:"")).slice(0,280),camino:S.me.camino,stage:n.i+1,town:n.town,lat:g?g[0]:null,lng:g?g[1]:null,
   created_at:new Date().toISOString(),expires_at:new Date(Date.now()+3*3600000).toISOString(),still:0,gone:0};
  (async function(){try{if(cloud()){var r=await sb.from("alerts").insert(a).select("id,user_id,kind,note,camino,stage,town,lat,lng,created_at,expires_at,still,gone").single();if(r.error)throw r.error;R.alerts=R.alerts||[];R.alerts.unshift(r.data)}
    else{a.id="l"+Date.now();a.user_id="me";S.alerts=(S.alerts||[]).concat([a]);save()}
    closeModal();buzz([30,40,30]);toast(t("bk_help_ok"))}catch(e){btn.disabled=false;toast(t("al_err"))}})()}
 if(!navigator.geolocation){send(null);return}var done=0;
 navigator.geolocation.getCurrentPosition(function(p){if(done++)return;GPS=[p.coords.latitude,p.coords.longitude];send(GPS)},function(){if(done++)return;send(GPS||null)},{enableHighAccuracy:true,timeout:10000,maximumAge:60000});
 setTimeout(function(){if(!done++)send(GPS||null)},11000)}
function bikeShops(){var g=GPS;closeModal();
 var has=(R.neg||[]).some(function(x){return x.kind==="bici"&&x.category==="taller"});
 if(has){S.albTab="bici";S.biciF="taller";save();go("alb");return}
 var q=g?"taller bicicletas/@"+g[0]+","+g[1]+",14z":"taller bicicletas "+bikeDay().a;window.open(g?"https://www.google.com/maps/search/"+encodeURI(q):mapsUrl(q),"_blank","noopener")}
/* botón en SOS */
var _sos18=sos;sos=function(){_sos18.apply(this,arguments);if(!isBike()||$("sBk"))return;var c=$("sC");if(c)c.insertAdjacentHTML("beforebegin",'<button class="btn o full" id="sBk" style="margin-bottom:10px">'+t("bk_fix")+'</button>');if($("sBk"))$("sBk").onclick=function(){closeModal();setTimeout(bikeFix,60)}};
/* consejo de albergues en Servicios (modo bici) */
var _vAlb18b=vAlb;vAlb=function(){_vAlb18b.apply(this,arguments);if(isBike()&&(S.albTab==="alb"||S.albTab==="bici")&&!$("bkAlb")){var c=document.querySelectorAll("#view .chips");var bar=c[0];if(bar)bar.insertAdjacentHTML("afterend",'<div class="demo" id="bkAlb">🚲 '+esc(t("bk_alb"))+'</div>')}};
(function(){var s=document.createElement("style");s.textContent=".bkday{display:flex;align-items:center;gap:10px;justify-content:space-between;padding:8px 8px 8px 14px;margin:0 0 10px;border-radius:16px;border:1px solid var(--line2,rgba(232,211,162,.34));background:rgba(201,164,92,.1);font-size:13px;font-weight:700;color:var(--goldl,#E8D3A2)}.bkday .btn{flex:none}";document.head.appendChild(s)})();

/* =================== citas +18: mezclar o no bici y caminantes, a elegir =================== */
var V18C={"bk_dall":["Todos","Everyone","Todos","Tous","Alle","Tutti","全員","모두","全部","Todos"],
"bk_dwhich":["Ver en citas","Show in dating","Ver nos encontros","Afficher","Anzeigen","Mostra","表示","보기","显示","Ver en citas"]};
(function(){var LG=["es","en","pt","fr","de","it","ja","ko","zh","gl"];for(var k in V18C)LG.forEach(function(l,i){if(L[l])L[l][k]=V18C[k][i]})})();
var _deck18c=deck;deck=function(){var d=_deck18c.apply(this,arguments);if(S.mode!=="date"||!S.dWay||S.dWay==="all")return d;var u=S._undoId;
 return d.filter(function(p){return p.id===u||(S.dWay==="bike"?!!p.bike:!p.bike)})};
function dWayChips(){if(S.tab!=="date"||(S.dSub||"disc")!=="disc"||$("dWay"))return;var a=document.querySelector("#view .ftb")||$("stack")||document.querySelector("#view .card.empty");if(!a)return;var w=S.dWay||"all";
 a.insertAdjacentHTML("beforebegin",'<div class="chips" id="dWay" role="group" aria-label="'+esc(t("bk_dwhich"))+'">'+[["all",t("bk_dall")],["walk","🥾 "+t("bk_walk")],["bike","🚲 "+t("bk_bike")]].map(function(x){return'<button class="chip'+(w===x[0]?" on":"")+'" data-dw="'+x[0]+'" aria-pressed="'+(w===x[0])+'">'+x[1]+'</button>'}).join("")+'</div>');
 document.querySelectorAll("[data-dw]").forEach(function(b){b.onclick=function(){S.dWay=b.dataset.dw;save();buzz(8);vComp()}});if(typeof fitStack==="function")fitStack()}
var _vComp18c=vComp;vComp=function(){_vComp18c.apply(this,arguments);dWayChips()};

/* registro: elegir a pie o en bici desde el primer momento */
var _profileForm18=profileForm;profileForm=function(p){var h=_profileForm18.apply(this,arguments);if(S.me)return h;var b=!!(p&&p.bike);
 return h.replace(/(<label>[^<]*<\/label><select id="fPace">[\s\S]*?<\/select>)/,'$1<label>'+t("bk_how")+'</label><div class="seg" id="fBike" role="group"><button type="button" data-fb="0" class="'+(b?"":"on")+'">🥾 '+t("bk_walk")+'</button><button type="button" data-fb="1" class="'+(b?"on":"")+'">🚲 '+t("bk_bike")+'</button></div>')};
document.addEventListener("click",function(e){var x=e.target.closest&&e.target.closest("[data-fb]");if(!x)return;x.parentNode.querySelectorAll("[data-fb]").forEach(function(y){y.classList.toggle("on",y===x)})});
var _readForm18=readForm;readForm=function(){var r=_readForm18.apply(this,arguments);if(!r)return r;
 if($("fBike")){var on=$("fBike").querySelector(".on");r.bike=!!(on&&on.dataset.fb==="1");r.bikeAt=Date.now()}
 /* lo que no está en el formulario (bici, vídeo, fotos…) se conserva al guardar el perfil */
 if(S.me)for(var k in S.me)if(!(k in r))r[k]=S.me[k];
 if(r.bike&&r.bikeAt&&cloud())setTimeout(function(){if(cloud())sb.from("profiles").update({bike:true}).eq("id",ME_ID).then(function(){},function(){})},2500);
 return r};

/* =================== mascotas en bici =================== */
var BIKE_IMG={solo:"media/bici1.jpg",grupo:"media/bici2.jpg",tres:"media/bici3.jpg"};
/* al pasar a modo bici: presentación con las mascotas en bici */
function bikeSplash(){if($("bkSplash"))return;var d=document.createElement("div");d.id="bkSplash";d.setAttribute("role","dialog");d.setAttribute("aria-label",t("bk_bike"));
 d.innerHTML='<video src="media/bici.mp4?v=6" poster="media/bici_video.jpg" muted playsinline autoplay loop preload="auto"></video><div><b>🚲 '+esc(t("bk_bike"))+'</b><span>'+esc(t("bk_on").replace(/^\S+\s/,""))+'</span></div>';
 document.body.appendChild(d);requestAnimationFrame(function(){d.classList.add("in")});var close=function(){d.classList.remove("in");setTimeout(function(){d.remove()},350)};d.onclick=close;setTimeout(close,4500)}
var _setBike18i=setBike;setBike=function(on){var was=isBike();_setBike18i.apply(this,arguments);if(on&&!was){document.querySelectorAll(".toast").forEach(function(x){x.remove()});bikeSplash()}};
/* mascota en bici en la etapa del día y en el perfil */
var _bikeDayCard18i=bikeDayCard;bikeDayCard=function(){_bikeDayCard18i.apply(this,arguments);var c=$("bkDay");if(c&&!c.querySelector("img"))c.insertAdjacentHTML("afterbegin",'<img class="bkav" src="'+BIKE_IMG.solo+'" alt="">')};
var _vMe18i=vMe;vMe=function(){_vMe18i.apply(this,arguments);var c=$("bkCard");if(c&&isBike()&&!c.querySelector(".bkban"))c.insertAdjacentHTML("afterbegin",'<img class="bkban" src="'+BIKE_IMG.tres+'" alt="">')};
/* tarjeta del peregrino en bici: sin foto propia, salen las mascotas en bici */
if(typeof loadImg==="function"){var _loadImg18=loadImg;loadImg=function(src,cors){if(isBike()&&src==="media/masc1.jpg")src=BIKE_IMG.tres;return _loadImg18.call(this,src,cors)}}
(function(){var s=document.createElement("style");s.textContent=
 "#bkSplash{position:fixed;inset:0;z-index:10080;background:rgba(7,17,31,.985);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px;opacity:0;transition:opacity .35s}#bkSplash.in{opacity:1}"+
 "#bkSplash img{width:min(84vw,420px);aspect-ratio:1;object-fit:cover;border-radius:28px;box-shadow:0 0 0 1px var(--gold,#C9A45C),0 30px 70px rgba(0,0,0,.6);transform:scale(.92);transition:transform .5s cubic-bezier(.2,1.3,.4,1)}#bkSplash.in img,#bkSplash.in video{transform:scale(1)}\n#bkSplash video{width:min(92vw,560px);aspect-ratio:16/9;object-fit:cover;background:#000;border-radius:22px;box-shadow:0 0 0 1px var(--gold,#C9A45C),0 30px 70px rgba(0,0,0,.6);transform:scale(.92);transition:transform .5s cubic-bezier(.2,1.3,.4,1)}"+
 "#bkSplash div{text-align:center;max-width:420px}#bkSplash b{display:block;font:700 34px var(--serif,Georgia,serif);color:var(--gold2,#E3C27E)}#bkSplash span{display:block;margin-top:6px;color:var(--ivory2,#D9D2C3);font-size:15px}"+
 ".bkav{width:44px;height:44px;border-radius:50%;object-fit:cover;object-position:50% 30%;flex:none;box-shadow:0 0 0 1px var(--gold,#C9A45C)}.bkday{gap:10px}.bkday>span{flex:1}"+
 ".bkban{display:block;width:calc(100% + 26px);margin:-13px -13px 12px;aspect-ratio:16/9;object-fit:cover;border-radius:20px 20px 0 0}";document.head.appendChild(s)})();

/* ---------- Mapa: tus mascotas acompañan tu foto (a pie: mascotas del Camino; en bici: mascotas ciclistas) ---------- */
function mapBuddies(){if(isBike())return[BIKE_IMG.solo,BIKE_IMG.tres];
 var a=[];try{a=myMasc().slice().sort(function(x,y){return(y.at||0)-(x.at||0)}).map(function(x){return x.m})}catch(e){}
 var u=[];a.forEach(function(m){if(u.indexOf(m)<0&&m>=0&&m<10)u.push(m)});if(u.length<2)[0,1].forEach(function(m){if(u.length<2&&u.indexOf(m)<0)u.push(m)});
 return u.slice(0,2).map(function(m){return"media/masc"+(m+1)+".jpg"})}
if(typeof mapSVG==="function"){var _mapSVG18=mapSVG;mapSVG=function(c){var g=_mapSVG18(c);if(!g||!S.me||typeof meMarkPos!=="function")return g;
 var vb=(g.match(/viewBox="([^"]+)"/)||[])[1];if(!vb)return g;var u=+vb.split(" ")[2]/100,mp=meMarkPos(c,u);if(!mp)return g;
 var r=mp.r*.85,b=mapBuddies(),out='<g class="meBud">';
 [-1,1].forEach(function(sd,i){var src=b[i];if(!src)return;var x=mp.x+sd*mp.r*1.75,y=mp.y+mp.r*.35,id="bud"+i;
  out+='<g><animateTransform attributeName="transform" type="translate" values="0 0;0 '+(-u*.6)+';0 0" dur="'+(1.6+i*.3)+'s" repeatCount="indefinite"/><clipPath id="'+id+'"><circle cx="'+x+'" cy="'+y+'" r="'+r+'"/></clipPath><circle cx="'+x+'" cy="'+y+'" r="'+(r+u*.45)+'" fill="#C9A24B" stroke="#3A2A12" stroke-width="'+(u*.3)+'"/>'+
  '<image href="'+src+'" x="'+(x-r)+'" y="'+(y-r)+'" width="'+(2*r)+'" height="'+(2*r)+'" preserveAspectRatio="xMidYMid slice" clip-path="url(#'+id+')"/></g>'});
 out+='</g>';
 /* debajo de la foto, para que la foto quede encima */
 return g.indexOf('<g class="meMk">')>=0?g.replace('<g class="meMk">',out+'<g class="meMk">'):g.replace(/<\/svg>\s*$/,out+'</svg>')}}
