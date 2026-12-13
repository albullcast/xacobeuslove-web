/* XACOBEUSLOVE · v34
   Al abrir la app, después de la presentación, siempre empieza en MODO A PIE:
   si la última vez se quedó en modo perro o bici, se vuelve a pie sin avisos ni vídeos extra.
   El usuario puede cambiar de modo cuando quiera con los tres botones de arriba. */
(function(){
var done=false,tries=0;
function walkNow(){if(done)return;tries++;
 try{
  if(!window.S||!S.me){if(tries<60)setTimeout(walkNow,250);return}
  done=true;
  var wasDog=!!S.me.dog,wasBike=!!S.me.bike;
  if(!wasDog&&!wasBike)return;
  S.me.dog=false;S.me.bike=false;S.me.modeAt=Date.now();
  if(S.tab==="dog")S.tab="comp";
  if(typeof save==="function")save();
  if(wasDog){try{if(typeof cloud==="function"&&cloud()&&typeof sb!=="undefined"&&sb&&typeof ME_ID!=="undefined")sb.from("profiles").update({dog:false}).eq("id",ME_ID).then(function(){},function(){})}catch(e){}}
  try{if(typeof dogBody==="function")dogBody()}catch(e){}
  try{if(typeof modeSw==="function")modeSw()}catch(e){}
  try{document.body.classList.remove("bike")}catch(e){}
  try{if(!document.getElementById("introV")&&typeof go==="function")go(S.tab||"comp")}catch(e){}
 }catch(e){}
}
walkNow();
/* seguridad: si alguna vez queda guardada una pestaña que ya no existe, se abre el Camino en vez de fallar */
if(typeof go==="function"){var _go34=go;go=function(tab){try{return _go34.apply(this,arguments)}catch(e){try{if(window.S&&tab!=="comp"){S.tab="comp";if(typeof save==="function")save();return _go34.call(this,"comp")}}catch(e2){}}}}
})();
