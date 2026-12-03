/* XACOBEUSLOVE · v13: tarjetas con física de verdad (más fluidas que Tinder, Badoo o Tantan)
   - El dedo mueve la tarjeta a 60 fps (solo transform, en requestAnimationFrame)
   - El giro depende de dónde la agarras (arriba gira al revés que abajo), como una carta real
   - Lanzamiento por velocidad: un gesto rápido basta, no hace falta arrastrar lejos
   - Hacia arriba = ⭐ Super; sellos LIKE / PASS / SUPER que aparecen poco a poco
   - La siguiente tarjeta ya está debajo y sube mientras arrastras: no hay saltos al cambiar
   - Vuelta elástica si la sueltas a medias; vibración suave al cruzar el umbral
   - ↺ Deshacer el último «pasar» */
var V13T={"undo":["Deshacer","Undo","Desfazer","Annuler","Rückgängig","Annulla","元に戻す","되돌리기","撤销","Desfacer"],
 "undo_none":["No hay nada que deshacer","Nothing to undo","Nada para desfazer","Rien à annuler","Nichts rückgängig zu machen","Niente da annullare","元に戻すものはありません","되돌릴 것이 없어요","没有可撤销的操作","Non hai nada que desfacer"]};
(function(){var LG=["es","en","pt","fr","de","it","ja","ko","zh","gl"];for(var k in V13T)LG.forEach(function(l,i){if(L[l])L[l][k]=V13T[k][i]})})();

var SW={TH:.28,VEL:.55,UP:.22};       /* umbrales: 28 % del ancho, 0,55 px/ms, 22 % del alto hacia arriba */
var LAST_PASS=null;

function stackCards(){return Array.prototype.slice.call(document.querySelectorAll("#stack .pc:not([data-gone])"))}
/* Coloca las tarjetas de debajo; p = 0..1 cuánto ha avanzado la de arriba */
function layStack(p,anim){var cs=stackCards(),n=cs.length;for(var i=0;i<n-1;i++){var depth=n-1-i,d=Math.max(0,depth-p);
  var c=cs[i];c.style.transition=anim?"transform .32s cubic-bezier(.2,.9,.3,1.15)":"none";c.style.transform="translate3d(0,"+(d*10)+"px,0) scale("+(1-d*.04)+")"}}

fling=function(dir,vx,vy){var c=topCard();if(!c||c.dataset.gone)return;c.dataset.gone=1;
 buzz(dir===-1?8:dir===2?[10,30,10,30,10]:[12,40,12]);
 var W=window.innerWidth,cur=c._xy||[0,0],sp=Math.max(.9,Math.min(3,Math.abs(dir===2?vy||0:vx||0)||1.1)),
  tx=dir===2?cur[0]:dir*(W*1.3),ty=dir===2?-window.innerHeight*1.1:cur[1]+(vy||0)*120,rot=dir===2?0:dir*(30)*(c._rs||1),
  dur=Math.round(Math.max(180,Math.min(420,(W*1.2)/sp)));
 c.style.transition="transform "+dur+"ms cubic-bezier(.2,.6,.4,1),opacity "+dur+"ms";
 c.style.transform="translate3d("+tx+"px,"+ty+"px,0) rotate("+rot+"deg)";c.style.opacity="0";
 var st=c.querySelector(dir===2?".stamp.s":dir===1?".stamp.l":".stamp.n");if(st)st.style.opacity=1;
 layStack(1,true);
 var id=c.dataset.id,pp=person(id);S.seen[S.mode+id]=1;save();LAST_PASS=dir===-1?{id:id,mode:S.mode}:null;
 function next(m){setTimeout(function(){if(m)matchWith(id);else{var y=window.scrollY;vComp();window.scrollTo(0,y)}},Math.max(0,dur-40))}
 if(pp&&pp.remote){swipeRemote(id,dir).then(next);return}
 next(dir!==-1&&(dir===2||Math.random()<.6))};

drag=function(){var c=topCard();if(!c||c._drag)return;c._drag=1;
 if(!c.querySelector(".stamp.s"))c.insertAdjacentHTML("beforeend",'<span class="stamp s">SUPER ⭐</span>');
 var on=false,x0=0,y0=0,dx=0,dy=0,raf=0,hist=[],armed=0,lock=null;
 function paint(){raf=0;var W=c.offsetWidth||320,H=c.offsetHeight||430,rot=dx/W*18*c._rs;
  c.style.transform="translate3d("+dx+"px,"+dy+"px,0) rotate("+rot+"deg)";c._xy=[dx,dy];
  var l=Math.max(0,Math.min(1,dx/(W*SW.TH))),n=Math.max(0,Math.min(1,-dx/(W*SW.TH))),s=Math.max(0,Math.min(1,-dy/(H*SW.UP)))*(Math.abs(dx)<W*.2?1:0);
  c.querySelector(".stamp.l").style.opacity=l;c.querySelector(".stamp.n").style.opacity=n;c.querySelector(".stamp.s").style.opacity=s;
  layStack(Math.min(1,Math.max(Math.abs(dx)/(W*SW.TH),s)),false);
  var now=l>=1||n>=1||s>=1;if(now&&!armed)buzz(6);armed=now}
 c.addEventListener("pointerdown",function(e){if(c.dataset.gone||e.button>0)return;on=true;lock=null;x0=e.clientX;y0=e.clientY;dx=dy=0;hist=[[e.timeStamp,0,0]];
  var r=c.getBoundingClientRect();c._rs=(e.clientY-r.top)<r.height/2?1:-1;c.style.transition="none";c.style.willChange="transform"});
 c.addEventListener("pointermove",function(e){if(!on)return;var nx=e.clientX-x0,ny=e.clientY-y0;
  if(!lock){if(Math.abs(nx)+Math.abs(ny)<6)return;lock=(Math.abs(ny)>Math.abs(nx)*1.3&&ny>0)?"scroll":"card";if(lock==="card")try{c.setPointerCapture(e.pointerId)}catch(_){}}
  if(lock==="scroll"){on=false;return}
  dx=nx;dy=ny<0?ny:ny*.35;hist.push([e.timeStamp,dx,dy]);if(hist.length>6)hist.shift();if(!raf)raf=requestAnimationFrame(paint)});
 function end(e){if(!on)return;on=false;if(raf){cancelAnimationFrame(raf);raf=0;paint()}if(lock!=="card"){return}
  var W=c.offsetWidth||320,H=c.offsetHeight||430,a=hist[0],b=hist[hist.length-1],dt=Math.max(16,b[0]-a[0]),vx=(b[1]-a[1])/dt,vy=(b[2]-a[2])/dt;
  if(dx>W*SW.TH||(vx>SW.VEL&&dx>20))return fling(1,vx,vy);
  if(dx<-W*SW.TH||(vx<-SW.VEL&&dx<-20))return fling(-1,vx,vy);
  if((-dy>H*SW.UP||(vy<-SW.VEL&&dy<-30))&&Math.abs(dx)<W*.2)return fling(2,vx,vy);
  /* vuelta elástica */
  c.style.transition="transform .45s cubic-bezier(.18,.89,.32,1.28)";c.style.transform="translate3d(0,0,0) rotate(0deg)";c._xy=[0,0];
  c.querySelectorAll(".stamp").forEach(function(s){s.style.transition="opacity .2s";s.style.opacity=0});layStack(0,true);armed=0}
 c.addEventListener("pointerup",end);c.addEventListener("pointercancel",end)};

/* ↺ Deshacer el último «pasar» */
function undoPass(){var u=LAST_PASS;if(!u){toast(t("undo_none"));return}LAST_PASS=null;delete S.seen[u.mode+u.id];save();buzz(10);
 if(cloud())try{sb.from("swipes").delete().eq("from_id",ME_ID).eq("to_id",u.id).eq("mode",u.mode).eq("action","pass").then(function(){},function(){})}catch(e){}
 S._undoId=u.id;var y=window.scrollY;vComp();window.scrollTo(0,y)}
/* Al pintar: botón deshacer y, si venimos de deshacer, la tarjeta vuelve desde la izquierda */
var _deck13=deck;deck=function(){var d=_deck13();if(S._undoId){var i=d.findIndex(function(p){return p.id===S._undoId});if(i>0){var p=d.splice(i,1)[0];d.unshift(p)}}return d};
var _vComp13=vComp;vComp=function(){_vComp13.apply(this,arguments);var a=document.querySelector("#view .acts");
 if(a&&!$("bUndo")){a.insertAdjacentHTML("afterbegin",'<button class="ab sm" id="bUndo" aria-label="'+esc(t("undo"))+'" title="'+esc(t("undo"))+'">↺</button>');$("bUndo").onclick=undoPass;$("bUndo").classList.toggle("off",!LAST_PASS)}
 var c=topCard();if(c){c._rs=1;layStack(0,false);c.style.transform="";
  if(S._undoId&&c.dataset.id===S._undoId){c.style.transition="none";c.style.transform="translate3d(-120%,0,0) rotate(-25deg)";c.getBoundingClientRect();
   c.style.transition="transform .45s cubic-bezier(.18,.89,.32,1.2)";c.style.transform="translate3d(0,0,0) rotate(0deg)"}}
 S._undoId=null};

/* El match entra con animación */
var _matchWith13=matchWith;matchWith=function(id){_matchWith13.apply(this,arguments);var sh=document.querySelector("#ov .sheet");if(sh)sh.classList.add("mfx")};

(function(){var s=document.createElement("style");s.textContent=
 ".pc{touch-action:pan-y;will-change:transform;transition:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;backface-visibility:hidden}"+
 ".pc .ph{-webkit-user-drag:none}.stamp{transition:none;pointer-events:none;z-index:5}"+
 ".stamp.s{left:50%;top:auto;bottom:38%;transform:translateX(-50%) rotate(-4deg);color:#C9A23A;border-color:#C9A23A;opacity:0;font-size:24px;white-space:nowrap}"+
 ".acts{align-items:center}.ab{transition:transform .12s cubic-bezier(.2,.9,.3,1.4)}.ab:active{transform:scale(.88)}"+
 ".ab.sm{width:46px;height:46px;font-size:22px;color:#B07A1E;font-weight:800}.ab.sm.off{opacity:.45}"+
 "@keyframes mpop{0%{transform:scale(.6) translateY(30px);opacity:0}60%{transform:scale(1.06)}100%{transform:none;opacity:1}}"+
 "@keyframes mbeat{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}"+
 ".sheet.mfx{animation:mpop .5s cubic-bezier(.2,.9,.3,1.2)}.sheet.mfx h2{animation:mbeat 1s ease-in-out 2}";document.head.appendChild(s)})();
try{if(S&&S.me&&(S.tab==="comp"||S.tab==="date")&&$("view"))go(S.tab)}catch(e){}
/* La tarjeta de arriba es la última que no se ha ido (por si se cierra el match tocando fuera) */
topCard=function(){var c=stackCards();return c[c.length-1]};
var _closeModal13=closeModal;closeModal=function(){var r=_closeModal13.apply(this,arguments);if((S.tab==="comp"||S.tab==="date")&&document.querySelector("#stack .pc[data-gone]")){var y=window.scrollY;vComp();window.scrollTo(0,y)}return r};

/* Que la tarjeta y los botones quepan enteros en pantalla, como en las apps de citas, sin tener que bajar */
function fitStack(){var st=$("stack"),a=document.querySelector("#view .acts"),nav=$("nav"),hd=document.querySelector("header");if(!st||!a)return;
 var hB=hd?Math.max(0,hd.getBoundingClientRect().bottom):60,navH=nav?Math.max(nav.getBoundingClientRect().height,window.innerHeight-nav.getBoundingClientRect().top):70,aH=a.getBoundingClientRect().height||64;
 var h=Math.max(340,Math.min(580,Math.round(window.innerHeight-hB-aH-navH-30)));st.style.height=h+"px";
 /* al abrir la pestaña, bajar lo justo para que se vea la tarjeta entera con sus botones */
 if(window.scrollY<5&&!$("modeVid")){var r=st.getBoundingClientRect(),need=r.top+h+aH+18-(window.innerHeight-navH);if(need>0)window.scrollTo(0,Math.min(need,Math.max(0,r.top-hB-8)))}}
var _vComp13b=vComp;vComp=function(){_vComp13b.apply(this,arguments);fitStack();clearTimeout(fitStack.t);fitStack.t=setTimeout(fitStack,350)};
window.addEventListener("resize",function(){if(S&&(S.tab==="comp"||S.tab==="date"))fitStack()});
try{if(S&&S.me&&(S.tab==="comp"||S.tab==="date"))requestAnimationFrame(fitStack)}catch(e){}
