/* v44 — remates: poner contraseña nueva, recuperar la cuenta sin crear otra por error, y botón Atrás desde cualquier sección */
(function(){
var LG=["es","en","pt","fr","de","it","ja","ko","zh","gl"],T={
pw_ch:"Cambiar contraseña|Change password|Mudar palavra-passe|Changer le mot de passe|Passwort ändern|Cambia password|パスワードを変更|비밀번호 변경|修改密码|Cambiar contrasinal",
pw_no:"No se ha podido cambiar. Prueba con otra distinta o entra antes con el enlace que te enviamos por correo.|It could not be changed. Try a different one, or sign in first with the link we email you.|Não foi possível mudar. Experimenta outra diferente ou entra primeiro com o link que te enviamos por email.|Impossible de le changer. Essayez-en un autre ou connectez-vous d'abord avec le lien reçu par e-mail.|Ändern nicht möglich. Versuch es mit einem anderen oder melde dich zuerst über den Link in der E-Mail an.|Non è stato possibile cambiarla. Provane un'altra oppure accedi prima con il link che ti inviamo via email.|変更できませんでした。別のパスワードを試すか、メールのリンクからログインし直してください。|변경하지 못했어요. 다른 비밀번호를 쓰거나 이메일 링크로 먼저 로그인해 주세요.|无法修改。请换一个密码，或先通过邮件中的链接登录。|Non se puido cambiar. Proba con outro distinto ou entra antes coa ligazón que che enviamos por correo.",
no_acc:"No hay ninguna cuenta con ese email.|There is no account with that email.|Não há nenhuma conta com esse email.|Aucun compte avec cet e-mail.|Zu dieser E-Mail gibt es kein Konto.|Non esiste nessun account con questa email.|このメールアドレスのアカウントはありません。|이 이메일로 만든 계정이 없어요.|没有使用此邮箱的账户。|Non hai ningunha conta con ese email."};
for(var k in T)T[k].split("|").forEach(function(v,i){if(L[LG[i]])L[LG[i]][k]=v});
var st=document.createElement("style");st.textContent=".trem{flex-wrap:nowrap!important}.trem span{flex:1 1 0!important;min-width:0}.trem u{flex:0 1 auto;text-align:right}.trem b{flex:none;padding:8px 4px!important}.pwe{color:#FFB4A8;font-size:14px;margin:10px 0 0}";document.head.appendChild(st);

/* ---------- contraseña ---------- */
function pwForm(){modal('<h2>🔑 '+esc(t("pw_ch"))+'</h2><label>'+esc(t("pass"))+'</label><div style="display:flex;gap:8px"><input id="pwN" type="password" autocomplete="new-password" minlength="6" style="flex:1;min-width:0"><button type="button" class="btn o" id="pwS" aria-label="👁" style="flex:none">👁</button></div><p class="pwe" id="pwE" role="alert" hidden></p><button type="button" class="btn g full" id="pwK" style="margin-top:16px">'+esc(t("pw_ch"))+'</button>');
 $("pwS").onclick=function(){var i=$("pwN");i.type=i.type==="password"?"text":"password"};
 $("pwK").onclick=async function(){var v=$("pwN").value,b=this,q;if(v.length<6){toast(t("err_pass"));return}b.disabled=true;try{q=await sb.auth.updateUser({password:v})}catch(e){q={error:e}}b.disabled=false;
  if(q.error){if($("pwE")){$("pwE").hidden=false;$("pwE").textContent=t("pw_no")}return}closeModal();toast(t("saved"))}}
var _me=vMe;vMe=function(){var r=_me.apply(this,arguments);try{if(cloud()&&$("pO")&&!$("pwB")){$("pO").insertAdjacentHTML("beforebegin",'<button type="button" class="btn o full" id="pwB" style="margin-bottom:10px">🔑 '+esc(t("pw_ch"))+'</button>');$("pwB").onclick=pwForm}}catch(e){}return r};
/* «¿Olvidaste la contraseña?»: si el correo no tiene cuenta se avisa (antes se creaba otra vacía); al entrar con el enlace se ofrece poner una nueva */
if(typeof loginScreen==="function"){var _ls=loginScreen;loginScreen=function(){var r=_ls.apply(this,arguments),l=$("lLink");if(l)l.onclick=async function(ev){ev.preventDefault();var e=$("lEmail").value.trim(),m=$("lMsg"),q;if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){toast(t("err_email"));return}
 try{q=await sb.auth.signInWithOtp({email:e,options:{emailRedirectTo:location.origin+location.pathname,shouldCreateUser:false}})}catch(x){q={error:{message:""}}}
 m.textContent=q.error?(/not allowed|not found|otp_disabled/i.test(q.error.message)?t("no_acc"):t("err_net")):t("link_sent").replace("{e}",e);if(!q.error)try{localStorage.setItem("xl_pw",Date.now())}catch(x){}};return r}}
(function(){var n=0,i=setInterval(function(){var a=0;try{a=+localStorage.getItem("xl_pw")||0}catch(e){}if(++n>60||!a){clearInterval(i);return}if(cloud()&&S.me&&!$("ov")&&!document.querySelector(".tut,#introV")){clearInterval(i);try{localStorage.removeItem("xl_pw")}catch(e){}if(Date.now()-a<72e5)pwForm()}},1500)})();

/* ---------- botón Atrás ----------
   Ventanas, chat, QR, radio, MTX y juegos ya lo llevan (v31, v25, v40, v23). Aquí, lo que faltaba: volver a Camino desde las demás
   secciones en vez de salirse de la app, y volver un paso en las ventanas de varias pantallas (su flecha lleva data-atras). */
var own=0,exp=0,t1=0,t2=0,goAt=0;
function hs(k){return!!(history.state&&history.state[k])}
function hp(k){try{var o={};o[k]=1;history.pushState(o,"")}catch(e){}}
function hb(n){own=1;clearTimeout(t1);t1=setTimeout(function(){own=0},700);try{history.go(-n)}catch(e){own=0}}
function sub(){return document.querySelector("#ov [data-atras]")}
function busy(){return $("ov")||$("xlGame")||$("rdSheet")||$("mtxV")||$("qrS")||S.tab==="conv"}
function fix(){if(own||exp||!S.me)return;if(!busy()){if(hs("xlConv")||hs("xlTab")&&S.tab==="comp")hb(1);else if(S.tab!=="comp"&&!history.state)hp("xlTab")}}
window.xlAtras=function(){if(!own){if(sub()){if(!hs("xlSub"))hp("xlSub")}else if(hs("xlSub"))hb(1)}};
var _cm=closeModal;closeModal=function(p){if(p===true){if(own)return;var z=sub();if(z&&hs("xlOv")){z.click();return}}var had=!!$("ov"),a=hs("xlOv"),b=hs("xlSub"),r=_cm.apply(this,arguments);if(had&&!$("ov")&&p!==true){if(b)hb(2);else if(a){exp=1;clearTimeout(t2);t2=setTimeout(function(){exp=0;fix()},700)}}return r};
var _go=go;go=function(){goAt=Date.now();return _go.apply(this,arguments)};
document.addEventListener("click",function(){setTimeout(fix,150)},true);
addEventListener("popstate",function(){if(own){own=0;clearTimeout(t1);setTimeout(fix,60);return}
 if(exp){exp=0;clearTimeout(t2);setTimeout(fix,60);return}
 if(Date.now()-goAt<50||busy()||!S.me){setTimeout(fix,60);return}
 if(S.tab!=="comp"&&!history.state)go("comp")});
})();
