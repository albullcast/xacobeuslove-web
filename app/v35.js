/* XACOBEUSLOVE · v35: radio con el móvil bloqueado y avisos de mensajes.
   1) La radio sigue sonando con la pantalla bloqueada y en segundo plano.
   2) Controles en la pantalla de bloqueo y en la barra de notificaciones:
      reproducir/pausa, anterior, siguiente y barra de tiempo.
   3) Avisos de mensajes nuevos con el texto del mensaje (si las notificaciones están activadas).
   4) Activar notificaciones ya no da error aunque el servidor de avisos push no esté disponible. */
(function(){
var R=window.xlRadio;if(!R||!R.audio)return;var A=R.audio,MS=("mediaSession" in navigator)?navigator.mediaSession:null;

/* ---------- 1 y 2: pantalla de bloqueo ---------- */
function H(n,f){if(!MS)return;try{MS.setActionHandler(n,f)}catch(e){}}
function playNow(){if(!A.src||A.src==="about:blank"||A.error){R.toggle();return}var p=A.play();if(p&&p.catch)p.catch(function(){})}
function pauseNow(){userPaused=true;try{A.pause()}catch(e){}}
function prevNow(){if(R.prev)R.prev();else A.currentTime=0}
var lastPos=0,userPaused=false,wasPlaying=false;
function pos(force){if(!MS||!MS.setPositionState)return;var d=A.duration;if(!isFinite(d)||d<=0)return;
 var now=Date.now();if(!force&&now-lastPos<4000)return;lastPos=now;
 try{MS.setPositionState({duration:d,playbackRate:A.playbackRate||1,position:Math.min(Math.max(A.currentTime||0,0),d)})}catch(e){}}
function handlers(){
 H("play",playNow);H("pause",pauseNow);H("stop",pauseNow);
 H("nexttrack",function(){R.next()});H("previoustrack",prevNow);
 H("seekto",function(d){if(d&&isFinite(d.seekTime)){try{if(d.fastSeek&&A.fastSeek)A.fastSeek(d.seekTime);else A.currentTime=d.seekTime}catch(e){}pos(true)}});
 H("seekbackward",function(d){A.currentTime=Math.max(0,(A.currentTime||0)-((d&&d.seekOffset)||10));pos(true)});
 H("seekforward",function(d){var dd=A.duration||0;A.currentTime=Math.min(dd?dd-1:1e9,(A.currentTime||0)+((d&&d.seekOffset)||10));pos(true)});
}
function state(){if(!MS)return;try{MS.playbackState=A.paused?"paused":"playing"}catch(e){}}
/* la radio vuelve a poner sus propios controles al cambiar de canción: se ponen los completos justo después */
["playing","play"].forEach(function(n){A.addEventListener(n,function(){setTimeout(function(){handlers();state();pos(true)},0)})});
A.addEventListener("pause",state);
A.addEventListener("loadedmetadata",function(){pos(true)});
A.addEventListener("timeupdate",function(){pos(false)});
A.addEventListener("seeked",function(){pos(true)});
handlers();

/* que no se corte al bloquear: si el sistema la para sin que el usuario la pausara, se reanuda al volver */
A.addEventListener("play",function(){userPaused=false});
A.addEventListener("pause",function(){if(document.visibilityState==="visible"&&!A.ended)userPaused=true});
document.addEventListener("visibilitychange",function(){
 if(document.hidden){wasPlaying=!A.paused}
 else if(wasPlaying&&A.paused&&!userPaused&&!document.getElementById("xlGame")){var p=A.play();if(p&&p.catch)p.catch(function(){})}});

/* ---------- 3 y 4: avisos de mensajes ---------- */
if(typeof localNotify==="function"){var _ln=localNotify;
 window.localNotify=localNotify=function(title,body,tag){
  if(!S.notif||!("Notification" in window)||Notification.permission!=="granted")return;
  if(document.visibilityState==="visible"&&tag!=="hello")return;
  try{navigator.serviceWorker.ready.then(function(r){r.showNotification(title,{body:body||"",tag:tag,renotify:true,vibrate:[120,60,120],icon:"icon-192.png",badge:"icon-192.png",data:{url:location.href.split("#")[0]}})})}catch(e){try{_ln(title,body,tag)}catch(x){}}}}
if(typeof enablePush==="function"){var _ep=enablePush;
 window.enablePush=enablePush=async function(){
  if(typeof IOS!=="undefined"&&IOS&&typeof STANDALONE!=="undefined"&&!STANDALONE){iosGuide(true);return}
  if(!("Notification" in window)){toast(t("not_err"));return}
  var perm=await Notification.requestPermission();if(perm!=="granted"){toast(t("not_off"));if(S.tab==="me")vMe();return}
  S.notif=1;save();toast(t("not_on"));localNotify("XACOBEUSLOVE",t("not_on"),"hello");
  /* suscripción al servidor de avisos push: si aún no está disponible, siguen funcionando los avisos locales */
  try{if(typeof cloud==="function"&&cloud()&&typeof pushOk==="function"&&pushOk()){var reg=await navigator.serviceWorker.ready,sub=await reg.pushManager.getSubscription();
    if(!sub){var kr=await fetch(SUPA_URL+"/functions/v1/push",{headers:{apikey:SUPA_KEY}});if(!kr.ok)throw 0;var kj=await kr.json();if(!kj.key)throw 0;sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(kj.key)})}
    var j=sub.toJSON();await sb.from("push_subs").upsert({endpoint:j.endpoint,user_id:ME_ID,p256dh:j.keys.p256dh,auth:j.keys.auth,lang:S.lang},{onConflict:"endpoint"})}}catch(e){}
  if(S.tab==="me")vMe()}}
})();
