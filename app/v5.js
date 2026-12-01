/* XACOBEUS LOVE · v5: fotos, tarjetas a pantalla completa, tutorial, seguridad, diario y alojamientos */
(function(){var LG=["es","en","pt","fr","de","it","ja","ko","zh","gl"];for(var k in V5T)LG.forEach(function(l,i){if(L[l])L[l][k]=V5T[k][i]})})();

/* ---------- utilidades ---------- */
function pickFiles(multi,cb){var i=document.createElement("input");i.type="file";i.accept="image/*";if(multi)i.multiple=true;
 i.onchange=function(){var f=[].slice.call(i.files||[]);if(f.length)cb(f)};i.click()}
function shrink(file,max){return new Promise(function(res,rej){var u=URL.createObjectURL(file),im=new Image();
 im.onload=function(){var k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);
  c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c)};im.onerror=function(){URL.revokeObjectURL(u);rej(new Error("img"))};im.src=u})}
function toBlob(c,q){return new Promise(function(res,rej){c.toBlob(function(b){b?res(b):rej(new Error("blob"))},"image/jpeg",q)})}
async function putImage(bucket,file,max,q){var c=await shrink(file,max);
 if(!cloud())return{url:c.toDataURL("image/jpeg",.6)};
 var b=await toBlob(c,q),path=ME_ID+"/"+Date.now()+"-"+Math.random().toString(36).slice(2,7)+".jpg";
 var r=await sb.storage.from(bucket).upload(path,b,{contentType:"image/jpeg",upsert:false});if(r.error)throw r.error;
 return{path:path,url:bucket==="fotos"?sb.storage.from("fotos").getPublicUrl(path).data.publicUrl:null}}
function photosOf(p){return (p&&(p.ph||p.photos))||[]}
function avBg(u){return u?"background:url('"+String(u).replace(/'/g,"%27")+"') center/cover;color:transparent":""}
function paintAv(el,p){var u=photosOf(p)[0];if(el&&u){el.setAttribute("style",(el.getAttribute("style")||"")+";"+avBg(u))}}
var LASTLOC=null;function locLink(){return LASTLOC?"https://maps.google.com/?q="+LASTLOC[0].toFixed(5)+","+LASTLOC[1].toFixed(5):"—"}
function warmLoc(){if(!navigator.geolocation)return;navigator.geolocation.getCurrentPosition(function(p){LASTLOC=[p.coords.latitude,p.coords.longitude]},function(){},{enableHighAccuracy:true,timeout:15000,maximumAge:120000})}
function telClean(n){return String(n||"").replace(/[^0-9+]/g,"")}
function waLink(n,msg){var d=telClean(n).replace(/^\+/,"");if(d&&d.length===9)d="34"+d;return"https://wa.me/"+d+"?text="+encodeURIComponent(msg)}
function openOut(u){if(/^https?:/.test(u)){var w=window.open(u,"_blank");if(w){try{w.opener=null}catch(e){}return}}location.href=u}
function smsLink(n,msg){return"sms:"+telClean(n)+"?body="+encodeURIComponent(msg)}

/* ---------- perfiles: columnas nuevas ---------- */
var PCOLS2=PCOLS0+",gender,seek",PCOLS3=PCOLS2+",photos";PCOLS=PCOLS3;
loadPeople=async function(){
 var opts=[PCOLS3,PCOLS2,PCOLS0],q=null;for(var i=0;i<opts.length;i++){if(opts.indexOf(PCOLS)>i)continue;
  q=await sb.from("profiles").select(opts[i]).neq("id",ME_ID).order("last_seen",{ascending:false}).limit(100);if(!q.error){PCOLS=opts[i];break}}
 if(!q||q.error)throw (q&&q.error)||new Error("profiles");
 var sw=await sb.from("swipes").select("to_id,mode").eq("from_id",ME_ID);(sw.data||[]).forEach(function(x){S.seen[x.mode+x.to_id]=1});
 var bl=await sb.from("blocks").select("blocked_id").eq("blocker_id",ME_ID);(bl.data||[]).forEach(function(x){S.blocked[x.blocked_id]=1});
 R.people=(q.data||[]).map(mapProfile)};
var _mapProfile=mapProfile;mapProfile=function(r){var p=_mapProfile(r);p.ph=r.photos||[];return p};
var _rowToMe=rowToMe;rowToMe=function(r,o){var m=_rowToMe(r,o);m.photos=r.photos||(o&&o.photos)||[];return m};
upMe=async function(row){if(!cloud())return true;var r=await sb.from("profiles").update(row).eq("id",ME_ID);
 if(r.error){var m=r.error.message||"",drop=["gender","seek","photos"].filter(function(k){return m.indexOf(k)>-1&&k in row});if(drop.length){drop.forEach(function(k){delete row[k]});if(!Object.keys(row).length)return false;r=await sb.from("profiles").update(row).eq("id",ME_ID)}}return !r.error};

/* ---------- tarjetas a pantalla completa ---------- */
var _vComp=vComp;vComp=function(){_vComp.apply(this,arguments);decorateCards()};
function decorateCards(){document.querySelectorAll("#stack .pc").forEach(function(c){var p=person(c.dataset.id);if(!p)return;
 var ph=photosOf(p),box=c.querySelector(".ph"),idx=0;
 if(ph.length){c.classList.add("full");var dist=box.querySelector(".dist");box.innerHTML="";
  if(ph.length>1){var bars=document.createElement("div");bars.className="bars";bars.innerHTML=ph.map(function(_,i){return'<i'+(i?'':' class="on"')+'></i>'}).join("");box.appendChild(bars)}
  if(dist)box.appendChild(dist);box.style.background="#222 url('"+ph[0]+"') center/cover"}
 var x0=0,y0=0;c.addEventListener("pointerdown",function(e){x0=e.clientX;y0=e.clientY});
 c.addEventListener("click",function(e){if(Math.abs(e.clientX-x0)+Math.abs(e.clientY-y0)>8||c.dataset.gone)return;
  var r=box.getBoundingClientRect();
  if(ph.length>1&&e.clientY<r.bottom-70){idx=(idx+(e.clientX>r.left+r.width/2?1:-1)+ph.length)%ph.length;box.style.backgroundImage="url('"+ph[idx]+"')";
   box.querySelectorAll(".bars i").forEach(function(b,i){b.classList.toggle("on",i===idx)});buzz(5);return}
  openProfile(p.id,true)})})}
function openProfile(id,fromDeck){var p=person(id);if(!p)return;var ph=photosOf(p),s=stageOf((typeof camOfP==="function"?camOfP(p):p.cam||S.me.camino),p.st);
 modal('<div class="pgal">'+(ph.length?ph.map(function(u){return'<img src="'+esc(u)+'" alt="">'}).join(""):'<div class="pnoph" style="background:linear-gradient(160deg,'+col(id)+',#0A345A)">'+esc(p.n.charAt(0))+'</div>')+'</div>'+
  '<h2 style="margin-top:12px">'+esc(p.n)+(p.age?', '+p.age:'')+' '+esc(p.c||p.country)+'</h2>'+shell(p,1)+
  '<div style="margin:8px 0">'+p.modes.map(function(m){return'<span class="tag'+(m==="dine"?" g":m==="date"?" p":"")+'">'+t(m)+'</span>'}).join("")+(p.langs?'<span class="tag">'+esc(p.langs)+'</span>':'')+'</div>'+
  (tx(p.bio)?'<p style="margin:8px 0">'+esc(tx(p.bio))+'</p>':'')+
  '<p class="sub" style="margin:6px 0 14px">🥾 '+esc(camName((typeof camOfP==="function"?camOfP(p):p.cam||S.me.camino)))+' · '+t("stage_lbl")+' '+s.id+': '+esc(s.a)+' → '+esc(s.b)+'</p>'+
  (fromDeck?'<div class="acts" style="margin-bottom:14px"><button class="ab" id="opNo">✖️</button><button class="ab big" id="opSup">⭐</button><button class="ab" id="opGift">🎁</button><button class="ab" id="opYes">💚</button></div>':'<button class="btn full" id="opGift">'+t("gift_btn")+'</button><br><br>')+
  '<div class="row"><button class="btn s o grow" id="opRep">⚠️ '+t("report")+'</button><button class="btn s o grow" id="opX">'+t("close")+'</button></div>');
 $("opX").onclick=closeModal;$("opRep").onclick=function(){reportUser(id)};$("opGift").onclick=function(){closeModal();openGift(id)};
 if(fromDeck){$("opNo").onclick=function(){closeModal();fling(-1)};$("opYes").onclick=function(){closeModal();fling(1)};$("opSup").onclick=function(){closeModal();fling(2)}}}

/* ---------- avatares con foto en chats, visitas y cabecera ---------- */
var _vChats=vChats;vChats=function(head,dd){_vChats(head,dd);document.querySelectorAll("#view [data-c]").forEach(function(r){paintAv(r.querySelector(".av"),person(r.dataset.c))})};
var _vVisits=vVisits;vVisits=function(head){_vVisits(head);document.querySelectorAll("#view [data-vg]").forEach(function(b){var row=b.closest(".card");paintAv(row&&row.querySelector(".av"),person(b.dataset.vg));
 if(row){var g=row.querySelector(".grow");if(g){g.style.cursor="pointer";g.onclick=function(){openProfile(b.dataset.vg)}}}})};
var _vConv=vConv;vConv=function(id){_vConv(id);var p=person(id),hd=document.querySelector("#view .row");if(!hd)return;
 paintAv(hd.querySelector(".av"),p);var av=hd.querySelector(".av");if(av){av.style.cursor="pointer";av.onclick=function(){openProfile(id)}}
 if(!$("cs")){var b=document.createElement("button");b.className="btn s o";b.id="cs";b.textContent="🛡️";b.setAttribute("aria-label",t("safe_btn"));hd.insertBefore(b,$("cg"))}
 $("cs").onclick=function(){safeDate(p&&p.n)};$("cr").onclick=function(){reportUser(id)}};

/* ---------- denuncias con motivo ---------- */
function reportUser(id){var p=person(id);if(!p)return;var rs=["rep_r1","rep_r2","rep_r3","rep_r4","rep_r5","rep_r6","rep_r7"];
 modal('<h2>⚠️ '+esc(t("rep_t").replace("{n}",p.n))+'</h2><p class="sub">'+t("rep_s")+'</p>'+rs.map(function(k){return'<label class="check"><input type="radio" name="rr" value="'+k+'"> <span>'+t(k)+'</span></label>'}).join("")+
  '<textarea id="rT" maxlength="500" placeholder="'+t("rep_more")+'"></textarea><label class="check"><input type="checkbox" id="rB" checked> <span>'+t("rep_block")+'</span></label><button class="btn r full" id="rS">'+t("rep_send")+'</button><br><br><button class="btn o full" id="rC">'+t("m_cancel")+'</button>');
 $("rC").onclick=closeModal;
 $("rS").onclick=function(){var r=document.querySelector('input[name="rr"]:checked');if(!r){toast(t("rep_pick"));return}
  var reason=r.value.replace("rep_","")+": "+L.es[r.value]+($("rT").value.trim()?" — "+$("rT").value.trim().slice(0,500):"");
  if(p.remote&&cloud())sb.from("reports").insert({reporter_id:ME_ID,reported_id:id,reason:reason}).then(function(){});
  var blk=$("rB").checked;closeModal();toast(t("reported"));
  if(blk){S.blocked[id]=1;if(p.remote&&cloud())sb.from("blocks").insert({blocker_id:ME_ID,blocked_id:id}).then(function(){});save();
   if(S.tab==="conv")go(S.chats[id]&&S.chats[id].mode==="date"?"date":"chat");else go(S.tab)}}}

/* ---------- Cita segura ---------- */
function pad2(n){return("0"+n).slice(-2)}
function safeDate(who){warmLoc();var d=new Date(Date.now()+3600000);
 modal('<h2>'+t("safe_btn")+'</h2><p class="sub">'+t("safe_s")+'</p><label>'+t("safe_who")+'</label><input id="sdW" maxlength="40" value="'+esc(who||"")+'"><label>'+t("safe_where")+'</label><input id="sdP" maxlength="80">'+
  '<label>'+t("safe_when")+'</label><input id="sdH" type="time" value="'+pad2(d.getHours())+':'+pad2(d.getMinutes())+'"><label>'+t("safe_chk")+'</label><select id="sdC">'+[1,2,3,4].map(function(n){return'<option value="'+n+'"'+(n===2?" selected":"")+'>'+t("safe_h").replace("{n}",n)+'</option>'}).join("")+'</select>'+
  '<label>'+t("safe_to")+'</label><input id="sdT" type="tel" maxlength="20" value="'+esc(S.me.emerg||"")+'"><br><br><button class="btn g full" id="sdWa">💬 '+t("safe_wa")+'</button><br><br><button class="btn full" id="sdSms">✉️ '+t("safe_sms")+'</button><br><br><button class="btn o full" id="sdX">'+t("m_cancel")+'</button>');
 $("sdX").onclick=closeModal;
 function go2(kind){var w=$("sdW").value.trim()||"—",pl=$("sdP").value.trim(),h=$("sdH").value||"--:--",n=$("sdT").value.trim();if(!pl||!telClean(n)){toast(t("safe_need"));return}
  var hm=h.split(":"),at=new Date();at.setHours(+hm[0]||0,+hm[1]||0,0,0);if(at.getTime()<Date.now()-3600000)at.setDate(at.getDate()+1);
  var chk=new Date(at.getTime()+(+$("sdC").value)*3600000),c=pad2(chk.getHours())+":"+pad2(chk.getMinutes());
  var msg=t("safe_msg").replace("{w}",w).replace("{p}",pl).replace("{h}",h).replace("{c}",c).replace("{l}",locLink());
  S.safe={at:chk.getTime(),w:w,p:pl,n:n};if(!S.me.emerg){S.me.emerg=n}save();closeModal();toast(t("safe_set").replace("{c}",c));
  openOut(kind==="wa"?waLink(n,msg):smsLink(n,msg))}
 $("sdWa").onclick=function(){go2("wa")};$("sdSms").onclick=function(){go2("sms")}}
function checkSafe(){if(!S||!S.safe||!S.me||$("ov"))return;if(Date.now()<S.safe.at)return;var sf=S.safe;warmLoc();buzz([200,100,200]);
 modal('<div style="text-align:center"><div style="font-size:54px">🛡️</div><h2>'+t("safe_ok_q")+'</h2><p class="sub">'+esc(t("safe_ok_s").replace("{w}",sf.w).replace("{p}",sf.p))+'</p><button class="btn g full" id="sfOk" style="font-size:18px;padding:15px">'+t("safe_ok")+'</button><br><br><button class="btn r full" id="sfHelp" style="font-size:18px;padding:15px">'+t("safe_help")+'</button></div>');
 $("sfOk").onclick=function(){delete S.safe;save();closeModal();toast(t("saved"))};
 $("sfHelp").onclick=function(){delete S.safe;save();closeModal();sos()}}
setInterval(checkSafe,30000);document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible")setTimeout(checkSafe,800)});

/* ---------- SOS ampliado ---------- */
var _sos=sos;sos=function(){warmLoc();_sos();var sh=document.querySelector(".sheet");if(!sh)return;var n=S.me&&S.me.emerg;
 var box=document.createElement("div");
 box.innerHTML=(n?'<button class="btn r full" id="sSms">'+t("sos_sms")+'</button><br><br><button class="btn g full" id="sWa">💬 '+t("sos_wa")+'</button><br><br>':'<p class="sub">'+t("no_contact")+'</p>')+'<button class="btn o full" id="sSafe">'+t("safe_btn")+'</button><br><br>';
 var before=$("sC");sh.insertBefore(box,before);
 function msg(){return t("sos_msg").replace("{n}",S.me.name).replace("{l}",locLink())}
 function goLink(f){if(LASTLOC){openOut(f(n,msg()));return}toast(t("loc_wait"));var tries=0,iv=setInterval(function(){tries++;if(LASTLOC||tries>8){clearInterval(iv);openOut(f(n,msg()))}},500)}
 if($("sSms"))$("sSms").onclick=function(){goLink(smsLink)};if($("sWa"))$("sWa").onclick=function(){goLink(waLink)};
 $("sSafe").onclick=function(){closeModal();safeDate("")}};

/* ---------- Perfil: fotos y tutorial ---------- */
var _vMe=vMe;vMe=function(){_vMe();var ph=S.me.photos||[];
 var top=document.querySelector("#view .card");paintAv(top&&top.querySelector(".av"),{ph:ph});
 var html='<div class="card"><b class="h3" style="margin:0">'+t("ph_t")+'</b><p class="sub" style="margin:4px 0 10px">'+t("ph_s")+'</p><div class="phgrid">';
 for(var i=0;i<6;i++)html+=ph[i]?'<button class="phs" data-pi="'+i+'" style="'+avBg(ph[i])+'">'+(i?'':'<em>★</em>')+'</button>':'<button class="phs add" data-pa="1">＋<small>'+t("ph_add")+'</small></button>';
 html+='</div>'+(ph.length?'':'<p class="sub" style="margin:10px 0 0">'+t("ph_tip")+'</p>')+'</div>';
 if(top)top.insertAdjacentHTML("afterend",html);
 document.querySelectorAll("#view [data-pa]").forEach(function(b){b.onclick=addPhotos});
 document.querySelectorAll("#view [data-pi]").forEach(function(b){b.onclick=function(){delPhoto(+b.dataset.pi)}});
 var inst=$("inst");if(inst)inst.insertAdjacentHTML("beforebegin",'<button class="btn o full" id="tutB" style="margin-bottom:10px">'+t("tut_see")+'</button><button class="btn o full" id="safeB" style="margin-bottom:10px">'+t("safe_btn")+'</button>');
 if($("tutB"))$("tutB").onclick=function(){tutorial()};if($("safeB"))$("safeB").onclick=function(){safeDate("")}};
function addPhotos(){var ph=S.me.photos||[];if(ph.length>=6){toast(t("ph_max"));return}
 pickFiles(true,async function(files){files=files.slice(0,6-ph.length);toast(t("ph_up"));
  try{for(var i=0;i<files.length;i++){var r=await putImage("fotos",files[i],cloud()?1080:600,.82);ph.push(r.url)}
   S.me.photos=ph;save();if(cloud()&&!(await upMe({photos:ph})))throw new Error("save");toast(t("saved"))}catch(e){toast(t("ph_err"))}
  if(S.tab==="me")vMe()})}
async function delPhoto(i){if(!confirm(t("ph_del_q")))return;var ph=S.me.photos||[],u=ph[i];ph.splice(i,1);S.me.photos=ph;save();
 if(cloud()){await upMe({photos:ph});var m=String(u).split("/object/public/fotos/")[1];if(m)sb.storage.from("fotos").remove([decodeURIComponent(m)]).then(function(){})}vMe()}

/* ---------- Tutorial ---------- */
function tutorial(){if(document.querySelector(".tut"))return;var sl=[[0,"tut1_t","tut1_s"],[2,"tut2_t","tut2_s"],[3,"tut3_t","tut3_s"],[8,"tut4_t","tut4_s"]],i=0;
 var o=document.createElement("div");o.className="tut";document.body.appendChild(o);
 function draw(){var s=sl[i];o.innerHTML='<button class="tskip" id="tS">'+t("tut_skip")+'</button><div class="tbox"><div class="tm">'+mascotSVG(s[0],170)+'</div><h2>'+t(s[1])+'</h2><p>'+t(s[2])+'</p><div class="tdots">'+sl.map(function(_,j){return'<i'+(j===i?' class="on"':'')+'></i>'}).join("")+'</div><button class="btn g full" id="tN" style="font-size:17px;padding:14px">'+(i<sl.length-1?t("tut_next"):t("tut_go"))+'</button></div>';
  $("tN").onclick=function(){if(i<sl.length-1){i++;buzz(6);draw()}else end()};$("tS").onclick=end}
 function end(){S.tutDone=1;save();o.remove();if(i===sl.length-1)shells(20)}
 var sx=0;o.addEventListener("touchstart",function(e){sx=e.touches[0].clientX},{passive:true});
 o.addEventListener("touchend",function(e){var dx=e.changedTouches[0].clientX-sx;if(dx<-50&&i<sl.length-1){i++;draw()}else if(dx>50&&i>0){i--;draw()}},{passive:true});
 draw()}
var _start=start;start=function(){_start.apply(this,arguments);if(!S.tutDone)setTimeout(tutorial,500);setTimeout(checkSafe,1500)};

/* ---------- Mapa + Diario ---------- */
var _vMap=vMap;vMap=function(){if(S.mSub==="diary")return vDiary();_vMap();$("view").insertAdjacentHTML("afterbegin",subTabs("mSub",[["map",t("m_map")],["alert",t("al_tab")],["diary",t("m_diary")]],"map"))};
R.dsig={};
async function loadDiary(){if(!cloud())return;var q=await sb.from("diario").select("id,camino,stage,note,photos,created_at").eq("user_id",ME_ID).order("created_at").limit(500);if(q.error){R.diary=null;return}
 R.diary=(q.data||[]).map(function(x){return{id:x.id,cam:x.camino,st:x.stage,note:x.note||"",ph:x.photos||[],at:x.created_at}});
 var need=[];R.diary.forEach(function(e){e.ph.forEach(function(p){if(!R.dsig[p])need.push(p)})});
 if(need.length){var s=await sb.storage.from("diario").createSignedUrls(need,7200);(s.data||[]).forEach(function(x){if(x.signedUrl)R.dsig[x.path]=x.signedUrl})}}
function diaryList(){return cloud()?(R.diary||[]):(S.diary||[])}
function dImg(p){return /^(data:|https?:)/.test(p)?p:(R.dsig[p]||"")}
async function vDiary(){if(cloud()&&!vDiary.busy&&!R.diary){vDiary.busy=1;await loadDiary();vDiary.busy=0}
 var c=S.me.camino,ci=camIdx(c),RS=stagesOf(c),T=townsList(c),E=diaryList().filter(function(e){return camIdx(e.cam)===ci});
 var km=0;RS.forEach(function(s){if(s.id<S.me.stage)km+=s.km});var nm=0;for(var k in (S.masc||{}))if(k.indexOf(ci+":")===0)nm++;
 var nph=0;E.forEach(function(e){nph+=e.ph.length});
 var h=subTabs("mSub",[["map",t("m_map")],["alert",t("al_tab")],["diary",t("m_diary")]],"diary")+'<div class="book"><div class="bcover"><div class="bmasc">'+mascotSVG(9,90)+'</div><h2>'+t("dia_cover")+'</h2><p>'+esc(S.me.name)+' · '+esc(camName(c))+'</p></div>'+
  '<p class="sub" style="text-align:center;margin:10px 0">'+t("dia_s")+'</p><div class="dstats"><div><b>'+km+'</b>'+t("dia_km")+'</div><div><b>'+Math.max(0,S.me.stage-1)+'/'+RS.length+'</b>'+t("dia_st")+'</div><div><b>'+nm+'</b>'+t("dia_ma")+'</div><div><b>'+nph+'</b>'+t("dia_ph")+'</div></div>';
 RS.forEach(function(s,i){var es=E.filter(function(e){return e.st===s.id}),got=(S.masc||{})[ci+":"+s.a],cur=s.id===S.me.stage;
  h+='<div class="dpage'+(cur?" cur":"")+'"><div class="row"><span class="dn">'+s.id+'</span><div class="grow"><b>'+esc(s.a)+' → '+esc(s.b)+'</b><div class="sub" style="margin:0">'+s.km+' km'+(cur?' · '+t("you_here"):'')+'</div></div>'+(got?mascotSVG(got.m,44):'')+'</div>';
  if(!es.length)h+='<p class="sub dempty">'+t("dia_empty")+'</p>';
  es.forEach(function(e){h+='<div class="dent">'+(e.ph.length?'<div class="dph">'+e.ph.map(function(p){var u=dImg(p);return u?'<img src="'+esc(u)+'" alt="" loading="lazy">':''}).join("")+'</div>':'')+(e.note?'<p>'+esc(e.note)+'</p>':'')+'<div class="dmeta">'+(e.at&&!isNaN(new Date(e.at))?esc(new Date(e.at).toLocaleDateString()):"")+' <button class="dx" data-dd="'+esc(e.id)+'" aria-label="x">🗑️</button></div></div>'});
  h+='<button class="btn s o dadd" data-da="'+s.id+'">'+t("dia_add")+'</button></div>'});
 h+='</div><button class="btn full dprint" id="dPrint" style="margin-top:6px">'+t("dia_print")+'</button>';
 $("view").innerHTML=h;
 $("view").querySelectorAll("[data-da]").forEach(function(b){b.onclick=function(){diaryAdd(+b.dataset.da)}});
 $("view").querySelectorAll("[data-dd]").forEach(function(b){b.onclick=function(){diaryDel(b.dataset.dd)}});
 $("dPrint").onclick=function(){document.body.classList.add("printing");setTimeout(function(){window.print();setTimeout(function(){document.body.classList.remove("printing")},500)},100)}}
function diaryAdd(st){var files=[];
 modal('<h2>📖 '+t("stage_lbl")+' '+st+'</h2><label>'+t("dia_pics")+'</label><div class="phgrid" id="daG"></div><label>'+t("dia_note")+'</label><textarea id="daN" maxlength="1000"></textarea><br><br><button class="btn g full" id="daS">'+t("dia_save")+'</button><br><br><button class="btn o full" id="daX">'+t("m_cancel")+'</button>');
 function grid(){$("daG").innerHTML=files.map(function(f,i){return'<button class="phs" data-fi="'+i+'" style="'+avBg(URL.createObjectURL(f))+'"></button>'}).join("")+(files.length<4?'<button class="phs add" id="daA">＋<small>'+t("ph_add")+'</small></button>':'');
  if($("daA"))$("daA").onclick=function(){pickFiles(true,function(f){files=files.concat(f).slice(0,4);grid()})};
  $("daG").querySelectorAll("[data-fi]").forEach(function(b){b.onclick=function(){files.splice(+b.dataset.fi,1);grid()}})}
 grid();$("daX").onclick=closeModal;
 $("daS").onclick=async function(){var note=$("daN").value.trim();if(!note&&!files.length){toast(t("dia_need"));return}$("daS").disabled=true;if(files.length)toast(t("ph_up"));
  try{var ph=[];for(var i=0;i<files.length;i++){var r=await putImage("diario",files[i],cloud()?1600:500,.85);ph.push(cloud()?r.path:r.url)}
   if(cloud()){var q=await sb.from("diario").insert({user_id:ME_ID,camino:S.me.camino,stage:st,note:note,photos:ph});if(q.error)throw q.error;R.diary=null}
   else{S.diary=S.diary||[];S.diary.push({id:"d"+Date.now(),cam:S.me.camino,st:st,note:note,ph:ph,at:new Date().toISOString()});save()}
   closeModal();buzz(15);toast(t("saved"));vDiary()}catch(e){$("daS").disabled=false;toast(t("ph_err"))}}}
async function diaryDel(id){if(!confirm(t("dia_del_q")))return;
 if(cloud()){var e=(R.diary||[]).filter(function(x){return x.id===id})[0];await sb.from("diario").delete().eq("id",id);if(e&&e.ph.length)sb.storage.from("diario").remove(e.ph).then(function(){});R.diary=null}
 else{S.diary=(S.diary||[]).filter(function(x){return x.id!==id});save()}vDiary()}

/* ---------- Alojamientos ---------- */
var _vAlb=vAlb;vAlb=function(){if(S.albTab!=="aloj"){_vAlb();injectAlojTab();return}
 var keep=S.albTab;S.albTab="alb";_vAlb();S.albTab=keep;injectAlojTab();
 var chips=document.querySelectorAll("#view .chips"),tabs=chips[chips.length-1];
 while(tabs.nextSibling)tabs.parentNode.removeChild(tabs.nextSibling);
 var T=townsList(S.me.camino),h='<p class="sub">'+t("aloj_s")+'</p>';
 var kinds=[["aloj_alb","🛏️","albergue"],["aloj_hot","🏨","hotel"],["aloj_rur","🏡","casa rural"],["aloj_pen","🏠","pensión"]];
 T.forEach(function(town,i){h+='<div class="card"><div class="row" style="margin-bottom:8px"><span class="dn">'+(i+1)+'</span><b class="grow">'+esc(town)+'</b></div><div class="agrid">'+kinds.map(function(k){return'<a class="btn s o" target="_blank" rel="noopener" href="https://www.google.com/maps/search/'+encodeURIComponent(k[2]+" "+town+", Galicia")+'">'+k[1]+' '+t(k[0])+'</a>'}).join("")+'</div></div>'});
 tabs.insertAdjacentHTML("afterend",h)};
function injectAlojTab(){var b=document.querySelector('#view [data-a="alb"]');if(!b||document.querySelector('#view [data-a="aloj"]'))return;
 b.insertAdjacentHTML("afterend",'<button class="chip'+(S.albTab==="aloj"?" on":"")+'" data-a="aloj">'+t("t_aloj")+'</button>');
 if(S.albTab==="aloj")b.classList.remove("on");
 document.querySelector('#view [data-a="aloj"]').onclick=function(){S.albTab="aloj";save();vAlb()}}

/* arranque: si la app ya se pintó antes de cargar v5, repintar con las mejoras */
if(typeof S!=="undefined"&&S&&S.me&&$("view")&&$("view").innerHTML){try{go(S.tab||"comp")}catch(e){}if(!S.tutDone)setTimeout(tutorial,700);setTimeout(checkSafe,1500)}

/* ---------- Mapa: tu foto avanzando por el Camino ---------- */
function meMarkPos(c,u){var k=.735,T=townsList(c);
 var a=COORD[T[Math.min(Math.max(S.me.stage,1),T.length)-1]],b=COORD[T[Math.min(S.me.stage,T.length-1)]],pos=a;
 if(typeof GPS!=="undefined"&&GPS&&a&&kmTo(GPS,a)<60)pos=GPS;else if(a&&b&&a!==b){var hr=new Date().getHours()+new Date().getMinutes()/60,f=Math.min(1,Math.max(0,(hr-7)/7))*.85;pos=[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]}
 if(!pos)return null;return{x:pos[1]*k,y:-pos[0]-u*5.2,r:u*3.4}}
var _mapSVG=mapSVG;mapSVG=function(c){var g=_mapSVG(c);if(!g||!S.me)return g;
 var vb=(g.match(/viewBox="([^"]+)"/)||[])[1];if(!vb)return g;var w=+vb.split(" ")[2],u=w/100,mp=meMarkPos(c,u);
 if(!mp)return g;var x=mp.x,y=mp.y,r=mp.r,ph=(S.me.photos||[])[0];
 var m='<g class="meMk"><line x1="'+x+'" y1="'+(y+r)+'" x2="'+x+'" y2="'+(y+r+u*3.4)+'" stroke="#3A2A12" stroke-width="'+(u*.5)+'"/><circle cx="'+x+'" cy="'+y+'" r="'+(r*1.45)+'" fill="#E0A526" opacity=".35"><animate attributeName="r" values="'+r*1.1+';'+r*1.8+';'+r*1.1+'" dur="2.4s" repeatCount="indefinite"/></circle>'+
  '<clipPath id="meClip"><circle cx="'+x+'" cy="'+y+'" r="'+r+'"/></clipPath><circle cx="'+x+'" cy="'+y+'" r="'+(r+u*.6)+'" fill="#C9A24B" stroke="#3A2A12" stroke-width="'+(u*.35)+'"/>'+
  (ph?'<image href="'+esc(ph)+'" x="'+(x-r)+'" y="'+(y-r)+'" width="'+(2*r)+'" height="'+(2*r)+'" preserveAspectRatio="xMidYMid slice" clip-path="url(#meClip)"/>':'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#1F74B8"/><text x="'+x+'" y="'+(y+u*1.4)+'" font-size="'+(u*4)+'" text-anchor="middle" fill="#fff" font-weight="800" font-family="system-ui">'+esc(S.me.name.charAt(0).toUpperCase())+'</text>')+'</g>';
 return g.replace(/<\/svg>\s*$/,m+'</svg>')};
