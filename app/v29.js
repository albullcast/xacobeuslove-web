/* XACOBEUSLOVE · v29: ESCÁNER DE QR dentro de la app.
   Botón «📷 Escanear QR» en la Credencial. La cámara sigue escaneando: cada QR de negocio asociado
   (xacobeuslove.com/app/?sello=<id>) pone su sello al momento y se puede seguir con el siguiente.
   Otros QR: se muestran y se pueden abrir o copiar. Usa BarcodeDetector si el móvil lo tiene; si no, jsQR. */
var V29T={
"qr_btn":["📷 Escanear QR","📷 Scan QR","📷 Ler QR","📷 Scanner un QR","📷 QR scannen","📷 Scansiona QR","📷 QRを読み取る","📷 QR 스캔","📷 扫描二维码","📷 Escanear QR"],
"qr_aim":["Apunta al código QR","Point at the QR code","Aponta para o código QR","Visez le code QR","Richte die Kamera auf den QR-Code","Inquadra il codice QR","QRコードに向けてください","QR 코드를 비추세요","对准二维码","Apunta ao código QR"],
"qr_ok":["✅ Sello conseguido: {n}","✅ Stamp collected: {n}","✅ Carimbo obtido: {n}","✅ Tampon obtenu : {n}","✅ Stempel erhalten: {n}","✅ Timbro ottenuto: {n}","✅ スタンプ獲得：{n}","✅ 스탬프 획득: {n}","✅ 已获得印章：{n}","✅ Selo conseguido: {n}"],
"qr_next":["Puedes escanear otro","You can scan another one","Podes ler outro","Vous pouvez en scanner un autre","Du kannst den nächsten scannen","Puoi scansionarne un altro","続けて読み取れます","다른 것도 스캔할 수 있어요","可以继续扫描","Podes escanear outro"],
"qr_bad":["Este QR no es de un negocio asociado","This QR is not from a partner business","Este QR não é de um negócio associado","Ce QR n’est pas celui d’un commerce partenaire","Dieser QR-Code gehört zu keinem Partnerbetrieb","Questo QR non è di un’attività associata","提携店のQRではありません","제휴 업체의 QR이 아니에요","这不是合作商家的二维码","Este QR non é dun negocio asociado"],
"qr_net":["Sin conexión: el sello se pondrá al volver la cobertura","Offline: the stamp will be added when you’re back online","Sem ligação: o carimbo será posto quando houver rede","Hors ligne : le tampon sera ajouté au retour du réseau","Offline: Der Stempel wird ergänzt, sobald du wieder Netz hast","Offline: il timbro verrà aggiunto al ritorno della rete","オフライン：電波が戻るとスタンプが付きます","오프라인: 연결되면 스탬프가 찍혀요","离线：恢复网络后会盖章","Sen conexión: o selo porase ao volver a cobertura"],
"qr_login":["Inicia sesión para sellar tu credencial","Sign in to stamp your credential","Inicia sessão para carimbar a credencial","Connectez-vous pour tamponner votre crédenciale","Melde dich an, um deinen Pilgerpass zu stempeln","Accedi per timbrare la credenziale","スタンプにはログインが必要です","스탬프를 받으려면 로그인하세요","登录后才能盖章","Inicia sesión para selar a túa credencial"],
"qr_cam":["No se puede usar la cámara. Revisa el permiso de cámara del navegador.","The camera can’t be used. Check the browser’s camera permission.","Não é possível usar a câmara. Verifica a permissão da câmara no navegador.","Impossible d’utiliser la caméra. Vérifiez l’autorisation du navigateur.","Die Kamera ist nicht verfügbar. Prüfe die Kamera-Berechtigung des Browsers.","Impossibile usare la fotocamera. Controlla il permesso del browser.","カメラを使えません。ブラウザのカメラ許可を確認してください。","카메라를 사용할 수 없어요. 브라우저 카메라 권한을 확인하세요.","无法使用相机。请检查浏览器的相机权限。","Non se pode usar a cámara. Revisa o permiso de cámara do navegador."],
"qr_nolib":["Este móvil no puede leer QR desde la app. Usa la cámara del móvil.","This phone can’t read QR codes in the app. Use the phone camera.","Este telemóvel não lê QR na app. Usa a câmara do telemóvel.","Ce téléphone ne lit pas les QR dans l’app. Utilisez l’appareil photo.","Dieses Handy kann in der App keine QR-Codes lesen. Nutze die Handykamera.","Questo telefono non legge i QR nell’app. Usa la fotocamera.","この端末はアプリ内でQRを読めません。カメラアプリを使ってください。","이 휴대폰은 앱에서 QR을 읽을 수 없어요. 카메라 앱을 쓰세요.","此手机无法在应用内扫码，请使用相机。","Este móbil non le QR desde a app. Usa a cámara do móbil."],
"qr_open":["Abrir","Open","Abrir","Ouvrir","Öffnen","Apri","開く","열기","打开","Abrir"],
"qr_copy":["Copiar","Copy","Copiar","Copier","Kopieren","Copia","コピー","복사","复制","Copiar"],
"qr_copied":["Copiado","Copied","Copiado","Copié","Kopiert","Copiato","コピーしました","복사됨","已复制","Copiado"],
"qr_close":["Cerrar","Close","Fechar","Fermer","Schließen","Chiudi","閉じる","닫기","关闭","Pechar"]};
(function(){var LG=["es","en","pt","fr","de","it","ja","ko","zh","gl"];for(var k in V29T)LG.forEach(function(l,i){if(window.L&&L[l])L[l][k]=V29T[k][i]})})();

var XLQR={st:null,raf:0,det:null,last:"",lastT:0,busy:false,
 css:function(){if(document.getElementById("qrCss"))return;var s=document.createElement("style");s.id="qrCss";s.textContent=
  "#qrS{position:fixed;inset:0;z-index:9000;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center}"+
  "#qrS video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}"+
  "#qrS .fr{position:relative;width:min(68vw,300px);aspect-ratio:1;border-radius:22px;box-shadow:0 0 0 200vmax rgba(0,0,0,.55);border:3px solid #F5B800}"+
  "#qrS .msg{position:absolute;left:16px;right:16px;bottom:calc(24px + env(safe-area-inset-bottom));background:rgba(10,30,50,.92);color:#fff;border-radius:16px;padding:14px 16px;font:15px/1.4 system-ui,sans-serif;text-align:center}"+
  "#qrS .msg b{display:block;font-size:16px;margin-bottom:4px}#qrS .msg .row{display:flex;gap:8px;justify-content:center;margin-top:10px}"+
  "#qrS .msg button{background:#F5B800;color:#0A345A;border:0;border-radius:999px;padding:9px 16px;font-weight:700;font-size:14px}"+
  "#qrS .x{position:absolute;top:calc(14px + env(safe-area-inset-top));right:14px;width:46px;height:46px;border-radius:50%;border:0;background:rgba(0,0,0,.6);color:#fff;font-size:22px}"+
  "#qrS .ok{animation:qrp .5s}@keyframes qrp{0%{transform:scale(.92)}60%{transform:scale(1.04)}100%{transform:scale(1)}}";document.head.appendChild(s)},
 open:function(){var me=this;me.css();me.close();
  var o=document.createElement("div");o.id="qrS";o.innerHTML='<video playsinline muted autoplay></video><div class="fr"></div><button class="x" aria-label="'+t("qr_close")+'">✕</button><div class="msg"><b>'+t("qr_aim")+'</b></div>';
  document.body.appendChild(o);o.querySelector(".x").onclick=function(){me.close()};
  if(!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)){me.say(t("qr_cam"));return}
  navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:1280},height:{ideal:720}},audio:false}).then(function(st){
   if(!document.getElementById("qrS")){st.getTracks().forEach(function(x){x.stop()});return}
   me.st=st;var v=o.querySelector("video");v.srcObject=st;var p=v.play();if(p&&p.catch)p.catch(function(){});
   me.engine().then(function(ok){if(!ok){me.say(t("qr_nolib"));return}me.loop(v)})
  }).catch(function(){me.say(t("qr_cam"))})},
 engine:function(){var me=this;
  if(window.BarcodeDetector)return BarcodeDetector.getSupportedFormats().then(function(f){if(f.indexOf("qr_code")>=0){me.det=new BarcodeDetector({formats:["qr_code"]});return true}return me.jsqr()}).catch(function(){return me.jsqr()});
  return me.jsqr()},
 jsqr:function(){if(window.jsQR)return Promise.resolve(true);return new Promise(function(res){var s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js";s.onload=function(){res(!!window.jsQR)};s.onerror=function(){res(false)};document.head.appendChild(s)})},
 loop:function(v){var me=this,cv=document.createElement("canvas"),cx=cv.getContext("2d",{willReadFrequently:true}),t0=0;
  function tick(ts){if(!document.getElementById("qrS"))return;me.raf=requestAnimationFrame(tick);
   if(ts-t0<220||me.busy||v.readyState<2)return;t0=ts;
   if(me.det){me.busy=true;me.det.detect(v).then(function(r){me.busy=false;if(r&&r[0])me.hit(r[0].rawValue)}).catch(function(){me.busy=false});return}
   var w=v.videoWidth,h=v.videoHeight;if(!w)return;var sc=Math.min(1,640/Math.max(w,h));cv.width=w*sc|0;cv.height=h*sc|0;
   cx.drawImage(v,0,0,cv.width,cv.height);var d=cx.getImageData(0,0,cv.width,cv.height),r=jsQR(d.data,cv.width,cv.height,{inversionAttempts:"dontInvert"});if(r&&r.data)me.hit(r.data)}
  me.raf=requestAnimationFrame(tick)},
 hit:function(txt){var me=this,now=Date.now();txt=String(txt||"").trim();if(!txt)return;if(txt===me.last&&now-me.lastT<4000)return;me.last=txt;me.lastT=now;
  try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}
  var m=/[?&]sello=([0-9a-f-]{36})/i.exec(txt);
  if(m)return me.sello(m[1]);
  if(/^https?:\/\/(www\.)?xacobeuslove\.com\/app\/?(\?|#|$)/i.test(txt)){me.say(t("qr_bad"));return}
  var isUrl=/^https?:\/\//i.test(txt);
  me.say(esc(txt.length>120?txt.slice(0,120)+"…":txt),true,[isUrl?{l:t("qr_open"),f:function(){window.open(txt,"_blank","noopener")}}:null,{l:t("qr_copy"),f:function(){try{navigator.clipboard.writeText(txt);toast(t("qr_copied"))}catch(e){}}}].filter(Boolean))},
 sello:function(id){var me=this;
  if(!(window.S&&S.me)){me.say(t("qr_login"));return}
  if(!(typeof cloud==="function"&&cloud())){try{sessionStorage.setItem("xlSello",id)}catch(e){}me.say(t("qr_net"));return}
  sb.from("negocios").select("id,name,town,kind").eq("id",id).maybeSingle().then(function(r){var b=r&&r.data;
   if(!b){me.say(t("qr_bad"));return}
   var ok=false;try{ok=stampIt("n:"+b.id,b.name,b.town,b.kind,true)}catch(e){ok=!!(S.sellos&&S.sellos["n:"+b.id])}
   me.say(ok?tf("qr_ok",{n:esc(b.name)}):t("cr_have")+" · "+esc(b.name),false,null,t("qr_next"),ok);
   if(ok&&S.tab==="map"&&S.mSub==="cred"&&typeof vCred==="function")try{vCred()}catch(e){}
  },function(){me.say(t("qr_net"))})},
 say:function(h,raw,btns,sub,pulse){var o=document.getElementById("qrS");if(!o)return;var m=o.querySelector(".msg");
  m.innerHTML='<b>'+(raw?"":"")+h+'</b>'+(sub?'<span>'+sub+'</span>':'')+(btns&&btns.length?'<div class="row"></div>':'');
  if(btns&&btns.length){var row=m.querySelector(".row");btns.forEach(function(b){var e=document.createElement("button");e.textContent=b.l;e.onclick=b.f;row.appendChild(e)})}
  if(pulse){m.classList.remove("ok");void m.offsetWidth;m.classList.add("ok")}},
 close:function(){cancelAnimationFrame(this.raf);if(this.st){this.st.getTracks().forEach(function(x){x.stop()});this.st=null}
  var o=document.getElementById("qrS");if(o){var v=o.querySelector("video");if(v)v.srcObject=null;o.remove()}this.busy=false}};
window.xlScanQR=function(){XLQR.open()};
document.addEventListener("visibilitychange",function(){if(document.hidden)XLQR.close()});

/* botón en la Credencial, debajo de «Estoy aquí» */
(function(){if(typeof vCred!=="function")return;var _v=vCred;vCred=function(){_v.apply(this,arguments);var h=$("crHere");
 if(h&&!$("crQR")){h.insertAdjacentHTML("afterend",'<button class="btn o full" id="crQR" style="margin-top:8px">'+t("qr_btn")+'</button>');$("crQR").onclick=function(){XLQR.open()}}}})();
