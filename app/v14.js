/* XACOBEUS LOVE · v14: calidad — aviso sin conexión, accesibilidad y botones cómodos para el dedo */
var V14T={
"off_t":["Sin conexión · el mapa, las etapas y tus chats guardados siguen funcionando","Offline · the map, stages and your saved chats still work","Sem ligação · o mapa, as etapas e os teus chats guardados continuam a funcionar","Hors ligne · la carte, les étapes et vos discussions enregistrées fonctionnent toujours","Offline · Karte, Etappen und gespeicherte Chats funktionieren weiter","Offline · mappa, tappe e chat salvate funzionano ancora","オフライン · 地図、ステージ、保存済みチャットは使えます","오프라인 · 지도, 구간, 저장된 채팅은 계속 사용할 수 있어요","离线 · 地图、路段和已保存的聊天仍可使用","Sen conexión · o mapa, as etapas e os teus chats gardados seguen funcionando"],
"on_t":["Conexión recuperada ✓","Back online ✓","Ligação recuperada ✓","Connexion rétablie ✓","Wieder online ✓","Connessione ripristinata ✓","オンラインに戻りました ✓","다시 연결됨 ✓","已恢复连接 ✓","Conexión recuperada ✓"],
"send":["Enviar","Send","Enviar","Envoyer","Senden","Invia","送信","보내기","发送","Enviar"]};
(function(){var LG=["es","en","pt","fr","de","it","ja","ko","zh","gl"];for(var k in V14T)LG.forEach(function(l,i){if(L[l])L[l][k]=V14T[k][i]})})();

/* Aviso discreto cuando no hay conexión */
function netBar(){var off=navigator.onLine===false,b=$("netBar");
 if(off&&!b){document.body.insertAdjacentHTML("beforeend",'<div id="netBar" role="status">📡 '+esc(t("off_t"))+'</div>')}
 else if(!off&&b){b.remove();toast(t("on_t"));try{if(typeof syncAll==="function"&&cloud())syncAll()}catch(e){}}}
window.addEventListener("online",netBar);window.addEventListener("offline",netBar);setTimeout(netBar,800);

/* Nombres para lectores de pantalla en los botones que solo tienen un icono */
function a11y(){var L2={msgSend:"send",cs:"safe_btn",cg:"gift_btn",cr:"report",ck:"block",fBio:"f_bio",fEmerg:"f_emerg",msgImg:"ph_kind_t",msgIn:"write"};
 for(var id in L2){var el=document.getElementById(id);if(el&&!el.getAttribute("aria-label")){var s=t(L2[id]);if(s)el.setAttribute("aria-label",s.replace(/^[^\wÀ-ÿ¿¡]+/,"").trim()||s)}}
 var sos=document.querySelector("header .sos,#sosB,#sos");if(sos&&!sos.getAttribute("aria-label"))sos.setAttribute("aria-label","SOS 112")}
var a11yT=0;new MutationObserver(function(){if(a11yT)return;a11yT=requestAnimationFrame(function(){a11yT=0;a11y()})}).observe(document.body,{childList:true,subtree:true});

(function(){var s=document.createElement("style");s.textContent=
 /* botones pequeños: mínimo 40 px de alto, más fáciles de acertar con el dedo */
 ".btn.s{min-height:40px}.chead .btn.s{min-width:40px}.chip{min-height:36px}"+
 "#view a[href*='privacidad'],#view a[href*='normas']{display:inline-block;padding:12px 4px}"+
 "#netBar{position:fixed;left:10px;right:10px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:900;background:#2B2116;color:#FFE7A3;font-size:13px;font-weight:600;border-radius:12px;padding:9px 12px;box-shadow:0 6px 20px rgba(0,0,0,.35);text-align:center;pointer-events:none}"+
 ":focus-visible{outline:3px solid #F5B800;outline-offset:2px}";document.head.appendChild(s)})();
