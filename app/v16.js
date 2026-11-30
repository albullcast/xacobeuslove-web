/* XACOBEUS LOVE · v16: SAI de la app (sistema de alimentación ininterrumpida, versión software)
   - Bandeja de salida: mensajes, mensajes de grupo y «me gusta» hechos sin cobertura se envían solos al volver la señal, sin duplicados
   - Lo pendiente nunca se borra al recargar el chat
   - Vigilante del servidor: si Supabase no responde, avisa y sigue funcionando con lo guardado
   - Chivato de errores: los fallos en el móvil de cualquier usuario llegan al panel de moderación
   - Estado reparado si algo se corrompe en el móvil */
var V16T={
"sai_q":["📡 Sin cobertura: se enviará solo en cuanto vuelva la señal","📡 No signal: it will send by itself as soon as you're back online","📡 Sem rede: será enviado sozinho assim que voltar o sinal","📡 Pas de réseau : l'envoi se fera tout seul au retour du signal","📡 Kein Netz: wird automatisch gesendet, sobald du wieder Empfang hast","📡 Niente campo: verrà inviato da solo appena torna il segnale","📡 圏外：電波が戻ったら自動で送信します","📡 신호 없음: 신호가 돌아오면 자동으로 보내요","📡 无信号：恢复信号后会自动发送","📡 Sen cobertura: enviarase só en canto volva o sinal"],
"sai_sent":["✓ Enviado lo pendiente ({n})","✓ Pending items sent ({n})","✓ Pendentes enviados ({n})","✓ Éléments en attente envoyés ({n})","✓ Ausstehendes gesendet ({n})","✓ Inviati gli elementi in attesa ({n})","✓ 保留中を送信しました（{n}）","✓ 대기 중인 항목 전송 완료 ({n})","✓ 已发送待发内容（{n}）","✓ Enviado o pendente ({n})"],
"sai_srv":["🛠️ El servidor tarda en responder. Lo que hagas se guarda y se enviará solo.","🛠️ The server is slow to respond. What you do is saved and will send by itself.","🛠️ O servidor está lento. O que fizeres fica guardado e será enviado sozinho.","🛠️ Le serveur répond lentement. Vos actions sont gardées et partiront toutes seules.","🛠️ Der Server antwortet langsam. Alles wird gespeichert und automatisch gesendet.","🛠️ Il server è lento. Quello che fai viene salvato e inviato da solo.","🛠️ サーバーの応答が遅れています。操作は保存され自動で送信されます。","🛠️ 서버 응답이 늦어요. 하신 작업은 저장되고 자동으로 전송돼요.","🛠️ 服务器响应较慢。你的操作已保存，会自动发送。","🛠️ O servidor tarda en responder. O que fagas gárdase e enviarase só."],
"sai_match":["💚 ¡Match con {n}!","💚 It's a match with {n}!","💚 Match com {n}!","💚 Match avec {n} !","💚 Match mit {n}!","💚 Match con {n}!","💚 {n}さんとマッチ！","💚 {n}님과 매치!","💚 与 {n} 配对成功！","💚 Match con {n}!"],
"sai_safe":["🛟 La app se ha reparado sola y se ha vuelto a abrir.","🛟 The app repaired itself and reopened.","🛟 A app reparou-se sozinha e voltou a abrir.","🛟 L'app s'est réparée toute seule et s'est rouverte.","🛟 Die App hat sich selbst repariert und neu geöffnet.","🛟 L'app si è riparata da sola e si è riaperta.","🛟 アプリが自動で修復され再起動しました。","🛟 앱이 스스로 복구되어 다시 열렸어요.","🛟 应用已自动修复并重新打开。","🛟 A app reparouse soa e volveuse abrir."]};
(function(){var LG=["es","en","pt","fr","de","it","ja","ko","zh","gl"];for(var k in V16T)LG.forEach(function(l,i){if(L[l])L[l][k]=V16T[k][i]})})();
function tf16(k,o){var s=t(k);for(var x in o)s=s.split("{"+x+"}").join(o[x]);return s}
var SAI={ver:(function(){try{var s=document.querySelector('script[src*="v16.js"]');return(/v=(\d+)/.exec(s.src)||[])[1]||""}catch(e){return""}})(),srvBad:0,inflight:new WeakSet(),lastCred:0};

/* ---------- 0. estado del móvil siempre sano ---------- */
function saiFix(){if(!S||typeof S!=="object")return;["seen","chats","blocked","joined"].forEach(function(k){if(!S[k]||typeof S[k]!=="object"||Array.isArray(S[k]))S[k]={}});if(!Array.isArray(S.meet))S.meet=[];
 for(var id in S.chats){var c=S.chats[id];if(!c||typeof c!=="object"){delete S.chats[id];continue}if(!Array.isArray(c.msgs))c.msgs=[];c.msgs=c.msgs.filter(function(m){return m&&typeof m==="object"})}
 if(S.gchat&&typeof S.gchat==="object")for(var g in S.gchat)if(!Array.isArray(S.gchat[g]))delete S.gchat[g];
 if(S.swq&&!Array.isArray(S.swq))delete S.swq}
saiFix();var _load16=load;load=function(){_load16.apply(this,arguments);saiFix()};

/* ---------- 1. bandeja de salida ---------- */
function atMs(a){var n=typeof a==="number"?a:new Date(a).getTime();return isFinite(n)?n:Date.now()}
function pendC(m){return m&&m.me&&!m.id&&!m.del&&!m.img&&typeof m.t==="string"&&m.t&&m.t!=="📷"}
function pendP(m){return m&&m.me&&!m.id&&!m.del&&m.q&&m.src}
function pendKeep(m){return pendC(m)||pendP(m)}
function sameMsg(a,b){return a.me&&a.t===b.t&&Math.abs(atMs(a.at)-atMs(b.at))<15*60e3}
function pendCount(){var n=0;for(var id in S.chats){var c=S.chats[id];if(c.mid)n+=c.msgs.filter(pendKeep).length}
 for(var g in (S.gchat||{}))n+=S.gchat[g].filter(pendC).length;return n+(S.swq||[]).length}

/* los mensajes pendientes no se pierden cuando el chat se recarga del servidor */
if(typeof loadMsgs==="function"){var _loadMsgs16=loadMsgs;loadMsgs=async function(oid){var c=S.chats[oid],p0=c?c.msgs.filter(pendKeep):[],trd={};
 if(c)c.msgs.forEach(function(m){if(m.id&&m.trd)trd[m.id]=1});
 var r=await _loadMsgs16.apply(this,arguments);c=S.chats[oid];
 if(c){var ch=false;c.msgs.forEach(function(m){if(m.id&&trd[m.id]&&!m.trd){m.trd=1;ch=true}});
  p0.forEach(function(m){if(!c.msgs.some(function(x){return x!==m&&sameMsg(x,m)})){c.msgs.push(m);ch=true}});
  if(p0.length)c.msgs.sort(function(a,b){return atMs(a.at)-atMs(b.at)});if(ch){save();if(S.tab==="conv"&&curConv===oid)drawMsgs()}}
 return r}}
if(typeof vGroup==="function"){var _vGroup16=vGroup;vGroup=async function(id){var p0=((S.gchat||{})[id]||[]).filter(pendC);var r=await _vGroup16.apply(this,arguments);
 var g=(S.gchat||{})[id];if(g&&p0.length){var ch=false;p0.forEach(function(m){if(g.indexOf(m)<0&&!g.some(function(x){return sameMsg(x,m)})){g.push(m);ch=true}});
  if(ch){g.sort(function(a,b){return atMs(a.at)-atMs(b.at)});save();if(typeof GCUR!=="undefined"&&GCUR===id)drawGroup()}}return r}}
/* reloj 🕓 en los mensajes de grupo pendientes */
if(typeof drawGroup==="function"){var _drawGroup16=drawGroup;drawGroup=function(){var r=_drawGroup16.apply(this,arguments);var g=(S.gchat||{})[GCUR]||[],el=$("gmsgs"),m=meetOf&&meetOf(GCUR);
 if(el&&m&&m.remote){var ds=el.querySelectorAll(".m");g.forEach(function(x,i){if(pendC(x)&&ds[i]&&!ds[i].querySelector(".pq"))ds[i].insertAdjacentHTML("beforeend",'<span class="pq">🕓</span>')})}return r}}

/* sin cobertura: en vez de «error de red», «se enviará solo» */
var _toast16=toast;toast=function(m){try{if(m===t("err_net")&&S&&S.me&&cloud()&&(S.tab==="conv"||(typeof GCUR!=="undefined"&&GCUR)))m=t("sai_q")}catch(e){}return _toast16.call(this,m)};

/* «me gusta» sin cobertura: a la cola, y al volver la señal se mandan y se comprueba el match */
function queueSwipe(id,mode,action){S.swq=(S.swq||[]).filter(function(x){return!(x.id===id&&x.mode===mode)});S.swq.push({id:id,mode:mode,action:action,at:Date.now()});save()}
async function matchCheck(id,mode){var q=await sb.from("matches").select("id,mode").or("and(user_a.eq."+ME_ID+",user_b.eq."+id+"),and(user_a.eq."+id+",user_b.eq."+ME_ID+")").eq("mode",mode).maybeSingle();
 if(q.data){if(!S.chats[id])S.chats[id]={msgs:[],unread:true,mode:mode};S.chats[id].mid=q.data.id;save();return true}return false}
swipeRemote=async function(id,dir){var action=dir===2?"super":dir===1?"like":"pass",mode=S.mode;
 if(navigator.onLine===false){queueSwipe(id,mode,action);toast(t("sai_q"));return false}
 var r=null;try{r=await sb.from("swipes").upsert({from_id:ME_ID,to_id:id,mode:mode,action:action})}catch(e){r={error:e}}
 if(r.error){queueSwipe(id,mode,action);toast(t("sai_q"));return false}
 if(action==="pass")return false;try{return await matchCheck(id,mode)}catch(e){return false}};

async function flushChats(){var sent=0,list=[];for(var oid in S.chats){var c=S.chats[oid];if(!c.mid)continue;c.msgs.forEach(function(m){if(pendC(m)&&Date.now()-atMs(m.at)>20000&&!SAI.inflight.has(m))list.push([oid,c,m])})}
 for(var i=0;i<list.length&&i<25;i++){var oid=list[i][0],c=list[i][1],m=list[i][2];SAI.inflight.add(m);
  try{var body=m.t.slice(0,1000),since=new Date(atMs(m.at)-15*60e3).toISOString(),have={};c.msgs.forEach(function(x){if(x.id)have[x.id]=1});
   var q=await sb.from("messages").select("id").eq("match_id",c.mid).eq("sender_id",ME_ID).eq("body",body).gte("created_at",since).limit(5);if(q.error)throw q.error;
   var hit=(q.data||[]).filter(function(x){return!have[x.id]})[0];
   if(hit)m.id=hit.id;else{var r=await sb.from("messages").insert({match_id:c.mid,sender_id:ME_ID,body:body}).select("id").single();if(r.error)throw r.error;m.id=r.data.id}
   sent++;save();if(S.tab==="conv"&&curConv===oid)drawMsgs()}catch(e){if(String(e&&e.message||"").match(/violates|permission|blocked/i)){m.del=1;save()}break}finally{SAI.inflight.delete(m)}}
 return sent}
async function flushGroups(){var sent=0;for(var gid in (S.gchat||{})){var mt=typeof meetOf==="function"&&meetOf(gid);if(!mt||!mt.remote)continue;var g=S.gchat[gid];
 var list=g.filter(function(m){return pendC(m)&&Date.now()-atMs(m.at)>20000&&!SAI.inflight.has(m)});
 for(var i=0;i<list.length;i++){var m=list[i];SAI.inflight.add(m);
  try{var body=m.t.slice(0,1000),since=new Date(atMs(m.at)-15*60e3).toISOString(),have={};g.forEach(function(x){if(x.id)have[x.id]=1});
   var q=await sb.from("meetup_messages").select("id").eq("meetup_id",gid).eq("sender_id",ME_ID).eq("body",body).gte("created_at",since).limit(5);if(q.error)throw q.error;
   var hit=(q.data||[]).filter(function(x){return!have[x.id]})[0];
   if(hit)m.id=hit.id;else{var r=await sb.from("meetup_messages").insert({meetup_id:gid,sender_id:ME_ID,body:body}).select("id").single();if(r.error)throw r.error;m.id=r.data.id}
   sent++;save();if(typeof GCUR!=="undefined"&&GCUR===gid)drawGroup()}catch(e){if(String(e&&e.message||"").match(/violates|permission/i)){m.del=1;save()}break}finally{SAI.inflight.delete(m)}}}
 return sent}
async function flushSwipes(){var q=(S.swq||[]).slice(),sent=0;for(var i=0;i<q.length;i++){var x=q[i];
 try{var r=await sb.from("swipes").upsert({from_id:ME_ID,to_id:x.id,mode:x.mode,action:x.action});if(r.error)throw r.error}catch(e){break}
 S.swq=(S.swq||[]).filter(function(y){return y!==x&&!(y.id===x.id&&y.mode===x.mode&&y.at<=x.at)});save();sent++;
 if(x.action!=="pass")try{if(!(S.chats[x.id]&&S.chats[x.id].mid)&&await matchCheck(x.id,x.mode)){var p=person(x.id);toast(tf16("sai_match",{n:p?p.n:t("someone")}));buzz([60,40,60]);drawNav()}}catch(e){}}
 return sent}

/* fotos sin cobertura: se guardan en el móvil y se suben solas después (máx. 5 en cola) */
async function upPhoto(c,mm){if(!mm.path){var b=await (await fetch(mm.src)).blob(),path=c.mid+"/"+ME_ID+"/"+atMs(mm.at)+".jpg";
  var up=await sb.storage.from("chat").upload(path,b,{contentType:"image/jpeg",upsert:false});if(up.error&&!/exist|duplicate/i.test(up.error.message||""))throw up.error;mm.path=path;save()}
 var q=await sb.from("messages").select("id").eq("match_id",c.mid).eq("image",mm.path).limit(1);if(q.error)throw q.error;
 if(q.data&&q.data[0])mm.id=q.data[0].id;else{var row={match_id:c.mid,sender_id:ME_ID,body:mm.t,image:mm.path};if(mm.ik&&mm.ik!=="normal")row.img_kind=mm.ik;
  var r=await sb.from("messages").insert(row).select("id").single();if(r.error)throw r.error;mm.id=r.data.id}
 mm.img=mm.path;delete mm.q;delete mm.path;if(mm.ik==="once")mm.src=null;save()}
if(typeof pickSend==="function"){var _pickSend16=pickSend;pickSend=function(id,kind){var c=S.chats[id];if(!c)return;if(!(c.mid&&cloud()))return _pickSend16.apply(this,arguments);
 pickFiles(false,async function(f){try{if(c.msgs.filter(pendP).length>=5){toast(t("ph_err"));return}
  var cv=await shrink(f[0],1280),mm={me:1,t:kind==="once"?"👁️":kind==="private"?"🔒":"📷",img:"local",ik:kind,src:cv.toDataURL("image/jpeg",.8),at:Date.now(),q:1};
  c.msgs.push(mm);save();drawMsgs();if(navigator.onLine===false){toast(t("sai_q"));return}toast(t("ph_up"));
  SAI.inflight.add(mm);try{await upPhoto(c,mm);if(S.tab==="conv"&&curConv===id)drawMsgs()}catch(e){toast(t("sai_q"))}finally{SAI.inflight.delete(mm)}}catch(e){toast(t("ph_err"))}})}}
async function flushPhotos(){var sent=0;for(var oid in S.chats){var c=S.chats[oid];if(!c.mid)continue;var L=c.msgs.filter(function(m){return pendP(m)&&!SAI.inflight.has(m)});
 for(var i=0;i<L.length;i++){var m=L[i];SAI.inflight.add(m);try{await upPhoto(c,m);sent++;if(S.tab==="conv"&&curConv===oid)drawMsgs()}catch(e){return sent}finally{SAI.inflight.delete(m)}}}return sent}

/* ---------- 2. vigilante del servidor ---------- */
async function srvPing(){if(!navigator.onLine||!window.sb)return true;var ac=window.AbortController?new AbortController():null,tm=setTimeout(function(){ac&&ac.abort()},9000);
 try{var r=await fetch(SUPA_URL+"/auth/v1/health",{headers:{apikey:SUPA_KEY},signal:ac?ac.signal:undefined,cache:"no-store"});return r.ok}catch(e){return false}finally{clearTimeout(tm)}}
function srvBar(bad){var b=$("srvBar");if(bad&&!b&&!$("netBar"))document.body.insertAdjacentHTML("beforeend",'<div id="srvBar" role="status">'+esc(t("sai_srv"))+'</div>');else if(!bad&&b)b.remove()}

/* ---------- 3. chivato de errores ---------- */
var ERRQ_KEY="xlErrQ",ERRSEEN={},ERRN=0;
function errPush(e){try{if(!e||!e.m)return;var m=String(e.m);if(/ResizeObserver loop|^Script error\.?$|chrome-extension|moz-extension|safari-extension|Non-Error promise rejection captured|AbortError|Load failed|Failed to fetch|NetworkError/i.test(m+" "+(e.s||"")))return;
 if(e.s&&e.s.indexOf(location.origin)!==0&&e.s.indexOf("cdn.jsdelivr")<0&&e.s.indexOf("unpkg")<0)return;
 var k=m+"|"+(e.l||0);if(ERRSEEN[k]||ERRN>=8)return;ERRSEEN[k]=1;ERRN++;
 var q=[];try{q=JSON.parse(localStorage.getItem(ERRQ_KEY)||"[]")}catch(x){}
 q.push({msg:m.slice(0,500),src:String(e.s||"").replace(location.origin,"").slice(0,300),line:e.l||0,stack:String(e.st||"").slice(0,2000),ua:navigator.userAgent.slice(0,300),lang:(window.S&&S.lang)||"",tab:(window.S&&S.tab)||"",ver:SAI.ver,url:location.pathname.slice(0,200),at:new Date().toISOString()});
 localStorage.setItem(ERRQ_KEY,JSON.stringify(q.slice(-20)))}catch(x){}}
function errDrain(){var E=window.__xlErr||[];while(E.length)errPush(E.shift())}
window.addEventListener("error",function(e){if(e&&e.message)errPush({m:e.message,s:e.filename,l:e.lineno,st:e.error&&e.error.stack})});
window.addEventListener("unhandledrejection",function(e){var r=e&&e.reason;errPush({m:"Promise: "+(r&&r.message?r.message:String(r)),s:location.href,l:0,st:r&&r.stack})});
async function errFlush(){errDrain();var q=[];try{q=JSON.parse(localStorage.getItem(ERRQ_KEY)||"[]")}catch(e){}if(!q.length||!window.sb)return;
 try{var r=await sb.from("app_errors").insert(q);if(!r.error||/app_errors|schema cache|relation/i.test(r.error.message||""))localStorage.removeItem(ERRQ_KEY)}catch(e){}}

/* ---------- el latido: cada 20 s, al volver la señal y al volver a la app ---------- */
var SAI_BUSY=0;
async function saiTick(){if(SAI_BUSY||navigator.onLine===false||document.visibilityState==="hidden")return;SAI_BUSY=1;
 try{errDrain();
  if(cloud()&&S&&S.me){var ok=await srvPing();SAI.srvBad=ok?0:SAI.srvBad+1;srvBar(SAI.srvBad>=2);
   if(ok){var had=pendCount(),n=0;n+=await flushChats();n+=await flushPhotos();n+=await flushGroups();n+=await flushSwipes();
    if(n&&had>=2)toast(tf16("sai_sent",{n:n}));
    if(Date.now()-SAI.lastCred>300000&&typeof credSync==="function"){SAI.lastCred=Date.now();credSync().catch(function(){})}}}
  await errFlush()}catch(e){}finally{SAI_BUSY=0}}
setInterval(saiTick,20000);setTimeout(saiTick,5000);
window.addEventListener("online",function(){setTimeout(saiTick,1500)});
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible")setTimeout(saiTick,1200)});

/* aviso tras una reparación automática del arranque */
try{if(sessionStorage.getItem("xlSafe")){sessionStorage.removeItem("xlSafe");setTimeout(function(){toast(t("sai_safe"))},1500)}}catch(e){}

(function(){var s=document.createElement("style");s.textContent=
 "#srvBar{position:fixed;left:10px;right:10px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:900;background:#5A3A1A;color:#FFE7A3;font-size:13px;font-weight:600;border-radius:12px;padding:9px 12px;box-shadow:0 6px 20px rgba(0,0,0,.35);text-align:center;pointer-events:none}"+
 ".pq{font-size:11px;margin-left:6px;opacity:.8}";document.head.appendChild(s)})();
