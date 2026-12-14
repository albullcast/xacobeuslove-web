/* XACOBEUSLOVE · v38: en Compañeros siempre salen perfiles.
   Si en el perfil no quedó marcado ningún modo del Camino (solo Citas o ninguno),
   se añade "a pie" automáticamente en vez de mostrar "Elige al menos un modo". */
(function(){
var synced=false;
function fix(){try{
 if(!window.S||!S.me)return;
 var m=Array.isArray(S.me.modes)?S.me.modes:[];
 if(m.some(function(x){return x!=="date"}))return;
 S.me.modes=["walk"].concat(m.filter(function(x){return x==="date"}));
 if(S.mode!=="date")S.mode="walk";
 if(typeof save==="function")save();
 if(!synced){synced=true;try{if(typeof cloud==="function"&&cloud()&&typeof sb!=="undefined"&&sb&&typeof ME_ID!=="undefined")sb.from("profiles").update({modes:S.me.modes}).eq("id",ME_ID).then(function(){},function(){})}catch(e){}}
}catch(e){}}
fix();
if(typeof vComp==="function"){var _v=vComp;vComp=function(){fix();return _v.apply(this,arguments)}}
if(typeof go==="function"){var _g=go;go=function(){fix();return _g.apply(this,arguments)}}
setTimeout(function(){fix();try{if(window.S&&S.tab==="comp"&&!document.getElementById("introV")&&document.querySelector("#view .card.empty #gP"))go("comp")}catch(e){}},1500);
})();
