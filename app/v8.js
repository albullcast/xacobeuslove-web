/* XACOBEUS LOVE · v8: vídeo de presentación y las mascotas de madera de verdad */
var V8T={
"intro_sound":["🔊 Sonido","🔊 Sound","🔊 Som","🔊 Son","🔊 Ton","🔊 Audio","🔊 音声","🔊 소리","🔊 声音","🔊 Son"],
"intro_skip":["Saltar ›","Skip ›","Saltar ›","Passer ›","Überspringen ›","Salta ›","スキップ ›","건너뛰기 ›","跳过 ›","Saltar ›"],
"intro_watch":["▶️ Ver el vídeo de presentación","▶️ Watch the intro video","▶️ Ver o vídeo de apresentação","▶️ Voir la vidéo de présentation","▶️ Vorstellungsvideo ansehen","▶️ Guarda il video di presentazione","▶️ 紹介動画を見る","▶️ 소개 영상 보기","▶️ 观看介绍视频","▶️ Ver o vídeo de presentación"]};
(function(){var LG=["es","en","pt","fr","de","it","ja","ko","zh","gl"];for(var k in V8T)LG.forEach(function(l,i){if(L[l])L[l][k]=V8T[k][i]})})();

/* Mascotas: las fotos de los peregrinos de madera en lugar de los dibujos */
mascotSVG=function(i,z,dim){i=((+i||0)%10+10)%10;z=z||46;
 return'<img class="mimg'+(dim?" dim":"")+'" src="media/masc'+(i+1)+'.jpg" width="'+z+'" height="'+z+'" alt="'+esc(MASC[i]||"")+'" loading="lazy" decoding="async">'};

/* Vídeo de apertura: cada vez que se abre la app (no al recargar dentro de la misma sesión) y desde el Perfil */
function showIntro(){if($("introV"))return;
 var d=document.createElement("div");d.id="introV";
 d.innerHTML='<video id="introVid" src="media/intro.mp4?v=2" poster="media/intro-poster.jpg" playsinline preload="auto"></video>'+
  '<div class="ivbar"><button class="btn s o" id="ivSnd">'+t("intro_sound")+'</button><button class="btn s g" id="ivSkip">'+t("intro_skip")+'</button></div>';
 document.body.appendChild(d);
 var v=$("introVid");function end(){S.introSeen=1;save();try{sessionStorage.setItem("xlIntro","1")}catch(e){}try{v.pause()}catch(e){}d.classList.add("out");setTimeout(function(){d.remove()},350)}
 v.onended=end;
 $("ivSnd").onclick=function(){v.muted=!v.muted;if(!v.muted){v.volume=1;v.play().catch(function(){})}this.classList.toggle("on",!v.muted)};v.onerror=end;$("ivSkip").onclick=end;
 /* Intenta empezar con sonido; si el navegador no lo deja, empieza en silencio y el primer toque lo activa */
 function snd(on){v.muted=!on;$("ivSnd").classList.toggle("on",on)}
 snd(true);v.volume=1;var p=v.play();
 if(p&&p.catch)p.catch(function(){snd(false);v.play().catch(function(){});
  d.addEventListener("pointerdown",function f(e){if(e.target.id==="ivSkip")return;d.removeEventListener("pointerdown",f);if(e.target.id!=="ivSnd"){snd(true);v.play().catch(function(){})}},true)})}

var _vMe8=vMe;vMe=function(){_vMe8();var x=$("view");if(!x||$("ivWatch"))return;
 x.insertAdjacentHTML("beforeend",'<button class="btn o full" id="ivWatch" style="margin-top:10px">'+t("intro_watch")+'</button>');$("ivWatch").onclick=showIntro};

(function(){var s=document.createElement("style");s.textContent=
 ".mimg{border-radius:50%;object-fit:cover;border:3px solid #C9A24B;box-shadow:0 2px 8px rgba(60,35,10,.25);background:#E9DCC4;flex:none;display:inline-block;vertical-align:middle}"+
 ".mimg.dim{filter:grayscale(1) opacity(.45);border-color:#D2C6B7;box-shadow:none}"+
 "#introV{position:fixed;inset:0;z-index:10050;background:#000;display:flex;align-items:center;justify-content:center;transition:opacity .35s}#introV.out{opacity:0}"+
 "#introV video{width:100%;height:100%;object-fit:contain;background:#000}"+
 ".ivbar{position:absolute;left:0;right:0;bottom:calc(18px + env(safe-area-inset-bottom));display:flex;justify-content:space-between;padding:0 16px;gap:10px}"+
 ".ivbar .btn{min-width:110px;font-size:16px;padding:12px 16px}#ivSnd{background:rgba(255,255,255,.92)}#ivSnd.on{background:#FFD76A}";
 document.head.appendChild(s)})();

try{var seen=0;try{seen=sessionStorage.getItem("xlIntro")}catch(e){}if(!seen)showIntro();if(S&&S.me&&$("view")&&!$("app").classList.contains("hide")&&S.tab!=="conv")go(S.tab)}catch(e){}
