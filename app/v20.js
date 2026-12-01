/* XACOBEUS LOVE · v20: arreglos de la revisión independiente.
   Caminos completos y tramos finales se tratan como el mismo Camino en avisos, filtros y servicios;
   el modo familia no enseña chats de citas; y pequeños arreglos de diseño. */
var V20T={
"svc_from":["Los servicios de la app empiezan en {t}. Te los enseñamos desde ahí.","App services start in {t}. We show them from there.","Os serviços da app começam em {t}. Mostramos-tos a partir daí.","Les services de l'app commencent à {t}. Nous les affichons à partir de là.","Die App-Services beginnen in {t}. Wir zeigen sie ab dort.","I servizi dell'app iniziano a {t}. Te li mostriamo da lì.","アプリのサービスは{t}から始まります。そこから表示します。","앱 서비스는 {t}부터 시작해요. 거기서부터 보여드려요.","应用服务从{t}开始，从那里起为你显示。","Os servizos da app comezan en {t}. Ensinámoschos dende aí."]};
(function(){var LG=["es","en","pt","fr","de","it","ja","ko","zh","gl"];for(var k in V20T)LG.forEach(function(l,i){if(L[l])L[l][k]=V20T[k][i]})})();

/* la etapa de mi Camino que está a esos km de Santiago */
function stageAtKm(c,k){var st=stagesOf(c),best=1,bd=1e9;for(var i=1;i<=st.length;i++){var d=Math.abs(kmLeft(c,i)-k);if(d<bd){bd=d;best=i}}return best}
function sameFamCam(c){return famOf(c)===famOf(S.me.camino)}

/* ---------- avisos de seguridad: valen para el tramo final y para el Camino completo ---------- */
alNear=function(){var me=kmLeft(S.me.camino,S.me.stage);return alList().filter(function(a){return sameFamCam(a.camino)&&(a.stage==null||Math.abs(kmLeft(a.camino,a.stage)-me)<=50)})};
var _vAlerts20=vAlerts;vAlerts=function(){var o=alList;
 alList=function(){return o().map(function(a){if(camIdx(a.camino)===camIdx(S.me.camino)||!sameFamCam(a.camino))return a;
  var b={};for(var k in a)b[k]=a[k];b.camino=S.me.camino;if(a.stage!=null)b.stage=stageAtKm(S.me.camino,kmLeft(a.camino,a.stage));return b})};
 try{return _vAlerts20.apply(this,arguments)}finally{alList=o}};

/* ---------- filtro «cerca de mi etapa»: por km a Santiago, no por número de etapa ---------- */
passFlt=function(p){var f=flt();if(p.age&&(p.age<f.a0||p.age>f.a1))return false;
 if(f.lang&&String(p.langs||"").toUpperCase().indexOf(f.lang)<0)return false;
 if(f.near&&!(sameFam(p)&&kmGap(p)<=30))return false;
 if(f.ver&&!p.ver)return false;if(f.ph&&!photosOf(p).length)return false;return true};

/* ---------- Servicios en un Camino completo ---------- */
var _vAlb20=vAlb;vAlb=function(){var f=fullOf(S.me.camino);
 /* Etapas: siempre las del Camino que haces, y «Estoy aquí» guarda tu etapa real */
 if(f&&S.albTab==="stage"&&typeof _vAlb19==="function")return _vAlb19.apply(this,arguments);
 var r=_vAlb20.apply(this,arguments);
 if(f&&(S.me.stage||1)<=f.off&&S.albTab!=="stage"){var v=$("view"),ch=v&&v.querySelector(".chips");var town=ROUTES[f.base]&&ROUTES[f.base][0]?ROUTES[f.base][0].a:"";
  if(ch&&town&&!$("svcFrom"))ch.insertAdjacentHTML("afterend",'<div class="demo" id="svcFrom">'+esc(t("svc_from").replace("{t}",town))+'</div>')}
 return r};

/* ---------- modo familia ---------- */
/* al salir del modo familia, la nube recupera también las citas */
famCloud=function(){if(!cloud())return;sb.from("profiles").update({family:!!S.me.fam,invisible:isHid(),modes:S.me.modes}).eq("id",ME_ID).then(function(){},function(){})};
/* en familia no se ven ni se cuentan los chats de citas */
function hideDateChats(fn,ctx,args){if(!isFam())return fn.apply(ctx,args);var hid={};for(var k in S.chats)if(S.chats[k].mode==="date"){hid[k]=S.chats[k];delete S.chats[k]}
 try{return fn.apply(ctx,args)}finally{for(var k2 in hid)S.chats[k2]=hid[k2]}}
var _vChats20=vChats;vChats=function(){return hideDateChats(_vChats20,this,arguments)};
var _badge20=badge;badge=function(tab){if(tab==="chat"&&isFam())return unreadOf(0);return _badge20.apply(this,arguments)};
/* tus quedadas (creadas o apuntado) se siguen viendo aunque cambies de modo */
var _allMeets20=allMeets;allMeets=function(){var a=_allMeets20.apply(this,arguments),all=typeof _allMeets18==="function"?_allMeets18.apply(this,arguments):[];
 (all||[]).forEach(function(m){if(a.indexOf(m)<0&&((S.joined&&S.joined[m.id])||(S.me&&m.by===S.me.name)))a.push(m)});return a};
/* familias de prueba: una a pie y otra en bici, sin quitar a nadie de las citas */
(function(){if(!PEOPLE.some(function(p){return p.id==="f1"})){var B1={es:"Hacemos el Camino con nuestros dos hijos (8 y 11). Buscamos familias para caminar juntos.",gl:"Facemos o Camiño cos nosos dous fillos (8 e 11). Buscamos familias para camiñar xuntos.",en:"Walking the Camino with our two kids (8 and 11). Looking for families to walk with.",pt:"Fazemos o Caminho com os nossos dois filhos (8 e 11). Procuramos famílias para caminhar juntos.",fr:"Nous faisons le Chemin avec nos deux enfants (8 et 11 ans). Nous cherchons des familles pour marcher ensemble.",de:"Wir gehen den Camino mit unseren zwei Kindern (8 und 11). Suchen Familien zum Mitgehen.",it:"Facciamo il Cammino con i nostri due figli (8 e 11 anni). Cerchiamo famiglie per camminare insieme.",ja:"2人の子ども（8歳と11歳）と巡礼中。一緒に歩ける家族を探しています。",ko:"두 아이(8살, 11살)와 함께 순례 중이에요. 함께 걸을 가족을 찾아요.",zh:"我们带着两个孩子（8岁和11岁）走朝圣之路，想找一起走的家庭。"},
  B2={es:"En bici con nuestra hija de 13. Ritmo tranquilo, paradas en cada fuente.",gl:"En bici coa nosa filla de 13. Ritmo tranquilo, paradas en cada fonte.",en:"Cycling with our 13-year-old daughter. Easy pace, stopping at every fountain.",pt:"De bicicleta com a nossa filha de 13. Ritmo tranquilo, paragens em cada fonte.",fr:"À vélo avec notre fille de 13 ans. Rythme tranquille, pause à chaque fontaine.",de:"Mit dem Rad und unserer 13-jährigen Tochter. Gemütliches Tempo, Pause an jedem Brunnen.",it:"In bici con nostra figlia di 13 anni. Ritmo tranquillo, soste a ogni fontana.",ja:"13歳の娘と自転車で。のんびりペースで、泉ごとに休憩。",ko:"13살 딸과 자전거로. 느긋한 속도로 샘마다 쉬어요.",zh:"和13岁的女儿一起骑行，节奏轻松，每个泉水处都停一停。"};
  PEOPLE.push({id:"f1",g:"f",sk:"a",ago:20,n:"Marta y Jon",age:41,c:"🇪🇸",langs:"ES · EN",st:2,km:0.9,modes:["walk","dine"],pace:1,bio:B1,fam:true});
  PEOPLE.push({id:"f2",g:"m",sk:"a",ago:45,n:"Luca e Giulia",age:44,c:"🇮🇹",langs:"IT · ES",st:2,km:2.4,modes:["walk","dine"],pace:2,bio:B2,fam:true,bike:true})}})();

/* ---------- diseño ---------- */
(function(){var s=document.createElement("style");s.textContent=
 /* la hora de los mensajes no baila ni brilla (esa animación era para la mascota del tutorial) */
 ".m .tm{animation:none!important;filter:none!important;transform:none!important;display:block}"+
 /* tarjetas de quedada con «Chat»: los botones bajan de línea y el título respira */
 ".card .row:has([data-gc]){flex-wrap:wrap}.card .row:has([data-gc]) .grow{flex:1 1 60%;min-width:150px}";document.head.appendChild(s)})();

/* ---------- modo a pie: su propia imagen (las mascotas caminando junto al mar) ---------- */
var WALK_IMG="media/camino1.jpg";
function walkSplash(){if($("bkSplash"))return;var d=document.createElement("div");d.id="bkSplash";d.setAttribute("role","dialog");d.setAttribute("aria-label",t("bk_walk"));
 d.innerHTML='<img src="'+WALK_IMG+'" alt=""><div><b>🥾 '+esc(t("bk_walk"))+'</b><span>'+esc(t("bk_off").replace(/^\S+\s/,""))+'</span></div>';
 document.body.appendChild(d);requestAnimationFrame(function(){d.classList.add("in")});var close=function(){d.classList.remove("in");setTimeout(function(){d.remove()},350)};d.onclick=close;setTimeout(close,2600)}
var _setBike20=setBike;setBike=function(on){var was=isBike();_setBike20.apply(this,arguments);if(!on&&was){document.querySelectorAll(".toast").forEach(function(x){x.remove()});walkSplash()}};
var _vMe20w=vMe;vMe=function(){_vMe20w.apply(this,arguments);var c=$("bkCard");if(c&&!isBike()&&!c.querySelector(".bkban"))c.insertAdjacentHTML("afterbegin",'<img class="bkban" src="'+WALK_IMG+'" alt="" style="object-position:50% 30%">')};
/* tarjeta de peregrino sin foto: a pie, las mascotas caminando */
if(typeof loadImg==="function"){var _loadImg20=loadImg;loadImg=function(src,cors){if(!isBike()&&src==="media/masc1.jpg")src=WALK_IMG;return _loadImg20.call(this,src,cors)}}
