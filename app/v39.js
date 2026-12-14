/* XACOBEUSLOVE · v39: avisos con la app CERRADA (mensajes y likes).
   Si el usuario ya dio permiso de notificaciones, el móvil se apunta solo al servidor de avisos
   (y se actualiza el idioma). Al activar avisos desde el perfil también se apunta. */
(function(){
function u8(s){s=s.replace(/-/g,"+").replace(/_/g,"/");while(s.length%4)s+="=";var r=atob(s),a=new Uint8Array(r.length);for(var i=0;i<r.length;i++)a[i]=r.charCodeAt(i);return a}
var busy=false;
async function subscribe(){if(busy)return;busy=true;try{
 if(!("serviceWorker" in navigator)||!("PushManager" in window)||!("Notification" in window))return;
 if(Notification.permission!=="granted")return;
 if(typeof cloud!=="function"||!cloud()||typeof sb==="undefined"||!sb||typeof ME_ID==="undefined"||!ME_ID)return;
 var reg=await navigator.serviceWorker.ready,kr=await fetch(SUPA_URL+"/functions/v1/push",{headers:{apikey:SUPA_KEY}});if(!kr.ok)return;
 var key=(await kr.json()).key;if(!key)return;
 var sub=await reg.pushManager.getSubscription();
 if(sub){try{var cur=sub.options&&sub.options.applicationServerKey;if(cur){var a=new Uint8Array(cur),b=u8(key);if(a.length!==b.length||a.some(function(x,i){return x!==b[i]})){await sub.unsubscribe();sub=null}}}catch(e){}}
 if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(key)});
 var j=sub.toJSON();await sb.rpc("save_push_sub",{p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth,p_lang:(window.S&&S.lang)||"es"});
}catch(e){}finally{busy=false}}
window.xlPushSubscribe=subscribe;
if(typeof enablePush==="function"){var _e=enablePush;window.enablePush=enablePush=async function(){var r=await _e.apply(this,arguments);subscribe();return r}}
var n=0;(function tick(){n++;if(typeof ME_ID!=="undefined"&&ME_ID){subscribe();return}if(n<40)setTimeout(tick,1500)})();
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible")subscribe()});
})();
