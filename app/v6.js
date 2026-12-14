/* XACOBEUSLOVE · v6.0 · leído y escribiendo, filtros, «les gustas», verificación con selfie,
   chat de grupo, fotos difuminadas, «¿seguro?», mascotas talladas, notificaciones e iPhone */
(function(){var LG=["es","en","pt","fr","de","it","ja","ko","zh","gl"];for(var k in V6T)LG.forEach(function(l,i){if(L[l])L[l][k]=V6T[k][i]})})();
var IOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
var STANDALONE=(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true;

/* ---------- retratos ilustrados para los perfiles de ejemplo ---------- */
function hsh(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h)}
function portrait(p,v){var h=hsh(p.id+p.n),pick=function(a,o){return a[(h>>(o||0))%a.length]};
 var skin=pick(["#F1C7A5","#E0AC83","#C68A5E","#9C6440","#F5D3B8","#7A4A2C"]),hair=pick(["#2B1B12","#5A3A22","#8A5A2B","#C99A5B","#1A1A1A","#6E4A3A"],3),
 shirt=pick(["#1F74B8","#2E9E5B","#C0392B","#E0A526","#6C4BA3","#0F4C81","#D35400"],5),sky=v?["#F7C77E","#E98A54"]:pick([["#8EC9EE","#DDF1FB"],["#F9D9A0","#FCEFD8"],["#9FC6E8","#F4E3C3"]],2),f=p.g==="f";
 var s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"><defs><linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+sky[0]+'"/><stop offset="1" stop-color="'+sky[1]+'"/></linearGradient>'+
  '<radialGradient id="sk" cx=".45" cy=".35" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></radialGradient></defs><rect width="300" height="400" fill="url(#k)"/>';
 if(v){ /* escena: catedral al atardecer y peregrino de espaldas */
  s+='<circle cx="220" cy="120" r="46" fill="#FFE3A3" opacity=".9"/><path d="M0 300Q80 250 150 285T300 270V400H0z" fill="#B97A45"/><path d="M0 330Q100 300 180 325T300 315V400H0z" fill="#8E5A30"/>'+
  '<g fill="#5B3A22"><rect x="96" y="170" width="18" height="95"/><path d="M96 170l9-26 9 26z"/><rect x="146" y="170" width="18" height="95"/><path d="M146 170l9-26 9 26z"/><rect x="108" y="205" width="44" height="60"/><path d="M108 205l22-20 22 20z"/></g>'+
  '<path d="M0 360h300v40H0z" fill="#E2C48E"/><path d="M40 395l60-35M150 395l-10-35" stroke="#C7A56B" stroke-width="3"/>'+
  '<g transform="translate(195 268)"><ellipse cx="0" cy="96" rx="22" ry="5" fill="#000" opacity=".2"/><rect x="-11" y="40" width="9" height="54" rx="4" fill="#3D2E22"/><rect x="2" y="40" width="9" height="54" rx="4" fill="#3D2E22"/>'+
  '<rect x="-16" y="0" width="32" height="48" rx="12" fill="'+shirt+'"/><rect x="-14" y="-2" width="28" height="36" rx="8" fill="#7A5230"/><path d="M-6 6q6 8 12 0" stroke="#F4E7C8" stroke-width="3" fill="none"/>'+
  '<circle cx="0" cy="-12" r="12" fill="'+hair+'"/><path d="M22 -30v126" stroke="#6B4423" stroke-width="4" stroke-linecap="round"/></g>';
 }else{
  s+='<path d="M0 270Q70 230 150 255T300 240V400H0z" fill="#7FB069"/><path d="M0 300Q90 275 170 295T300 290V400H0z" fill="#5E9150"/>'+
  '<g transform="translate(232 214)"><rect x="-13" y="0" width="26" height="70" rx="3" fill="#CFC6B4"/><path d="M-9 26h18l-6-7m6 7-6 7" stroke="#F2C230" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>';
  if(f)s+='<path d="M92 150q-8 120 20 160h76q28-40 20-160z" fill="'+hair+'"/>';
  s+='<path d="M60 400q0-95 90-100t90 100z" fill="'+shirt+'"/><path d="M118 300q32 40 64 0" fill="none" stroke="#7A5230" stroke-width="10"/><path d="M90 330l-6 70M210 330l6 70" stroke="#7A5230" stroke-width="12"/>'+
  '<rect x="134" y="250" width="32" height="50" rx="14" fill="'+skin+'"/><ellipse cx="150" cy="190" rx="54" ry="64" fill="'+skin+'"/><ellipse cx="150" cy="190" rx="54" ry="64" fill="url(#sk)"/>'+
  '<ellipse cx="96" cy="196" rx="9" ry="14" fill="'+skin+'"/><ellipse cx="204" cy="196" rx="9" ry="14" fill="'+skin+'"/>'+
  '<ellipse cx="130" cy="192" rx="6" ry="7" fill="#2B1B12"/><ellipse cx="170" cy="192" rx="6" ry="7" fill="#2B1B12"/><circle cx="132" cy="189" r="2" fill="#fff"/><circle cx="172" cy="189" r="2" fill="#fff"/>'+
  '<path d="M120 176q10-7 20 0M160 176q10-7 20 0" stroke="'+hair+'" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M150 198q-5 14 2 16" stroke="#000" stroke-opacity=".2" stroke-width="3" fill="none"/>'+
  '<path d="M132 226q18 16 36 0" stroke="#8E3B2E" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="118" cy="214" rx="10" ry="6" fill="#E57373" opacity=".25"/><ellipse cx="182" cy="214" rx="10" ry="6" fill="#E57373" opacity=".25"/>';
  s+=f?'<path d="M94 182q-2-70 56-72t58 72q-18-38-58-40-38 2-56 40z" fill="'+hair+'"/>':(h%3?'<path d="M96 176q0-62 54-62t54 62q-10-28-54-30-44 2-54 30z" fill="'+hair+'"/>':'<path d="M92 170q8-58 58-58t58 58l-10 4q-12-34-48-34t-48 34z" fill="#C9A24B"/><path d="M80 168q70-26 140 0q-70-8-140 0z" fill="#A9822F"/>')+
  ((!f&&h%4===1)?'<path d="M110 214q40 70 80 0q-10 34-40 36-30-2-40-36z" fill="'+hair+'" opacity=".9"/>':'');
 }
 s+='</svg>';return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s)}
PEOPLE.forEach(function(p,i){if(!p.ph||!p.ph.length)p.ph=[portrait(p,0),portrait(p,1)];if(p.ver==null)p.ver=i%3!==2});

/* ---------- verificado: sello junto al nombre ---------- */
var _shell=shell;shell=function(p,big){return(p&&p.ver?'<span class="vb" title="'+esc(t("ver_ok"))+'">✓</span> ':'')+_shell(p,big)};
var _mapProfile6=mapProfile;mapProfile=function(r){var p=_mapProfile6(r);p.ver=!!r.verified;return p};
var PCOLS4=PCOLS3+",verified";PCOLS=PCOLS4;
loadPeople=async function(){var opts=[PCOLS4,PCOLS3,PCOLS2,PCOLS0],q=null;
 for(var i=0;i<opts.length;i++){if(opts.indexOf(PCOLS)>i)continue;q=await sb.from("profiles").select(opts[i]).neq("id",ME_ID).order("last_seen",{ascending:false}).limit(100);if(!q.error){PCOLS=opts[i];break}}
 if(!q||q.error)throw (q&&q.error)||new Error("profiles");
 var sw=await sb.from("swipes").select("to_id,mode").eq("from_id",ME_ID);(sw.data||[]).forEach(function(x){S.seen[x.mode+x.to_id]=1});
 var bl=await sb.from("blocks").select("blocked_id").eq("blocker_id",ME_ID);(bl.data||[]).forEach(function(x){S.blocked[x.blocked_id]=1});
 R.people=(q.data||[]).map(mapProfile);loadLikes();loadVerif()};
var _rowToMe6=rowToMe;rowToMe=function(r,o){var m=_rowToMe6(r,o);m.verified=!!r.verified;return m};

/* ---------- filtros ---------- */
function flt(){return S.flt||{a0:18,a1:99,lang:"",near:0,ver:0,ph:0}}
function fltCount(){var f=flt(),n=0;if(f.a0>18||f.a1<99)n++;if(f.lang)n++;if(f.near)n++;if(f.ver)n++;if(f.ph)n++;return n}
function passFlt(p){var f=flt();if(p.age&&(p.age<f.a0||p.age>f.a1))return false;
 if(f.lang&&String(p.langs||"").toUpperCase().indexOf(f.lang)<0)return false;
 if(f.near&&(camIdx(p.cam||S.me.camino)!==camIdx(S.me.camino)||Math.abs((p.st||1)-S.me.stage)>1))return false;
 if(f.ver&&!p.ver)return false;if(f.ph&&!photosOf(p).length)return false;return true}
var _deck=deck;deck=function(){return _deck().filter(passFlt)};
function openFilters(){var f=flt(),ages=[];for(var a=18;a<=99;a++)ages.push(a);
 var opt=function(v){return ages.map(function(a){return'<option'+(a===v?" selected":"")+'>'+a+'</option>'}).join("")};
 var langs=["ES","EN","PT","FR","DE","IT","GL","JA","KO","ZH"];
 modal('<h2>⚙️ '+t("flt_t")+'</h2><label>'+t("flt_age")+'</label><div class="row"><select id="fa0" class="grow">'+opt(f.a0)+'</select><span style="padding:0 8px">—</span><select id="fa1" class="grow">'+opt(f.a1)+'</select></div>'+
  '<label>'+t("flt_lang")+'</label><select id="fl"><option value="">'+t("flt_any")+'</option>'+langs.map(function(l){return'<option'+(f.lang===l?" selected":"")+'>'+l+'</option>'}).join("")+'</select>'+
  '<label class="check"><input type="checkbox" id="fn"'+(f.near?" checked":"")+'> <span>'+t("flt_near")+'</span></label><label class="check"><input type="checkbox" id="fv"'+(f.ver?" checked":"")+'> <span>'+t("flt_ver")+'</span></label><label class="check"><input type="checkbox" id="fp"'+(f.ph?" checked":"")+'> <span>'+t("flt_ph")+'</span></label>'+
  '<br><button class="btn g full" id="fOk">'+t("flt_apply")+'</button><br><br><button class="btn o full" id="fRs">'+t("flt_reset")+'</button>');
 $("fOk").onclick=function(){var a0=+$("fa0").value,a1=+$("fa1").value;if(a0>a1){var x=a0;a0=a1;a1=x}S.flt={a0:a0,a1:a1,lang:$("fl").value,near:$("fn").checked?1:0,ver:$("fv").checked?1:0,ph:$("fp").checked?1:0};save();closeModal();buzz(8);go(S.tab)};
 $("fRs").onclick=function(){delete S.flt;save();closeModal();go(S.tab)}}

/* ---------- les gustas ---------- */
R.likes=null;
async function loadLikes(){if(!cloud())return;var q=null;try{q=await sb.rpc("likes_me")}catch(e){}if(!q||q.error){R.likes=[];return}
 R.likes=(q.data||[]).map(function(r){var x=r&&r.likes_me?r.likes_me:r,p=mapProfile(x);if(!person(p.id))R.people.push(p);return{id:p.id,mode:x.mode,sup:x.action==="super"}})}
function likesFor(mode){var L0=cloud()?(R.likes||[]):(S.likedBy||[]);
 return L0.filter(function(l){var p=person(l.id);return p&&l.mode===mode&&!S.seen[mode+l.id]&&!S.blocked[l.id]&&!S.chats[l.id]&&(mode!=="date"||seekOk(p))})}
function demoLikes(){if(S.likedBy)return;S.likedBy=[];PEOPLE.forEach(function(p,i){if(i%3===0)p.modes.forEach(function(m){S.likedBy.push({id:p.id,mode:m,sup:i===3})})});save()}
function openLikes(mode){var Lk=likesFor(mode);
 var h='<h2>💚 '+t("lk_t")+'</h2><p class="sub">'+t("lk_s")+'</p>';
 Lk.forEach(function(l){var p=person(l.id),u=photosOf(p)[0];h+='<div class="card row lkrow"><div class="av lkav" data-op="'+esc(p.id)+'" style="'+(u?avBg(u):'background:'+col(p.id))+'">'+esc(p.n.charAt(0))+'</div><div class="grow"><b>'+esc(p.n)+(p.age?', '+p.age:'')+'</b>'+(l.sup?' ⭐':'')+'<br>'+shell(p)+'</div><button class="btn s o" data-ln="'+esc(p.id)+'">✖️</button><button class="btn s g" data-ly="'+esc(p.id)+'">💚</button></div>'});
 h+='<button class="btn o full" id="lkX">'+t("close")+'</button>';modal(h);$("lkX").onclick=closeModal;
 document.querySelectorAll("[data-op]").forEach(function(b){b.onclick=function(){closeModal();openProfile(b.dataset.op)}});
 document.querySelectorAll("[data-ln]").forEach(function(b){b.onclick=function(){var id=b.dataset.ln;S.seen[mode+id]=1;save();if(person(id).remote&&cloud()){var m0=S.mode;S.mode=mode;swipeRemote(id,-1);S.mode=m0}b.closest(".card").remove();if(!likesFor(mode).length){closeModal();go(S.tab)}}});
 document.querySelectorAll("[data-ly]").forEach(function(b){b.onclick=async function(){var id=b.dataset.ly,p=person(id);S.seen[mode+id]=1;save();var m0=S.mode;S.mode=mode;closeModal();
  if(p.remote&&cloud()){var ok=await swipeRemote(id,1);if(!ok){S.mode=m0;toast(t("err_net"));return}}
  else if(!S.chats[id])S.chats[id]={msgs:[],unread:true,mode:mode};
  matchWith(id)}})}

/* barra de filtros y «les gustas» encima de las tarjetas */
var _vComp6=vComp;vComp=function(){_vComp6.apply(this,arguments);if(!cloud())demoLikes();
 var st=$("stack"),emp=null;if(!st){var c=document.querySelectorAll("#view .card.empty");emp=c.length?c[c.length-1]:null}
 var anchor=st||emp,dt=S.tab==="date";if(!anchor||(dt?(S.dSub||"disc")!=="disc":(S.cSub||"people")!=="people"))return;
 var n=fltCount(),lk=likesFor(S.mode).length;
 var bar='<div class="ftb">'+(lk?'<button class="lkb" id="lkB">'+mascotSVG(2,26)+' '+esc(t("lk_banner").replace("{n}",lk))+'</button>':'<span></span>')+'<button class="chip'+(n?" on":"")+'" id="fltB">⚙️ '+t("flt_btn")+(n?' · '+n:'')+'</button></div>';
 anchor.insertAdjacentHTML("beforebegin",bar);
 if(!st&&n)anchor.insertAdjacentHTML("beforebegin",'<p class="sub" style="text-align:center">'+t("flt_none")+'</p>');
 $("fltB").onclick=openFilters;if($("lkB"))$("lkB").onclick=function(){openLikes(S.mode)}};

/* ---------- mascotas talladas en madera ---------- */
(function(){var d=document.createElement("div");d.style.cssText="position:absolute;width:0;height:0;overflow:hidden";
 d.innerHTML='<svg width="0" height="0"><defs><filter id="carve" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".9 .06" numOctaves="3" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .22  0 0 0 0 .12  0 0 0 0 .04  0 0 0 .55 0" result="g"/><feComposite in="g" in2="SourceAlpha" operator="in" result="gr"/>'+
 '<feGaussianBlur in="SourceAlpha" stdDeviation="1.1" result="b"/><feSpecularLighting in="b" surfaceScale="3.2" specularConstant=".55" specularExponent="18" lighting-color="#FFE9C2" result="s"><feDistantLight azimuth="225" elevation="48"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="sp"/>'+
 '<feOffset in="SourceAlpha" dx=".7" dy="1.1" result="o"/><feGaussianBlur in="o" stdDeviation=".6" result="ob"/><feFlood flood-color="#2A1608" flood-opacity=".55"/><feComposite in2="ob" operator="in" result="sh"/>'+
 '<feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/><feMergeNode in="gr"/><feMergeNode in="sp"/></feMerge></filter></defs></svg>';
 (document.body||document.documentElement).appendChild(d)})();
var _mascotSVG=mascotSVG;mascotSVG=function(i,z,dim){var s=_mascotSVG(i,z,dim);if(dim)return s;var k=s.indexOf(">")+1;return s.slice(0,k)+'<g filter="url(#carve)">'+s.slice(k,s.lastIndexOf("</svg>"))+'</g></svg>'};

/* ---------- chat: leído, escribiendo, fotos y «¿seguro?» ---------- */
var BADW=/\b(puta|put[oa]s|zorra|guarra|gilipollas|cabr[oó]n|maric[oó]n|polla|co[ñn]o|follar|chupa|tetas|bitch|slut|whore|fuck|dick|cock|pussy|nudes?|caralho|foda|vadia|salope|pute|connard|encul|schlampe|fotze|ficken|hure|troia|puttana|cazzo|figa|zoccola)\b/i;
function aysOk(v){return new Promise(function(res){if(!BADW.test(v)){res(true);return}
 modal('<div style="text-align:center"><div style="font-size:46px">🤚</div><h2>'+t("ays_t")+'</h2><p class="sub">'+t("ays_s")+'</p><button class="btn g full" id="aE">'+t("ays_edit")+'</button><br><br><button class="btn o full" id="aS">'+t("ays_send")+'</button></div>');
 $("aE").onclick=function(){closeModal();res(false)};$("aS").onclick=function(){closeModal();res(true)}})}
var _sendMsg=sendMsg;sendMsg=async function(){var v=$("msgIn").value.trim();if(!v||!curConv)return;if(!(await aysOk(v)))return;var c=S.chats[curConv],id=curConv;
 _sendMsg();if(!(c.mid&&cloud())){setTimeout(function(){if(S.tab==="conv"&&curConv===id)showTyping(1)},450);setTimeout(function(){c.msgs.forEach(function(m){if(m.me)m.rd=1});save();if(S.tab==="conv"&&curConv===id)drawMsgs()},1350)}};
if($("msgSend"))$("msgSend").onclick=function(){sendMsg()};
function showTyping(on){var b=$("tyb");if(on&&!b&&$("msgs")){$("msgs").insertAdjacentHTML("beforeend",'<div class="m them typing" id="tyb"><i></i><i></i><i></i></div>');window.scrollTo(0,document.body.scrollHeight)}else if(!on&&b)b.remove();
 var s=$("tySt");if(s)s.textContent=on?t("typing"):""}
var _drawMsgs=drawMsgs;drawMsgs=function(){_drawMsgs.apply(this,arguments);var c=S.chats[curConv];if(!c||!$("msgs"))return;
 $("msgs").querySelectorAll(".m").forEach(function(el){var m=c.msgs[+el.dataset.i];if(!m||m.del)return;
  if(m.img){var tm=el.querySelector(".tm"),tmh=tm?tm.outerHTML:"";
   if(m.me||m.shown){el.innerHTML='<img class="cimg" alt="📷" src="'+esc(m.src||"")+'" data-ci="'+el.dataset.i+'">'+tmh;var im0=el.querySelector("img");
    im0.onerror=function(){if(im0.dataset.retry)return;im0.dataset.retry=1;imgSrc(m,true).then(function(u){if(u)im0.src=u})};
    imgSrc(m).then(function(u){if(u&&u!==im0.getAttribute("src"))im0.src=u})}
   else el.innerHTML='<button class="blurimg" data-bi="'+el.dataset.i+'"><span>'+t("img_tap")+'</span></button>'+tmh}
  if(m.me){var tk=document.createElement("span");tk.className="tk"+(m.rd?" rd":"");tk.textContent=m.rd?"✓✓":(m.id||!c.mid?"✓":"🕓");var tm2=el.querySelector(".tm");(tm2||el).appendChild(tk)}});
 $("msgs").querySelectorAll("[data-bi]").forEach(function(b){b.onclick=function(e){e.stopPropagation();var m=c.msgs[+b.dataset.bi];m.shown=1;drawMsgs()}});
 $("msgs").querySelectorAll("[data-ci]").forEach(function(im){im.onclick=function(e){e.stopPropagation();if(im.src)modal('<img src="'+esc(im.src)+'" alt="" style="width:100%;border-radius:14px"><br><br><button class="btn o full" id="ciX">'+t("close")+'</button>'),$("ciX").onclick=closeModal}})};
async function imgSrc(m,force){if(m.src&&!force&&(m.src.indexOf("data:")===0||!m.img||m.img==="local"||(m.srcExp||0)>Date.now()+60000))return m.src;if(!cloud()||!m.img||m.img==="local")return m.src||"";
 var r=await sb.storage.from("chat").createSignedUrl(m.img,604800);if(r.data&&r.data.signedUrl){m.src=r.data.signedUrl;m.srcExp=Date.now()+604800000;save();return m.src}return m.src&&m.src.indexOf("data:")===0?m.src:""}
function sendImage(){var id=curConv,c=S.chats[id];if(!c)return;
 pickFiles(false,async function(f){if(!confirm(t("img_q")))return;toast(t("ph_up"));
  try{var cv=await shrink(f[0],1280),mm={me:1,t:"📷",img:"local",src:cv.toDataURL("image/jpeg",.8),at:Date.now()};
   if(c.mid&&cloud()){var b=await toBlob(cv,.82),path=c.mid+"/"+ME_ID+"/"+Date.now()+".jpg",up=await sb.storage.from("chat").upload(path,b,{contentType:"image/jpeg"});if(up.error)throw up.error;
    mm.img=path;c.msgs.push(mm);save();drawMsgs();var r=await sb.from("messages").insert({match_id:c.mid,sender_id:ME_ID,body:"📷",image:path}).select("id").single();
    if(r.error){var ix=c.msgs.indexOf(mm);if(ix>-1)c.msgs.splice(ix,1);save();drawMsgs();try{sb.storage.from("chat").remove([path])}catch(e){}throw r.error}mm.id=r.data.id;save();drawMsgs()}
   else{c.msgs.push(mm);save();drawMsgs()}}catch(e){console.warn(e);toast(t("ph_err")+(e&&e.message?" ("+e.message+")":""))}})}
/* no guardar en el móvil las fotos que ya están en la nube (llenaban la memoria y dejaba de guardarse el chat) */
var SAVE_T=null;function saveNow(){clearTimeout(SAVE_T);SAVE_T=null;_saveRaw()}
save=function(){if(SAVE_T)return;SAVE_T=setTimeout(saveNow,350)};
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden"&&SAVE_T)saveNow()});window.addEventListener("pagehide",function(){if(SAVE_T)saveNow()});
function _saveRaw(){function rp(k,v){if(k==="src"&&typeof v==="string"&&this&&this.img&&this.img!=="local")return(v.indexOf("data:")===0)?undefined:v;return v}
 try{localStorage.setItem(KEY,JSON.stringify(S,rp))}catch(e){try{localStorage.setItem(KEY,JSON.stringify(S,function(k,v){return k==="src"&&typeof v==="string"&&v.indexOf("data:")===0?undefined:v}))}catch(e2){console.warn(e2)}}}
/* cabecera del chat: estado «escribiendo», botón de foto, leído */
var TYCH=null,TYT=0,TYH=null;
var _vConv6=vConv;vConv=function(id){_vConv6(id);var c=S.chats[id];
 var b=document.querySelector("#view .row .grow");if(b&&!$("tySt"))b.insertAdjacentHTML("beforeend",'<div id="tySt" class="tyst"></div>');
 if(!$("msgImg")){var bt=document.createElement("button");bt.id="msgImg";bt.className="btn s o";bt.type="button";bt.textContent="📷";bt.setAttribute("aria-label","Foto");$("msgIn").parentNode.insertBefore(bt,$("msgIn"))}
 $("msgImg").onclick=sendImage;var dm=document.querySelector("#view .demo");if(dm&&!dm.dataset.v6){dm.dataset.v6=1;dm.insertAdjacentHTML("beforeend","<br>"+t("img_info"))}
 if(TYCH){try{sb.removeChannel(TYCH)}catch(e){}TYCH=null}
 if(c&&c.mid&&cloud()){markRead(c);try{TYCH=sb.channel("ty-"+c.mid).on("broadcast",{event:"t"},function(p){if(!p.payload||p.payload.u===ME_ID||curConv!==id)return;showTyping(1);clearTimeout(TYH);TYH=setTimeout(function(){showTyping(0)},3500)}).subscribe()}catch(e){}}
 $("msgIn").oninput=function(){if(!TYCH||Date.now()-TYT<2500)return;TYT=Date.now();try{TYCH.send({type:"broadcast",event:"t",payload:{u:ME_ID}})}catch(e){}}};
var _go6=go;go=function(tab,arg){if(tab!=="conv"){if(TYCH){try{sb.removeChannel(TYCH)}catch(e){}TYCH=null}var mi=$("msgImg");if(mi)mi.remove()}return _go6.apply(this,arguments)};
function markRead(c){if(!c||!c.mid||!cloud())return;if(!c.msgs.some(function(m){return!m.me&&!m.rd}))return;c.msgs.forEach(function(m){if(!m.me)m.rd=1});save();try{Promise.resolve(sb.rpc("mark_read",{p_match:c.mid})).catch(function(){})}catch(e){}}
loadMsgs=async function(oid){var c=S.chats[oid];if(!c||!c.mid||!cloud())return;
 var cols=["id,sender_id,body,created_at,deleted,read_at,image,img_kind,viewed_at","id,sender_id,body,created_at,deleted,read_at,image","id,sender_id,body,created_at,deleted","id,sender_id,body,created_at"],q;
 for(var i=0;i<cols.length;i++){q=await sb.from("messages").select(cols[i]).eq("match_id",c.mid).order("created_at",{ascending:false}).limit(300);if(!q.error)break}if(q.error)return;q.data=(q.data||[]).reverse();
 var old={};c.msgs.forEach(function(m){if(m.id)old[m.id]=m});
 c.msgs=(q.data||[]).map(function(m){var o=old[m.id]||{};return{id:m.id,me:m.sender_id===ME_ID?1:0,t:m.deleted?"":m.body,del:m.deleted?1:0,at:m.created_at,tr:o.tr||null,rd:m.read_at?1:0,img:m.image||null,ik:m.img_kind||o.ik||"normal",seen:m.viewed_at?1:0,opened:o.opened||(m.viewed_at&&m.sender_id!==ME_ID?1:0),src:(o.src&&((o.srcExp||0)>Date.now()+60000||String(o.src).indexOf("data:")===0))?o.src:null,srcExp:o.srcExp||0,shown:o.shown||0}});save();
 if(S.tab==="conv"&&curConv===oid)markRead(c)};
/* tiempo real propio de v6: leído, fotos, chat de grupo y avisos */
function listen6(){if(!cloud()||listen6.on)return;listen6.on=1;
 sb.channel("xl6").on("postgres_changes",{event:"UPDATE",schema:"public",table:"messages"},function(p){var m=p.new;if(!m||(!m.read_at&&!m.viewed_at))return;for(var k in S.chats)S.chats[k].msgs.forEach(function(x){if(x.id===m.id){if(x.me&&m.read_at)x.rd=1;if(m.viewed_at){x.seen=1;if(!x.me)x.opened=1}}});save();if(S.tab==="conv")drawMsgs()})
 .on("postgres_changes",{event:"INSERT",schema:"public",table:"messages"},function(p){var m=p.new;setTimeout(function(){var oid=null;for(var k in S.chats){S.chats[k].msgs.forEach(function(x){if(x.id===m.id&&m.image){x.img=m.image;x.ik=m.img_kind||"normal"}});if(S.chats[k].mid===m.match_id)oid=k}
   if(!oid)return;if(m.sender_id===ME_ID){if(S.tab==="conv"&&curConv===oid)drawMsgs();return}if(S.tab==="conv"&&curConv===oid){showTyping(0);markRead(S.chats[oid]);drawMsgs()}
   localNotify(t("nt_msg").replace("{n}",(person(oid)||{}).n||""),m.image?t("nt_photo"):String(m.body||"").slice(0,90),"m"+m.match_id)},60)})
 .on("postgres_changes",{event:"INSERT",schema:"public",table:"meetup_messages"},function(p){var m=p.new;if(!m)return;var g=(S.gchat=S.gchat||{})[m.meetup_id];if(!g)return;
   if(g.some(function(x){return x.id===m.id}))return;if(m.sender_id===ME_ID){for(var i=0;i<g.length;i++)if(g[i].me&&!g[i].id&&g[i].t===m.body){g[i].id=m.id;return}}
   g.push({id:m.id,me:m.sender_id===ME_ID?1:0,u:m.sender_id,t:m.body,at:m.created_at});save();if(GCUR===m.meetup_id)drawGroup()})
 .subscribe()}
setInterval(function(){if(cloud())listen6()},2000);

/* ---------- chat de grupo de las quedadas ---------- */
var GCUR=null;
var _vMeet6=vMeet;vMeet=function(head){GCUR=null;_vMeet6(head);document.querySelectorAll("#view [data-j]").forEach(function(b){if(!S.joined[b.dataset.j])return;var mt=meetOf(b.dataset.j);if(cloud()&&mt&&!mt.remote)return;
 var g=document.createElement("button");g.className="btn s g";g.style.marginLeft="6px";g.dataset.gc=b.dataset.j;g.textContent=t("grp_chat");b.parentNode.insertBefore(g,b.nextSibling);g.onclick=function(){vGroup(b.dataset.j)}})};
function meetOf(id){return allMeets().filter(function(x){return x.id===id})[0]}
async function vGroup(id){var m=meetOf(id);if(!m)return;GCUR=id;S.gchat=S.gchat||{};var g=S.gchat[id]=S.gchat[id]||[];
 $("view").innerHTML='<div class="row" style="margin-bottom:10px"><button class="btn s o" id="gb">'+t("back")+'</button><div class="av" style="width:38px;height:38px;font-size:17px;background:'+(m.type==="dine"?"var(--green)":"var(--blue2)")+'">'+(m.type==="dine"?"🍷":"🥾")+'</div><div class="grow" style="line-height:1.2"><b>'+esc(tx(m.title))+'</b><br><span class="sub" style="margin:0">📍 '+esc(m.place)+'</span></div></div><div class="msgs" id="gmsgs"></div><div class="gbar"><input id="gIn" maxlength="1000" placeholder="'+t("write")+'"><button class="btn g" id="gS">➤</button></div>';
 $("sendbar").classList.add("hide");drawGroup();
 $("gb").onclick=function(){GCUR=null;S.cSub="meet";go("comp")};
 $("gS").onclick=sendGroup;$("gIn").addEventListener("keydown",function(e){if(e.key==="Enter")sendGroup()});
 if(m.remote&&cloud()){var q=await sb.from("meetup_messages").select("id,sender_id,body,created_at").eq("meetup_id",id).order("created_at",{ascending:false}).limit(300);
  if(!q.error){var ids={};S.gchat[id]=(q.data||[]).reverse().map(function(x){ids[x.sender_id]=1;return{id:x.id,me:x.sender_id===ME_ID?1:0,u:x.sender_id,t:x.body,at:x.created_at}});
   var miss=Object.keys(ids).filter(function(u){return u!==ME_ID&&!person(u)});if(miss.length){var p=await sb.from("profiles").select(PCOLS).in("id",miss);(p.data||[]).forEach(function(r){R.people.push(mapProfile(r))})}
   save();if(GCUR===id)drawGroup()}}}
function drawGroup(){var g=(S.gchat||{})[GCUR]||[],el=$("gmsgs");if(!el)return;
 el.innerHTML=g.length?g.map(function(m){var p=m.me?null:person(m.u);return'<div class="m '+(m.me?"me":"them")+'">'+(m.me?"":'<b class="gn" style="color:'+col(m.u||"x")+'">'+esc(p?p.n:(m.n||t("someone")))+'</b>')+esc(m.t)+(m.at?'<span class="tm">'+hhmm(m.at)+'</span>':'')+'</div>'}).join(""):'<div class="card empty">👥<br><br>'+t("grp_none")+'</div>';
 window.scrollTo(0,document.body.scrollHeight)}
async function sendGroup(){var v=$("gIn").value.trim(),id=GCUR,m=meetOf(id);if(!v||!id)return;if(!(await aysOk(v)))return;var g=S.gchat[id],mm={me:1,t:v,at:Date.now()};g.push(mm);$("gIn").value="";save();drawGroup();
 if(m&&m.remote&&cloud()){var r=await sb.from("meetup_messages").insert({meetup_id:id,sender_id:ME_ID,body:v.slice(0,1000)}).select("id").single();if(r.error)toast(t("err_net"));else mm.id=r.data.id;save();return}
 setTimeout(function(){var p=PEOPLE[(g.length*3)%PEOPLE.length],R0=REPLIES[S.lang]||REPLIES.en;g.push({me:0,u:p.id,t:R0[g.length%R0.length],at:Date.now()});save();if(GCUR===id)drawGroup()},1500)}

/* ---------- verificación con selfie ---------- */
async function loadVerif(){if(!cloud())return;var q=await sb.from("verifications").select("status").eq("user_id",ME_ID).maybeSingle();if(!q.error&&q.data){S.me.verif=q.data.status;save()}}
function verifState(){if(S.me.verified)return"ok";return S.me.verif||""}
function startVerif(){if(!(S.me.photos||[]).length){toast(t("ver_need"));return}
 var poses=["ver_p1","ver_p2","ver_p3","ver_p4"],pose=poses[Math.floor(Math.random()*poses.length)],stream=null,shot=null;
 modal('<h2>'+t("ver_t")+' <span class="vb">✓</span></h2><p class="sub">'+t("ver_s")+'</p><div class="vpose">'+esc(t("ver_pose").replace("{p}",t(pose)))+'</div><div class="vcam"><video id="vV" playsinline muted autoplay></video><img id="vI" alt="" hidden></div>'+
  '<button class="btn g full" id="vT">'+t("ver_take")+'</button><br><br><button class="btn full" id="vS" hidden>'+t("ver_send")+'</button><br><button class="btn o full" id="vX">'+t("m_cancel")+'</button>');
 function stop(){if(stream)stream.getTracks().forEach(function(x){x.stop()});stream=null}
 $("vX").onclick=function(){stop();closeModal()};
 function useFile(){pickFiles(false,async function(f){var cv=await shrink(f[0],1080);shot=cv;$("vI").src=cv.toDataURL("image/jpeg",.85);$("vI").hidden=false;$("vV").hidden=true;$("vS").hidden=false;$("vT").textContent=t("ver_retry")})}
 if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia){navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:1080}},audio:false}).then(function(s){stream=s;$("vV").srcObject=s}).catch(function(){$("vV").hidden=true})}else $("vV").hidden=true;
 $("vT").onclick=function(){var v=$("vV");if(!stream||!v.videoWidth){useFile();return}
  if(shot&&!$("vI").hidden){$("vI").hidden=true;v.hidden=false;$("vS").hidden=true;$("vT").textContent=t("ver_take");shot=null;return}
  var c=document.createElement("canvas"),k=Math.min(1,1080/Math.max(v.videoWidth,v.videoHeight));c.width=v.videoWidth*k;c.height=v.videoHeight*k;c.getContext("2d").drawImage(v,0,0,c.width,c.height);
  shot=c;$("vI").src=c.toDataURL("image/jpeg",.85);$("vI").hidden=false;v.hidden=true;$("vS").hidden=false;$("vT").textContent=t("ver_retry");buzz(10)};
 $("vS").onclick=async function(){if(!shot)return;$("vS").disabled=true;
  try{if(cloud()){var b=await toBlob(shot,.85),path=ME_ID+"/"+Date.now()+".jpg",up=await sb.storage.from("verif").upload(path,b,{contentType:"image/jpeg"});if(up.error)throw up.error;
    var r=await sb.from("verifications").upsert({user_id:ME_ID,pose:L.es[pose],path:path,status:"pending"});if(r.error)throw r.error}
   S.me.verif="pending";save();stop();closeModal();toast(t("ver_pend"));if(S.tab==="me")vMe()}catch(e){$("vS").disabled=false;toast(t("ph_err"))}}}

/* ---------- notificaciones ---------- */
function b64u(s){var p="=".repeat((4-s.length%4)%4),b=atob((s+p).replace(/-/g,"+").replace(/_/g,"/")),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a}
function pushOk(){return"serviceWorker"in navigator&&"PushManager"in window&&"Notification"in window}
function notifState(){if(!("Notification"in window))return"none";return Notification.permission}
async function enablePush(){if(IOS&&!STANDALONE){iosGuide(true);return}
 if(!("Notification"in window)){toast(t("not_err"));return}
 var perm=await Notification.requestPermission();if(perm!=="granted"){toast(t("not_off"));if(S.tab==="me")vMe();return}
 S.notif=1;save();
 try{if(cloud()&&pushOk()){var reg=await navigator.serviceWorker.ready,sub=await reg.pushManager.getSubscription();
   if(!sub){var kr=await fetch(SUPA_URL+"/functions/v1/push",{headers:{apikey:SUPA_KEY}}),kj=await kr.json();if(!kj.key)throw new Error("key");sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(kj.key)})}
   var j=sub.toJSON(),r=await sb.from("push_subs").upsert({endpoint:j.endpoint,user_id:ME_ID,p256dh:j.keys.p256dh,auth:j.keys.auth,lang:S.lang},{onConflict:"endpoint"});if(r.error)throw r.error}
  toast(t("not_on"));localNotify("XACOBEUSLOVE",t("not_on"),"hello")}catch(e){toast(t("not_err"))}
 if(S.tab==="me")vMe()}
function localNotify(title,body,tag){if(!S.notif||notifState()!=="granted"||document.visibilityState==="visible"&&tag!=="hello")return;
 try{navigator.serviceWorker.ready.then(function(r){r.showNotification(title,{body:body||"",tag:tag,icon:"icon-192.png",badge:"icon-192.png",data:{url:location.href.split("#")[0]}})})}catch(e){}}
function askPush(){if(S.notifAsked||S.notif||notifState()==="denied")return;S.notifAsked=1;save();
 setTimeout(function(){if($("ov"))return;modal('<div style="text-align:center"><div style="font-size:50px">🔔</div><h2>'+t("not_ask")+'</h2>'+(IOS&&!STANDALONE?'<p class="sub">'+t("ios_note")+'</p>':'')+'<button class="btn g full" id="nY">'+t("not_yes")+'</button><br><br><button class="btn o full" id="nN">'+t("not_no")+'</button></div>');
  $("nY").onclick=function(){closeModal();enablePush()};$("nN").onclick=closeModal},900)}
var _matchWith6=matchWith;matchWith=function(id){_matchWith6(id);var k=$("mKeep"),h=$("mHi");[k,h].forEach(function(b){if(!b)return;var f=b.onclick;b.onclick=function(){f&&f();askPush()}})};

/* ---------- iPhone ---------- */
function iosGuide(forPush){modal('<h2>'+t("ios_t")+'</h2><ol class="iosl"><li>'+t("ios_1")+'</li><li>'+t("ios_2")+' <svg width="18" height="22" viewBox="0 0 18 22" style="vertical-align:-4px"><path d="M9 1v13M4.5 5.5 9 1l4.5 4.5" stroke="#1F74B8" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M5 9H2v12h14V9h-3" stroke="#1F74B8" stroke-width="2" fill="none"/></svg></li><li>'+t("ios_3")+'</li><li>'+t("ios_4")+'</li></ol>'+(forPush?'<p class="sub">'+t("ios_note")+'</p>':'')+'<button class="btn g full" id="iOk">'+t("ok")+'</button>');$("iOk").onclick=closeModal}

/* ---------- Perfil: verificación, notificaciones e iPhone ---------- */
var _vMe6=vMe;vMe=function(){_vMe6();var vs=verifState(),ns=S.notif&&notifState()==="granted";
 var h='<div class="card"><div class="row"><div class="grow"><b>'+t("ver_t")+' <span class="vb">✓</span></b><div class="sub" style="margin:2px 0 0">'+(vs==="ok"?t("ver_ok"):vs==="pending"?t("ver_pend"):"")+'</div></div>'+(vs?'':'<button class="btn s g" id="vGo">'+t("ver_take")+'</button>')+'</div></div>'+
  '<button class="btn '+(ns?"o":"g")+' full" id="nGo" style="margin-bottom:10px">'+(ns?t("not_on"):t("not_btn"))+'</button>'+(IOS&&!STANDALONE?'<button class="btn o full" id="iGo" style="margin-bottom:10px">'+t("ios_btn")+'</button>':'');
 var grid=document.querySelector("#view .phgrid");var card=grid?grid.closest(".card"):document.querySelector("#view .card");if(card)card.insertAdjacentHTML("afterend",h);
 if($("vGo"))$("vGo").onclick=startVerif;$("nGo").onclick=function(){if(!ns)enablePush()};if($("iGo"))$("iGo").onclick=function(){iosGuide(false)}};
/* consejo para iPhone una sola vez */
function iosTip(){if(!IOS||STANDALONE||!S.me||S.iosTip)return;if(document.querySelector(".tut")||$("ov")){setTimeout(iosTip,4000);return}S.iosTip=1;save();
 var d=document.createElement("button");d.className="iostip";d.innerHTML=esc(t("ios_tip"))+' ›';document.body.appendChild(d);d.onclick=function(){d.remove();iosGuide(false)};setTimeout(function(){d.remove()},12000)}

var _start6=start;start=function(){_start6.apply(this,arguments);setTimeout(iosTip,2500)};
if(typeof S!=="undefined"&&S&&S.me&&$("view")&&$("view").innerHTML){try{go(S.tab||"comp")}catch(e){}setTimeout(iosTip,2500)}

/* ---------- quién va a la quedada ---------- */
async function meetPeople(id){var m=meetOf(id);if(!m)return;var ids=(m.ids||[]).slice();
 if(cloud()){var miss=ids.filter(function(u){return u!==ME_ID&&!person(u)});if(miss.length){var p=await sb.from("profiles").select(PCOLS).in("id",miss);(p.data||[]).forEach(function(r){R.people.push(mapProfile(r))})}}
 var rows=ids.map(function(u){if(u===ME_ID)return'<div class="row" style="padding:6px 0"><div class="av" style="width:34px;height:34px;font-size:14px;background:var(--green)">★</div><div class="grow"><b>'+esc(S.me.name)+'</b> <span class="sub" style="margin:0">('+t("you")+')</span></div></div>';
  var p=person(u)||{id:u,n:t("someone"),country:""};return'<div class="row" style="padding:6px 0"><div class="av" style="width:34px;height:34px;font-size:14px;background:'+col(u)+'">'+esc(p.n.charAt(0))+'</div><div class="grow"><b>'+esc(p.n)+'</b> '+esc(p.c||p.country||"")+'</div></div>'}).join("");
 if(!ids.length)rows='<p class="sub">👥 '+(m.n||0)+' '+t("people")+'</p>';
 modal('<h2>👥 '+esc(tx(m.title))+'</h2><p class="sub">'+ids.length+' '+t("people")+'</p><div style="max-height:55vh;overflow:auto">'+rows+'</div><br><button class="btn o full" id="mpX">'+t("close")+'</button>');
 $("mpX").onclick=closeModal;
 if(typeof paintAv==="function")document.querySelectorAll("#ov .av").forEach(function(a,i){var u=ids[i];if(u&&u!==ME_ID&&person(u))try{paintAv(a,person(u))}catch(e){}})}
