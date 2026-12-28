/* XACOBEUSLOVE · mapa, mascotas, citas, mensajes, nube e inicio · v6.0 */
/* ========== MAPA, CHECKPOINTS, MASCOTAS Y REGALOS ========== */
var COORD={"Sarria":[42.781,-7.414],"Portomarín":[42.807,-7.616],"Palas de Rei":[42.873,-7.869],"Arzúa":[42.927,-8.163],"O Pedrouzo":[42.905,-8.36],"Santiago de Compostela":[42.8806,-8.5448],"Tui":[42.047,-8.644],"O Porriño":[42.161,-8.62],"Redondela":[42.283,-8.609],"Pontevedra":[42.431,-8.644],"Caldas de Reis":[42.604,-8.642],"Padrón":[42.739,-8.66],"A Guarda":[41.901,-8.874],"Oia":[42.001,-8.874],"Baiona":[42.118,-8.85],"Vigo":[42.24,-8.72],"Ribadeo":[43.536,-7.04],"Lourenzá":[43.471,-7.298],"Abadín":[43.364,-7.474],"Vilalba":[43.298,-7.681],"Baamonde":[43.176,-7.758],"Sobrado dos Monxes":[43.038,-8.023],"Lugo":[43.012,-7.556],"San Romao da Retorta":[42.951,-7.735],"Melide":[42.914,-8.014],"Ferrol":[43.484,-8.233],"Pontedeume":[43.407,-8.17],"Betanzos":[43.28,-8.211],"Hospital de Bruma":[43.115,-8.33],"Sigüeiro":[42.968,-8.443],"Ourense":[42.336,-7.864],"Cea":[42.468,-7.988],"Castro Dozón":[42.583,-8.02],"Silleda":[42.697,-8.246],"Ponte Ulla":[42.784,-8.413],"Monforte de Lemos":[42.522,-7.514],"Chantada":[42.609,-7.771],"Rodeiro":[42.651,-7.95],"A Laxe":[42.66,-8.11],"A Gudiña":[42.06,-7.139],"Laza":[42.061,-7.461],"Xunqueira de Ambía":[42.205,-7.735],"Negreira":[42.909,-8.737],"Olveiroa":[42.982,-9.098],"Fisterra":[42.905,-9.264],"Muxía":[43.104,-9.218],"Armenteira":[42.459,-8.746],"Vilanova de Arousa":[42.563,-8.828],"Pontecesures":[42.719,-8.651]};
var GAL=[[43.536,-7.04],[43.57,-7.26],[43.66,-7.36],[43.66,-7.59],[43.79,-7.69],[43.74,-7.87],[43.66,-8.06],[43.5,-8.2],[43.47,-8.25],[43.37,-8.4],[43.32,-8.81],[43.22,-8.99],[43.13,-9.18],[43.1,-9.22],[42.88,-9.27],[42.82,-9.1],[42.77,-9.06],[42.79,-8.89],[42.55,-9.0],[42.6,-8.77],[42.49,-8.87],[42.4,-8.81],[42.26,-8.78],[42.24,-8.72],[42.12,-8.85],[41.9,-8.87],[42.05,-8.64],[42.08,-8.5],[42.11,-8.32],[42.11,-8.2],[41.87,-8.1],[41.81,-7.88],[41.87,-7.6],[41.93,-7.44],[41.95,-7.2],[42.0,-6.9],[42.1,-6.75],[42.4,-6.85],[42.73,-7.02],[42.9,-6.9],[43.1,-6.95],[43.3,-7.0]];
var MASC=["Bordón","Chuvia","Cuncha","Cabaza","Estrela","Mochila","Frecha","Queixiño","Farol","Botafumeiro"];
var TEST=/[?&]prueba/.test(location.search),GPS=null;
function hsh(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h}
function mascOf(town){if(/^Santiago/.test(town))return 9;if(town==="Fisterra"||town==="Muxía")return 8;return hsh(town)%8}
function townsList(c){var r=stagesOf(c),a=r.map(function(s){return s.a});a.push(r[r.length-1].b);return a}
function kmTo(a,b){var r=Math.PI/180,dl=(b[0]-a[0])*r,dg=(b[1]-a[1])*r,x=Math.sin(dl/2)*Math.sin(dl/2)+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dg/2)*Math.sin(dg/2);return 12742*Math.asin(Math.sqrt(x))}
function getGPS(cb){if(!navigator.geolocation){toast(t("loc_err"));return}toast(t("loc_wait"));
 navigator.geolocation.getCurrentPosition(function(p){GPS=[p.coords.latitude,p.coords.longitude];cb(GPS)},function(){toast(t("loc_err"))},{enableHighAccuracy:true,timeout:15000,maximumAge:60000})}
function myMasc(){var a=[];for(var k in (S.masc||{}))a.push(S.masc[k]);(S.gotGifts||[]).forEach(function(g){a.push(g)});return a}
function mascotSVG(i,z,dim){var W=dim?"#DDD3C6":"url(#wd)",H=dim?"#D2C6B7":"url(#wd2)",acc="";
 if(!dim)acc=['<path d="M13 30v26" stroke="#7A4A22" stroke-width="2.4" stroke-linecap="round"/><circle cx="13" cy="29" r="2.3" fill="#8B5A2B"/>',
 '<path d="M37 33q9-9 18 0z" fill="#2F6FA8"/><path d="M46 33v13q0 3-3 3" stroke="#5A3417" stroke-width="1.6" fill="none"/>',
 '<path d="M30 47l-6-8q6-4 12 0z" fill="#F4E7C8" stroke="#B8935A" stroke-width=".8"/><path d="M30 47l-3-8M30 47v-9M30 47l3-8" stroke="#B8935A" stroke-width=".6"/>',
 '<path d="M40 32v4" stroke="#5A3417"/><circle cx="40" cy="38" r="2.6" fill="#D9A441"/><circle cx="40" cy="43.5" r="3.6" fill="#D9A441"/>',
 '<path d="M48 4l2.2 4.6 5 .6-3.7 3.4 1 5-4.5-2.5-4.5 2.5 1-5-3.7-3.4 5-.6z" fill="#F4C430"/>',
 '<rect x="36" y="31" width="10" height="14" rx="3" fill="#3D6E9E"/><path d="M37 35h8" stroke="#2A4F74"/>',
 '<rect x="41" y="38" width="15" height="16" rx="2" fill="#9A9A8E"/><path d="M48.5 40l4 5h-2.5v6h-3v-6h-2.5z" fill="#F4C430"/>',
 '<path d="M40 45q4-13 8 0z" fill="#F2D16B" stroke="#C9A43A" stroke-width=".7"/>',
 '<path d="M44 34q2.5-4 5 0" stroke="#3A2A12" fill="none"/><rect x="42" y="34" width="9" height="11" rx="1.5" fill="#F6C945" stroke="#3A2A12"/><path d="M44 37h5M44 40h5" stroke="#E08A00" stroke-width=".8"/>',
 '<path d="M41 30l4 10" stroke="#777" stroke-width=".8"/><circle cx="45.5" cy="43" r="4" fill="#C9CCD1" stroke="#6E7378"/><path d="M48 39q3-3 1-6q3 1 2-4" stroke="#B9C0C8" fill="none" stroke-width="1.2"/>'][i];
 return '<svg width="'+z+'" height="'+z+'" viewBox="0 0 60 60" role="img" aria-label="'+MASC[i]+'">'+(i===5?acc:'')+
 '<path d="M22 31 16 53q14 4 28 0L38 31z" fill="'+W+'"/><ellipse cx="24" cy="55" rx="3.4" ry="2.2" fill="'+W+'"/><ellipse cx="36" cy="55" rx="3.4" ry="2.2" fill="'+W+'"/>'+
 '<circle cx="30" cy="24" r="10.5" fill="'+W+'"/><path d="M13 19.5Q30 1 47 19.5q-4-2.5-8.5 0-4.5-2.5-8.5 0-4.5-2.5-8.5 0-4-2.5-8.5 0z" fill="'+H+'"/>'+
 (dim?'<text x="30" y="29" text-anchor="middle" font-size="10" font-weight="800" fill="#B4A693">?</text>':'<circle cx="25.5" cy="25" r="3.6" fill="#fff"/><circle cx="34.5" cy="25" r="3.6" fill="#fff"/><circle cx="25.5" cy="25" r="2.5" fill="#2E8C8C"/><circle cx="34.5" cy="25" r="2.5" fill="#2E8C8C"/><circle cx="25.5" cy="25" r="1.1" fill="#111"/><circle cx="34.5" cy="25" r="1.1" fill="#111"/><circle cx="26.3" cy="24" r=".6" fill="#fff"/><circle cx="35.3" cy="24" r=".6" fill="#fff"/><path d="M28 30.5q2 1.4 4 0" stroke="#5A3417" stroke-width=".9" fill="none" stroke-linecap="round"/>')+
 (i!==5?acc:'')+'</svg>'}
function giftsAt(ci,town){return (R.giftsIn||[]).filter(function(g){return !g.picked&&camIdx(g.camino)===ci&&g.town===town})}
function matesOn(c){var ci=camIdx(c),a=[],seen={};
 Object.keys(S.chats).forEach(function(id){var p=person(id);if(p&&!S.blocked[id]&&camIdx(p.cam||S.me.camino)===ci){a.push(p);seen[id]=1}});
 (cloud()?R.people:[]).forEach(function(p){if(a.length<9&&!seen[p.id]&&!S.blocked[p.id]&&camIdx(p.cam)===ci&&minsAgo(p)<1440){a.push(p);seen[p.id]=1}});
 return a.slice(0,9)}
function camSelect(id){return'<select id="'+id+'" style="margin-bottom:10px">'+CAMINOS.map(function(x){return'<option value="'+x+'"'+(camIdx(x)===camIdx(S.me.camino)?" selected":"")+'>'+camName(x)+'</option>'}).join("")+'</select>'}
function mapSVG(c){var ci=camIdx(c),T=townsList(c),pts=T.map(function(x){return COORD[x]}).filter(Boolean);if(!pts.length)return"";
 var la=pts.map(function(p){return p[0]}),lo=pts.map(function(p){return p[1]});if(GPS&&kmTo(GPS,pts[0])<120){la.push(GPS[0]);lo.push(GPS[1])}
 var k=.735,pad=.1,x0=(Math.min.apply(0,lo)-pad)*k,x1=(Math.max.apply(0,lo)+pad)*k,y0=-(Math.max.apply(0,la)+pad),y1=-(Math.min.apply(0,la)-pad),w=x1-x0,h=y1-y0,d;
 x1+=w*.28;w=x1-x0;if(w<h*.9){d=(h*.9-w)/2;x0-=d;w=h*.9}if(h<w*.62){d=(w*.62-h)/2;y0-=d;h=w*.62}
 var u=w/100;function P(p){return(p[1]*k).toFixed(4)+","+(-p[0]).toFixed(4)}function X(p){return P(p).split(",")}
 var g='<svg viewBox="'+x0+' '+y0+' '+w+' '+h+'" class="map" role="img" aria-label="'+esc(camName(c))+'"><rect x="'+x0+'" y="'+y0+'" width="'+w+'" height="'+h+'" fill="#EEE8DC"/>'+(Math.min.apply(0,la)>41.4&&Math.max.apply(0,lo)<-6.4?'<path d="M'+[[44.6,-7.04]].concat(GAL.slice(0,26),[[41,-8.85],[41,-10.7],[44.6,-10.7]]).map(P).join("L")+'Z" fill="#CFE6F2"/>':'')+
  '<path d="M'+GAL.map(P).join("L")+'Z" fill="#E6F0DA" stroke="#9DBF8F" stroke-width="'+(u*.4)+'"/>';
 ROUTES.forEach(function(r,j){if(j===ci)return;var q=townsList(CAMINOS[j]).map(function(x){return COORD[x]}).filter(Boolean);
  g+='<polyline points="'+q.map(P).join(" ")+'" fill="none" stroke="#C8B48A" stroke-width="'+(u*.45)+'" stroke-dasharray="'+u+' '+u+'"/>'});
 var line=pts.map(P).join(" "),dn=pts.slice(0,Math.max(1,S.me.stage));
 g+='<polyline points="'+line+'" fill="none" stroke="#fff" stroke-width="'+(u*2.4)+'" stroke-linejoin="round" stroke-linecap="round"/><polyline points="'+line+'" fill="none" stroke="#E0A526" stroke-width="'+(u*1.4)+'" stroke-linejoin="round" stroke-linecap="round"/>';
 if(dn.length>1)g+='<polyline points="'+dn.map(P).join(" ")+'" fill="none" stroke="#1F7A4D" stroke-width="'+(u*1.4)+'" stroke-linejoin="round" stroke-linecap="round"/>';
 var placed=[],fs=u*3.3,mk=S.me&&typeof meMarkPos==="function"?meMarkPos(c,u):null;if(mk)placed.push([mk.x-mk.r*2.7,mk.y-mk.r*1.5,mk.x+mk.r*2.7,mk.y+mk.r+u*3.4]);var dots=T.map(function(x){var q=COORD[x];return q?X(q).map(Number):null}).filter(Boolean);
 function hit(b){for(var j=0;j<placed.length;j++){var o=placed[j];if(b[0]<o[2]&&b[2]>o[0]&&b[1]<o[3]&&b[3]>o[1])return 1}for(var k2=0;k2<dots.length;k2++){var d=dots[k2];if(d[0]>b[0]-u*1.2&&d[0]<b[2]+u*1.2&&d[1]>b[1]-u*1.2&&d[1]<b[3]+u*1.2)return 1}return b[0]<x0||b[2]>x0+w||b[1]<y0||b[3]>y0+h}
 /* coloca cada nombre donde no tape a otro nombre ni a un punto de la ruta */
 function lab(x,y,s,opt){var tw=s.length*fs*.56,c=[[x+u*2,y-u*1.6,"start"],[x+u*2,y+u*4.4,"start"],[x-u*2,y-u*1.6,"end"],[x-u*2,y+u*4.4,"end"],[x,y-u*3.2,"middle"],[x,y+u*6,"middle"]];
  var best=null,bo=1e9;for(var n=0;n<c.length;n++){var L0=c[n][2]==="start"?c[n][0]:c[n][2]==="end"?c[n][0]-tw:c[n][0]-tw/2,bx=[L0,c[n][1]-fs*.85,L0+tw,c[n][1]+fs*.2];if(!hit(bx)){placed.push(bx);return c[n]}
   var ov=0;placed.forEach(function(o){var ix=Math.min(bx[2],o[2])-Math.max(bx[0],o[0]),iy=Math.min(bx[3],o[3])-Math.max(bx[1],o[1]);if(ix>0&&iy>0)ov+=ix*iy});if(bx[0]<x0||bx[2]>x0+w)ov+=1e6;if(ov<bo){bo=ov;best=[c[n],bx]}}
  if(opt)return null;placed.push(best[1]);return best[0]}
 var kL=T.length>14?Math.ceil(T.length/8):1,sI=S.me.stage-1;
 T.forEach(function(town,i){var p=COORD[town];if(!p)return;var got=S.masc&&S.masc[ci+":"+town],cur=i===sI,gi=giftsAt(ci,town).length,xy=X(p),nm=town.replace(" de Compostela","").replace(" (en barco)","")+(gi?" 🎁":"");
  /* en los Caminos largos solo se rotulan el inicio, el final, tu zona y algunos pueblos repartidos */
  if(!(kL===1||i===0||i===T.length-1||Math.abs(i-sI)<=1||gi||got||i%kL===0)){g+='<circle cx="'+xy[0]+'" cy="'+xy[1]+'" r="'+(u*1.2)+'" fill="#fff" stroke="#3A2A12" stroke-width="'+(u*.35)+'"/>';return}
  /* en los Caminos largos, un nombre que no cabe sin tapar a otro se omite (salvo inicio, final y tu etapa) */
  var lp=lab(+xy[0],+xy[1],nm,kL>1&&!(i===0||i===T.length-1||Math.abs(i-sI)<=1||gi));
  if(!lp){g+='<circle cx="'+xy[0]+'" cy="'+xy[1]+'" r="'+(u*(cur?2.3:1.7))+'" fill="'+(got?"#1F7A4D":cur?"#1F74B8":"#fff")+'" stroke="#3A2A12" stroke-width="'+(u*.4)+'"/>';return}
  g+='<circle cx="'+xy[0]+'" cy="'+xy[1]+'" r="'+(u*(cur?2.3:1.7))+'" fill="'+(got?"#1F7A4D":cur?"#1F74B8":"#fff")+'" stroke="#3A2A12" stroke-width="'+(u*.4)+'"/>'+
  '<text x="'+lp[0]+'" y="'+lp[1]+'" text-anchor="'+lp[2]+'" font-size="'+fs+'" font-weight="'+(cur?800:600)+'" fill="#2B2116" paint-order="stroke" stroke="#fff" stroke-width="'+(u*.9)+'" font-family="system-ui">'+esc(nm)+'</text>'});
 matesOn(c).forEach(function(p,n){var q=COORD[T[Math.min(Math.max(p.st||1,1),T.length)-1]];if(!q)return;var xy=X(q),ox=-u*(4+(n%3)*3.4),oy=-u*(3.6+Math.floor(n/3)*3.4);
  g+='<circle cx="'+(+xy[0]+ox)+'" cy="'+(+xy[1]+oy)+'" r="'+(u*1.7)+'" fill="'+col(p.id)+'" stroke="#fff" stroke-width="'+(u*.4)+'"/><text x="'+(+xy[0]+ox)+'" y="'+(+xy[1]+oy+u*.85)+'" font-size="'+(u*2.3)+'" text-anchor="middle" fill="#fff" font-weight="800" font-family="system-ui">'+esc(p.n.charAt(0))+'</text>'});
 if(GPS){var xy=X(GPS);g+='<circle cx="'+xy[0]+'" cy="'+xy[1]+'" r="'+(u*4)+'" fill="#1F74B8" class="pulse"/><circle cx="'+xy[0]+'" cy="'+xy[1]+'" r="'+(u*1.7)+'" fill="#1F74B8" stroke="#fff" stroke-width="'+(u*.6)+'"/><text x="'+xy[0]+'" y="'+(+xy[1]-u*3)+'" font-size="'+(u*3)+'" text-anchor="middle" font-weight="800" fill="#1F74B8" paint-order="stroke" stroke="#fff" stroke-width="'+(u*.8)+'" font-family="system-ui">'+t("you")+'</text>'}
 return g+'</svg>'}
function vMap(){var c=S.me.camino,ci=camIdx(c),T=townsList(c),RS=stagesOf(c),tot=0,done=0;RS.forEach(function(s){tot+=s.km;if(s.id<S.me.stage)done+=s.km});
 var h='<h2>🗺️ '+t("map_t")+'</h2><p class="sub">'+t("map_s")+'</p>'+camSelect("mCam")+'<div class="card" style="padding:6px">'+mapSVG(c)+'</div>'+
 '<div class="card"><div class="row"><div class="grow"><b>'+esc(camName(c))+'</b><div style="font-size:13px;color:var(--mut)">'+t("done_km").replace("{a}",done).replace("{b}",tot)+'</div></div><button class="btn s" id="mGps">'+t("where")+'</button></div><div class="bar"><i style="width:'+Math.round(done/tot*100)+'%;background:var(--green)"></i></div></div>';
 var gw=(R.giftsIn||[]).filter(function(g){return !g.picked});
 if(gw.length){h+='<h3 class="h3">'+t("gifts_wait")+'</h3>';gw.forEach(function(g){var p=person(g.from_id);h+='<div class="card row">'+mascotSVG(g.mascot,52)+'<div class="grow"><b>'+MASC[g.mascot]+'</b><div style="font-size:13px;color:var(--mut)">'+esc(p?p.n:t("someone"))+' · 📍 '+esc(g.town)+'</div><div style="font-size:12px;color:var(--mut)">'+esc(camName(g.camino))+'</div></div></div>'})}
 h+='<h3 class="h3">'+t("cp_t")+'</h3>';
 T.forEach(function(town,i){var got=S.masc&&S.masc[ci+":"+town],m=mascOf(town),gi=giftsAt(ci,town).length;
  h+='<div class="card row cp'+(i===S.me.stage-1?" cur":"")+'">'+mascotSVG(m,46,!got)+'<div class="grow"><b>'+esc(town)+(gi?' 🎁':'')+'</b><div style="font-size:13px;color:var(--mut)">'+(got?MASC[m]:t("stage_lbl")+' '+Math.min(i+1,RS.length))+'</div></div>'+(got?'<span class="tag g">'+t("got")+'</span>':'<button class="btn s g" data-ck="'+esc(town)+'">'+t("checkin")+'</button>')+'</div>'});
 var mine=myMasc();h+='<h3 class="h3">'+t("my_masc")+' ('+mine.length+')</h3>'+(mine.length?'<div class="mgrid">'+mine.map(function(x){return'<div class="mi">'+mascotSVG(x.m,64)+'<b>'+MASC[x.m]+'</b><small>'+esc(x.from?"🎁 "+x.from:x.town)+'</small></div>'}).join("")+'</div>':'<p class="sub">'+t("gift_none")+'</p>');
 $("view").innerHTML=h;
 $("mCam").onchange=function(){saveMe({camino:this.value,stage:1},"cam_saved").then(vMap)};
 $("mGps").onclick=function(){getGPS(function(){vMap()})};
 $("view").querySelectorAll("[data-ck]").forEach(function(b){b.onclick=function(){checkin(b.dataset.ck)}});}
function checkin(town){var q=COORD[town];if(TEST){doCheck(town);return}
 getGPS(function(g){var d=kmTo(g,q);if(d>2){toast(t("too_far").replace("{t}",town).replace("{n}",d<10?d.toFixed(1):Math.round(d)));vMap();return}doCheck(town)})}
function doCheck(town){var c=S.me.camino,ci=camIdx(c),T=townsList(c),key=ci+":"+town;S.masc=S.masc||{};if(S.masc[key])return;
 var m=mascOf(town),st=Math.min(T.indexOf(town)+1,stagesOf(c).length);S.masc[key]={m:m,town:town,at:Date.now()};S.me.stage=st;save();drawNav();
 if(cloud()){sb.from("checkins").insert({user_id:ME_ID,camino:c,town:town,mascot:m}).then(function(){});upMe({stage:st})}
 var lines="";giftsAt(ci,town).forEach(function(g){var p=person(g.from_id),nm=p?p.n:t("someone");g.picked=true;S.gotGifts=S.gotGifts||[];S.gotGifts.push({m:g.mascot,town:town,from:nm});
  if(cloud()&&g.id)sb.from("gifts").update({picked:true,picked_at:new Date().toISOString()}).eq("id",g.id).then(function(){});
  lines+='<div class="row" style="justify-content:center;margin-top:10px;text-align:left">'+mascotSVG(g.mascot,56)+'<b>'+esc(t("gift_pick").replace("{m}",MASC[g.mascot]).replace("{n}",nm))+'</b></div>'});
 save();
 buzz([20,50,20]);shells(18,["S","✨","🌟","S"]);
 modal('<div style="text-align:center"><div class="pop">'+mascotSVG(m,150)+'</div><h2>'+t("new_masc")+'</h2><p class="sub">'+esc(t("masc_got").replace("{m}",MASC[m]).replace("{t}",town))+'</p>'+lines+'<br><button class="btn g full" id="mOk">'+t("close")+'</button></div>');
 $("mOk").onclick=function(){closeModal();vMap()}}
function openGift(pid){var p=person(pid),mine=myMasc();if(!p)return;if(!mine.length){toast(t("gift_none"));return}
 var uniq=[];mine.forEach(function(x){if(uniq.indexOf(x.m)<0)uniq.push(x.m)});
 var pc=p.cam||S.me.camino,T=townsList(pc),def=T[Math.min(Math.max(p.st||1,1),T.length-1)],sel=uniq[0];
 modal('<h2>'+esc(t("gift_t").replace("{n}",p.n))+'</h2><p class="sub">'+t("gift_s")+'</p><div class="mgrid">'+uniq.map(function(m,i){return'<button type="button" class="mi'+(i?"":" on")+'" data-gm="'+m+'">'+mascotSVG(m,60)+'<b>'+MASC[m]+'</b></button>'}).join("")+'</div>'+
  '<label>'+t("gift_where")+' · '+esc(camName(pc))+'</label><select id="gT">'+T.map(function(x){return'<option value="'+esc(x)+'"'+(x===def?" selected":"")+'>'+esc(x)+'</option>'}).join("")+'</select><br><br><button class="btn g full" id="gS">'+t("gift_btn")+'</button><br><br><button class="btn o full" id="gC">'+t("m_cancel")+'</button>');
 document.querySelectorAll("[data-gm]").forEach(function(b){b.onclick=function(){document.querySelectorAll("[data-gm]").forEach(function(x){x.classList.remove("on")});b.classList.add("on");sel=+b.dataset.gm}});
 $("gC").onclick=closeModal;
 $("gS").onclick=async function(){var town=$("gT").value;$("gS").disabled=true;
  if(p.remote&&cloud()){var r=await sb.from("gifts").insert({from_id:ME_ID,to_id:pid,mascot:sel,camino:pc,town:town});if(r.error){toast(t("err_net"));$("gS").disabled=false;return}}
  closeModal();toast(t("gift_sent").replace("{m}",MASC[sel]).replace("{n}",p.n).replace("{t}",town));
  var c=topCard();if(c&&c.dataset.id===pid&&(S.tab==="comp"||S.tab==="date"))fling(2)}}
async function loadGifts(){var q=await sb.from("gifts").select("id,from_id,mascot,camino,town,picked").eq("to_id",ME_ID).limit(200);if(q.error)return;R.giftsIn=q.data||[];
 var miss=[];R.giftsIn.forEach(function(g){if(!person(g.from_id)&&miss.indexOf(g.from_id)<0)miss.push(g.from_id)});
 if(miss.length){var p=await sb.from("profiles").select(PCOLS).in("id",miss);(p.data||[]).forEach(function(r){R.people.push(mapProfile(r))})}
 S.gotGifts=R.giftsIn.filter(function(g){return g.picked}).map(function(g){var p=person(g.from_id);return{m:g.mascot,town:g.town,from:p?p.n:t("someone")}})}
async function loadCheckins(){var q=await sb.from("checkins").select("camino,town,mascot").eq("user_id",ME_ID).limit(500);if(q.error)return;S.masc=S.masc||{};
 (q.data||[]).forEach(function(x){S.masc[camIdx(x.camino)+":"+x.town]={m:x.mascot,town:x.town}})}

/* ========== CITAS +18: VISITAS ========== */
function recordVisit(id){var p=person(id);if(!p||!p.remote||!cloud())return;S.vis=S.vis||{};var k=id+"|"+new Date().toDateString();if(S.vis[k])return;S.vis[k]=1;save();
 sb.from("visits").insert({viewer_id:ME_ID,viewed_id:id}).then(function(){})}
async function loadVisits(){var q=await sb.from("visits").select("viewer_id,at").eq("viewed_id",ME_ID).order("at",{ascending:false}).limit(80);if(q.error)return;R.visits=q.data||[];
 var miss=[];R.visits.forEach(function(v){if(!person(v.viewer_id)&&miss.indexOf(v.viewer_id)<0)miss.push(v.viewer_id)});
 if(miss.length){var p=await sb.from("profiles").select(PCOLS).in("id",miss);(p.data||[]).forEach(function(r){R.people.push(mapProfile(r))})}}
function visList(){if(cloud()){var seen={};return (R.visits||[]).filter(function(v){if(seen[v.viewer_id]||S.blocked[v.viewer_id]||!person(v.viewer_id))return false;seen[v.viewer_id]=1;return true}).map(function(v){return{p:person(v.viewer_id),m:Math.max(0,Math.round((Date.now()-new Date(v.at).getTime())/60000)),at:new Date(v.at).getTime()}})}
 return PEOPLE.filter(function(p){return p.modes.indexOf("date")>-1&&seekOk(p)}).map(function(p,i){return{p:p,m:[6,45,190,1500][i%4],at:0}})}
function newVis(){if(!S.me||S.me.modes.indexOf("date")<0)return 0;var s=S.visSeen||0;return visList().filter(function(v){return cloud()?v.at>s:!s}).length}
function agoTxt(m){return m<60?t("ago_m").replace("{n}",m):m<1440?t("h_ago").replace("{n}",Math.round(m/60)):t("d_ago").replace("{n}",Math.round(m/1440))}
function vVisits(head){var Lv=visList(),h=head+(cloud()?'':'<div class="demo">'+t("demo")+'</div>');S.visSeen=Date.now();save();
 if(!Lv.length)h+='<div class="card empty">👀<br><br>'+t("vis_none")+'</div>';
 Lv.forEach(function(v){var p=v.p,gf=(R.giftsIn||[]).some(function(g){return g.from_id===p.id});
  h+='<div class="card row"><div class="av" style="background:'+col(p.id)+'">'+esc(p.n.charAt(0))+'</div><div class="grow"><b>'+esc(p.n)+(p.age?', '+p.age:'')+' '+esc(p.c||p.country)+'</b><br>'+shell(p)+(gf?' 🎁':'')+'<div style="font-size:12px;color:var(--mut)">'+t("vis_ago").replace("{w}",agoTxt(v.m))+'</div></div><button class="btn s o" data-vg="'+p.id+'" aria-label="'+t("gift_btn")+'">🎁</button><button class="btn s pk" data-vl="'+p.id+'" aria-label="Like">💚</button></div>'});
 $("view").innerHTML=h;
 $("view").querySelectorAll("[data-vg]").forEach(function(b){b.onclick=function(){openGift(b.dataset.vg)}});
 $("view").querySelectorAll("[data-vl]").forEach(function(b){b.onclick=async function(){var id=b.dataset.vl,p=person(id);if(S.chats[id]){go("conv",id);return}b.disabled=true;S.seen["date"+id]=1;save();
  if(p.remote&&cloud()){var m=await swipeRemote(id,1);if(m)matchWith(id);else toast(t("liked"));return}
  if(Math.random()<.6)matchWith(id);else toast(t("liked"))}});}
function unreadOf(d){var n=0;for(var k in S.chats){var c=S.chats[k];if((c.unread||c.un)&&!S.blocked[k]&&((c.mode==="date")===!!d))n+=c.un||1}return n}
function subTabs(key,items,cur){return'<div class="seg">'+items.map(function(x){return'<button data-sub="'+key+'|'+x[0]+'" class="'+(x[0]===cur?"on":"")+'">'+x[1]+'</button>'}).join("")+'</div>'}
function tabsList(){var a=[["comp","🧭","n_camino"],["map","🗺️","n_map"],["alb","🛏️","n_alb"]];if(S.me&&S.me.modes.indexOf("date")>-1)a.push(["date","💞","n_date"]);a.push(["chat","💬","n_chat"],["me","👤","n_me"]);return a}
function badge(tab){if(tab==="chat")return unreadOf(0)+unreadOf(1);if(tab==="date")return newVis();if(tab==="map")return (R.giftsIn||[]).filter(function(g){return !g.picked}).length;return 0}

/* ========== MENSAJES: TRADUCIR, COPIAR, BORRAR ========== */
function hhmm(a){var d=new Date(a);return isNaN(d)?"":("0"+d.getHours()).slice(-2)+":"+("0"+d.getMinutes()).slice(-2)}
async function translateText(txt,cb){var to=S.lang;
 try{if(window.Translator&&Translator.create){var from="";if(window.LanguageDetector){var dt=await (await LanguageDetector.create()).detect(txt);from=dt&&dt[0]?dt[0].detectedLanguage:""}
  if(from&&from!=="und"){if(from===to){cb(txt);return}var tr=await Translator.create({sourceLanguage:from,targetLanguage:to});cb(await tr.translate(txt));return}}}catch(e){}
 window.open("https://translate.google.com/?sl=auto&tl="+to+"&text="+encodeURIComponent(txt)+"&op=translate","_blank","noopener")}
function bindMsgs(){$("msgs").querySelectorAll(".m").forEach(function(el){var tm=null,x0=0,y0=0;
 function stop(){if(tm){clearTimeout(tm);tm=null}}
 el.addEventListener("pointerdown",function(e){x0=e.clientX;y0=e.clientY;stop();tm=setTimeout(function(){tm=null;msgMenu(+el.dataset.i)},480)});
 el.addEventListener("pointermove",function(e){if(Math.abs(e.clientX-x0)+Math.abs(e.clientY-y0)>12)stop()});
 ["pointerup","pointercancel","pointerleave"].forEach(function(ev){el.addEventListener(ev,stop)});
 el.addEventListener("contextmenu",function(e){e.preventDefault();stop();msgMenu(+el.dataset.i)})})}
function msgMenu(i){var c=S.chats[curConv],m=c&&c.msgs[i];if(!m||m.del)return;if(navigator.vibrate)navigator.vibrate(15);
 modal('<div class="mprev">'+esc(m.t)+'</div><button class="btn full" id="xT">🌐 '+t("translate")+'</button><br><br><button class="btn o full" id="xC">📋 '+t("copy")+'</button>'+(m.me?'<br><br><button class="btn r full" id="xD">🗑️ '+t("del_msg")+'</button>':'')+'<br><br><button class="btn o full" id="xX">'+t("close")+'</button>');
 $("xX").onclick=closeModal;
 $("xC").onclick=function(){try{navigator.clipboard.writeText(m.t)}catch(e){}closeModal();toast(t("copied"))};
 $("xT").onclick=function(){closeModal();var cid=curConv;translateText(m.t,function(r){trLive(cid,m).tr=r;save();if(S.tab==="conv")drawMsgs()})};
 if($("xD"))$("xD").onclick=async function(){if(!confirm(t("del_msg_q")))return;closeModal();
  if(m.id&&cloud()){var r=await sb.from("messages").update({deleted:true,body:"·"}).eq("id",m.id);if(r.error){toast(t("err_net"));return}}
  m.del=1;m.t="";m.tr=null;save();drawMsgs()}}

/* ========== NUBE (Supabase) ========== */
var SUPA_URL="https://bvvtizzwafehrcmergrw.supabase.co",SUPA_KEY="sb_publishable_rv392YkUvguImZMQBauYrQ_Cl61ClwL";
var sb=null,ME_ID=null,logging=false,R={people:[],meets:null,alb:null,menus:null};
var PCOLS0="id,name,birth_year,country,languages,camino,stage,pace,modes,bio,last_seen",PCOLS=PCOLS0+",gender,seek";
function cloud(){return !!(sb&&ME_ID)}
async function upMe(row){if(!cloud())return true;var r=await sb.from("profiles").update(row).eq("id",ME_ID);
 if(r.error&&/gender|seek/.test(r.error.message||"")){delete row.gender;delete row.seek;if(!Object.keys(row).length)return true;r=await sb.from("profiles").update(row).eq("id",ME_ID)}return !r.error}
async function saveMe(part,msg){for(var k in part)S.me[k]=part[k];save();drawNav();var row={};for(k in part)row[k]=part[k];var ok=await upMe(row);toast(ok?t(msg||"saved"):t("err_net"));return ok}
/* presencia: concha verde (en línea), blanca (hace X min), roja (desconectado) */
function minsAgo(p){if(p.remote){if(!p.seen)return 9999;return Math.max(0,Math.round((Date.now()-new Date(p.seen).getTime())/60000))}return p.ago==null?9999:p.ago}
function shell(p,big){var m=minsAgo(p),c=m<3?"#2BB673":m<60?"#FFFFFF":"#E0392B",lb=m<3?t("on_now"):m<60?t("ago_m").replace("{n}",m):t("off"),z=big?18:14;
 return'<span class="pres" title="'+lb+'"><svg width="'+z+'" height="'+z+'" viewBox="0 0 24 24"><path d="M12 21 3 9.5C4.5 5.5 8 3 12 3s7.5 2.5 9 6.5Z" fill="'+c+'" stroke="#3A2A12" stroke-width="1.4" stroke-linejoin="round"/><path d="M12 21 7 5.2M12 21V3M12 21l5-15.8M12 21 4.6 7.6M12 21l7.4-13.4" stroke="#3A2A12" stroke-width=".9" fill="none"/></svg>'+lb+'</span>'}
function seekOk(p){var me=S.me;if(!me.gender)return false;var want=me.seek||"a";if(want!=="a"&&p.g!==want)return false;var theirs=p.sk||"a";if(theirs!=="a"&&theirs!==me.gender)return false;return !!p.g}
function secLabel(){var me=S.me,w=me.seek||"a";if(w==="a")return t("sec_all");if(me.gender==="m"&&w==="m")return t("sec_gay");if(me.gender==="f"&&w==="f")return t("sec_les");return t("sec_het").replace("{g}",t("s_"+w))}
function initCloud(){try{if(window.supabase&&SUPA_URL&&SUPA_KEY)sb=window.supabase.createClient(SUPA_URL,SUPA_KEY)}catch(e){sb=null}}
function mapProfile(r){return{id:r.id,n:r.name,age:r.birth_year?new Date().getFullYear()-r.birth_year:"",c:"",country:r.country||"",langs:r.languages||"",st:Math.max(r.stage||1,1),cam:r.camino||"Camino Francés",km:null,modes:r.modes||["walk"],pace:r.pace||2,bio:r.bio||"",g:r.gender||"",sk:r.seek||"a",seen:r.last_seen||null,remote:true}}
function meToRow(m){return{gender:m.gender||null,seek:m.seek||"a",name:m.name,birth_date:m.birth,country:m.country,languages:m.langs,camino:m.camino,stage:m.stage,pace:m.pace,modes:m.modes,bio:m.bio,lang:S.lang}}
function rowToMe(r,old){return{gender:r.gender||(old&&old.gender)||"",seek:r.seek||(old&&old.seek)||"a",name:r.name,birth:r.birth_date,country:r.country||"",langs:r.languages||"",camino:r.camino||"Camino Francés",stage:r.stage||1,pace:r.pace||2,modes:r.modes||["walk"],bio:r.bio||"",emerg:(old&&old.emerg)||""}}
async function loadPeople(){
 var q=await sb.from("profiles").select(PCOLS).neq("id",ME_ID).order("last_seen",{ascending:false}).limit(100);if(q.error&&PCOLS!==PCOLS0){PCOLS=PCOLS0;q=await sb.from("profiles").select(PCOLS).neq("id",ME_ID).order("last_seen",{ascending:false}).limit(100)}if(q.error)throw q.error;
 var sw=await sb.from("swipes").select("to_id,mode").eq("from_id",ME_ID);(sw.data||[]).forEach(function(x){S.seen[x.mode+x.to_id]=1});
 var bl=await sb.from("blocks").select("blocked_id").eq("blocker_id",ME_ID);(bl.data||[]).forEach(function(x){S.blocked[x.blocked_id]=1});
 R.people=(q.data||[]).map(mapProfile);}
async function loadMatches(){
 var q=await sb.from("matches").select("id,user_a,user_b,mode");if(q.error)throw q.error;var miss=[];
 (q.data||[]).forEach(function(m){var o=m.user_a===ME_ID?m.user_b:m.user_a;if(!S.chats[o])S.chats[o]={msgs:[],unread:true,mode:m.mode,mid:m.id};else S.chats[o].mid=m.id;if(!person(o))miss.push(o)});
 if(miss.length){var p=await sb.from("profiles").select(PCOLS).in("id",miss);(p.data||[]).forEach(function(r){R.people.push(mapProfile(r))})}
 miss.forEach(function(o){if(!person(o))R.people.push({id:o,n:t("someone"),age:"",c:"",country:"",langs:"",st:1,cam:S.me.camino,km:null,modes:[],pace:2,bio:"",g:"",sk:"a",seen:null,remote:true})})}
async function loadUnread(){var q=await sb.from("messages").select("match_id").is("read_at",null).neq("sender_id",ME_ID).limit(1000);if(q.error)return;var cnt={};(q.data||[]).forEach(function(m){cnt[m.match_id]=(cnt[m.match_id]||0)+1});
 for(var k in S.chats){var c=S.chats[k];if(!c.mid||(S.tab==="conv"&&curConv===k))continue;c.un=cnt[c.mid]||0;c.unread=c.un>0}}
async function loadMsgs(oid){var c=S.chats[oid];if(!c||!c.mid||!cloud())return;
 var q=await sb.from("messages").select("id,sender_id,body,created_at,deleted").eq("match_id",c.mid).order("created_at").limit(300);if(q.error)q=await sb.from("messages").select("id,sender_id,body,created_at").eq("match_id",c.mid).order("created_at").limit(300);if(q.error)return;
 var old={};c.msgs.forEach(function(m){if(m.id&&m.tr)old[m.id]=m.tr});
 c.msgs=(q.data||[]).map(function(m){return{id:m.id,me:m.sender_id===ME_ID?1:0,t:m.deleted?"":m.body,del:m.deleted?1:0,at:m.created_at,tr:old[m.id]||null}});save();}
async function loadMeets(){
 var q=await sb.from("meetups").select("id,title,type,place,starts_at,creator_id,meetup_members(user_id)").order("created_at",{ascending:false}).limit(50);if(q.error)return;
 R.meets=(q.data||[]).map(function(m){var mem=m.meetup_members||[],j=mem.some(function(x){return x.user_id===ME_ID});if(j)S.joined[m.id]=1;else delete S.joined[m.id];
  var by=m.creator_id===ME_ID?S.me.name:((person(m.creator_id)||{}).n||"");
  return{id:m.id,title:m.title,type:m.type,place:m.place,when:m.starts_at?new Date(m.starts_at).toLocaleString(S.lang,{dateStyle:"short",timeStyle:"short"}):"—",n:mem.length-(j?1:0),ids:mem.map(function(x){return x.user_id}),by:by,remote:true}});}
async function loadBiz(){
 var a=await sb.from("albergues").select("id,name,town,camino,stage,beds_free,beds_total,price_eur").limit(300);
 if(!a.error&&a.data&&a.data.length)R.alb=a.data.map(function(x){return{cam:x.camino,id:x.id,n:x.name,town:x.town,st:x.stage||0,beds:x.beds_free,tot:Math.max(x.beds_total||0,x.beds_free,1),eur:x.price_eur}});
 var m=await sb.from("menus").select("restaurant,town,price_eur,items").limit(100);
 if(!m.error&&m.data&&m.data.length)R.menus=m.data.map(function(x){return{n:x.restaurant,town:x.town,eur:x.price_eur,i:x.items||""}});}
async function syncAll(){if(!cloud())return;
 try{var sig0=syncSig();try{await loadPeople()}catch(e){console.warn(e)}
  await Promise.all([loadMatches().then(function(){return loadUnread().catch(function(){})}),loadMeets(),loadBiz(),loadGifts(),loadVisits(),loadCheckins()].map(function(p){return Promise.resolve(p).catch(function(e){console.warn(e)})}));save();
  sb.from("profiles").update({last_seen:new Date().toISOString()}).eq("id",ME_ID).then(function(){});
  drawNav();if(!$("ov")&&["comp","date","map","alb","chat"].indexOf(S.tab)>-1&&syncSig()!==sig0){var y=window.scrollY;QUIET=1;go(S.tab);QUIET=0;window.scrollTo(0,y)};}catch(e){console.warn(e)}}
function syncSig(){try{var ch={};for(var k in S.chats){var c=S.chats[k],l=c.msgs[c.msgs.length-1];ch[k]=[c.msgs.length,c.un||0,c.unread?1:0,l&&l.id]}return JSON.stringify([R,ch,S.got||null,S.vis||null]).length+":"+JSON.stringify([ch,(R.people||[]).map(function(p){return p.id+(p.seen||"")}),(R.meets||[]).map(function(m){return m.id+":"+m.n}),(R.alb||[]).map(function(a){return a.id+":"+a.free}),(R.neg||[]).length])}catch(e){return Math.random()+""}}
function listen(){if(!cloud()||listen.on)return;listen.on=1;
 sb.channel("xl").on("postgres_changes",{event:"INSERT",schema:"public",table:"messages"},function(p){var m=p.new,oid=null;
   for(var k in S.chats)if(S.chats[k].mid===m.match_id)oid=k;if(!oid)return;var c=S.chats[oid];
   if(c.msgs.some(function(x){return x.id===m.id}))return;
   if(m.sender_id===ME_ID){for(var i=0;i<c.msgs.length;i++)if(c.msgs[i].me&&!c.msgs[i].id&&c.msgs[i].t===m.body){c.msgs[i].id=m.id;save();return}}if(c.msgs.some(function(x){return x.id===m.id}))return;
   c.msgs.push({id:m.id,me:m.sender_id===ME_ID?1:0,t:m.body,at:m.created_at});if(S.tab==="conv"&&curConv===oid)drawMsgs();else if(m.sender_id!==ME_ID){c.unread=true;c.un=(c.un||0)+1}save();drawNav();if(S.tab==="chat")vChats()})
 .on("postgres_changes",{event:"UPDATE",schema:"public",table:"messages"},function(p){var m=p.new;if(!m||!m.deleted)return;for(var k in S.chats)S.chats[k].msgs.forEach(function(x){if(x.id===m.id){x.del=1;x.t="";x.tr=null}});save();if(S.tab==="conv")drawMsgs()})
 .on("postgres_changes",{event:"INSERT",schema:"public",table:"gifts"},function(p){var g=p.new;if(!g||g.to_id!==ME_ID)return;loadGifts().then(function(){var q=person(g.from_id);toast(t("gift_got").replace("{n}",q?q.n:t("someone")).replace("{m}",MASC[g.mascot]).replace("{t}",g.town));save();drawNav();if(S.tab==="map")vMap()})})
 .on("postgres_changes",{event:"INSERT",schema:"public",table:"matches"},function(){loadMatches().then(function(){save();drawNav();if(S.tab==="chat")vChats()})})
 .subscribe();
 setInterval(function(){if(document.visibilityState==="visible")syncAll()},60000);
 document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible")syncAll()});}
async function swipeRemote(id,dir){var action=dir===2?"super":dir===1?"like":"pass";
 var r=await sb.from("swipes").upsert({from_id:ME_ID,to_id:id,mode:S.mode,action:action});if(r.error){toast(t("err_net"));return false}
 if(action==="pass")return false;
 var q=await sb.from("matches").select("id,mode").or("and(user_a.eq."+ME_ID+",user_b.eq."+id+"),and(user_a.eq."+id+",user_b.eq."+ME_ID+")").eq("mode",S.mode).maybeSingle();
 if(q.data){if(!S.chats[id])S.chats[id]={msgs:[],unread:true,mode:S.mode};S.chats[id].mid=q.data.id;save();return true}return false;}
function loginScreen(){var o=$("onb");o.classList.remove("hide");$("app").classList.add("hide");
 o.innerHTML='<svg width="80" height="80" style="border-radius:20px;box-shadow:0 0 0 4px #D4A63A,0 0 0 9px #6B4423"><use href="#logo"/></svg><h1>XACOBEUSLOVE</h1><div class="frame"><h2>'+t("login_t")+'</h2><p class="sub" style="margin:0 0 4px">'+t("login_s")+'</p><label>'+t("email")+'</label><input id="lEmail" type="email" autocomplete="email" inputmode="email"><label>'+t("pass")+'</label><input id="lPass" type="password" autocomplete="current-password" minlength="6"><br><br><button class="btn g full" id="lIn">'+t("login_btn")+'</button><br><br><button class="btn o full" id="lUp">'+t("signup_btn")+'</button><p style="text-align:center;margin-top:14px"><a href="#" id="lLink" style="color:var(--blue);font-size:14px">'+t("or_link")+'</a></p><p id="lMsg" style="font-size:14px;margin-top:8px"></p></div>'+legal();
 function vals(needPass){var e=$("lEmail").value.trim(),pw=$("lPass").value;if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){toast(t("err_email"));return null}if(needPass&&pw.length<6){toast(t("err_pass"));return null}return{e:e,pw:pw}}
 function busy(on){["lIn","lUp"].forEach(function(id){$(id).disabled=on})}
 $("lIn").onclick=async function(){var v=vals(1);if(!v)return;busy(1);
  try{var r=await sb.auth.signInWithPassword({email:v.e,password:v.pw});
   if(r.error){$("lMsg").textContent=/confirm/i.test(r.error.message)?t("confirm_mail"):t("bad_login")}else if(r.data&&r.data.session)afterLogin(r.data.session.user);}catch(x){$("lMsg").textContent=t("err_net")}busy(0);};
 $("lUp").onclick=async function(){var v=vals(1);if(!v)return;busy(1);
  try{var r=await sb.auth.signUp({email:v.e,password:v.pw,options:{emailRedirectTo:location.origin+location.pathname}});
   if(r.error){$("lMsg").textContent=/registered|exists/i.test(r.error.message)?t("exists"):t("err_net")+" ("+r.error.message+")"}
   else if(r.data&&r.data.session)afterLogin(r.data.session.user);
   else if(r.data&&r.data.user&&r.data.user.identities&&r.data.user.identities.length===0)$("lMsg").textContent=t("exists");
   else $("lMsg").textContent=t("confirm_mail");}catch(x){$("lMsg").textContent=t("err_net")}busy(0);};
 $("lLink").onclick=async function(ev){ev.preventDefault();var v=vals(0);if(!v)return;
  try{var r=await sb.auth.signInWithOtp({email:v.e,options:{emailRedirectTo:location.origin+location.pathname}});
   $("lMsg").textContent=r.error?t("err_net")+" ("+r.error.message+")":t("link_sent").replace("{e}",v.e);}catch(x){$("lMsg").textContent=t("err_net")}};}
async function afterLogin(user){if(logging)return;logging=true;ME_ID=user.id;
 try{var q=await sb.rpc("get_my_profile");if(q.error)throw q.error;var row=q.data&&q.data[0];
  if(row){S.me=rowToMe(row,S.me);if(row.lang&&L[row.lang])S.lang=row.lang;save();start();listen();syncAll();}
  else onboarding(1);}
 catch(e){if(S.me)start();else toast(t("err_net"));}
 if(location.hash.indexOf("access_token")>-1)history.replaceState(null,"",location.pathname);}

/* ========== INICIO ========== */
var deferredInstall=null;
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferredInstall=e});
$("sosBtn").onclick=function(){sos()};
(function(){var y0=null,dy=0,el=null;
 document.addEventListener("touchstart",function(e){if(window.scrollY>0||$("ov")||S.tab==="conv"||e.target.closest(".pc")){y0=null;return}y0=e.touches[0].clientY;dy=0},{passive:true});
 document.addEventListener("touchmove",function(e){if(y0==null)return;dy=e.touches[0].clientY-y0;if(dy>10){if(!el){el=document.createElement("div");el.className="ptr";el.textContent="🐚 ↓";document.body.appendChild(el)}el.style.transform="translate(-50%,"+(Math.min(dy,110)-60)+"px)";el.textContent=dy>80?"🐚 ↻":"🐚 ↓"}},{passive:true});
 document.addEventListener("touchend",function(){if(el){var go2=dy>80;el.remove();el=null;if(go2){buzz(10);if(cloud())syncAll();else go(S.tab)}}y0=null},{passive:true});})();
$("view").addEventListener("click",function(e){var b=e.target.closest("[data-sub]");if(!b)return;var x=b.dataset.sub.split("|");S[x[0]]=x[1];save();go(S.tab)});
$("msgSend").onclick=sendMsg;
$("msgIn").addEventListener("keydown",function(e){if(e.key==="Enter")sendMsg()});
load();initCloud();
/* arrancar cuando ya estén cargadas todas las mejoras (v5…v14): una sola pintada, sin repintar 6 veces */
function boot(){if(sb){sb.auth.onAuthStateChange(function(ev,s){if(s&&s.user&&!ME_ID)afterLogin(s.user)});
 sb.auth.getSession().then(function(r){var s=r.data&&r.data.session;if(s)afterLogin(s.user);else if(!logging)onboarding()}).catch(function(){if(S.me)start();else onboarding()});}
else{if(S.me)start();else onboarding()}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(function(){});
