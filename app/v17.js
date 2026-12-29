/* XACOBEUSLOVE · v17: piel «Noche y oro» (iconos de trazo fino, letra de joyería) */
/* las letras van dentro de la app: se ve igual sin cobertura y no se pide nada fuera */
(function(){var s=document.createElement("style");s.textContent='@font-face{font-family:"Cormorant Garamond";font-weight:600 700;font-display:swap;src:url(letras/cormorant.woff2) format("woff2")}@font-face{font-family:Manrope;font-weight:500 800;font-display:swap;src:url(letras/manrope.woff2) format("woff2")}';document.head.appendChild(s)})();
var NAVI={
 comp:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
 map:'<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
 alb:'<path d="M2.5 11.5 12 4l9.5 7.5"/><path d="M5 10v9.5h14V10"/><path d="M8 19.5v-4h8v4M8 15.5v-2.2h3.2a1.8 1.8 0 0 1 1.8 1.8v.4"/>',
 date:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
 chat:'<path d="M4 5h16v11H9l-5 4z"/>',
 me:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/>'};
var _tabsList17=tabsList;tabsList=function(){return _tabsList17().map(function(x){var p=NAVI[x[0]];return p?[x[0],'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>',x[2]]:x})};
try{var mt=document.querySelector('meta[name="theme-color"]');if(mt)mt.content="#07111F"}catch(e){}
/* títulos sin emoji: más limpios y elegantes */
var EMO=/^[\s\u200d\ufe0f]*(?:[\u2190-\u2BFF\u2600-\u27BF]|\ud83c[\udc00-\udfff]|\ud83d[\udc00-\udfff]|\ud83e[\udc00-\udfff])[\u200d\ufe0f\ud83c\udffb-\udfff]*(?:\u200d(?:[\u2600-\u27BF]|\ud83c[\udc00-\udfff]|\ud83d[\udc00-\udfff]|\ud83e[\udc00-\udfff])\ufe0f?)*\s*/;
function cleanTitles(root){(root||document).querySelectorAll("#view h2,#view .h3,.sheet h2").forEach(function(h){var n=h.firstChild;while(n&&n.nodeType===1&&!n.textContent.trim()&&n.tagName!=="SVG")n=n.nextSibling;if(n&&n.nodeType===3){var v=n.nodeValue.replace(EMO,"");if(v!==n.nodeValue)n.nodeValue=v}})}
var _go17=go;go=function(){var r=_go17.apply(this,arguments);cleanTitles();return r};
var _modal17=modal;modal=function(){var r=_modal17.apply(this,arguments);cleanTitles(document.getElementById("ov"));return r};
new MutationObserver(function(){cleanTitles()}).observe(document.getElementById("view")||document.body,{childList:true});
