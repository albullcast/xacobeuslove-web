/* XACOBEUSLOVE · v42: la radio manda.
   - Si la radio está sonando, los vídeos de fondo de la app (modos a pie / perro / bici, fichas…)
     se ponen en silencio en vez de cortar la radio.
   - Los vídeos que sí deben oírse (intro, Obradoiro, MTX y el juego) pausan la radio,
     y cuando terminan o se cierran la radio vuelve a sonar sola.
   - Si el usuario pausa la radio él mismo, no se vuelve a encender. */
(function(){
var PRIO=["introVid","obrVid","mtxVid"];
var byVideo=false, userPaused=false, lastTouch=0;
function A(){try{return window.xlRadio&&xlRadio.audio}catch(e){return null}}
function isPrio(v){if(!v)return false;if(PRIO.indexOf(v.id)>-1)return true;try{return !!(v.closest&&v.closest("#xlGame,#mtxV"))}catch(e){return false}}
function audibleVideos(){return [].slice.call(document.querySelectorAll("video")).filter(function(v){return !v.paused&&!v.ended&&!v.muted&&v.volume>0})}
/* captura en window: se ejecuta antes que los avisos que pausaban la radio */
function guard(e){var v=e.target,a=A();if(!v||v.tagName!=="VIDEO"||!a||a.paused)return;
 if(!isPrio(v)){try{v.muted=true}catch(x){}}else{byVideo=true}}
window.addEventListener("play",guard,true);
window.addEventListener("volumechange",guard,true);
/* saber si la pausa la hizo el usuario (toque o tecla en los últimos 800 ms) */
["pointerdown","keydown"].forEach(function(t){window.addEventListener(t,function(){lastTouch=Date.now()},true)});
function hook(){var a=A();if(!a||a.__xl42)return;a.__xl42=1;
 a.addEventListener("pause",function(){if(Date.now()-lastTouch<800&&!audibleVideos().some(isPrio)){userPaused=true;byVideo=false}else if(audibleVideos().length||document.getElementById("mtxV")||document.getElementById("xlGame")){byVideo=true}});
 a.addEventListener("play",function(){userPaused=false;byVideo=false});
}
setInterval(function(){hook();var a=A();if(!a||!byVideo||userPaused||!a.paused)return;
 if(audibleVideos().length||document.getElementById("mtxV")||document.getElementById("xlGame"))return;
 if(document.visibilityState!=="visible")return;
 byVideo=false;var p=a.play();if(p&&p.catch)p.catch(function(){byVideo=true})},1000);
})();
/* Al abrir la app: si la radio estaba sonando cuando se cerró, vuelve a sonar.
   Android/iPhone no dejan sonar nada sin un toque, así que si el móvil lo bloquea
   arranca con el primer toque en cualquier parte de la pantalla.
   Si el volumen guardado estaba casi a cero, se sube al 70 % para que se oiga. */
(function(){
var K="xl_radio_on";
function A(){try{return window.xlRadio&&xlRadio.audio}catch(e){return null}}
function mark(){var a=A();if(!a||a.__xl42b)return;a.__xl42b=1;
 a.addEventListener("playing",function(){try{localStorage.setItem(K,"1")}catch(e){}});
 a.addEventListener("pause",function(){/* solo cuenta como apagada si la app sigue a la vista (cerrar la app no la apaga) */
  setTimeout(function(){if(a.paused&&document.visibilityState==="visible"&&![].slice.call(document.querySelectorAll("video")).some(function(v){return !v.paused&&!v.muted})){try{localStorage.setItem(K,"0")}catch(e){}}},300)})}
var wanted=false;try{wanted=localStorage.getItem(K)==="1"}catch(e){}
var tries=0,iv=setInterval(function(){var a=A();if(!a){if(++tries>40)clearInterval(iv);return}
 clearInterval(iv);mark();
 try{var r=JSON.parse(localStorage.getItem("xl_radio_v1")||"{}");if(typeof r.vol==="number"&&r.vol<0.2){a.volume=0.7;r.vol=0.7;localStorage.setItem("xl_radio_v1",JSON.stringify(r))}}catch(e){}
 if(!wanted)return;
 function start(){if(!a.paused)return true;if(document.getElementById("xlGame"))return true;try{xlRadio.toggle()}catch(e){}return !a.paused}
 setTimeout(function(){start();setTimeout(function(){if(a.paused){var once=function(){window.removeEventListener("pointerdown",once,true);setTimeout(start,50)};window.addEventListener("pointerdown",once,true)}},800)},1500);
},250);
})();
