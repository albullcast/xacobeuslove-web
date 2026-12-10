/* XACOBEUSLOVE · v8: vídeo de presentación y las mascotas de madera de verdad */
var V8T={
"intro_sound":["🔊 Poner sonido", "🔊 Sound on", "🔊 Pôr som", "🔊 Activer le son", "🔊 Ton an", "🔊 Attiva audio", "🔊 音を出す", "🔊 소리 켜기", "🔊 打开声音", "🔊 Poñer son"],
"intro_mute":["🔇 Quitar sonido", "🔇 Mute", "🔇 Tirar som", "🔇 Couper le son", "🔇 Ton aus", "🔇 Togli audio", "🔇 消音", "🔇 소리 끄기", "🔇 静音", "🔇 Quitar son"],
"intro_go":["▶ Toca para empezar", "▶ Tap to start", "▶ Toca para começar", "▶ Touchez pour commencer", "▶ Tippen zum Starten", "▶ Tocca per iniziare", "▶ タップして開始", "▶ 눌러서 시작", "▶ 点击开始", "▶ Toca para comezar"],
"intro_skip":["Saltar ›","Skip ›","Saltar ›","Passer ›","Überspringen ›","Salta ›","スキップ ›","건너뛰기 ›","跳过 ›","Saltar ›"],
"intro_watch":["▶️ Ver el vídeo de presentación","▶️ Watch the intro video","▶️ Ver o vídeo de apresentação","▶️ Voir la vidéo de présentation","▶️ Vorstellungsvideo ansehen","▶️ Guarda il video di presentazione","▶️ 紹介動画を見る","▶️ 소개 영상 보기","▶️ 观看介绍视频","▶️ Ver o vídeo de presentación"]};
(function(){var LG=["es","en","pt","fr","de","it","ja","ko","zh","gl"];for(var k in V8T)LG.forEach(function(l,i){if(L[l])L[l][k]=V8T[k][i]})})();

/* Mascotas: las fotos de los peregrinos de madera en lugar de los dibujos */
mascotSVG=function(i,z,dim){i=((+i||0)%10+10)%10;z=z||46;
 return'<img class="mimg'+(dim?" dim":"")+'" src="media/masc'+(i+1)+'.jpg" width="'+z+'" height="'+z+'" alt="'+esc(MASC[i]||"")+'" loading="lazy" decoding="async">'};

/* Vídeo de apertura: cada vez que se abre la app (no al recargar dentro de la misma sesión) y desde el Perfil */
function showIntro(){if($("introV"))return;
 var d=document.createElement("div");d.id="introV";
 d.innerHTML='<video id="introVid" disableremoteplayback src="media/intro.mp4?v=6" poster="media/intro-poster.jpg" playsinline preload="metadata"></video>'+
  '<div class="ivbar"><button class="btn s o" id="ivSnd">'+t("intro_sound")+'</button><button class="btn s g" id="ivSkip">'+t("intro_skip")+'</button></div>';
 document.body.appendChild(d);
 var v=$("introVid");function end(){S.introSeen=1;save();try{sessionStorage.setItem("xlIntro","1")}catch(e){}try{v.pause()}catch(e){}d.classList.add("out");setTimeout(function(){d.remove()},350)}
 v.onended=end;
v.onerror=end;$("ivSkip").onclick=end;
 /* Suena siempre: si el navegador no deja arrancar con sonido, se pide un toque para empezar (con sonido) */
 var sb=$("ivSnd");function snd(on){v.muted=!on;sb.textContent=t(on?"intro_mute":"intro_sound");sb.classList.toggle("on",!on)}
 sb.onclick=function(){snd(v.muted);if(!v.muted)v.play().catch(function(){})};
 snd(true);v.volume=1;var p=v.play();
 /* Si el navegador no deja sonar solo, arranca igualmente (en silencio) y el primer toque en cualquier sitio pone el sonido */
 if(p&&p.catch)p.catch(function(){snd(false);v.play().catch(function(){});
  function on(e){if(e&&e.target&&e.target.id==="ivSkip")return;off();if(e&&e.target&&e.target.id==="ivSnd")return;snd(true);v.play().catch(function(){})}
  function off(){["pointerdown","touchstart","keydown"].forEach(function(n){document.removeEventListener(n,on,true)})}
  ["pointerdown","touchstart","keydown"].forEach(function(n){document.addEventListener(n,on,true)})})}

var _vMe8=vMe;vMe=function(){_vMe8();var x=$("view");if(!x||$("ivWatch"))return;
 x.insertAdjacentHTML("beforeend",'<button class="btn o full" id="ivWatch" style="margin-top:10px">'+t("intro_watch")+'</button>');$("ivWatch").onclick=showIntro};

(function(){var s=document.createElement("style");s.textContent=
 ".mimg{border-radius:50%;object-fit:cover;border:3px solid #C9A24B;box-shadow:0 2px 8px rgba(60,35,10,.25);background:#E9DCC4;flex:none;display:inline-block;vertical-align:middle}"+
 ".mimg.dim{filter:grayscale(1) opacity(.45);border-color:#D2C6B7;box-shadow:none}"+
 "#introV{position:fixed;inset:0;z-index:10050;background:#000;display:flex;align-items:center;justify-content:center;transition:opacity .35s}#introV.out{opacity:0}"+
 "#introV video{width:100%;height:100%;object-fit:contain;background:#000}"+
 ".ivbar{position:absolute;left:0;right:0;bottom:calc(18px + env(safe-area-inset-bottom));display:flex;justify-content:space-between;padding:0 16px;gap:10px}"+
 ".ivbar .btn{min-width:110px;font-size:16px;padding:12px 16px}#ivSnd{background:rgba(255,255,255,.92)}#ivSnd.on{background:#FFD76A}#ivGo{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:22px;font-weight:700;padding:18px 30px;border:0;border-radius:999px;background:#F5B800;color:#2b2116;box-shadow:0 6px 24px rgba(0,0,0,.4);cursor:pointer}";
 document.head.appendChild(s)})();

try{var seen=0;try{seen=sessionStorage.getItem("xlIntro")}catch(e){}if(!seen)showIntro();if(S&&S.me&&$("view")&&!$("app").classList.contains("hide")&&S.tab!=="conv")go(S.tab)}catch(e){}
