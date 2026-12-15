/* XACOBEUSLOVE · v41: ampliar la búsqueda por etapas del Camino.
   En Filtros, «Etapas a mi alrededor»: todo el Camino, ±1, ±2, ±3, ±5 o ±10 etapas.
   Si no sale nadie, botón para ampliar a más etapas con un toque. */
(function(){
var LGS=["es","gl","en","pt","fr","de","it","ja","ko","zh"];
var TX={
 lab:{es:"Etapas a mi alrededor",gl:"Etapas ao meu redor",en:"Stages around me",pt:"Etapas à minha volta",fr:"Étapes autour de moi",de:"Etappen um mich herum",it:"Tappe intorno a me",ja:"自分の前後のステージ",ko:"내 주변 구간",zh:"我周围的路段"},
 all:{es:"Todo el Camino",gl:"Todo o Camiño",en:"Whole Camino",pt:"Todo o Caminho",fr:"Tout le Chemin",de:"Ganzer Jakobsweg",it:"Tutto il Cammino",ja:"巡礼路全体",ko:"순례길 전체",zh:"整条朝圣之路"},
 one:{es:"±{n} etapa",gl:"±{n} etapa",en:"±{n} stage",pt:"±{n} etapa",fr:"±{n} étape",de:"±{n} Etappe",it:"±{n} tappa",ja:"±{n} ステージ",ko:"±{n} 구간",zh:"±{n} 段"},
 many:{es:"±{n} etapas",gl:"±{n} etapas",en:"±{n} stages",pt:"±{n} etapas",fr:"±{n} étapes",de:"±{n} Etappen",it:"±{n} tappe",ja:"±{n} ステージ",ko:"±{n} 구간",zh:"±{n} 段"},
 widen:{es:"🔍 Ampliar a {s}",gl:"🔍 Ampliar a {s}",en:"🔍 Widen to {s}",pt:"🔍 Alargar a {s}",fr:"🔍 Élargir à {s}",de:"🔍 Erweitern auf {s}",it:"🔍 Allarga a {s}",ja:"🔍 {s} に広げる",ko:"🔍 {s}(으)로 넓히기",zh:"🔍 扩大到 {s}"}};
function L(){try{return (window.S&&S.lang)||"es"}catch(e){return "es"}}
function tx(k){var o=TX[k];return o[L()]||o.es}
var STEPS=[0,1,2,3,5,10];
function lbl(n){return n?tx(n===1?"one":"many").replace("{n}",n):tx("all")}
function stR(){var f=(typeof flt==="function")?flt():{};var n=+f.st;if(!n&&f.near)n=1;return STEPS.indexOf(n)>=0?n:0}
function setSt(n){var f=Object.assign({a0:18,a1:99,lang:"",ver:0,ph:0},(typeof flt==="function")?flt():{});f.st=n;f.near=n?1:0;S.flt=f;if(typeof save==="function")save()}
if(typeof passFlt==="function"){
 passFlt=function(p){var f=flt();if(p.age&&(p.age<f.a0||p.age>f.a1))return false;
  if(f.lang&&String(p.langs||"").toUpperCase().indexOf(f.lang)<0)return false;
  var n=stR();if(n&&(camIdx(p.cam||S.me.camino)!==camIdx(S.me.camino)||Math.abs((p.st||1)-(S.me.stage||1))>n))return false;
  if(f.ver&&!p.ver)return false;if(f.ph&&!photosOf(p).length)return false;return true}}
if(typeof fltCount==="function"){fltCount=function(){var f=flt(),c=0;if(f.a0>18||f.a1<99)c++;if(f.lang)c++;if(stR())c++;if(f.ver)c++;if(f.ph)c++;return c}}
if(typeof openFilters==="function"){var _of=openFilters;openFilters=function(){_of.apply(this,arguments);try{
 var fn=document.getElementById("fn");if(!fn)return;var lab=fn.closest("label");var cur=stR();
 var html='<label>'+tx("lab")+'</label><select id="fSt">'+STEPS.map(function(n){return'<option value="'+n+'"'+(n===cur?" selected":"")+'>'+lbl(n)+'</option>'}).join("")+'</select>';
 lab.insertAdjacentHTML("beforebegin",html);lab.style.display="none";
 var ok=document.getElementById("fOk");if(ok){var _ok=ok.onclick;ok.onclick=function(){var n=+document.getElementById("fSt").value;fn.checked=!!n;_ok&&_ok.apply(this,arguments);setSt(n);try{go(S.tab)}catch(e){}}}
}catch(e){}}}
/* sin resultados: botón para ampliar etapas */
function widenBtn(){try{var r=document.getElementById("rst");if(!r||document.getElementById("stW"))return;var n=stR();if(!n)return;var i=STEPS.indexOf(n),nx=STEPS[i+1]===undefined?0:STEPS[i+1];
 r.insertAdjacentHTML("beforebegin",'<button class="btn g s" id="stW">'+tx("widen").replace("{s}",lbl(nx))+'</button><br><br>');
 document.getElementById("stW").onclick=function(){setSt(nx);go(S.tab)}}catch(e){}}
if(typeof vComp==="function"){var _vc=vComp;vComp=function(){var r=_vc.apply(this,arguments);widenBtn();return r}}
})();
