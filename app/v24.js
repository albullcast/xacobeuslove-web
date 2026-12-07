/* =====================================================================
   v24 · MODO PERRO («Camino con perro») y vídeo de cada modo
   - Cabecera: tres botones a pie · con perro · en bici (el activo en verde)
   - Al abrir la sección Camino: vídeo del modo (andar, con perro, en bici)
   - Guía del Camino con perro: tu perro, documentación, normas PPP,
     credencial canina, dormir, etapas, salud, veterinario, transporte, mochila
   - Compañeros con perro: insignia 🐾 y primero en el modo perro
   ===================================================================== */

/* ---------- textos ---------- */
(function(){
 var es={
  dg_walk:"A pie",dg_dog:"Con perro",dg_bike:"En bici",dg_on:"Modo con perro activado 🐾",dg_off:"Modo con perro desactivado",
  dg_t:"Camino con perro",dg_s:"Todo lo que necesitas para peregrinar con tu perro",dg_open:"Guía del Camino con perro",dg_open_s:"Tu perro, normas, dónde dormir, salud y veterinario",
  dg_back:"Volver",dg_badge:"Con perro",dg_vid_dog:"Camino con perro",dg_vid_walk:"Camino a pie",dg_vid_bike:"Camino en bici",dg_sound:"Activar sonido",
  dg_my:"Mi perro",dg_name:"Nombre",dg_breed:"Raza",dg_other:"Otra / mestizo",dg_kg:"Peso (kg)",dg_age:"Edad (años)",dg_save:"Guardar",dg_saved:"Datos de tu perro guardados",
  dg_ppp_t:"Raza considerada potencialmente peligrosa (PPP)",
  dg_ppp:"En España esta raza está en la lista de perros potencialmente peligrosos (Ley 50/1999 y Real Decreto 287/2002, que siguen en vigor). Para pasear con él por el Camino necesitas:",
  dg_ppp_l:["Licencia administrativa de tenencia de PPP a tu nombre","Inscripción en el registro municipal de PPP","Seguro de responsabilidad civil (mínimo 120.000 €)","Bozal y correa no extensible de menos de 2 m en todo espacio público","Llevar contigo la licencia y la certificación del registro","Solo un perro PPP por persona a la vez"],
  dg_docs:"Documentación",dg_docs_l:["Microchip con tus datos actualizados","Cartilla o pasaporte con la vacuna de la rabia al día","Desparasitación interna y externa reciente","Seguro de responsabilidad civil (muy recomendable para cualquier perro; la Ley 7/2023 lo exigirá a todos cuando se apruebe su reglamento)","Credencial canina para ir sellándola"],
  dg_cred:"Credencial canina y «Perregrina»",
  dg_cred_p:"Desde 2018 la Asociación Protectora de Animais do Camiño (APACA) expide la credencial canina. Se sella en el Camino como la tuya y, al llegar a Santiago, tu perro recibe la «Perregrina» o Compostela canina. Es un documento solidario, no oficial de la Catedral. Precio orientativo: unos 3 € cada una o un pack. La recogida en Santiago se coordina con APACA.",
  dg_sleep:"Dónde dormir",
  dg_sleep_p:"Los albergues públicos no admiten perros (solo perros de asistencia). Muchos albergues privados, pensiones, hoteles y casas rurales sí los aceptan, a veces con límite de tamaño o un suplemento. Confirma siempre antes y reserva con antelación, sobre todo en verano.",
  dg_sleep_b:"Ver alojamientos",
  dg_stage:"Etapas y ritmo",
  dg_stage_l:["Lo más llevadero: los últimos 100 km (por ejemplo, Sarria–Santiago), por caminos rurales","Etapas algo más cortas que las tuyas de siempre: unos 15–20 km, con descansos","Mejor primavera u otoño; en verano camina temprano y evita las horas de calor","Entrénalo antes con caminatas largas progresivas"],
  dg_health:"Salud en ruta",
  dg_health_l:["Revisa las almohadillas cada noche; crema protectora y botines si hay asfalto o piedra","Agua frecuente y poco a poco; si llega muy agitado, deja que se calme antes de beber mucho","Calor: sombra, mójale el cuerpo y nunca lo dejes en un coche al sol","Garrapatas y espigas: revisa orejas, patas y entre los dedos al final del día; collar o pipeta antiparasitaria","Átalo cerca de ganado, carreteras, pueblos y otros perros"],
  dg_vet:"Veterinario",dg_vet_near:"Veterinario cerca",dg_vet_24:"Urgencias 24 h",dg_vet_p:"Abre el mapa con los veterinarios más cercanos a donde estás.",
  dg_move:"Transporte",
  dg_move_p:"Renfe admite desde el 21 de julio de 2026 perros de hasta 40 kg en AVE, Avlo, Alvia, Euromed, Intercity, Avant y Media Distancia, con un suplemento de unos 40 €, plazas limitadas (2 perros grandes por tren), correa y bozal. En autobuses y taxis depende de cada empresa: pregunta antes. Si contratas transporte de mochila, confirma que no hay problema con tus cosas del perro.",
  dg_bag:"Mochila del perro",dg_bag_l:["Arnés y correa","Bozal (obligatorio si es PPP)","Cuenco plegable y agua extra","Su comida de siempre, en raciones","Bolsas para recoger","Toalla de secado rápido","Botiquín: vendas, suero, pinzas para garrapatas","Crema y botines para las almohadillas","Chubasquero o manta","Luz o reflectante para el collar"],
  dg_mates:"Compañeros con perro",dg_mates_b:"Ver compañeros con perro",dg_mates_p:"En el modo con perro verás primero a los peregrinos que también van con perro (🐾).",
  dg_foot:"Información orientativa revisada en diciembre de 2026. Normas: Ley 50/1999 y Real Decreto 287/2002 (PPP), Ley 7/2023 de bienestar animal y Ley 4/2017 de Galicia. Confirma los detalles con tu veterinario, tu ayuntamiento y cada alojamiento.",
  dg_card_s:"Normas, dónde dormir, salud y veterinario"
 };
 var en={
  dg_walk:"On foot",dg_dog:"With dog",dg_bike:"By bike",dg_on:"Dog mode on 🐾",dg_off:"Dog mode off",
  dg_t:"Camino with your dog",dg_s:"Everything you need to walk the Camino with your dog",dg_open:"Camino with your dog guide",dg_open_s:"Your dog, rules, where to sleep, health and vets",
  dg_back:"Back",dg_badge:"With dog",dg_vid_dog:"Camino with dog",dg_vid_walk:"Camino on foot",dg_vid_bike:"Camino by bike",dg_sound:"Turn sound on",
  dg_my:"My dog",dg_name:"Name",dg_breed:"Breed",dg_other:"Other / mixed",dg_kg:"Weight (kg)",dg_age:"Age (years)",dg_save:"Save",dg_saved:"Your dog's details are saved",
  dg_ppp_t:"Breed classed as potentially dangerous (PPP)",
  dg_ppp:"In Spain this breed is on the list of potentially dangerous dogs (Law 50/1999 and Royal Decree 287/2002, still in force). To walk it on the Camino you need:",
  dg_ppp_l:["A PPP ownership licence in your name","Registration in the municipal PPP register","Third-party liability insurance (at least €120,000)","Muzzle and a non-extendable lead under 2 m in all public places","Carry the licence and the registration certificate","Only one PPP dog per person at a time"],
  dg_docs:"Documents",dg_docs_l:["Microchip with up-to-date owner details","Health card or pet passport with rabies vaccination up to date","Recent internal and external deworming","Third-party liability insurance (highly recommended for any dog; Law 7/2023 will require it for all dogs once its regulation is approved)","Canine credential to collect stamps"],
  dg_cred:"Canine credential and «Perregrina»",
  dg_cred_p:"Since 2018 the animal protection association APACA issues the canine credential. It is stamped along the Camino like yours and, in Santiago, your dog receives the «Perregrina» or canine Compostela. It is a charity document, not an official Cathedral one. Guide price: around €3 each or a pack. Collection in Santiago is arranged with APACA.",
  dg_sleep:"Where to sleep",
  dg_sleep_p:"Public albergues do not accept dogs (assistance dogs only). Many private albergues, guesthouses, hotels and rural houses do, sometimes with size limits or a surcharge. Always confirm first and book ahead, especially in summer.",
  dg_sleep_b:"See accommodation",
  dg_stage:"Stages and pace",
  dg_stage_l:["Easiest: the last 100 km (e.g. Sarria–Santiago), on rural paths","Somewhat shorter stages than usual: about 15–20 km, with breaks","Best in spring or autumn; in summer start early and avoid the hottest hours","Train beforehand with gradually longer walks"],
  dg_health:"Health on the way",
  dg_health_l:["Check the paw pads every night; protective balm and booties on asphalt or stone","Water often and little by little; if very excited, let it calm down before drinking a lot","Heat: shade, wet its body and never leave it in a car in the sun","Ticks and grass seeds: check ears, paws and between toes at the end of the day; anti-parasite collar or pipette","Keep it on the lead near livestock, roads, villages and other dogs"],
  dg_vet:"Vet",dg_vet_near:"Vet nearby",dg_vet_24:"24 h emergency",dg_vet_p:"Opens the map with the vets closest to where you are.",
  dg_move:"Transport",
  dg_move_p:"Since 21 July 2026 Renfe accepts dogs up to 40 kg on AVE, Avlo, Alvia, Euromed, Intercity, Avant and Media Distancia trains, with a supplement of about €40, limited places (2 large dogs per train), lead and muzzle. Buses and taxis depend on each company: ask first. If you use a bag transfer service, check your dog's things are fine too.",
  dg_bag:"Dog's backpack",dg_bag_l:["Harness and lead","Muzzle (compulsory if PPP)","Folding bowl and extra water","Its usual food, in portions","Poop bags","Quick-dry towel","First aid: bandages, saline, tick tweezers","Paw balm and booties","Raincoat or blanket","Collar light or reflector"],
  dg_mates:"Pilgrims with dogs",dg_mates_b:"See pilgrims with dogs",dg_mates_p:"In dog mode you will see first the pilgrims who also walk with a dog (🐾).",
  dg_foot:"Guidance reviewed in December 2026. Rules: Law 50/1999 and Royal Decree 287/2002 (PPP), Animal Welfare Law 7/2023 and Galician Law 4/2017. Check details with your vet, the town hall and each accommodation.",
  dg_card_s:"Rules, where to sleep, health and vets"
 };
 var gl={dg_walk:"A pé",dg_dog:"Con can",dg_bike:"En bici",dg_on:"Modo con can activado 🐾",dg_off:"Modo con can desactivado",dg_t:"Camiño con can",dg_s:"Todo o que precisas para peregrinar co teu can",
  dg_open:"Guía do Camiño con can",dg_open_s:"O teu can, normas, onde durmir, saúde e veterinario",dg_back:"Volver",dg_badge:"Con can",dg_vid_dog:"Camiño con can",dg_vid_walk:"Camiño a pé",dg_vid_bike:"Camiño en bici",dg_my:"O meu can",dg_mates:"Compañeiros con can",dg_card_s:"Normas, onde durmir, saúde e veterinario"};
 try{for(var k in es){if(L.es)L.es[k]=es[k];if(L.en)L.en[k]=en[k]}
  if(L.gl)for(var g in gl)L.gl[g]=gl[g];
  ["pt","fr","de","it","ja","ko","zh"].forEach(function(l){if(L[l]){L[l].dg_walk=L[l].dg_walk||(L[l].bk_walk||en.dg_walk);L[l].dg_bike=L[l].dg_bike||(L[l].bk_bike||en.dg_bike)}})}catch(e){}
})();
function tl(k){var v=t(k);return v}
function tlist(k){var o=(L[S.lang]&&L[S.lang][k])||(S.lang==="gl"&&L.es[k])||L.en[k]||[];return Array.isArray(o)?o:[]}

/* ---------- estado del modo ---------- */
var PAW_SVG='<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><ellipse cx="6.2" cy="10.2" rx="2" ry="2.5"/><ellipse cx="10" cy="6.4" rx="2" ry="2.6"/><ellipse cx="14.4" cy="6.4" rx="2" ry="2.6"/><ellipse cx="18.1" cy="10.4" rx="2" ry="2.5"/><path d="M12.2 11.4c-2.6 0-5.4 3.4-5.4 5.7 0 1.6 1.2 2.5 2.7 2.5 1.1 0 1.8-.6 2.7-.6s1.6.6 2.7.6c1.5 0 2.7-.9 2.7-2.5 0-2.3-2.8-5.7-5.4-5.7z"/></svg>';
function isDog(){return!!(window.S&&S.me&&S.me.dog&&!(typeof isBike==="function"&&isBike()))}
function curMode(){return (typeof isBike==="function"&&isBike())?"bike":isDog()?"dog":"walk"}
function setDog(on,quiet){if(!S.me)return;on=!!on;if(!!S.me.dog===on)return;S.me.dog=on;S.me.dogAt=Date.now();save();
 if(cloud())try{sb.from("profiles").update({dog:on}).eq("id",ME_ID).then(function(){},function(){})}catch(e){}
 if(!quiet){try{buzz(12)}catch(e){}toast(t(on?"dg_on":"dg_off"))}}
function setMode(m){if(!S.me)return;var was=curMode();if(m===was)return;
 /* desde la página «Camino con perro», cambiar a pie o en bici lleva al Camino de ese modo */
 var leaveDog=S.tab==="dog"&&m!=="dog";if(leaveDog){S.tab="comp";save()}
 if(m==="bike"){setDog(false,true);if(typeof setBike==="function")setBike(true);}
 else{setDog(m==="dog",true);if(typeof isBike==="function"&&isBike()){window._xlNoWalkSplash=(m==="dog");dogBody();try{setBike(false)}finally{window._xlNoWalkSplash=false}}else{dogBody();modeSw();go(S.tab==="conv"?"chat":S.tab)}
  if(m==="dog"){try{buzz(12)}catch(e){}document.querySelectorAll(".toast").forEach(function(x){x.remove()});toast(t("dg_on"))}
  else if(m==="walk"&&was==="dog"){document.querySelectorAll(".toast").forEach(function(x){x.remove()});try{buzz(12);if(typeof walkSplash==="function")walkSplash()}catch(e){}}}
 if(leaveDog&&$("view")&&$("view").querySelector("#dgMode"))go("comp");
 dogBody();modeSw();try{var gb=$("gameBtn");if(gb&&typeof gameTitle==="function"){gb.title=gameTitle();gb.setAttribute("aria-label",gb.title)}}catch(e){}}
function dogBody(){document.body.classList.toggle("dog",isDog())}

/* ---------- cabecera: tres botones ---------- */
modeSw=function(){var b=document.getElementById("bikeT");if(!b||typeof isBike!=="function")return;b.style.display="none";
 var w=document.getElementById("modeSw");if(w&&w.children.length!==3){w.remove();w=null}
 if(!w){b.insertAdjacentHTML("beforebegin",'<div id="modeSw" class="m3" role="group"><button type="button" data-m="walk"></button><button type="button" data-m="dog"></button><button type="button" data-m="bike"></button></div>');w=document.getElementById("modeSw");
  [].forEach.call(w.querySelectorAll("button"),function(x){x.onclick=function(){setMode(x.dataset.m)}})}
 var cm=curMode(),ic={walk:typeof WK_SVG!=="undefined"?WK_SVG:"🚶",dog:PAW_SVG,bike:typeof BK_SVG!=="undefined"?BK_SVG:"🚲"},lb={walk:t("dg_walk"),dog:t("dg_dog"),bike:t("dg_bike")};
 [].forEach.call(w.querySelectorAll("button"),function(x){var m=x.dataset.m;if(!x.dataset.i){x.innerHTML=ic[m];x.dataset.i=1}x.classList.toggle("on",m===cm);x.setAttribute("aria-pressed",String(m===cm));x.setAttribute("aria-label",lb[m]);x.title=lb[m]});
 dogBody()};
setTimeout(function(){try{modeSw()}catch(e){}},0);setTimeout(function(){try{modeSw()}catch(e){}},1600);

/* ---------- vídeo de cada modo al abrir la sección Camino ---------- */
var MODE_VID={walk:{v:"media/pie.mp4?v=5",p:"media/camino1.jpg"},dog:{v:"media/perro.mp4?v=6",p:"media/perro.jpg"},bike:{v:"media/bici.mp4?v=6",p:"media/bici_video.jpg"}};
var MVHIDE={};
function modeVideo(){if(S.tab!=="comp"||$("modeVid"))return;var m=curMode();if(MVHIDE[m])return;var v=$("view"),h=v&&v.querySelector("h2");if(!h)return;var c=MODE_VID[m],lab=t("dg_vid_"+m);
 var save=false;try{save=!!(navigator.connection&&navigator.connection.saveData)}catch(e){}
 var media=c.v?'<video id="mvV" src="'+c.v+'" poster="'+c.p+'" muted playsinline loop preload="'+(save?"none":"metadata")+'"'+(save?"":" autoplay")+'></video>':'<img src="'+c.p+'" alt="">';
 var fresh=!(typeof QUIET!=="undefined"&&QUIET);h.insertAdjacentHTML("afterend",'<div id="modeVid" class="mvid m-'+m+'">'+media+'<div class="mv-lab">'+(m==="dog"?PAW_SVG:m==="bike"?(typeof BK_SVG!=="undefined"?BK_SVG:""):(typeof WK_SVG!=="undefined"?WK_SVG:""))+'<span>'+esc(lab)+'</span></div>'+(c.v?'<button class="mv-snd" aria-label="'+esc(t("dg_sound"))+'">🔇</button>':'')+'<button class="mv-x" aria-label="✕">✕</button></div>');
 var box=$("modeVid"),vid=$("mvV");if(fresh&&S.tab==="comp")window.scrollTo(0,0);
 box.querySelector(".mv-x").onclick=function(e){e.stopPropagation();MVHIDE[m]=1;if(vid)vid.pause();box.remove()};
 if(vid){var snd=box.querySelector(".mv-snd");
  var tog=function(e){if(e)e.stopPropagation();vid.muted=!vid.muted;snd.textContent=vid.muted?"🔇":"🔊";if(!vid.muted){vid.currentTime=vid.currentTime;var p=vid.play();if(p&&p.catch)p.catch(function(){})}};
  snd.onclick=tog;vid.onclick=function(){if(vid.paused){var p=vid.play();if(p&&p.catch)p.catch(function(){})}else tog()};
  var p=vid.play&&!save?vid.play():null;if(p&&p.catch)p.catch(function(){});
  /* pausar cuando no se ve, para ahorrar batería */
  try{if("IntersectionObserver"in window){var io=new IntersectionObserver(function(en){en.forEach(function(x){if(!document.body.contains(vid)){io.disconnect();return}if(x.isIntersecting){if(!save){var q=vid.play();if(q&&q.catch)q.catch(function(){})}}else vid.pause()})},{threshold:.2});io.observe(vid)}}catch(e){}}
}
document.addEventListener("visibilitychange",function(){var v=$("mvV");if(v&&document.hidden)v.pause()});

/* ---------- tarjeta de la guía en el Camino (modo perro) y en Servicios ---------- */
function dogCard(where){var v=$("view");if(!v||$("dogCard"))return;var anchor=$("modeVid")||v.querySelector(".sub")||v.querySelector("h2");if(!anchor)return;
 anchor.insertAdjacentHTML("afterend",'<button id="dogCard" class="card dgc" type="button"><span class="dgi">'+PAW_SVG+'</span><span class="grow"><b>'+esc(t("dg_open"))+'</b><small>'+esc(t("dg_card_s"))+'</small></span><span class="dga">›</span></button>');
 $("dogCard").onclick=function(){go("dog")}}
var _vComp24=vComp;vComp=function(){_vComp24.apply(this,arguments);try{modeVideo();if(isDog()&&S.tab==="comp")dogCard("comp")}catch(e){}};
var _vAlb24=vAlb;vAlb=function(){_vAlb24.apply(this,arguments);try{dogCard("alb")}catch(e){}};
var _vMe24=vMe;vMe=function(){_vMe24.apply(this,arguments);try{var v=$("view"),h=v&&v.querySelector("h2");if(!h||$("meDog"))return;var d=S.me.dogInfo||{};
 h.insertAdjacentHTML("afterend",'<button id="meDog" class="card dgc" type="button"><span class="dgi">'+PAW_SVG+'</span><span class="grow"><b>'+esc(t("dg_my"))+(d.name?': '+esc(d.name):'')+'</b><small>'+esc(isDog()?t("dg_on").replace(" 🐾",""):t("dg_open_s"))+'</small></span><span class="dga">›</span></button>');$("meDog").onclick=function(){go("dog","my")}}catch(e){}};

/* ---------- la guía ---------- */
var PPP_BREEDS=["Staffordshire Bull Terrier","American Staffordshire Terrier","Pit Bull Terrier","Rottweiler","Dogo Argentino","Fila Brasileiro","Tosa Inu","Akita Inu"];
var DOG_BREEDS=PPP_BREEDS.concat(["Labrador Retriever","Golden Retriever","Pastor Alemán","Border Collie","Beagle","Bulldog Francés","Galgo","Podenco","Pastor Belga","Bodeguero Andaluz","Yorkshire Terrier","Chihuahua","Caniche","Husky Siberiano","Mastín","Can de Palleiro"]);
function isPPP(b){return PPP_BREEDS.indexOf(b)>-1}
function dogChecks(){try{return JSON.parse(localStorage.getItem("xl_dog_chk")||"{}")}catch(e){return{}}}
function setCheck(k,on){var c=dogChecks();c[k]=on?1:0;try{localStorage.setItem("xl_dog_chk",JSON.stringify(c))}catch(e){}}
function checkList(id,items){var c=dogChecks();return'<ul class="dgl">'+items.map(function(x,i){var k=id+i;return'<li><label><input type="checkbox" data-ck="'+k+'"'+(c[k]?" checked":"")+'><span>'+esc(x)+'</span></label></li>'}).join("")+'</ul>'}
function sec(id,icon,title,body,open){return'<details class="card dgs" id="'+id+'"'+(open?" open":"")+'><summary><span class="dge">'+icon+'</span>'+esc(title)+'</summary><div class="dgb">'+body+'</div></details>'}
function vDog(arg){var d=S.me.dogInfo||{},ppp=isPPP(d.breed),v=$("view");
 var opts='<option value="">—</option>'+DOG_BREEDS.map(function(b){return'<option'+(d.breed===b?" selected":"")+'>'+esc(b)+'</option>'}).join("")+'<option value="otra"'+(d.breed==="otra"?" selected":"")+'>'+esc(t("dg_other"))+'</option>';
 var my='<label>'+esc(t("dg_name"))+'</label><input id="dgN" maxlength="30" value="'+esc(d.name||"")+'" placeholder="Whitey">'+
  '<label>'+esc(t("dg_breed"))+'</label><select id="dgB">'+opts+'</select>'+
  '<div class="row" style="gap:10px"><div class="grow"><label>'+esc(t("dg_kg"))+'</label><input id="dgK" type="number" min="1" max="100" inputmode="decimal" value="'+esc(d.kg||"")+'"></div><div class="grow"><label>'+esc(t("dg_age"))+'</label><input id="dgA" type="number" min="0" max="25" inputmode="decimal" value="'+esc(d.age||"")+'"></div></div>'+
  '<button class="btn g full" id="dgSave" style="margin-top:12px">'+esc(t("dg_save"))+'</button>';
 var pppBox='<div class="dgppp"><b>⚠️ '+esc(t("dg_ppp_t"))+'</b><p>'+esc(t("dg_ppp"))+'</p>'+checkList("ppp",tlist("dg_ppp_l"))+'</div>';
 var h='<button class="back dgback" id="dgBack">‹ '+esc(t("dg_back"))+'</button>'+
  '<div class="dghero"><video id="dgV" src="media/perro.mp4?v=6" poster="media/perro.jpg" muted playsinline loop autoplay preload="metadata"></video><div class="dght"><span class="dgi">'+PAW_SVG+'</span><div><h2>'+esc(t("dg_t"))+'</h2><p>'+esc(t("dg_s"))+'</p></div></div></div>'+
  '<div class="dgmode"><button class="btn '+(isDog()?"g":"o")+' full" id="dgMode">'+PAW_SVG+' '+esc(isDog()?t("dg_on").replace(" 🐾",""):t("dg_dog"))+'</button></div>'+
  sec("dgMy","🐕",t("dg_my")+(d.name?" · "+d.name:""),my+(ppp?pppBox:""),arg==="my"||!d.name)+
  (ppp?"":"")+
  sec("dgDocs","📋",t("dg_docs"),checkList("doc",tlist("dg_docs_l")),false)+
  sec("dgCred","🐾",t("dg_cred"),'<p>'+esc(t("dg_cred_p"))+'</p>',false)+
  sec("dgSleep","🛏️",t("dg_sleep"),'<p>'+esc(t("dg_sleep_p"))+'</p><button class="btn o full" id="dgAlb">'+esc(t("dg_sleep_b"))+'</button>',false)+
  sec("dgStage","🥾",t("dg_stage"),'<ul class="dgu">'+tlist("dg_stage_l").map(function(x){return'<li>'+esc(x)+'</li>'}).join("")+'</ul>',false)+
  sec("dgHealth","❤️",t("dg_health"),'<ul class="dgu">'+tlist("dg_health_l").map(function(x){return'<li>'+esc(x)+'</li>'}).join("")+'</ul>',false)+
  sec("dgVet","🏥",t("dg_vet"),'<p>'+esc(t("dg_vet_p"))+'</p><div class="row" style="gap:8px"><button class="btn g grow" id="dgVetN">📍 '+esc(t("dg_vet_near"))+'</button><button class="btn r grow" id="dgVet24">🚨 '+esc(t("dg_vet_24"))+'</button></div>',false)+
  sec("dgMove","🚆",t("dg_move"),'<p>'+esc(t("dg_move_p"))+'</p>',false)+
  sec("dgBag","🎒",t("dg_bag"),checkList("bag",tlist("dg_bag_l")),false)+
  sec("dgMates","🧭",t("dg_mates"),'<p>'+esc(t("dg_mates_p"))+'</p><button class="btn o full" id="dgMatesB">'+esc(t("dg_mates_b"))+'</button>',false)+
  '<p class="dgfoot">'+esc(t("dg_foot"))+'</p>';
 v.innerHTML=h;
 $("dgBack").onclick=function(){go("comp")};
 $("dgMode").onclick=function(){setMode(isDog()?"walk":"dog")};
 $("dgSave").onclick=function(){var nd={name:($("dgN").value||"").trim().slice(0,30),breed:$("dgB").value,kg:$("dgK").value,age:$("dgA").value};S.me.dogInfo=nd;save();toast(t("dg_saved"));go("dog")};
 $("dgB").onchange=function(){var nd=S.me.dogInfo||{};nd.breed=this.value;nd.name=($("dgN").value||"").trim().slice(0,30);nd.kg=$("dgK").value;nd.age=$("dgA").value;S.me.dogInfo=nd;save();go("dog","my")};
 $("dgAlb").onclick=function(){go("alb")};
 $("dgMatesB").onclick=function(){if(!isDog())setMode("dog");S.cSub="people";go("comp")};
 var maps=function(q){var u="https://www.google.com/maps/search/"+encodeURIComponent(q);var open=function(url){window.open(url,"_blank","noopener")};
  if(navigator.geolocation){var done=false;var tm=setTimeout(function(){if(!done){done=true;open(u)}},4000);
   navigator.geolocation.getCurrentPosition(function(p){if(done)return;done=true;clearTimeout(tm);open(u+"/@"+p.coords.latitude.toFixed(5)+","+p.coords.longitude.toFixed(5)+",14z")},function(){if(done)return;done=true;clearTimeout(tm);open(u)},{timeout:3500,maximumAge:600000})}else open(u)};
 $("dgVetN").onclick=function(){maps("veterinario")};$("dgVet24").onclick=function(){maps("veterinario urgencias 24 horas")};
 [].forEach.call(v.querySelectorAll("[data-ck]"),function(c){c.onchange=function(){setCheck(c.dataset.ck,c.checked)}});
 var dv=$("dgV");if(dv){var p=dv.play();if(p&&p.catch)p.catch(function(){});dv.onclick=function(){dv.muted=!dv.muted;if(!dv.muted){var q=dv.play();if(q&&q.catch)q.catch(function(){})}}}
}
var _go24=go;go=function(tab,arg){
 if(tab==="dog"){var vw=$("view");if(!vw||!S.me)return;if(!isDog()){setMode("dog");vw=$("view")}vw.classList.remove("anim");void vw.offsetWidth;vw.classList.add("anim");S.tab="dog";save();var sb2=$("sendbar");if(sb2)sb2.classList.add("hide");window.scrollTo(0,0);document.body.classList.remove("adult");
  vDog(arg);try{drawNav()}catch(e){}return}
 return _go24.apply(this,arguments)};

/* ---------- compañeros con perro ---------- */
var _mapProfile24=mapProfile;mapProfile=function(r){var p=_mapProfile24(r);if(r&&r.dog)p.dog=true;return p};
var _rowToMe24=rowToMe;rowToMe=function(r,o){var m=_rowToMe24(r,o);m.dog=r.dog!=null?!!r.dog:!!(o&&o.dog);if(o&&o.dogInfo)m.dogInfo=o.dogInfo;return m};
var _loadPeople24=loadPeople;loadPeople=async function(){var r=await _loadPeople24.apply(this,arguments);
 try{var ids=R.people.filter(function(p){return p.remote&&/^[0-9a-f-]{36}$/.test(p.id)}).map(function(p){return p.id}).slice(0,150);
  if(ids.length){var q=await sb.from("profiles").select("id,dog").in("id",ids).eq("dog",true);if(!q.error)(q.data||[]).forEach(function(x){var p=person(x.id);if(p)p.dog=true})}}catch(e){}return r};
var _deck24=deck;deck=function(){var a=_deck24.apply(this,arguments);if(isDog())a=a.map(function(p,i){return[p,i]}).sort(function(x,y){return((y[0].dog?1:0)-(x[0].dog?1:0))||(x[1]-y[1])}).map(function(x){return x[0]});return a};
var _vComp24b=vComp;vComp=function(){_vComp24b.apply(this,arguments);try{document.querySelectorAll("#stack .pc").forEach(function(c){var p=person(c.dataset.id),ph=c.querySelector(".ph");if(!p||!p.dog||!ph)return;var f=ph.querySelector(".fitb");
 if(!f){ph.insertAdjacentHTML("beforeend",'<div class="fitb"></div>');f=ph.querySelector(".fitb")}if(!f.querySelector(".dgb2"))f.insertAdjacentHTML("afterbegin",'<span class="bkb dgb2">🐾 '+esc(t("dg_badge"))+'</span>')})}catch(e){}};
/* peregrina de ejemplo con perro (solo sin base de datos) */
try{if(typeof PEOPLE!=="undefined"&&!PEOPLE.some(function(p){return p.id==="dog1"})){var b0=PEOPLE[0]||{};PEOPLE.push(Object.assign({},b0,{id:"dog1",n:"Lucía",age:31,c:"🇪🇸",country:"ES",langs:"ES · EN",bio:{"es": "Camino con Nala, mi galga 🐾", "gl": "Camiño con Nala, a miña galga 🐾", "en": "Walking the Camino with Nala, my greyhound 🐾", "pt": "Faço o Caminho com a Nala, a minha galga 🐾", "fr": "Je fais le Chemin avec Nala, ma lévrière 🐾", "de": "Auf dem Jakobsweg mit Nala, meiner Windhündin 🐾", "it": "Faccio il Cammino con Nala, la mia levriera 🐾", "ja": "愛犬のグレーハウンド、ナラと巡礼中 🐾", "ko": "내 그레이하운드 날라와 함께 순례길을 걸어요 🐾", "zh": "和我的灵缇犬娜拉一起走朝圣之路 🐾"},dog:true,ph:[]}))}}catch(e){}
/* el modo con perro se recuerda en la nube igual que la bici */
(function ownDog(n){if(!(window.S&&S.me&&cloud())){if(n<30)setTimeout(function(){ownDog(n+1)},1000);return}
 sb.from("profiles").select("dog").eq("id",ME_ID).maybeSingle().then(function(q){if(!(q&&!q.error&&q.data)||!!q.data.dog===!!S.me.dog)return;
  if(S.me.dogAt&&Date.now()-S.me.dogAt<7*864e5){sb.from("profiles").update({dog:!!S.me.dog}).eq("id",ME_ID).then(function(){},function(){});return}
  S.me.dog=!!q.data.dog;save();modeSw();if(S.tab==="comp")go("comp")},function(){})})(0);

/* ---------- estilos ---------- */
(function(){var s=document.createElement("style");s.textContent=
 "#modeSw.m3 button{width:32px;height:32px}#modeSw.m3 button svg{width:19px;height:19px}"+
 "@media (max-width:400px){#modeSw.m3{gap:1px;padding:1px}#modeSw.m3 button{width:28px;height:28px}#modeSw.m3 button svg{width:17px;height:17px}}"+
 "@media (min-width:371px) and (max-width:460px){.top .brand b{font-size:min(13.4px,3.45vw)!important;letter-spacing:.02em!important}}"+
 "@media (max-width:370px){#modeSw.m3 button{width:26px;height:26px}#modeSw.m3 button svg{width:15px;height:15px}.top .brand b{font-size:10px!important;letter-spacing:0!important}}"+
 ".mvid{position:relative;border-radius:16px;overflow:hidden;margin:4px 0 12px;background:#0b1626;aspect-ratio:16/9;box-shadow:0 4px 14px rgba(0,0,0,.18)}"+
 ".mvid video,.mvid img{width:100%;height:100%;object-fit:cover;display:block}"+
 ".mv-lab{position:absolute;left:10px;bottom:10px;display:flex;align-items:center;gap:6px;background:rgba(11,22,38,.72);color:#fff;font-weight:700;font-size:13px;padding:5px 10px;border-radius:999px}.mv-lab svg{width:16px;height:16px}"+
 ".mvid.m-dog .mv-lab{background:rgba(30,126,88,.88)}"+
 ".mv-snd,.mv-x{position:absolute;top:8px;width:34px;height:34px;border-radius:50%;border:0;background:rgba(11,22,38,.6);color:#fff;font-size:15px;display:flex;align-items:center;justify-content:center}.mv-snd{right:48px}.mv-x{right:8px}"+
 ".dgc{display:flex;align-items:center;gap:12px;width:100%;text-align:left;font:inherit;color:inherit;cursor:pointer;border:1.5px solid #2FBF71!important}"+
 ".dgc b{display:block}.dgc small{display:block;color:var(--mut);font-size:12.5px;margin-top:2px}.dga{font-size:26px;color:#1E7E58}"+
 ".dgi{width:40px;height:40px;flex:none;border-radius:12px;background:#1E7E58;color:#fff;display:flex;align-items:center;justify-content:center}.dgi svg{width:24px;height:24px}"+
 ".dgback{background:none;border:0;color:var(--blue,#1F74B8);font:600 15px/1 inherit;padding:6px 0 10px;cursor:pointer}"+
 ".dghero{position:relative;border-radius:18px;overflow:hidden;margin-bottom:12px;aspect-ratio:16/9;background:#0b1626}.dghero video{width:100%;height:100%;object-fit:cover;display:block}"+
 ".dght{position:absolute;left:0;right:0;bottom:0;display:flex;gap:10px;align-items:center;padding:30px 12px 10px;background:linear-gradient(transparent,rgba(0,0,0,.72));color:#fff}.dght h2{margin:0;color:#fff;font-size:20px}.dght p{margin:2px 0 0;font-size:12.5px;opacity:.9}"+
 ".dgmode{margin-bottom:10px}.dgmode .btn svg{width:18px;height:18px;vertical-align:-3px}"+
 ".dgs summary{list-style:none;cursor:pointer;font-weight:700;display:flex;align-items:center;gap:10px;font-size:15.5px}.dgs summary::-webkit-details-marker{display:none}"+
 ".dgs summary:after{content:'›';margin-left:auto;font-size:22px;color:var(--mut);transition:transform .2s}.dgs[open] summary:after{transform:rotate(90deg)}"+
 ".dge{font-size:20px;width:28px;text-align:center}.dgb{padding-top:8px;font-size:14.5px;line-height:1.5}.dgb label{display:block}"+
 ".dgl,.dgu{margin:4px 0;padding:0;list-style:none}.dgu li{padding:5px 0 5px 18px;position:relative}.dgu li:before{content:'•';position:absolute;left:4px;color:#1E7E58;font-weight:700}"+
 ".dgl li label{display:flex;gap:10px;align-items:flex-start;padding:6px 0;margin:0;font-weight:400}.dgl input{width:20px;height:20px;flex:none;margin-top:1px;accent-color:#1E7E58}"+
 ".dgppp{margin-top:12px;background:#FFF4D6;border-left:4px solid #E0A526;border-radius:10px;padding:10px 12px;color:#3a2b00}.dgppp p{margin:6px 0}"+
 ".dgfoot{font-size:11.5px;color:var(--mut);margin:6px 2px 18px;line-height:1.45}"+
 "body.dog .dgb2{background:#1E7E58;color:#fff}";
 document.head.appendChild(s)})();

/* al pasar de bici a perro no debe salir la presentación «a pie» */
if(typeof walkSplash==="function"){var _walkSplash24=walkSplash;walkSplash=function(){if(window._xlNoWalkSplash)return;return _walkSplash24.apply(this,arguments)}}
