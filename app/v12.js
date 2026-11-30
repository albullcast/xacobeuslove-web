/* XACOBEUS LOVE · v12: «Servicios» (antes Albergues) con tejado en el icono, camping y parques de caravanas */
var V12T={
"n_alb":["Servicios","Services","Serviços","Services","Services","Servizi","サービス","서비스","服务","Servizos"],
"alb_t":["Servicios del Camino","Camino services","Serviços do Caminho","Services du Chemin","Camino-Services","Servizi del Cammino","カミーノのサービス","카미노 서비스","朝圣路服务","Servizos do Camiño"],
"alb_s":["Albergues con plazas libres, alojamientos, camping y caravanas, ocio, menús y etapas.","Hostels with free beds, lodging, camping and caravans, leisure, menus and stages.","Albergues com vagas, alojamentos, campismo e caravanas, lazer, menus e etapas.","Gîtes avec lits libres, hébergements, camping et caravanes, loisirs, menus et étapes.","Herbergen mit freien Betten, Unterkünfte, Camping und Wohnmobile, Freizeit, Menüs und Etappen.","Ostelli con posti liberi, alloggi, campeggi e camper, svago, menù e tappe.","空きのあるアルベルゲ、宿、キャンプ場・キャラバン、レジャー、メニュー、ステージ。","빈 침대가 있는 알베르게, 숙소, 캠핑·캠핑카, 여가, 메뉴, 구간.","有空床的庇护所、住宿、露营和房车、休闲、菜单和路段。","Albergues con prazas libres, aloxamentos, cámping e caravanas, lecer, menús e etapas."],
"aloj_camp":["Camping","Campsites","Parques de campismo","Campings","Campingplätze","Campeggi","キャンプ場","캠핑장","露营地","Cámpings"],
"aloj_cara":["Parques de caravanas","Caravan parks","Parques de caravanas","Aires de camping-cars","Wohnmobilstellplätze","Aree camper","キャラバンパーク","캠핑카 주차장","房车营地","Parques de caravanas"]};
(function(){var LG=["es","en","pt","fr","de","it","ja","ko","zh","gl"];for(var k in V12T)LG.forEach(function(l,i){if(L[l])L[l][k]=V12T[k][i]})})();

/* Icono de la pestaña: la cama con un tejado pequeño dibujado encima */
var ROOF_ICON='<span class="roofi"><svg viewBox="0 0 28 11" width="26" height="10" aria-hidden="true"><path d="M2 10 L14 2 L26 10" fill="none" stroke="#C9762B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="19" y="2.5" width="3" height="5" rx=".6" fill="#C9762B"/></svg><span class="roofb">🛏️</span></span>';
var _tabsList12=tabsList;tabsList=function(){return _tabsList12().map(function(x){return x[0]==="alb"?[x[0],ROOF_ICON,x[2]]:x})};

/* Camping y parques de caravanas en el menú de alojamientos */
ALOJ_K.push(["camping","⛺","aloj_camp","camping"],["caravana","🚐","aloj_cara","área autocaravanas"]);

(function(){var s=document.createElement("style");s.textContent=
 ".roofi{display:inline-flex;flex-direction:column;align-items:center;line-height:1;vertical-align:bottom}.roofi svg{display:block;margin-bottom:-4px;filter:drop-shadow(0 1px 0 rgba(0,0,0,.25))}.roofb{display:block}";document.head.appendChild(s)})();
try{if(S&&S.me&&$("nav"))drawNav();if(S&&S.me&&S.tab==="alb"&&$("view"))vAlb()}catch(e){}
