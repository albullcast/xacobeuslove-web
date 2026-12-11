/* v32 — nada tapa los vídeos de los modos: sin etiqueta encima; sonido y cerrar se esconden solos al reproducir y vuelven al tocar el vídeo */
(function(){
 var s=document.createElement("style");s.textContent=
  ".mvid .mv-lab{display:none!important}"+
  ".mvid .mv-snd,.mvid .mv-x{transition:opacity .35s}"+
  ".mvid.mv-quiet .mv-snd,.mvid.mv-quiet .mv-x{opacity:0;pointer-events:none}";
 document.head.appendChild(s);
 var tm=null;
 function quiet(w){clearTimeout(tm);w.classList.remove("mv-quiet");tm=setTimeout(function(){var v=w.querySelector("video");if(v&&!v.paused)w.classList.add("mv-quiet")},2500)}
 document.addEventListener("play",function(e){var w=e.target&&e.target.closest&&e.target.closest(".mvid");if(w)quiet(w)},true);
 document.addEventListener("pause",function(e){var w=e.target&&e.target.closest&&e.target.closest(".mvid");if(w){clearTimeout(tm);w.classList.remove("mv-quiet")}},true);
 document.addEventListener("pointerdown",function(e){var w=e.target&&e.target.closest&&e.target.closest(".mvid");if(w&&w.classList.contains("mv-quiet"))quiet(w)},true);
})();
