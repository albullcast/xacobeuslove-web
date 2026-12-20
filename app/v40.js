/* XACOBEUSLOVE · v40: MTX — Music Televisión Xacobeus.
   Reproductor de videoclips de Radio XACOBEUS. Botón «MTX» encima de la radio.
   Los vídeos salen de la tabla mtx_videos (solo los marcados como activos).
   Mientras no haya ninguno publicado, muestra «muy pronto». */
(function(){
var L=function(){try{return (window.S&&S.lang)||"es"}catch(e){return "es"}};
var TX={
 sub:{es:"Videoclips de Radio XACOBEUS",gl:"Videoclips de Radio XACOBEUS",en:"Radio XACOBEUS music videos",pt:"Videoclipes da Rádio XACOBEUS",fr:"Clips de Radio XACOBEUS",de:"Musikvideos von Radio XACOBEUS",it:"Videoclip di Radio XACOBEUS",ja:"Radio XACOBEUS のミュージックビデオ",ko:"Radio XACOBEUS 뮤직비디오",zh:"Radio XACOBEUS 音乐视频"},
 soon:{es:"Muy pronto, los videoclips de Radio XACOBEUS.",gl:"Moi pronto, os videoclips de Radio XACOBEUS.",en:"Radio XACOBEUS music videos are coming soon.",pt:"Muito em breve, os videoclipes da Rádio XACOBEUS.",fr:"Les clips de Radio XACOBEUS arrivent très bientôt.",de:"Die Musikvideos von Radio XACOBEUS kommen bald.",it:"Molto presto i videoclip di Radio XACOBEUS.",ja:"Radio XACOBEUS のミュージックビデオはまもなく公開。",ko:"Radio XACOBEUS 뮤직비디오가 곧 공개됩니다.",zh:"Radio XACOBEUS 音乐视频即将上线。"},
 err:{es:"No se pudo cargar. Revisa la conexión.",gl:"Non se puido cargar. Revisa a conexión.",en:"Couldn't load. Check your connection.",pt:"Não foi possível carregar. Verifica a ligação.",fr:"Chargement impossible. Vérifie ta connexion.",de:"Laden fehlgeschlagen. Prüfe die Verbindung.",it:"Impossibile caricare. Controlla la connessione.",ja:"読み込めませんでした。接続を確認してください。",ko:"불러오지 못했어요. 연결을 확인하세요.",zh:"无法加载，请检查网络连接。"},
 next:{es:"Siguiente",gl:"Seguinte",en:"Next",pt:"Seguinte",fr:"Suivant",de:"Weiter",it:"Successivo",ja:"次へ",ko:"다음",zh:"下一个"},
 lang:{es:"Idioma de los vídeos",gl:"Idioma dos vídeos",en:"Video language",pt:"Idioma dos vídeos",fr:"Langue des vidéos",de:"Sprache der Videos",it:"Lingua dei video",ja:"動画の言語",ko:"영상 언어",zh:"视频语言"},
 soon2:{es:"pronto",gl:"axiña",en:"soon",pt:"em breve",fr:"bientôt",de:"bald",it:"presto",ja:"近日公開",ko:"곧 공개",zh:"即将推出"},
 close:{es:"Cerrar",gl:"Pechar",en:"Close",pt:"Fechar",fr:"Fermer",de:"Schließen",it:"Chiudi",ja:"閉じる",ko:"닫기",zh:"关闭"}};
function t(k){var o=TX[k];return o[L()]||o.es}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
var css="#mtxFab{position:fixed;right:12px;bottom:calc(158px + env(safe-area-inset-bottom));z-index:30;width:52px;height:52px;border-radius:50%;border:0;background:#111;color:#F5B800;font:900 13px system-ui,sans-serif;letter-spacing:.5px;box-shadow:0 0 0 2px #F5B800,0 6px 16px rgba(0,0,0,.35);cursor:pointer}"+
"body.rdHide #mtxFab{display:none}@media(min-width:640px){#mtxFab{right:max(12px,calc(50vw - 300px))}}"+
"#mtxV{position:fixed;inset:0;z-index:2147482100;background:#05080d;color:#fff;display:flex;flex-direction:column;font-family:system-ui,sans-serif}"+
"#mtxV .hd{display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 14px 10px}"+
"#mtxV .lg{font:900 22px system-ui,sans-serif;color:#F5B800;letter-spacing:1px}#mtxV .tt{flex:1;min-width:0}#mtxV .tt b{display:block;font-size:14px}#mtxV .tt span{font-size:12px;opacity:.7}"+
"#mtxV .x{border:0;background:#1b2433;color:#fff;width:40px;height:40px;border-radius:50%;font-size:20px;cursor:pointer}"+
"#mtxV .pl{background:#000;width:100%;aspect-ratio:16/9;max-height:56vh}#mtxV video{width:100%;height:100%;display:block;background:#000;transition:opacity .18s ease}#mtxV video.fd{opacity:0}#mtxV .pl{position:relative}#mtxV .pv{border:0;background:#1b2433;color:#fff;border-radius:18px;padding:8px 12px;cursor:pointer}"+
"#mtxV .now{padding:10px 14px;display:flex;align-items:center;gap:10px}#mtxV .now b{flex:1;font-size:16px}#mtxV .nx{border:0;background:#F5B800;color:#111;font-weight:800;border-radius:18px;padding:8px 14px;cursor:pointer}"+
"#mtxV .ls{flex:1;overflow:auto;padding:0 10px calc(16px + env(safe-area-inset-bottom))}"+
"#mtxV .it{display:flex;gap:10px;align-items:center;padding:8px;border-radius:12px;cursor:pointer}#mtxV .it.on{background:#14304f}"+
"#mtxV .it img,#mtxV .it .ph{width:112px;aspect-ratio:16/9;object-fit:cover;border-radius:8px;background:#1b2433;flex:none;display:flex;align-items:center;justify-content:center;font-size:22px}"+
"#mtxV .it b{display:block;font-size:14px}#mtxV .it span{font-size:12px;opacity:.7}#mtxV .rl{display:flex;flex-wrap:wrap;gap:6px;padding:4px 14px 8px}#mtxV .rl button{border:0;border-radius:18px;padding:7px 11px;font:700 12px system-ui,sans-serif;background:rgba(255,255,255,.1);color:#fff;cursor:pointer}#mtxV .rl button.on{background:#F5B800;color:#10202e}#mtxV .rl button.off{opacity:.45;cursor:default}#mtxV .rl i{font-style:normal;font-size:10px;opacity:.8;margin-left:4px}#mtxV .gh{font:800 11px system-ui,sans-serif;letter-spacing:1px;text-transform:uppercase;color:#F5B800;padding:6px 14px 0}#mtxV .em{padding:40px 20px;text-align:center;opacity:.85;font-size:15px}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var LIST=null,idx=0;
var RL=[["orig","🎤 Original"],["es","Español"],["en","English"],["gl","Galego"],["pt","Português"],["fr","Français"],["de","Deutsch"],["it","Italiano"],["ja","日本語"],["ko","한국어"],["zh","中文"]];
function getLang(){try{return localStorage.getItem("xl_mtx_lang")||"orig"}catch(e){return "orig"}}
function setLang(l){try{localStorage.setItem("xl_mtx_lang",l)}catch(e){}}
var AV={};
async function load(){if(LIST)return LIST;
 var url=SUPA_URL+"/rest/v1/mtx_videos?select=id,title,artist,video_url,poster_url,lang,ord,song_key,created_at&active=eq.true&order=ord.asc,created_at.asc";
 var r=await fetch(url,{headers:{apikey:SUPA_KEY,Authorization:"Bearer "+SUPA_KEY}});
 if(r.status===404||r.status===400){LIST=[];return LIST}
 if(!r.ok)throw new Error("mtx "+r.status);
 var a=await r.json(),by={},out=[];AV={};
 a.forEach(function(v){var k=v.song_key||v.title,l=v.lang||"orig";AV[l]=1;
  if(!by[k]){by[k]={key:k,title:v.title,artist:v.artist,poster_url:v.poster_url,ord:v.ord||0,v:{}};out.push(by[k])}
  var g=by[k];if(!g.v[l])g.v[l]=v.video_url;if(l==="orig"){g.title=v.title;if(v.poster_url)g.poster_url=v.poster_url}else if(!g.poster_url&&v.poster_url)g.poster_url=v.poster_url});
 out.sort(function(x,y){return x.ord-y.ord});LIST=out;return LIST}
function urlOf(it){var l=getLang();return it.v[l]||it.v.orig||it.v[Object.keys(it.v)[0]]}
function chips(){var cl=getLang();if(cl!=="orig"&&!AV[cl])cl="orig";
 return'<div class="gh">🌍 '+esc(t("lang"))+'</div><div class="rl">'+RL.map(function(x){var ok=!!AV[x[0]]||x[0]==="orig";return'<button type="button" data-l="'+x[0]+'" class="'+(x[0]===cl?"on":"")+(ok?"":" off")+'"'+(ok?"":" disabled")+'>'+esc(x[1])+(ok?"":' <i>'+esc(t("soon2"))+'</i>')+'</button>'}).join("")+'</div>'}
var radioWasOn=false;function pauseRadio(){try{if(window.xlRadio&&xlRadio.audio&&!xlRadio.audio.paused){radioWasOn=true;xlRadio.audio.pause()}}catch(e){}}function resumeRadio(){try{if(radioWasOn&&window.xlRadio&&xlRadio.audio&&xlRadio.audio.paused){var pr=xlRadio.audio.play();if(pr&&pr.catch)pr.catch(function(){})}}catch(e){}radioWasOn=false}
var warm=null;
function preloadNext(){try{if(!LIST||LIST.length<2)return;var n={video_url:urlOf(LIST[(idx+1)%LIST.length])};if(!warm){warm=document.createElement("video");warm.preload="auto";warm.muted=true;warm.setAttribute("playsinline","");warm.style.display="none";document.body.appendChild(warm)}if(warm.getAttribute("src")!==n.video_url){warm.src=n.video_url;warm.load()}}catch(e){}}
function meta(it){try{if("mediaSession" in navigator){navigator.mediaSession.metadata=new MediaMetadata({title:it.title,artist:it.artist||"Radio XACOBEUS",album:"MTX · Music Televisión Xacobeus",artwork:it.poster_url?[{src:it.poster_url,sizes:"512x512"}]:[{src:"icon-192.png",sizes:"192x192",type:"image/png"}]});
 navigator.mediaSession.setActionHandler("nexttrack",function(){play(idx+1)});navigator.mediaSession.setActionHandler("previoustrack",function(){play(idx-1)})}}catch(e){}}
var errRun=0,swapT=null,keepT=0;
function play(i,first){var v=document.getElementById("mtxVid");if(!v||!LIST||!LIST.length)return;idx=(i+LIST.length)%LIST.length;var it=LIST[idx];
 var go=function(){v.poster=it.poster_url||"";v.src=urlOf(it);if(keepT){var kt=keepT;keepT=0;v.addEventListener("loadedmetadata",function once(){v.removeEventListener("loadedmetadata",once);try{v.currentTime=Math.min(kt,(v.duration||kt)-0.5)}catch(e){}})}pauseRadio();var p=v.play();if(p&&p.catch)p.catch(function(){});v.classList.remove("fd");preloadNext();meta(it)};
 clearTimeout(swapT);if(first){go()}else{v.classList.add("fd");try{v.volume=1}catch(e){}swapT=setTimeout(go,180)}
 var nb=document.querySelector("#mtxV .now b");if(nb)nb.textContent=it.title;
 document.querySelectorAll("#mtxV .it").forEach(function(e,k){e.classList.toggle("on",k===idx);if(k===idx&&e.scrollIntoView)try{e.scrollIntoView({block:"nearest",behavior:"smooth"})}catch(x){}})}
function close(fromPop){var o=document.getElementById("mtxV");if(!o)return;setTimeout(resumeRadio,0);try{var v=document.getElementById("mtxVid");v.pause();v.removeAttribute("src");v.load()}catch(e){}o.remove();try{if(warm){warm.removeAttribute("src");warm.load();warm.remove();warm=null}if("mediaSession" in navigator){navigator.mediaSession.setActionHandler("nexttrack",null);navigator.mediaSession.setActionHandler("previoustrack",null)}}catch(e){}
 if(fromPop!==true&&history.state&&history.state.mtx){try{history.back()}catch(e){}}}
window.addEventListener("popstate",function(){if(document.getElementById("mtxV"))close(true)});
function open(){if(document.getElementById("mtxV"))return;var o=document.createElement("div");o.id="mtxV";
 o.innerHTML='<div class="hd"><div class="lg">MTX</div><div class="tt"><b>Music Televisión Xacobeus</b><span>'+esc(t("sub"))+'</span></div><button class="x" aria-label="'+esc(t("close"))+'">✕</button></div><div class="ls"><div class="em">…</div></div>';
 document.body.appendChild(o);try{history.pushState({mtx:1},"")}catch(e){}
 o.querySelector(".x").onclick=function(){close()};
 load().then(function(a){var ls=o.querySelector(".ls");
  if(!a.length){ls.innerHTML='<div class="em">📺<br><br>'+esc(t("soon"))+'</div>';return}
  ls.insertAdjacentHTML("beforebegin",'<div class="pl"><video id="mtxVid" controls playsinline webkit-playsinline preload="metadata"></video></div><div class="now"><button class="pv" aria-label="prev">⏮</button><b></b><button class="nx">'+esc(t("next"))+' ⏭</button></div><div class="lg2">'+chips()+'</div>');
  var wire=function(){o.querySelectorAll(".lg2 .rl button").forEach(function(b){b.onclick=function(){if(b.disabled||b.dataset.l===getLang())return;setLang(b.dataset.l);var vv=document.getElementById("mtxVid");keepT=vv&&!vv.paused?vv.currentTime:0;o.querySelector(".lg2").innerHTML=chips();wire();play(idx)}})};wire();
  ls.innerHTML=a.map(function(it,k){return'<div class="it" data-k="'+k+'">'+(it.poster_url?'<img loading="lazy" src="'+esc(it.poster_url)+'" alt="">':'<div class="ph">🎬</div>')+'<div><b>'+esc(it.title)+'</b><span>'+esc(it.artist||"Radio XACOBEUS")+'</span></div></div>'}).join("");
  ls.querySelectorAll(".it").forEach(function(e){e.onclick=function(){play(+e.dataset.k)}});
  o.querySelector(".nx").onclick=function(){play(idx+1)};o.querySelector(".pv").onclick=function(){play(idx-1)};
  var v=document.getElementById("mtxVid");v.addEventListener("ended",function(){play(idx+1)});v.addEventListener("play",function(){pauseRadio();errRun=0});
  v.addEventListener("error",function(){if(!v.getAttribute("src"))return;errRun++;if(errRun<LIST.length)setTimeout(function(){play(idx+1)},800)});
  var sx=null;var pl=o.querySelector(".pl");pl.addEventListener("touchstart",function(e){sx=e.touches[0].clientX},{passive:true});
  pl.addEventListener("touchend",function(e){if(sx==null)return;var dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>70)play(idx+(dx<0?1:-1))},{passive:true});
  play(0,true)}).catch(function(){o.querySelector(".ls").innerHTML='<div class="em">'+esc(t("err"))+'</div>'})}
window.xlMTX={open:open,close:close};
function fab(){if(document.getElementById("mtxFab")||!document.body)return;var b=document.createElement("button");b.id="mtxFab";b.type="button";b.textContent="MTX";b.title="MTX · Music Televisión Xacobeus";b.setAttribute("aria-label",b.title);b.onclick=open;document.body.appendChild(b)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fab);else fab();
})();
