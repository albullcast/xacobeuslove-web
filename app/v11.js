/* XACOBEUS LOVE · v11: celebración al llegar a la Praza do Obradoiro */
var V11T={
"obr_t":["¡Has llegado al Obradoiro!","You've reached the Obradoiro!","Chegaste ao Obradoiro!","Vous êtes arrivé à l'Obradoiro !","Du hast den Obradoiro erreicht!","Sei arrivato all'Obradoiro!","オブラドイロに到着！","오브라도이로에 도착했어요!","你到达了奥布拉多伊罗广场！","Chegaches ao Obradoiro!"],
"obr_s":["Tu Camino de Santiago está completo. ¡Enhorabuena, peregrino!","Your Camino de Santiago is complete. Congratulations, pilgrim!","O teu Caminho de Santiago está completo. Parabéns, peregrino!","Votre Chemin de Saint-Jacques est accompli. Félicitations, pèlerin !","Dein Jakobsweg ist geschafft. Glückwunsch, Pilger!","Il tuo Cammino di Santiago è completo. Congratulazioni, pellegrino!","サンティアゴ巡礼を達成しました。おめでとう、巡礼者！","산티아고 순례길을 완주했어요. 축하해요, 순례자님!","你的圣地亚哥朝圣之路已完成。恭喜你，朝圣者！","O teu Camiño de Santiago está completo. Parabéns, peregrino!"],
"obr_watch":["🎉 Volver a ver la llegada al Obradoiro","🎉 Watch the Obradoiro arrival again","🎉 Rever a chegada ao Obradoiro","🎉 Revoir l'arrivée à l'Obradoiro","🎉 Ankunft am Obradoiro nochmal ansehen","🎉 Rivedi l'arrivo all'Obradoiro","🎉 オブラドイロ到着をもう一度見る","🎉 오브라도이로 도착 다시 보기","🎉 重温到达奥布拉多伊罗","🎉 Volver ver a chegada ao Obradoiro"]};
(function(){var LG=["es","en","pt","fr","de","it","ja","ko","zh","gl"];for(var k in V11T)LG.forEach(function(l,i){if(L[l])L[l][k]=V11T[k][i]})})();

var OBR=[42.88065,-8.54497],OBR_KM=.25;
/* Vídeos de la llegada, en orden. Si alguno no está, se salta; si no hay ninguno, se usa el de presentación */
var OBR_VIDEOS=["media/obradoiro1.mp4?v=1","media/obradoiro2.mp4?v=1"];

function obradoiroShow(){if($("obrV")||$("introV"))return;var list=OBR_VIDEOS.slice(),played=0,i=0;
 var d=document.createElement("div");d.id="obrV";
 d.innerHTML='<video id="obrVid" playsinline preload="auto"></video><div class="obrt"><b>🎉 '+t("obr_t")+'</b><span>'+t("obr_s")+'</span></div>'+
  '<div class="ivbar"><button class="btn s o" id="obSnd">'+t("intro_mute")+'</button><button class="btn s g" id="obSkip">'+t("intro_skip")+'</button></div>';
 document.body.appendChild(d);buzz([80,60,80,60,200]);
 var v=$("obrVid"),sb2=$("obSnd");
 function snd(on){v.muted=!on;sb2.textContent=t(on?"intro_mute":"intro_sound");sb2.classList.toggle("on",!on)}
 function end(){S.obrDone=S.obrDone||{};S.obrDone[camIdx(S.me.camino)]=Date.now();save();try{v.pause()}catch(e){}d.classList.add("out");setTimeout(function(){d.remove()},400);toast("🐚 "+t("obr_s"))}
 function next(){if(i>=list.length){if(!played&&list[0]!=="media/intro.mp4?v=2"){list=["media/intro.mp4?v=2"];i=0}else return end()}
  v.src=list[i++];var p=v.play();if(p&&p.catch)p.catch(function(err){if(!err||err.name!=="NotAllowedError")return;snd(false);v.play().catch(function(){});
   function on(e){if(e&&e.target&&e.target.id==="obSkip")return;off();if(e&&e.target&&e.target.id==="obSnd")return;snd(true);v.play().catch(function(){})}
   function off(){["pointerdown","touchstart","keydown"].forEach(function(n){document.removeEventListener(n,on,true)})}
   ["pointerdown","touchstart","keydown"].forEach(function(n){document.addEventListener(n,on,true)})})}
 v.onplaying=function(){played++};v.onended=next;v.onerror=next;
 sb2.onclick=function(){snd(v.muted);if(!v.muted)v.play().catch(function(){})};$("obSkip").onclick=end;
 snd(true);v.volume=1;next()}

/* ¿Está el peregrino en la plaza? Comprobamos al abrir la app, al volver a ella y cada minuto si está cerca de Santiago */
function obrCheck(pos){if(!S||!S.me||(S.obrDone||{})[camIdx(S.me.camino)])return;var d=kmTo(pos,OBR);if(d<=OBR_KM)obradoiroShow();return d}
var obrTimer=null;
function obrPoll(){if(!navigator.geolocation||!S||!S.me||(S.obrDone||{})[camIdx(S.me.camino)])return;
 var go=function(){navigator.geolocation.getCurrentPosition(function(p){var d=obrCheck([p.coords.latitude,p.coords.longitude]);
  clearTimeout(obrTimer);if(d!=null&&d<8&&document.visibilityState==="visible")obrTimer=setTimeout(obrPoll,d<1.5?20000:60000)},function(){},{enableHighAccuracy:true,timeout:15000,maximumAge:15000})};
 /* sin pedir permiso de golpe: solo si ya lo concedió antes */
 try{if(navigator.permissions&&navigator.permissions.query)navigator.permissions.query({name:"geolocation"}).then(function(r){if(r.state==="granted")go()},function(){});}catch(e){}}
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible")setTimeout(obrPoll,1500)});
setTimeout(obrPoll,4000);

/* Al hacer check-in en Santiago desde el Mapa, si está en la plaza */
var _doCheck11=doCheck;doCheck=function(town){var r=_doCheck11.apply(this,arguments);if(/^Santiago/.test(town)){if(TEST)setTimeout(obradoiroShow,600);else if(GPS)setTimeout(function(){obrCheck(GPS)},600)}return r};

/* En Perfil, para volver a verlo después de llegar */
var _vMe11=vMe;vMe=function(){_vMe11();var x=$("view");if(!x||$("obWatch")||!S.obrDone||!Object.keys(S.obrDone).length)return;
 x.insertAdjacentHTML("beforeend",'<button class="btn g full" id="obWatch" style="margin-top:10px">'+t("obr_watch")+'</button>');$("obWatch").onclick=obradoiroShow};

/* Prueba: xacobeuslove.com/app/?obradoiro */
try{if(/[?&]obradoiro\b/.test(location.search)){history.replaceState(null,"",location.pathname);try{sessionStorage.setItem("xlIntro","1")}catch(e){}setTimeout(function(){var iv=$("introV");if(iv)iv.remove();obradoiroShow()},300)}}catch(e){}

(function(){var s=document.createElement("style");s.textContent=
 "#obrV{position:fixed;inset:0;z-index:10060;background:#000;display:flex;align-items:center;justify-content:center;transition:opacity .4s}#obrV.out{opacity:0}#obrV video{width:100%;height:100%;object-fit:contain}"+
 "#obrV .obrt{position:absolute;left:0;right:0;top:0;padding:calc(18px + env(safe-area-inset-top)) 18px 26px;text-align:center;color:#fff;background:linear-gradient(rgba(0,0,0,.7),transparent);pointer-events:none}"+
 "#obrV .obrt b{display:block;font:800 24px Cinzel,Georgia,serif;color:#FFD76A;text-shadow:0 2px 8px #000}#obrV .obrt span{display:block;font-size:15px;margin-top:6px;text-shadow:0 1px 4px #000}"+
 "#obSnd{background:rgba(255,255,255,.92)}#obSnd.on{background:#FFD76A}";document.head.appendChild(s)})();
