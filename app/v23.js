/* XACOBEUS LOVE · v23: juego «A pie» (XACOBEUS LOVE — The Pilgrims Adventure) dentro de la app.
   Botón 🎮 en la cabecera, junto al SOS. Abre el juego a pantalla completa (../juegos/a-pie/) y se vuelve con «✕». */
var V23T={
"jg_t":["Juego a pie","Walking game","Jogo a pé","Jeu à pied","Spiel zu Fuß","Gioco a piedi","徒歩ゲーム","도보 게임","徒步游戏","Xogo a pé"],
"jg_x":["Volver a la app","Back to the app","Voltar à app","Retour à l'app","Zurück zur App","Torna all'app","アプリに戻る","앱으로 돌아가기","返回应用","Volver á app"]};
(function(){var LG=["es","en","pt","fr","de","it","ja","ko","zh","gl"];for(var k in V23T)LG.forEach(function(l,i){if(typeof L!=="undefined"&&L[l])L[l][k]=V23T[k][i]})})();
function jgT(k){try{return t(k)}catch(e){return V23T[k][0]}}
function openGame(){if(document.getElementById("xlGame"))return;
 var d=document.createElement("div");d.id="xlGame";
 d.style.cssText="position:fixed;inset:0;z-index:2147483000;background:#0b1620";
 var f=document.createElement("iframe");f.src="../juegos/a-pie/";f.title=jgT("jg_t");f.setAttribute("allow","autoplay; fullscreen");
 f.style.cssText="border:0;width:100%;height:100%;display:block";
 var x=document.createElement("button");x.textContent="✕ "+jgT("jg_x");x.setAttribute("aria-label",jgT("jg_x"));
 x.style.cssText="position:absolute;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top) + 6px);z-index:2;background:rgba(7,17,31,.82);color:#fff;border:1px solid rgba(255,255,255,.35);border-radius:20px;padding:6px 14px;font:700 12px system-ui,sans-serif";
 x.onclick=closeGame;d.appendChild(f);d.appendChild(x);document.body.appendChild(d);document.body.style.overflow="hidden";
 try{history.pushState({xlGame:1},"")}catch(e){}}
function closeGame(){var d=document.getElementById("xlGame");if(!d)return;d.remove();document.body.style.overflow="";}
window.addEventListener("message",function(e){var x=document.querySelector("#xlGame>button");if(!x||!e.data||!e.data.xlGame)return;x.style.display=/^(menu|paused|won|lost)$/.test(e.data.xlGame)?"":"none"});
window.addEventListener("popstate",function(){if(document.getElementById("xlGame"))closeGame()});
function addGameBtn(){var sos=document.getElementById("sosBtn");if(!sos||document.getElementById("gameBtn"))return;
 var b=document.createElement("button");b.id="gameBtn";b.type="button";b.textContent="🎮";b.title=jgT("jg_t");b.setAttribute("aria-label",jgT("jg_t"));
 b.style.cssText="margin-right:8px;width:40px;height:40px;border-radius:50%;background:#F5B800;border:0;font-size:20px;line-height:40px;box-shadow:0 0 0 2px #fff,0 3px 10px rgba(0,0,0,.3);cursor:pointer;flex:none";
 b.onclick=openGame;sos.parentNode.insertBefore(b,sos);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",addGameBtn);else addGameBtn();
/* Cabecera: el nombre no puede tapar los botones (bici, juego, SOS) en móviles estrechos */
(function(){var s=document.createElement("style");s.textContent=
 ".top .brand{flex:1 1 auto;min-width:0;overflow:hidden}"+
 ".top .brand b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:clamp(10px,3.15vw,15px)!important;letter-spacing:clamp(.02em,.35vw,.16em)!important}"+
 ".top>*:not(.brand){flex:none}"+
 "@media (max-width:400px){.top{gap:7px!important;padding-left:10px!important;padding-right:10px!important}#gameBtn{width:36px!important;height:36px!important;font-size:18px!important;line-height:36px!important;margin-right:4px!important}}";
 document.head.appendChild(s)})();
