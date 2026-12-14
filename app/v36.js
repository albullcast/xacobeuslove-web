/* XACOBEUSLOVE · v36: aviso cuando alguien te da un like, con su nombre.
   - En el momento (tabla like_alerts por tiempo real): mensaje en pantalla y notificación si la app está en segundo plano.
   - Al abrir la app: resumen de los likes recibidos desde la última vez. */
(function(){
var TX={
 lk:{es:"❤️ {n} te ha dado un like",gl:"❤️ {n} deuche un like",en:"❤️ {n} liked you",pt:"❤️ {n} deu-te um like",fr:"❤️ {n} t'a liké",it:"❤️ {n} ti ha messo like",de:"❤️ {n} hat dich geliked",ja:"❤️ {n}さんがあなたに「いいね」しました",ko:"❤️ {n}님이 좋아요를 보냈어요",zh:"❤️ {n} 给你点了赞"},
 sl:{es:"⭐ {n} te ha dado un súper like",gl:"⭐ {n} deuche un súper like",en:"⭐ {n} super liked you",pt:"⭐ {n} deu-te um super like",fr:"⭐ {n} t'a envoyé un super like",it:"⭐ {n} ti ha messo un super like",de:"⭐ {n} hat dir ein Super-Like gegeben",ja:"⭐ {n}さんがスーパーいいねしました",ko:"⭐ {n}님이 슈퍼 좋아요를 보냈어요",zh:"⭐ {n} 给你超级赞"},
 many:{es:"❤️ Tienes {c} likes nuevos: {n}",gl:"❤️ Tes {c} likes novos: {n}",en:"❤️ You have {c} new likes: {n}",pt:"❤️ Tens {c} likes novos: {n}",fr:"❤️ Tu as {c} nouveaux likes : {n}",it:"❤️ Hai {c} nuovi like: {n}",de:"❤️ Du hast {c} neue Likes: {n}",ja:"❤️ 新しい「いいね」が{c}件：{n}",ko:"❤️ 새 좋아요 {c}개: {n}",zh:"❤️ 你有 {c} 个新的赞：{n}"},
 some:{es:"alguien",gl:"alguén",en:"someone",pt:"alguém",fr:"quelqu'un",it:"qualcuno",de:"jemand",ja:"誰か",ko:"누군가",zh:"有人"}};
function L(){try{return (S&&S.lang)||"es"}catch(e){return"es"}}
function tx(k){var o=TX[k];return o[L()]||o.es}
var names={};
function nameOf(id){var p=null;try{p=person(id)}catch(e){}if(p&&p.n)return Promise.resolve(p.n);if(names[id])return Promise.resolve(names[id]);
 return sb.from("profiles").select("name").eq("id",id).maybeSingle().then(function(r){var n=(r&&r.data)?(r.data.name||tx("some")):null;if(n)names[id]=n;return n}).catch(function(){return tx("some")})}
function seen(ts){try{S.likeSeen=ts;save()}catch(e){}}
function announce(a){nameOf(a.from_id).then(function(n){if(!n)return;var m=tx(a.super?"sl":"lk").replace("{n}",n);
 try{toast(m)}catch(e){}
 try{localNotify("XACOBEUSLOVE",m,"lk"+a.from_id)}catch(e){}
 seen(a.created_at||new Date().toISOString())})}
var ch=null,started=false;
function start(){if(started||typeof cloud!=="function"||!cloud())return;started=true;
 /* resumen al abrir */
 var since=S.likeSeen||new Date(Date.now()-3*864e5).toISOString();
 sb.from("like_alerts").select("from_id,super,created_at").eq("to_id",ME_ID).gt("created_at",since).order("created_at",{ascending:false}).limit(20).then(function(r){var l=(r&&r.data)||[];if(!l.length)return;
  if(l.length===1){announce(l[0]);return}
  Promise.all(l.slice(0,3).map(function(a){return nameOf(a.from_id)})).then(function(ns){ns=ns.filter(Boolean);if(!ns.length)return;var m=tx("many").replace("{c}",l.length).replace("{n}",ns.join(", ")+(l.length>3?"…":""));
   setTimeout(function(){try{toast(m)}catch(e){}},1800);seen(l[0].created_at)})}).catch(function(){});
 /* en directo */
 try{ch=sb.channel("xl-likes").on("postgres_changes",{event:"*",schema:"public",table:"like_alerts",filter:"to_id=eq."+ME_ID},function(p){var a=p.new;if(a&&a.from_id)announce(a)}).subscribe()}catch(e){}}
var tries=0,iv=setInterval(function(){tries++;try{if(typeof cloud==="function"&&cloud()){start();clearInterval(iv)}}catch(e){}if(tries>120)clearInterval(iv)},1500);
})();
