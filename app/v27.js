/* XACOBEUSLOVE · v27: CERO SOLAPES DE AUDIO.
   1) Un vídeo que ya no está en pantalla (la presentación, el vídeo del Obradoiro… ya cerrados) no puede volver a sonar nunca:
      antes un toque en cualquier sitio podía reanudar la presentación por detrás de todo.
   2) Vigilante: si por cualquier motivo suenan dos cosas a la vez, se queda la última que empezó y las demás se paran.
   3) Con un juego abierto no suena nada de la app por debajo. */
(function(){
var P=HTMLMediaElement.prototype,op=P.play,seen=[],last=null;
function radioEl(){try{return window.xlRadio&&xlRadio.audio}catch(e){return null}}
function allowed(m){if(m===radioEl())return true;return m.isConnected}
function audible(m){return m&&!m.paused&&!m.muted&&m.volume>0}
P.play=function(){var m=this;
 if(!allowed(m)){try{m.pause()}catch(e){}return Promise.resolve()}
 if(seen.indexOf(m)<0)seen.push(m);
 if(!m.muted&&m.volume>0)last=m;
 return op.apply(m,arguments)};
function quiet(m){try{if(m.tagName==="VIDEO"&&m.loop&&m.isConnected){m.muted=true;var b=m.parentNode&&m.parentNode.querySelector(".mv-snd");if(b)b.textContent="🔇"}else m.pause()}catch(e){}}
document.addEventListener("volumechange",function(e){if(audible(e.target))last=e.target},true);
document.addEventListener("playing",function(e){if(audible(e.target))last=e.target},true);
setInterval(function(){
 var list=seen.concat([].slice.call(document.querySelectorAll("video,audio"))),r=radioEl();if(r)list.push(r);
 var game=!!document.getElementById("xlGame"),on=[];
 list.forEach(function(m){if(!audible(m))return;if(!allowed(m)){try{m.pause()}catch(e){}return}if(game){quiet(m);return}if(on.indexOf(m)<0)on.push(m)});
 if(on.length>1){var keep=on.indexOf(last)>=0?last:on[on.length-1];on.forEach(function(m){if(m!==keep)quiet(m)})}
},400);
document.addEventListener("visibilitychange",function(){if(document.hidden)seen.forEach(function(m){if(m.tagName==="VIDEO"&&audible(m))try{m.pause()}catch(e){}})});
})();
