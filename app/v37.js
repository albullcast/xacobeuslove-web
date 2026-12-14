/* XACOBEUSLOVE · v37: la canción de la presentación no se corta.
   El vídeo del modo (a pie / perro / bici) de la pantalla del Camino arrancaba con sonido por detrás
   de la presentación y la paraba. Ahora, mientras se ve la presentación (o el vídeo del Obradoiro),
   el vídeo del modo queda en silencio y en pausa; al terminar, sigue en silencio y se activa con 🔊. */
(function(){
function guard(){try{
 var cover=document.getElementById("introV")||document.getElementById("obrV");
 var mv=document.getElementById("mvV");
 if(mv&&cover){if(!mv.muted)mv.muted=true;if(!mv.paused){try{mv.pause()}catch(e){}mv._mvUser=0}}
 if(cover){var iv=document.getElementById("introVid");
  if(iv&&iv.paused&&!iv.ended&&iv._xlKeep&&!document.hidden){var p=iv.play();if(p&&p.catch)p.catch(function(){})}}
}catch(e){}}
/* si la presentación ya estaba sonando, que nada la pare salvo el propio usuario */
document.addEventListener("play",function(e){var t=e.target;if(t&&t.id==="introVid")t._xlKeep=1},true);
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("#ivSkip");if(b){var iv=document.getElementById("introVid");if(iv)iv._xlKeep=0}},true);
document.addEventListener("play",function(e){var t=e.target;if(t&&t.id==="mvV"&&(document.getElementById("introV")||document.getElementById("obrV"))){t.muted=true;try{t.pause()}catch(x){}}},true);
setInterval(guard,400);
/* al acabar la presentación, el vídeo del modo arranca en silencio */
new MutationObserver(function(){if(!document.getElementById("introV")&&!document.getElementById("obrV")){var mv=document.getElementById("mvV");if(mv&&mv.paused&&!mv._mvUser&&mv._mvGo){mv.muted=true;mv._mvGo()}}}).observe(document.body,{childList:true});
})();
