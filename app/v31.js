/* v31 — botón Atrás del móvil: cierra lo que esté abierto (ventana, chat, escáner QR) en vez de salir de la app */
(function(){
 function st(k){return !!(history.state&&history.state[k])}
 function push(k){try{if(!st(k)){var o={};o[k]=1;history.pushState(o,"")}}catch(e){}}
 var inModal=false,ownBack=false;
 var _modal=modal;modal=function(){inModal=true;try{var r=_modal.apply(this,arguments)}finally{inModal=false}if(!ownBack)push("xlOv");return r};
 var _close=closeModal;closeModal=function(fromPop){var had=!!document.getElementById("ov");var r=_close.apply(this,arguments);
  if(had&&!inModal&&fromPop!==true&&!ownBack&&st("xlOv")){ownBack=true;try{history.back()}catch(e){ownBack=false}}return r};
 var _go=go;go=function(tab){var r=_go.apply(this,arguments);if(tab==="conv")push("xlConv");return r};
 window.addEventListener("popstate",function(){
  if(ownBack){ownBack=false;if(document.getElementById("ov"))push("xlOv");return}
  if(document.getElementById("xlGame")||document.getElementById("rdSheet"))return; /* ya los atienden v23/v25 */
  if(document.getElementById("ov")){closeModal(true);return}
  var q=document.getElementById("qrS");if(q){var x=q.querySelector(".x");if(x)x.click();else q.remove();return}
  if(S.tab==="conv"){var b=document.getElementById("cb");if(b)b.click();else go("chat")}});
})();
/* juego: si el móvil se bloquea y el navegador recarga la app, el juego se vuelve a abrir solo (y continúa donde ibas) */
(function(){var K="xlGameOpen";
 if(typeof openGame==="function"){var _o=openGame;openGame=function(){try{sessionStorage.setItem(K,String(Date.now()))}catch(e){}return _o.apply(this,arguments)};var gb=document.getElementById("gameBtn");if(gb)gb.onclick=openGame}
 if(typeof closeGame==="function"){var _c=closeGame;closeGame=function(){try{sessionStorage.removeItem(K)}catch(e){}return _c.apply(this,arguments)}}
 var t0=0;try{t0=+sessionStorage.getItem(K)||0}catch(e){}
 if(t0&&Date.now()-t0<3*3600e3){var n=0;(function re(){n++;if(window.S&&S.me&&!document.getElementById("introV")&&typeof openGame==="function"){if(!document.getElementById("xlGame"))openGame();return}if(n<40)setTimeout(re,250)})()}
})();
