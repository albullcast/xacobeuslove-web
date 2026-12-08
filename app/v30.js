/* XACOBEUSLOVE · v30: accesibilidad y detalles de la revisión de diseño (8-12-2026):
   nombres para lectores de pantalla en los botones del perfil, etiquetas unidas a sus campos,
   idioma de la página siempre igual al de la app y aviso de «hay más pestañas» en el Mapa. */
var V30T={
"a_pass":["Pasar","Pass","Passar","Passer","Weiter","Passa","パス","패스","跳过","Pasar"],
"a_super":["Súper me gusta","Super like","Super gosto","Super like","Super-Like","Super like","スーパーいいね","슈퍼 좋아요","超级喜欢","Súper gústame"],
"a_gift":["Dejar regalo","Leave a gift","Deixar presente","Laisser un cadeau","Geschenk hinterlassen","Lascia un regalo","ギフトを置く","선물 남기기","留下礼物","Deixar agasallo"],
"a_like":["Me gusta","Like","Gosto","J’aime","Gefällt mir","Mi piace","いいね","좋아요","喜欢","Gústame"],
"a_photo":["Enviar foto","Send photo","Enviar foto","Envoyer une photo","Foto senden","Invia foto","写真を送る","사진 보내기","发送照片","Enviar foto"]};
(function(){var LG=["es","en","pt","fr","de","it","ja","ko","zh","gl"];for(var k in V30T)LG.forEach(function(l,i){if(window.L&&L[l])L[l][k]=V30T[k][i]})})();
(function(){
 var A={opNo:"a_pass",opSup:"a_super",opGift:"a_gift",opYes:"a_like",msgImg:"a_photo"},pend=false;
 function fix(){pend=false;try{
  if(window.S&&S.lang&&document.documentElement.lang!==S.lang)document.documentElement.lang=S.lang;
  for(var id in A){var e=document.getElementById(id);if(e&&typeof t==="function"){var v=t(A[id]);if(v&&e.getAttribute("aria-label")!==v)e.setAttribute("aria-label",v)}}
  document.querySelectorAll("label+input,label+select,label+textarea").forEach(function(f){var l=f.previousElementSibling;if(f.id&&l&&!l.htmlFor)l.htmlFor=f.id});
  document.querySelectorAll(".seg.s4").forEach(function(sg){if(sg._xl30)return;sg._xl30=1;var up=function(){sg.classList.toggle("end",sg.scrollLeft+sg.clientWidth>=sg.scrollWidth-4)};sg.addEventListener("scroll",up,{passive:true});up()});
 }catch(e){}}
 new MutationObserver(function(){if(!pend){pend=true;requestAnimationFrame(fix)}}).observe(document.documentElement,{childList:true,subtree:true});
 document.addEventListener("click",function(){setTimeout(fix,0)},true);fix();
})();
