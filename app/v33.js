/* XACOBEUSLOVE · v33
   1) Quedadas de ejemplo (salida desde Palas de Rei, cena en el Mesón do Polbo, bici, familias):
      se ven siempre, también con la sesión iniciada, y llevan la etiqueta EJEMPLO para que nadie
      las confunda con quedadas reales.
   2) Radio con la pantalla bloqueada: el sistema sabe en todo momento si suena o está en pausa,
      y los controles de la pantalla de bloqueo (pausa, reanudar, anterior, siguiente) funcionan siempre. */
(function(){
var EJ={es:"EJEMPLO",gl:"EXEMPLO",en:"EXAMPLE",pt:"EXEMPLO",fr:"EXEMPLE",de:"BEISPIEL",it:"ESEMPIO",ja:"例",ko:"예시",zh:"示例"};
function lab(){try{return EJ[S.lang]||EJ.es}catch(e){return EJ.es}}
function isDemo(id){try{var m=allMeets().filter(function(x){return x.id===id})[0];return !!(m&&!m.remote)&&!(S.meet||[]).some(function(x){return x.id===id})}catch(e){return false}}
if(typeof vMeet==="function"){var _vm=vMeet;vMeet=function(){var r=_vm.apply(this,arguments);
 try{document.querySelectorAll("#view [data-j]").forEach(function(b){if(!isDemo(b.dataset.j))return;var card=b.closest(".card"),t=card&&card.querySelector("b");
  if(t&&!card.querySelector(".xlEj")){var s=document.createElement("span");s.className="xlEj";s.textContent=lab();
   s.style.cssText="display:inline-block;margin-left:6px;padding:1px 7px;border-radius:9px;background:#F5B800;color:#2B2116;font:800 10px system-ui,sans-serif;letter-spacing:.4px;vertical-align:middle";t.appendChild(s)}})}catch(e){}
 return r}}

function radio(){try{return window.xlRadio&&xlRadio.audio}catch(e){return null}}
function hook(){var A=radio();if(!A||A._xl33)return !!A;A._xl33=1;
 if(!("mediaSession" in navigator))return true;
 function st(){try{navigator.mediaSession.playbackState=A.paused?"paused":"playing"}catch(e){}
  try{if(A.duration&&isFinite(A.duration))navigator.mediaSession.setPositionState({duration:A.duration,playbackRate:A.playbackRate||1,position:Math.min(A.currentTime||0,A.duration)})}catch(e){}}
 ["play","playing","pause","ended","loadedmetadata","seeked"].forEach(function(n){A.addEventListener(n,st)});
 try{navigator.mediaSession.setActionHandler("play",function(){var p=A.src&&A.src!=="about:blank"?A.play():(xlRadio.toggle(),null);if(p&&p.catch)p.catch(function(){});st()})}catch(e){}
 try{navigator.mediaSession.setActionHandler("pause",function(){A.pause();st()})}catch(e){}
 try{navigator.mediaSession.setActionHandler("stop",function(){A.pause();st()})}catch(e){}
 try{navigator.mediaSession.setActionHandler("seekto",function(d){if(d&&d.seekTime>=0){A.currentTime=d.seekTime;st()}})}catch(e){}
 /* la radio vuelve a poner sus manejadores al cambiar de canción: dejamos play/pausa siempre explícitos */
 A.addEventListener("loadedmetadata",function(){setTimeout(function(){try{navigator.mediaSession.setActionHandler("play",function(){var p=A.play();if(p&&p.catch)p.catch(function(){});st()});navigator.mediaSession.setActionHandler("pause",function(){A.pause();st()})}catch(e){}},0)});
 return true}
if(!hook()){var n=0,iv=setInterval(function(){if(hook()||++n>40)clearInterval(iv)},500)}
})();
