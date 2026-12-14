/* XACOBEUSLOVE · v37: la canción de la presentación no se corta.
   El vídeo del modo (a pie / perro / bici) de la pantalla del Camino arrancaba con sonido por detrás
   de la presentación y la paraba. Ahora, mientras se ve la presentación (o el vídeo del Obradoiro),
   el vídeo del modo queda en silencio y en pausa; al terminar, el vídeo del modo empieza CON sonido (se puede quitar). */
(function(){
function guard(){try{
 var cover=document.getElementById("introV")||document.getElementById("obrV");
 var mv=document.getElementById("mvV");
 if(mv&&cover){if(!mv.muted){mv.muted=true;mv._introMuted=1}if(!mv.paused){try{mv.pause()}catch(e){}mv._mvUser=0}}
 if(cover){var iv=document.getElementById("introVid");
  if(iv&&iv.paused&&!iv.ended&&iv._xlKeep&&!document.hidden){var p=iv.play();if(p&&p.catch)p.catch(function(){})}}
}catch(e){}}
/* si la presentación ya estaba sonando, que nada la pare salvo el propio usuario */
document.addEventListener("play",function(e){var t=e.target;if(t&&t.id==="introVid")t._xlKeep=1},true);
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("#ivSkip");if(b){var iv=document.getElementById("introVid");if(iv)iv._xlKeep=0}},true);
document.addEventListener("play",function(e){var t=e.target;if(t&&t.id==="mvV"&&(document.getElementById("introV")||document.getElementById("obrV"))){if(!t.muted){t.muted=true;t._introMuted=1}try{t.pause()}catch(x){}}},true);
setInterval(guard,400);
document.addEventListener("pointerdown",function(e){var v=e.target&&e.target.closest&&e.target.closest("#mvV,.mv-play");if(v){var m=document.getElementById("mvV");if(m)m._mvTap=1}},true);
/* al acabar la presentación, el vídeo del modo arranca en silencio */
new MutationObserver(function(){if(!document.getElementById("introV")&&!document.getElementById("obrV")){var mv=document.getElementById("mvV");if(mv&&mv._introMuted){mv._introMuted=0;mv.muted=false}if(mv&&!mv._afterIntro){mv._afterIntro=1;[0,300,900,1800].forEach(function(d){setTimeout(function(){var v=document.getElementById("mvV");if(v&&v.paused&&!v.ended&&!v._mvTap&&!document.hidden&&!document.getElementById("introV")){if(v._mvGo)v._mvGo();else{var p=v.play();if(p&&p.catch)p.catch(function(){v.muted=true;v.play().catch(function(){})})}}},d)})}}}).observe(document.body,{childList:true});
})();
