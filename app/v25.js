/* v25 — Radio XACOBEUS: toda la música del autor dentro de la app.
   Las canciones están en /musica y la lista en /musica/radio.json:
   para añadir una canción basta con copiar el mp3 y añadir su línea en radio.json. */
(function(){
var RT={
 es:{rd:"Radio XACOBEUS",rd_lang:"Idioma de las canciones",rd_soon:"pronto",rd_sub:"La música de XACOBEUSLOVE para tu Camino",rd_all:"Para el Camino",rd_dog:"Whitey 🐾",rd_mix:"Aleatorio",rd_play:"Reproducir",rd_listen:"Escuchar radio",rd_pause:"Pausa",rd_next:"Siguiente",rd_prev:"Anterior",rd_close:"Cerrar",rd_err:"No se pudo cargar la radio. Revisa la conexión.",rd_open:"Abrir Radio XACOBEUS",rd_n:"canciones"},
 gl:{rd_lang:"Idioma das cancións",rd_soon:"axiña",rd_sub:"A música de XACOBEUSLOVE para o teu Camiño",rd_all:"Para o Camiño",rd_mix:"Ao chou",rd_listen:"Escoitar a radio",rd_play:"Reproducir",rd_pause:"Pausa",rd_next:"Seguinte",rd_prev:"Anterior",rd_close:"Pechar",rd_err:"Non se puido cargar a radio. Revisa a conexión.",rd_open:"Abrir Radio XACOBEUS",rd_n:"cancións"},
 en:{rd:"Radio XACOBEUS",rd_lang:"Song language",rd_soon:"soon",rd_sub:"XACOBEUSLOVE music for your Camino",rd_all:"For the Camino",rd_dog:"Whitey 🐾",rd_mix:"Shuffle",rd_play:"Play",rd_listen:"Listen to the radio",rd_pause:"Pause",rd_next:"Next",rd_prev:"Previous",rd_close:"Close",rd_err:"Couldn't load the radio. Check your connection.",rd_open:"Open Radio XACOBEUS",rd_n:"songs"},
 pt:{rd_lang:"Idioma das canções",rd_soon:"em breve",rd_sub:"A música de XACOBEUSLOVE para o teu Caminho",rd_all:"Para o Caminho",rd_mix:"Aleatório",rd_play:"Tocar",rd_pause:"Pausa",rd_next:"Seguinte",rd_prev:"Anterior",rd_close:"Fechar",rd_n:"músicas",rd_err:"Não foi possível carregar a rádio. Verifica a ligação.",rd_open:"Abrir Rádio XACOBEUS"},
 fr:{rd_lang:"Langue des chansons",rd_soon:"bientôt",rd_sub:"La musique de XACOBEUSLOVE pour votre Chemin",rd_all:"Pour le Chemin",rd_mix:"Aléatoire",rd_play:"Lecture",rd_pause:"Pause",rd_next:"Suivante",rd_prev:"Précédente",rd_close:"Fermer",rd_n:"chansons",rd_err:"Impossible de charger la radio. Vérifiez votre connexion.",rd_open:"Ouvrir Radio XACOBEUS"},
 it:{rd_lang:"Lingua delle canzoni",rd_soon:"presto",rd_sub:"La musica di XACOBEUSLOVE per il tuo Cammino",rd_all:"Per il Cammino",rd_mix:"Casuale",rd_play:"Riproduci",rd_pause:"Pausa",rd_next:"Successiva",rd_prev:"Precedente",rd_close:"Chiudi",rd_n:"canzoni",rd_err:"Impossibile caricare la radio. Controlla la connessione.",rd_open:"Apri Radio XACOBEUS"},
 de:{rd_lang:"Sprache der Songs",rd_soon:"bald",rd_sub:"XACOBEUSLOVE-Musik für deinen Jakobsweg",rd_all:"Für den Weg",rd_mix:"Zufall",rd_play:"Abspielen",rd_pause:"Pause",rd_next:"Weiter",rd_prev:"Zurück",rd_close:"Schließen",rd_n:"Lieder",rd_err:"Das Radio konnte nicht geladen werden. Prüfe deine Verbindung.",rd_open:"Radio XACOBEUS öffnen"},
 ja:{rd_lang:"曲の言語",rd_soon:"近日公開",rd_sub:"あなたの巡礼路のためのXACOBEUSLOVEの音楽",rd_all:"巡礼路のために",rd_mix:"シャッフル",rd_play:"再生",rd_pause:"一時停止",rd_next:"次へ",rd_prev:"前へ",rd_close:"閉じる",rd_n:"曲",rd_err:"ラジオを読み込めませんでした。接続を確認してください。",rd_open:"Radio XACOBEUSを開く"},
 ko:{rd_lang:"노래 언어",rd_soon:"곧 공개",rd_sub:"당신의 순례길을 위한 XACOBEUSLOVE 음악",rd_all:"순례길을 위해",rd_mix:"셔플",rd_play:"재생",rd_pause:"일시정지",rd_next:"다음",rd_prev:"이전",rd_close:"닫기",rd_n:"곡",rd_err:"라디오를 불러오지 못했어요. 연결을 확인하세요.",rd_open:"Radio XACOBEUS 열기"},
 zh:{rd_lang:"歌曲语言",rd_soon:"即将推出",rd_sub:"为你的朝圣之路准备的XACOBEUSLOVE音乐",rd_all:"为朝圣之路",rd_mix:"随机播放",rd_play:"播放",rd_pause:"暂停",rd_next:"下一首",rd_prev:"上一首",rd_close:"关闭",rd_n:"首歌",rd_err:"无法加载电台，请检查网络连接。",rd_open:"打开 Radio XACOBEUS"}};
var NOWT={"es": "Sonando ahora", "gl": "Soando agora", "en": "Now playing", "pt": "A tocar agora", "fr": "En cours", "it": "In riproduzione", "de": "Läuft gerade", "ja": "再生中", "ko": "지금 재생 중", "zh": "正在播放"};for(var l in NOWT){if(RT[l])RT[l].rd_now=NOWT[l]}
for(var l in RT){if(window.L&&L[l])for(var k in RT[l])if(!L[l][k])L[l][k]=RT[l][k];}
function tt(k){try{return t(k)}catch(e){return(RT.es[k]||k)}}
var BASE="../musica/",LIST=null,Q=[],qi=0,mix=false,wasOnBeforeGame=false,KEY="xl_radio_v1";
var A=new Audio();A.preload="none";try{var _v=JSON.parse(localStorage.getItem("xl_radio_v1")||"{}").vol;if(_v>=0&&_v<=1)A.volume=_v}catch(e){}A.setAttribute("playsinline","");
function st(){try{return JSON.parse(localStorage.getItem(KEY)||"{}")}catch(e){return{}}}
function sv(o){try{var s=st();for(var k in o)s[k]=o[k];localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
function esc2(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
var LT=0;
var CLOK=false;function cloudReady(){return typeof sb!=="undefined"&&!!sb&&!!sb.functions}
function load(){if(LIST&&Date.now()-LT<5*3600e3&&(CLOK||!cloudReady()))return Promise.resolve(LIST);
 return fetch(BASE+"radio.json",{cache:"no-cache"}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){var nl=(j.canciones||[]).filter(function(c){return c&&c.f});return addCloud(nl).then(function(){var had=!!LIST;LIST=nl;LT=Date.now();if(had&&Q.length){var id=cur()&&cur().id;Q=order();Q.forEach(function(x,i){if(x.id===id)qi=i})}return LIST})})}
/* canciones subidas al almacén privado de Supabase (función radio-pistas, enlaces de 6 h):
   se añaden a la lista junto a las de /musica, sin duplicar las que ya están por título */
function addCloud(nl){try{if(typeof sb==="undefined"||!sb||!sb.functions)return Promise.resolve();
 return Promise.race([sb.functions.invoke("radio-pistas",{body:{}}),new Promise(function(r){setTimeout(function(){r(null)},12000)})]).then(function(res){var ps=res&&res.data&&res.data.pistas;if(!ps||!ps.length)return;CLOK=true;
  var nm=function(x){return String(x||"").toLowerCase().replace(/\([^)]*\)/g,"").replace(/\s+/g," ").trim()};var have={};nl.forEach(function(c){have[nm(c.t)]=c});var G={},order=[];
  ps.forEach(function(p){if(!p||!p.url||!p.title)return;var lbl=String(p.version_label||"");var extra=(lbl&&!/^toma/i.test(lbl))?lbl.split("·").pop().trim():"";var key=p.track_number+"|"+extra;
   var g=G[key];if(!g){g=G[key]={id:"nube_"+p.track_number+(extra?"_"+extra.toLowerCase().replace(/[^a-z0-9]+/g,"_"):""),t:p.title+(extra?" · "+extra:""),f:null,d:0,dog:/whitey|top dog/i.test(p.title),v:{},nube:1};order.push(key)}
   g.v[p.language_code]=p.url;if(!g.f||p.language_code==="en")g.f=p.url});
  order.forEach(function(k){var g=G[k],ex=have[nm(g.t)];if(ex){if(!ex.v)ex.v={};for(var l in g.v)if(!ex.v[l])ex.v[l]=g.v[l]}else if(g.f)nl.push(g)})}).catch(function(){})}catch(e){return Promise.resolve()}}
function isDogMode(){try{return typeof curMode==="function"&&curMode()==="dog"}catch(e){return false}}
function order(){var dog=LIST.filter(function(c){return c.dog}),gen=LIST.filter(function(c){return!c.dog});return isDogMode()?dog.concat(gen):gen.concat(dog)}
function cur(){return Q[qi]}
/* versión de la canción en el idioma de la app, si existe (radio.json: "v":{"en":"archivo_en.mp3",...}); si no, la original */
function urlOf(c){var f=fileOf(c);return /^https?:/.test(f)?f:BASE+f}
function appL(){try{return(window.S&&S.lang)||"es"}catch(e){return"es"}}
function rLang(){var o=st(),r=o.rl;if(r&&o.rlFor===appL())return r;return appL()}
function fileOf(c){try{var l=rLang();if(l!=="orig"&&c.v&&c.v[l])return c.v[l]}catch(e){}return c.f}
/* idiomas de las versiones: se pueden escuchar en cualquiera desde la propia radio */
var RL=[["orig","🎤 Original"],["es","Español"],["en","English"],["gl","Galego"],["pt","Português"],["fr","Français"],["de","Deutsch"],["it","Italiano"],["ja","日本語"],["ko","한국어"],["zh","中文"]];
function avail(){var a={orig:1};(LIST||[]).forEach(function(c){if(c.v)for(var k in c.v)a[k]=1});return a}
var _lastL=null;setInterval(function(){try{var l=appL();if(_lastL===null){_lastL=l;return}if(l!==_lastL){_lastL=l;var c=cur();if(c&&A&&A.src&&A.src!=="about:blank"&&A.src.indexOf(fileOf(c))<0){var was=!A.paused,t0=A.currentTime||0;A.src=urlOf(c);A.addEventListener("loadedmetadata",function f(){A.removeEventListener("loadedmetadata",f);try{A.currentTime=Math.min(t0,(A.duration||9999)-1)}catch(e){}},{once:true});if(was){var p=A.play();if(p&&p.catch)p.catch(function(){})}}}}catch(e){}},1500);
function setRL(l){sv({rl:l,rlFor:appL()});NX=null;prefetch();var c=cur();if(c&&A.src&&A.src!=="about:blank"){var was=!A.paused,t0=A.currentTime||0,nu=urlOf(c);if(A.src.indexOf(fileOf(c))<0){A.src=nu;A.addEventListener("loadedmetadata",function f(){A.removeEventListener("loadedmetadata",f);try{A.currentTime=Math.min(t0,(A.duration||9999)-1)}catch(e){}},{once:true});if(was){var p=A.play();if(p&&p.catch)p.catch(function(){})}}}var sh=document.getElementById("rdSheet");if(sh)fillSheet(sh)}
var NX=null,PF=new Audio();PF.preload="auto";PF.muted=true;var pfT=null;
function pickNext(){if(!Q.length)return 0;var j;if(mix&&Q.length>2){do{j=Math.floor(Math.random()*Q.length)}while(j===qi)}else j=qi+1;return(j+Q.length)%Q.length}
function prefetch(){clearTimeout(pfT);pfT=setTimeout(function(){try{if(A.duration&&isFinite(A.duration)&&A.duration-A.currentTime>40&&!A.paused){prefetch();return}NX=pickNext();var u=urlOf(Q[NX]);if(PF.src.indexOf(fileOf(Q[NX]))<0){PF.src=u;PF.load()}}catch(e){}},6000)}
function playAt(i){if(!Q.length)return;lastT=0;rtry=0;qi=(i+Q.length)%Q.length;NX=null;var c=cur();A.src=urlOf(c);A.preload="auto";sv({id:c.id,pos:0});
 var p=A.play();if(p&&p.catch)p.catch(function(){});meta();ui();prefetch()}
function toggle(){window._rdUsed=true;if(!Q.length)return;if(!A.src||A.src==="about:blank"||(A.error&&A.paused)){playAt(qi);return}if(A.paused){var p=A.play();if(p&&p.catch)p.catch(function(){})}else A.pause();ui()}
function next(){playAt(NX!=null?NX:pickNext())}
function prev(){if(A.currentTime>4){A.currentTime=0;return}playAt(qi-1)}
A.addEventListener("ended",next);
A.addEventListener("play",ui);A.addEventListener("pause",ui);
var errN=0;A.addEventListener("playing",function(){errN=0});
/* recuperación: si una versión de la nube se corta (red lenta, móvil bloqueado), se reintenta en el mismo punto
   y, si hace falta, con enlaces nuevos; solo después se pasa a la original o a la siguiente */
var lastT=0,rtry=0,wdT=null;A.addEventListener("timeupdate",function(){if(A.currentTime>0.5)lastT=A.currentTime});
function resume(u,t0){try{A.src=u;A.addEventListener("loadedmetadata",function(){try{if(t0>1)A.currentTime=Math.min(t0,(A.duration||9999)-1)}catch(e){}},{once:true});var p=A.play();if(p&&p.catch)p.catch(function(){})}catch(e){}}
function isCloud(c){var f=c&&fileOf(c);return !!(f&&/^https?:/.test(f))}
function recover(){var c=cur();if(!c)return false;var t0=lastT;
 if(isCloud(c)&&rtry<2){rtry++;setTimeout(function(){if(cur()===c)resume(urlOf(c),t0)},1200*rtry);return true}
 if(isCloud(c)&&rtry===2){rtry++;LT=0;load().then(function(){var c2=cur();resume(urlOf(c2||c),t0)}).catch(function(){resume(urlOf(c),t0)});return true}
 return false}
function wdClear(){clearTimeout(wdT);wdT=null}
["waiting","stalled"].forEach(function(n){A.addEventListener(n,function(){if(wdT||A.paused)return;wdT=setTimeout(function(){wdT=null;if(!A.paused&&A.readyState<3&&cur())recover()},12000)})});
["playing","pause","ended","emptied"].forEach(function(n){A.addEventListener(n,wdClear)});
A.addEventListener("playing",function(){setTimeout(function(){if(!A.paused)rtry=0},8000)});
A.addEventListener("error",function(){var c=cur();if(!A.src||A.src==="about:blank"||!c)return;wdClear();if(recover())return;errN++;
 if(errN>3){errN=0;try{A.pause()}catch(e){}LT=0;load().then(function(){var id=cur()&&cur().id;Q=order();Q.forEach(function(x,i){if(x.id===id)qi=i});ui()}).catch(function(){});try{if(typeof toast==="function")toast(tt("rd_err"))}catch(e){}return}
 if(c.f&&A.src.indexOf(c.f)<0){var was=true,t0=A.currentTime||0;A.src=urlOf({f:c.f});A.addEventListener("loadedmetadata",function(){try{if(t0)A.currentTime=Math.min(t0,(A.duration||9999)-1)}catch(e){}},{once:true});var p=A.play();if(p&&p.catch)p.catch(function(){});return}
 if(Q.length>1)setTimeout(next,document.hidden?300:800)});
var lastSave=0;A.addEventListener("timeupdate",function(){var n=Date.now();if(n-lastSave>4000&&cur()){lastSave=n;sv({id:cur().id,pos:Math.floor(A.currentTime)})}var b=document.getElementById("rdProg");if(b&&A.duration)b.style.width=(100*A.currentTime/A.duration).toFixed(1)+"%";clock()});
A.addEventListener("loadedmetadata",clock);A.addEventListener("durationchange",clock);
function durOf(c){return(A.duration&&isFinite(A.duration)&&cur()===c)?A.duration:(c&&fileOf(c)===c.f&&c.d)||0}
function clock(){try{var c=cur(),d=durOf(c),t0=A.src&&A.src!=="about:blank"?(A.currentTime||0):0;var a=document.getElementById("rdCur"),z=document.getElementById("rdDur"),k=document.getElementById("rdSeek"),bt=document.getElementById("rdBarT");if(a)a.textContent=fmt(t0);if(z)z.textContent=d?fmt(d):"–:––";if(k&&!k._drag){k.max=Math.max(1,Math.floor(d||1));k.value=Math.floor(t0);k.style.setProperty("--p",(d?100*t0/d:0).toFixed(1)+"%")}if(bt)bt.textContent=fmt(t0)+(d?" / "+fmt(d):"")}catch(e){}}
function meta(){var c=cur();if(!c||!("mediaSession" in navigator))return;try{
 navigator.mediaSession.metadata=new MediaMetadata({title:c.t,artist:"XACOBEUSLOVE",album:tt("rd"),artwork:[{src:"icon-192.png",sizes:"192x192",type:"image/png"},{src:"icon-512.png",sizes:"512x512",type:"image/png"}]});
 navigator.mediaSession.setActionHandler("play",toggle);navigator.mediaSession.setActionHandler("pause",toggle);
 navigator.mediaSession.setActionHandler("nexttrack",next);navigator.mediaSession.setActionHandler("previoustrack",prev)}catch(e){}}
/* ---------- estilos ---------- */
var css=document.createElement("style");css.textContent=
"#rdFab{position:fixed;right:12px;bottom:calc(96px + env(safe-area-inset-bottom));z-index:30;width:52px;height:52px;border-radius:50%;border:0;background:#0F4C81;color:#fff;font-size:24px;box-shadow:0 0 0 2px #F5B800,0 6px 16px rgba(0,0,0,.35);cursor:pointer}"+
"#rdFab.on{animation:rdP 1.6s ease-in-out infinite}@keyframes rdP{50%{box-shadow:0 0 0 5px #F5B800,0 6px 16px rgba(0,0,0,.35)}}"+
"#rdBar{position:fixed;left:10px;right:74px;bottom:calc(98px + env(safe-area-inset-bottom));z-index:30;display:flex;align-items:center;gap:6px;background:rgba(7,17,31,.94);color:#fff;border-radius:26px;padding:4px 6px 4px 12px;box-shadow:0 6px 16px rgba(0,0,0,.35);overflow:hidden;backdrop-filter:blur(10px)}"+
"#rdBar .tt{flex:1;min-width:0;font:700 13px system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer}"+
"#rdBar button{flex:none;width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.12);color:#fff;font-size:16px;cursor:pointer}"+
"#rdBar button.pp{background:#F5B800;color:#10202e}#rdBar .pg{position:absolute;left:0;bottom:0;height:3px;background:#F5B800;width:0}"+
"#rdSheet{position:fixed;inset:0;z-index:2147482000;background:rgba(0,0,0,.5);display:flex;align-items:flex-end}"+
"#rdSheet .box{width:100%;max-height:86vh;overflow:auto;background:#0b1a2b;color:#fff;border-radius:22px 22px 0 0;padding:16px 14px calc(18px + env(safe-area-inset-bottom));box-shadow:0 -10px 30px rgba(0,0,0,.4)}"+
"#rdSheet h3{margin:0;font:900 20px system-ui,sans-serif;letter-spacing:.5px}#rdSheet .sub{opacity:.75;font-size:13px;margin:2px 0 12px}"+
"#rdSheet .vol{display:flex;align-items:center;gap:8px;margin:0 0 12px;color:#fff}#rdSheet .vol input{flex:1;accent-color:#F5B800}#rdSheet .ctl{display:flex;gap:8px;align-items:center;margin:4px 0 12px}#rdSheet .ctl button{border:0;border-radius:22px;padding:10px 14px;font:800 14px system-ui,sans-serif;cursor:pointer;background:rgba(255,255,255,.12);color:#fff}"+
"#rdSheet .ctl .pp{background:#F5B800;color:#10202e;min-width:120px}#rdSheet .ctl .mx.on{background:#1E7E58}#rdSheet .x{margin-left:auto}"+
"#rdSheet .gh{font:800 12px system-ui,sans-serif;letter-spacing:1px;text-transform:uppercase;color:#F5B800;margin:14px 2px 6px}"+
"#rdSheet .it{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:0;background:rgba(255,255,255,.05);color:#fff;border-radius:14px;padding:11px 12px;margin:0 0 6px;font:600 15px system-ui,sans-serif;cursor:pointer}"+
"#rdSheet .it.cur{background:rgba(245,184,0,.18);box-shadow:inset 0 0 0 2px #F5B800}#rdSheet .it .n{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#rdSheet .it .d{opacity:.6;font-size:12px}"+
"body.rdHide #rdFab,body.rdHide #rdBar{display:none}"+"#rdBar .bt{flex:none;font:600 11px system-ui,sans-serif;opacity:.8;font-variant-numeric:tabular-nums}"+"#rdSheet .np{background:linear-gradient(135deg,#0F4C81,#1E7E58);border-radius:18px;padding:14px 16px 12px;margin:0 0 12px}"+"#rdSheet .npk{font:800 11px system-ui,sans-serif;letter-spacing:1px;text-transform:uppercase;color:#F5B800}"+"#rdSheet .npt{font:800 18px system-ui,sans-serif;margin:4px 0 10px;line-height:1.25}"+"#rdSheet .sk{-webkit-appearance:none;appearance:none;width:100%;height:6px;border-radius:3px;background:linear-gradient(90deg,#F5B800 var(--p,0%),rgba(255,255,255,.25) var(--p,0%));outline:none;margin:0}"+"#rdSheet .sk::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 0 0 3px #F5B800}"+"#rdSheet .sk::-moz-range-thumb{width:18px;height:18px;border-radius:50%;background:#fff;border:3px solid #F5B800}"+"#rdSheet .tm{display:flex;justify-content:space-between;font:600 12px system-ui,sans-serif;opacity:.85;margin:6px 0 8px;font-variant-numeric:tabular-nums}"+"#rdSheet .npc{display:flex;justify-content:center;align-items:center;gap:18px}"+"#rdSheet .npc button{border:0;border-radius:50%;width:52px;height:52px;font-size:22px;background:rgba(255,255,255,.15);color:#fff;cursor:pointer}"+"#rdSheet .npc .pp{width:66px;height:66px;font-size:28px;background:#F5B800;color:#10202e}"+
"#rdSheet .rl{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 6px}#rdSheet .rl button{border:0;border-radius:18px;padding:8px 12px;font:700 13px system-ui,sans-serif;background:rgba(255,255,255,.1);color:#fff;cursor:pointer}#rdSheet .rl button.on{background:#F5B800;color:#10202e}#rdSheet .rl button.off{opacity:.45;cursor:default}#rdSheet .rl i{font-style:normal;font-size:10px;opacity:.8;margin-left:4px}";
document.head.appendChild(css);
function fmt(s){s=Math.round(s||0);return Math.floor(s/60)+":"+("0"+s%60).slice(-2)}
function ui(){var fab=document.getElementById("rdFab");if(!fab){fab=document.createElement("button");fab.id="rdFab";fab.type="button";fab.textContent="📻";fab.onclick=openSheet;document.body.appendChild(fab)}
 fab.title=tt("rd_open");fab.setAttribute("aria-label",tt("rd_open"));
 var playing=!A.paused&&!!A.src;fab.classList.toggle("on",playing);
 var bar=document.getElementById("rdBar"),c=cur(),show=!!(c&&A.src&&A.src!=="about:blank")&&(window._rdUsed||(!A.paused&&!!A.src));/* la barra solo aparece si abres la radio o está sonando */
 if(show&&!bar){bar=document.createElement("div");bar.id="rdBar";bar.innerHTML='<span class="tt"></span><span class="bt" id="rdBarT"></span><button class="pv" type="button">⏮</button><button class="pp" type="button"></button><button class="nx" type="button">⏭</button><div class="pg" id="rdProg"></div>';
  bar.querySelector(".tt").onclick=openSheet;bar.querySelector(".pv").onclick=prev;bar.querySelector(".pp").onclick=toggle;bar.querySelector(".nx").onclick=next;document.body.appendChild(bar)}
 if(bar){bar.style.display=show?"":"none";if(show){bar.querySelector(".tt").textContent="📻 "+c.t;var pp=bar.querySelector(".pp");pp.textContent=playing?"⏸":"▶";pp.setAttribute("aria-label",tt(playing?"rd_pause":"rd_play"));bar.querySelector(".pv").setAttribute("aria-label",tt("rd_prev"));bar.querySelector(".nx").setAttribute("aria-label",tt("rd_next"))}}
 var sh=document.getElementById("rdSheet");if(sh)fillSheet(sh);
 var hide=false;try{hide=!S.me||S.tab==="conv"||!!document.getElementById("xlGame")||!!document.getElementById("introV")}catch(e){}document.body.classList.toggle("rdHide",hide)}
function fillSheet(sh){if(!LIST)return;var c=cur(),playing=!A.paused&&!!A.src;
 var row=function(x){var i=Q.indexOf(x);return'<button type="button" class="it'+(c===x?" cur":"")+'" data-i="'+i+'"><span>'+(c===x&&playing?"🔊":"▶")+'</span><span class="n">'+esc2(x.t)+'</span><span class="d">'+(c===x&&A.duration&&isFinite(A.duration)?fmt(A.duration):(fileOf(x)===x.f&&x.d?fmt(x.d):""))+'</span></button>'};
 var gen=Q.filter(function(x){return!x.dog}),dog=Q.filter(function(x){return x.dog});
 var groups=isDogMode()?[["rd_dog",dog],["rd_all",gen]]:[["rd_all",gen],["rd_dog",dog]];
 var h='<h3>📻 '+esc2(tt("rd"))+'</h3><div class="sub">'+esc2(tt("rd_sub"))+' · '+LIST.length+' '+esc2(tt("rd_n"))+'</div>'+
  '<div class="np"><div class="npk">'+esc2(playing?tt("rd_now"):tt("rd"))+'</div><div class="npt">'+esc2(c?c.t:"")+'</div>'+'<input type="range" id="rdSeek" class="sk" min="0" max="1" step="1" value="0" aria-label="Posición">'+'<div class="tm"><span id="rdCur">0:00</span><span id="rdDur">–:––</span></div>'+'<div class="npc"><button type="button" class="pv" aria-label="'+esc2(tt("rd_prev"))+'">⏮</button><button type="button" class="pp" aria-label="'+esc2(tt(playing?"rd_pause":"rd_play"))+'">'+(playing?"⏸":"▶")+'</button><button type="button" class="nx" aria-label="'+esc2(tt("rd_next"))+'">⏭</button></div></div>'+'<div class="ctl"><button type="button" class="mx'+(mix?" on":"")+'">🔀 '+esc2(tt("rd_mix"))+'</button><button type="button" class="x" aria-label="'+esc2(tt("rd_close"))+'">✕</button></div>'+'<div class="vol"><span>🔉</span><input type="range" min="0" max="1" step="0.05" value="'+A.volume+'" aria-label="Volumen"><span>🔊</span></div>';
 var av=avail(),cl=rLang();if(cl!=="orig"&&!av[cl])cl="orig";
 h+='<div class="gh">🌍 '+esc2(tt("rd_lang"))+'</div><div class="rl">'+RL.map(function(x){var ok=!!av[x[0]];return'<button type="button" data-l="'+x[0]+'" class="'+(x[0]===cl?"on":"")+(ok?"":" off")+'"'+(ok?"":' disabled title="'+esc2(tt("rd_soon"))+'"')+'>'+esc2(x[1])+(ok?"":' <i>'+esc2(tt("rd_soon"))+'</i>')+'</button>'}).join("")+'</div>';
 groups.forEach(function(g){if(g[1].length)h+='<div class="gh">'+esc2(tt(g[0]))+'</div>'+g[1].map(row).join("")});
 var box=sh.querySelector(".box"),y=box.scrollTop;box.innerHTML=h;box.scrollTop=y;
 box.querySelector(".pp").onclick=toggle;box.querySelector(".nx").onclick=next;box.querySelector(".pv").onclick=prev;
 var sk=box.querySelector("#rdSeek");if(sk){sk.oninput=function(){sk._drag=true;var a=document.getElementById("rdCur");if(a)a.textContent=fmt(+sk.value);sk.style.setProperty("--p",(100*sk.value/(sk.max||1)).toFixed(1)+"%")};sk.onchange=function(){sk._drag=false;if(!A.src||A.src==="about:blank"){playAt(qi)}else{try{A.currentTime=+sk.value}catch(e){}}clock()}}
 clock();box.querySelector(".x").onclick=function(){closeSheet()};
 [].forEach.call(box.querySelectorAll(".rl button:not([disabled])"),function(b){b.onclick=function(){setRL(b.dataset.l)}});
 var vr=box.querySelector(".vol input");if(vr)vr.oninput=function(){A.volume=+vr.value;sv({vol:A.volume})};box.querySelector(".mx").onclick=function(){mix=!mix;NX=null;prefetch();sv({mix:mix});fillSheet(sh)};
 [].forEach.call(box.querySelectorAll(".it"),function(b){b.onclick=function(){var i=+b.dataset.i;if(i===qi&&A.src)toggle();else playAt(i)}})}
function openSheet(){window._rdUsed=true;var sh=document.getElementById("rdSheet");if(sh)return;sh=document.createElement("div");sh.id="rdSheet";sh.innerHTML='<div class="box"><h3>📻 '+esc2(tt("rd"))+'</h3><div class="sub">…</div></div>';
 sh.onclick=function(e){if(e.target===sh)closeSheet()};document.body.appendChild(sh);
 try{history.pushState({rdSheet:1},"")}catch(e){}
 load().then(function(){if(!Q.length)build();fillSheet(sh)}).catch(function(){sh.querySelector(".sub").textContent=tt("rd_err")})}
function closeSheet(fromPop){var sh=document.getElementById("rdSheet");if(!sh)return;sh.remove();if(fromPop!==true&&history.state&&history.state.rdSheet){try{history.back()}catch(e){}}}
window.addEventListener("popstate",function(){if(document.getElementById("rdSheet"))closeSheet(true)});
function build(){var id=cur()&&cur().id;Q=order();var s=st();mix=!!s.mix;var want=id||s.id;var j=-1;Q.forEach(function(c,i){if(c.id===want)j=i});qi=j>=0?j:0;
 if(!A.src&&j>=0&&s.pos){A.src=urlOf(Q[qi]);A.preload="metadata";A.addEventListener("loadedmetadata",function f(){A.removeEventListener("loadedmetadata",f);try{A.currentTime=Math.min(s.pos,(A.duration||9999)-2)}catch(e){}})}}
/* ---------- convivencia con vídeos con sonido y con los juegos ---------- */
document.addEventListener("play",function(e){var v=e.target;if(v&&v.tagName==="VIDEO"&&!v.muted&&!A.paused)A.pause()},true);
/* con el juego abierto no puede sonar nada de la app por debajo (vídeos de modo, inicio, radio) */
document.addEventListener("play",function(e){var m=e.target;if(m&&m!==A&&(m.tagName==="VIDEO"||m.tagName==="AUDIO")&&document.getElementById("xlGame")){try{m.pause()}catch(x){}}},true);
A.addEventListener("play",function(){if(document.getElementById("xlGame"))A.pause()});
document.addEventListener("volumechange",function(e){var v=e.target;if(v&&v.tagName==="VIDEO"&&!v.muted&&!v.paused&&!A.paused)A.pause()},true);
if(typeof openGame==="function"){var _og=openGame;openGame=function(){wasOnBeforeGame=!A.paused;A.pause();var r=_og.apply(this,arguments);ui();return r};var gb=document.getElementById("gameBtn");if(gb)gb.onclick=openGame}
if(typeof closeGame==="function"){var _cg=closeGame;closeGame=function(){var r=_cg.apply(this,arguments);if(wasOnBeforeGame){wasOnBeforeGame=false;var p=A.play();if(p&&p.catch)p.catch(function(){})}ui();return r}}
/* al cambiar de modo (a pie / perro / bici) la lista pone primero lo que toca */
if(typeof setMode==="function"){var _sm=setMode;setMode=function(){var r=_sm.apply(this,arguments);if(LIST){var c=cur();Q=order();if(c)qi=Math.max(0,Q.indexOf(c))}ui();return r}}
if(typeof drawNav==="function"){var _dn=drawNav;drawNav=function(){var r=_dn.apply(this,arguments);ui();return r}}
if(typeof go==="function"){var _go25=go;go=function(){var r=_go25.apply(this,arguments);ui();return r}}
/* UN SOLO SONIDO A LA VEZ en toda la app: cuando algo empieza a sonar (radio, vídeo con sonido),
   todo lo demás que suene se para. Los vídeos sin sonido (fondos) no cuentan. */
function audible(m){return m&&!m.paused&&!m.muted&&m.volume>0}
function focusOn(src){var all=[].slice.call(document.querySelectorAll("video,audio"));if(all.indexOf(A)<0)all.push(A);
 all.forEach(function(m){if(m!==src&&audible(m)){try{if(m.tagName==="VIDEO"&&m.id!=="introVid"&&m.id!=="obrVid"){m.muted=true}else m.pause()}catch(e){}}})}
document.addEventListener("play",function(e){var m=e.target;if(audible(m))focusOn(m)},true);
document.addEventListener("volumechange",function(e){var m=e.target;if(audible(m))focusOn(m)},true);
A.addEventListener("play",function(){focusOn(A)});
window.xlRadio={open:openSheet,toggle:toggle,next:next,prev:prev,audio:A};
function boot(){load().then(function(){build();ui()}).catch(function(){ui()})}
/* si la conexión con el servidor llega después que la lista, se vuelve a cargar con las traducciones */
var clN=0,clI=setInterval(function(){if(CLOK||++clN>40){clearInterval(clI);return}if(cloudReady()&&LIST)load().then(function(){ui();var sh=document.getElementById("rdSheet");if(sh)fillSheet(sh)}).catch(function(){})},3000);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
setInterval(function(){var sh=document.getElementById("rdSheet");if(sh){sh.dataset.k=1}var keep=sh;if(keep)keep.id="rdSheetX";ui();if(keep)keep.id="rdSheet"},3000);
})();
