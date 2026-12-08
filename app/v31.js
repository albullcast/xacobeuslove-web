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
