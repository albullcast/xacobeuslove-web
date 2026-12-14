/* XACOBEUSLOVE · v23: juego «A pie» (XACOBEUSLOVE — The Pilgrims Adventure) dentro de la app.
   Botón 🎮 en la cabecera, junto al SOS. Abre el juego a pantalla completa (../juegos/a-pie/ o ../juegos/en-bici/ según el modo a pie / en bici) y se vuelve con «✕». */
var V23T={
"jg_t":["Juego a pie","Walking game","Jogo a pé","Jeu à pied","Spiel zu Fuß","Gioco a piedi","徒歩ゲーム","도보 게임","徒步游戏","Xogo a pé"],
"jg_td":["Juego con perro","Dog game","Jogo com cão","Jeu avec chien","Spiel mit Hund","Gioco con il cane","犬とゲーム","강아지 게임","带狗游戏","Xogo con can"],
"jg_tb":["Juego en bici","Bike game","Jogo de bicicleta","Jeu à vélo","Fahrrad-Spiel","Gioco in bici","自転車ゲーム","자전거 게임","骑行游戏","Xogo en bici"],
"jg_x":["Volver a la app","Back to the app","Voltar à app","Retour à l'app","Zurück zur App","Torna all'app","アプリに戻る","앱으로 돌아가기","返回应用","Volver á app"]};
(function(){var LG=["es","en","pt","fr","de","it","ja","ko","zh","gl"];for(var k in V23T)LG.forEach(function(l,i){if(typeof L!=="undefined"&&L[l])L[l][k]=V23T[k][i]})})();
function jgT(k){try{return t(k)}catch(e){return V23T[k][0]}}
function gameKind(){if(typeof isBike==="function"&&isBike())return"bike";if(typeof isDog==="function"&&isDog())return"dog";return"walk"}
function gameTitle(){var k=gameKind();return jgT(k==="dog"?"jg_td":k==="bike"?"jg_tb":"jg_t")}
var GAME_PAUSED=[];
function openGame(){if(document.getElementById("xlGame"))return;
 GAME_PAUSED=[].slice.call(document.querySelectorAll("video")).filter(function(v){return !v.paused});GAME_PAUSED.forEach(function(v){try{v.pause()}catch(e){}});
 var d=document.createElement("div");d.id="xlGame";
 d.style.cssText="position:fixed;inset:0;z-index:2147483000;background:#0b1620";
 var f=document.createElement("iframe");var gk=gameKind();f.src=(gk==="bike"?"../juegos/en-bici/":gk==="dog"?"../juegos/con-perro/":"../juegos/a-pie/")+"?v="+Math.floor(Date.now()/60000); /* siempre la última versión del juego */f.title=gameTitle();f.setAttribute("allow","autoplay; fullscreen");
 f.style.cssText="border:0;position:absolute;left:0;right:0;bottom:0;top:calc(env(safe-area-inset-top) + 40px);width:100%;height:calc(100% - env(safe-area-inset-top) - 40px);display:block";
 var x=document.createElement("button");x.textContent="✕ "+jgT("jg_x");x.setAttribute("aria-label",jgT("jg_x"));
 x.style.cssText="position:absolute;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top) + 6px);z-index:2;background:rgba(7,17,31,.82);color:#fff;border:1px solid rgba(255,255,255,.35);border-radius:20px;padding:6px 14px;font:700 12px system-ui,sans-serif";
 x.onclick=function(){if(history.state&&history.state.xlGame)history.back();else closeGame()};d.appendChild(f);d.appendChild(x);document.body.appendChild(d);document.body.style.overflow="hidden";
 try{history.pushState({xlGame:1},"")}catch(e){}}
function closeGame(){var d=document.getElementById("xlGame");if(!d)return;var f=d.querySelector("iframe");try{if(f)f.src="about:blank"}catch(e){}d.remove();document.body.style.overflow="";
 var ps=GAME_PAUSED;GAME_PAUSED=[];ps.forEach(function(v){if(document.body.contains(v)){var p=v.play();if(p&&p.catch)p.catch(function(){})}});}
window.addEventListener("message",function(e){var x=document.querySelector("#xlGame>button");if(!x||!e.data||!e.data.xlGame)return;x.style.display=/^(menu|paused|won|lost)$/.test(e.data.xlGame)?"":"none"});
window.addEventListener("popstate",function(){if(document.getElementById("xlGame"))closeGame()});
function addGameBtn(){var sos=document.getElementById("sosBtn");if(!sos||document.getElementById("gameBtn"))return;
 var b=document.createElement("button");b.id="gameBtn";b.type="button";b.textContent="🎮";b.title=gameTitle();b.setAttribute("aria-label",b.title);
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
/* Modo a pie / en bici: dos botones en la cabecera; el activo, en verde */
function modeSw(){var b=document.getElementById("bikeT");if(!b||typeof isBike!=="function")return;
 var w=document.getElementById("modeSw");
 if(!w){b.insertAdjacentHTML("beforebegin",'<div id="modeSw" role="group"><button type="button" data-m="walk"></button><button type="button" data-m="bike"></button></div>');w=document.getElementById("modeSw");
  w.querySelector('[data-m="walk"]').onclick=function(){if(isBike())setBike(false);modeSw()};
  w.querySelector('[data-m="bike"]').onclick=function(){if(!isBike())setBike(true);modeSw()}}
 b.style.display="none";var on=isBike(),wk=w.querySelector('[data-m="walk"]'),bk=w.querySelector('[data-m="bike"]');
 if(!wk.innerHTML)wk.innerHTML=typeof WK_SVG!=="undefined"?WK_SVG:"🚶";if(!bk.innerHTML)bk.innerHTML=typeof BK_SVG!=="undefined"?BK_SVG:"🚲";
 var lw=jgT2("bk_walk","A pie"),lb=jgT2("bk_bike","En bici");wk.setAttribute("aria-label",lw);wk.title=lw;bk.setAttribute("aria-label",lb);bk.title=lb;
 wk.classList.toggle("on",!on);bk.classList.toggle("on",on);wk.setAttribute("aria-pressed",String(!on));bk.setAttribute("aria-pressed",String(on))}
function jgT2(k,d){try{var v=t(k);return v&&v!==k?v:d}catch(e){return d}}
if(typeof bikeHdr==="function"){var _bikeHdr23=bikeHdr;bikeHdr=function(){var r=_bikeHdr23.apply(this,arguments);modeSw();return r}}
setTimeout(modeSw,0);setTimeout(modeSw,1500);
(function(){var s=document.createElement("style");s.textContent=
 "#modeSw{display:flex;flex:none;gap:2px;padding:2px;border-radius:999px;background:rgba(244,238,225,.08);border:1px solid rgba(232,211,162,.34);margin-right:4px}"+
 "#modeSw button{width:34px;height:34px;border-radius:50%;border:0;background:transparent;color:#D9D2C3;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer}"+
 "#modeSw button svg{width:20px;height:20px}"+
 "#modeSw button.on{background:#1E7E58;color:#fff;box-shadow:0 0 0 2px #2FBF71 inset}"+
 "@media (max-width:400px){#modeSw button{width:30px;height:30px}#modeSw button svg{width:18px;height:18px}}";
 document.head.appendChild(s)})();
(function(){var s=document.createElement("style");s.textContent=
 "#modeSw svg{border:0!important;padding:0!important;background:none!important;box-shadow:none!important;border-radius:0!important}"+
 "#modeSw button{border:0!important;outline:0}"+
 "@media (max-width:460px){.top .brand b{white-space:nowrap!important;overflow:visible!important;text-overflow:clip!important;font-size:clamp(11px,3.45vw,16px)!important;letter-spacing:.03em!important}"+
 ".top .brand{overflow:visible!important}#modeSw{margin-right:0}}@media (max-width:352px){.top .brand b{font-size:10.5px!important;letter-spacing:0!important}}";
 document.head.appendChild(s)})();
/* Modo privado hasta el lanzamiento: solo entran cuentas que ya existen (contraseña o enlace por correo).
   No se pueden crear cuentas nuevas, salvo desde el navegador del propietario. Para abrir el registro: XL_PRIVADO=false */
var XL_PRIVADO=false;
function xlOwner(){try{var h=document.getElementById("xlGate");return !!localStorage.getItem("xl_owner_v1")}catch(e){return false}}
if(typeof loginScreen==="function"){var _loginScreen23=loginScreen;loginScreen=function(){var r=_loginScreen23.apply(this,arguments);
 if(XL_PRIVADO&&!xlOwner()){var up=document.getElementById("lUp");if(up){var br=up.previousElementSibling;up.remove();if(br&&br.tagName==="BR"){var b2=br.previousElementSibling;br.remove();if(b2&&b2.tagName==="BR")b2.remove();}}
  var ln=document.getElementById("lLink");if(ln)ln.onclick=async function(ev){ev.preventDefault();var e=(document.getElementById("lEmail").value||"").trim(),m=document.getElementById("lMsg");
   if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){toast(t("err_email"));return}
   try{var q=await sb.auth.signInWithOtp({email:e,options:{emailRedirectTo:location.origin+location.pathname,shouldCreateUser:false}});
    m.textContent=q.error?(/signups?\s*not\s*allowed|not\s*found|otp_disabled/i.test(q.error.message)?jgT2("priv_no","Esta cuenta no está registrada. El registro abrirá próximamente."):t("err_net")+" ("+q.error.message+")"):t("link_sent").replace("{e}",e);}catch(x){m.textContent=t("err_net")}};
  var f=document.querySelector("#onb .frame");if(f&&!document.getElementById("privNote"))f.insertAdjacentHTML("beforeend",'<p id="privNote" style="font-size:13px;opacity:.75;margin-top:10px">'+jgT2("priv_note","Acceso solo para usuarios registrados. El registro abrirá próximamente.")+'</p>');}
 return r}}

/* Logo de la concha y nombre al comienzo de la app (sobre el vídeo de apertura) */
(function(){var st=document.createElement("style");st.textContent="#introBrand{position:absolute;top:max(18px,env(safe-area-inset-top));left:0;right:0;display:flex;align-items:center;justify-content:center;gap:10px;pointer-events:none;animation:ibIn .8s ease both}"+
 "#introBrand svg{width:46px;height:46px;border-radius:12px;box-shadow:0 0 0 2px #D4A63A,0 4px 14px rgba(0,0,0,.5)}#introBrand b{font:700 22px/1 Georgia,serif;letter-spacing:.06em;color:#F4EEE1;text-shadow:0 2px 8px rgba(0,0,0,.7)}#introBrand b i{font-style:normal;color:#F5B800}"+
 "@keyframes ibIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}";document.head.appendChild(st);
 function add(){var d=document.getElementById("introV");if(d&&!document.getElementById("introBrand"))d.insertAdjacentHTML("beforeend",'<div id="introBrand"><svg><use href="#logo"/></svg><b>XACOBEUS<i>LOVE</i></b></div>')}
 if(typeof showIntro==="function"){var _si23=showIntro;showIntro=function(){var r=_si23.apply(this,arguments);add();return r}}add();setTimeout(add,300)})();
