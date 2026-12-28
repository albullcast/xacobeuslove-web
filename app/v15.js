/* XACOBEUSLOVE · v15: credencial con sellos, compañeros de etapa y ritmo, tiempo de la etapa,
   traducción dentro del chat, tarjeta del peregrino para compartir y vídeo de perfil */
var V15T={
"cr_tab":["📜 Sellos","📜 Stamps","📜 Carimbos","📜 Tampons","📜 Stempel","📜 Timbri","📜 スタンプ","📜 스탬프","📜 印章","📜 Selos"],
"cr_t":["Credencial del peregrino","Pilgrim credential","Credencial do peregrino","Crédenciale du pèlerin","Pilgerpass","Credenziale del pellegrino","巡礼者のクレデンシャル","순례자 여권","朝圣者护照","Credencial do peregrino"],
"cr_s":["Sella cada pueblo de tu Camino al pasar por él. Los negocios de la app tienen su propio sello QR: escanéalo con la cámara del móvil.","Stamp every town on your Camino as you pass through. Businesses in the app have their own QR stamp: scan it with your phone camera.","Carimba cada vila do teu Caminho ao passar. Os negócios da app têm o seu próprio carimbo QR: lê-o com a câmara do telemóvel.","Tamponnez chaque village de votre Chemin en passant. Les commerces de l'app ont leur propre tampon QR : scannez-le avec l'appareil photo.","Stemple jeden Ort deines Weges im Vorbeigehen. Betriebe in der App haben einen eigenen QR-Stempel: scanne ihn mit der Handykamera.","Timbra ogni paese del tuo Cammino passandoci. I locali dell'app hanno il loro timbro QR: scansionalo con la fotocamera.","通過する町ごとにスタンプを押そう。アプリのお店には専用のQRスタンプがあり、カメラで読み取れます。","지나가는 마을마다 스탬프를 찍으세요. 앱 속 가게에는 전용 QR 스탬프가 있어요. 휴대폰 카메라로 스캔하세요.","经过每个城镇时盖章。应用里的商家有专属二维码印章，用手机相机扫描即可。","Sela cada vila do teu Camiño ao pasar por ela. Os negocios da app teñen o seu propio selo QR: escanéao coa cámara do móbil."],
"cr_here":["📍 Sellar aquí","📍 Stamp here","📍 Carimbar aqui","📍 Tamponner ici","📍 Hier stempeln","📍 Timbra qui","📍 ここでスタンプ","📍 여기서 스탬프","📍 在此盖章","📍 Selar aquí"],
"cr_far":["Acércate a un pueblo de tu Camino (a menos de 2 km) para sellar.","Get within 2 km of a town on your Camino to stamp.","Aproxima-te a menos de 2 km de uma vila do teu Caminho para carimbar.","Approchez-vous à moins de 2 km d'un village de votre Chemin pour tamponner.","Geh näher als 2 km an einen Ort deines Weges, um zu stempeln.","Avvicinati a meno di 2 km da un paese del tuo Cammino per timbrare.","巡礼路の町から2km以内に近づくとスタンプを押せます。","스탬프를 찍으려면 길 위 마을 2km 안으로 가세요.","靠近你路线上的城镇（2公里内）即可盖章。","Achégate a menos de 2 km dunha vila do teu Camiño para selar."],
"cr_done":["¡Sellado!","Stamped!","Carimbado!","Tamponné !","Gestempelt!","Timbrato!","スタンプ完了！","스탬프 완료!","已盖章！","Selado!"],
"cr_have":["Ya tienes este sello","You already have this stamp","Já tens este carimbo","Vous avez déjà ce tampon","Diesen Stempel hast du schon","Hai già questo timbro","このスタンプは取得済みです","이미 받은 스탬프예요","你已经有这个印章了","Xa tes este selo"],
"cr_cnt":["{n} sellos · {p} de {t} pueblos","{n} stamps · {p} of {t} towns","{n} carimbos · {p} de {t} vilas","{n} tampons · {p} villages sur {t}","{n} Stempel · {p} von {t} Orten","{n} timbri · {p} paesi su {t}","スタンプ{n}個・{t}町中{p}町","스탬프 {n}개 · 마을 {t}곳 중 {p}곳","{n} 个印章 · {t} 个城镇中的 {p} 个","{n} selos · {p} de {t} vilas"],
"cr_biz":["Sellos de negocios","Business stamps","Carimbos de negócios","Tampons des commerces","Stempel von Betrieben","Timbri dei locali","お店のスタンプ","가게 스탬프","商家印章","Selos de negocios"],
"cr_near":["Sellar en {n}","Stamp at {n}","Carimbar em {n}","Tamponner chez {n}","Stempeln bei {n}","Timbra da {n}","{n}でスタンプ","{n}에서 스탬프","在 {n} 盖章","Selar en {n}"],
"wx_today":["Hoy en {t}","Today in {t}","Hoje em {t}","Aujourd'hui à {t}","Heute in {t}","Oggi a {t}","今日の{t}","오늘 {t}","今天 {t}","Hoxe en {t}"],
"wx_tom":["Mañana en {t}","Tomorrow in {t}","Amanhã em {t}","Demain à {t}","Morgen in {t}","Domani a {t}","明日の{t}","내일 {t}","明天 {t}","Mañá en {t}"],
"wx_rain":["🌧️ Lleva chubasquero","🌧️ Bring a rain jacket","🌧️ Leva impermeável","🌧️ Prenez un imperméable","🌧️ Regenjacke mitnehmen","🌧️ Porta l'impermeabile","🌧️ 雨具を持って","🌧️ 우비를 챙기세요","🌧️ 带上雨衣","🌧️ Leva chuvasqueiro"],
"wx_hot":["🥵 Sal temprano y lleva 2 L de agua","🥵 Start early and carry 2 L of water","🥵 Sai cedo e leva 2 L de água","🥵 Partez tôt avec 2 L d'eau","🥵 Früh los und 2 L Wasser mitnehmen","🥵 Parti presto e porta 2 L d'acqua","🥵 早めに出発し水を2L","🥵 일찍 출발하고 물 2L 챙기기","🥵 早点出发，带 2 升水","🥵 Sae cedo e leva 2 L de auga"],
"wx_cold":["🥶 Frío al amanecer: ve por capas","🥶 Cold at dawn: wear layers","🥶 Frio ao amanhecer: veste camadas","🥶 Froid à l'aube : superposez","🥶 Kalt am Morgen: Zwiebellook","🥶 Freddo all'alba: vestiti a strati","🥶 朝は冷える：重ね着を","🥶 새벽 추위: 겹쳐 입기","🥶 清晨寒冷：多穿几层","🥶 Frío ao amencer: vai por capas"],
"wx_wind":["💨 Viento fuerte","💨 Strong wind","💨 Vento forte","💨 Vent fort","💨 Starker Wind","💨 Vento forte","💨 強風","💨 강풍","💨 大风","💨 Vento forte"],
"wx_ok":["👍 Buen día para caminar","👍 Good day for walking","👍 Bom dia para caminhar","👍 Belle journée pour marcher","👍 Guter Tag zum Wandern","👍 Bella giornata per camminare","👍 歩くのに良い日","👍 걷기 좋은 날","👍 适合徒步的一天","👍 Bo día para camiñar"],
"wx_days":["El tiempo en tu etapa","Weather on your stage","O tempo na tua etapa","La météo de votre étape","Wetter auf deiner Etappe","Meteo della tua tappa","あなたの区間の天気","내 구간 날씨","你所在路段的天气","O tempo na túa etapa"],
"wx_sun":["Amanece","Sunrise","Nascer do sol","Lever du soleil","Sonnenaufgang","Alba","日の出","일출","日出","Amencer"],
"fit_st":["🤝 Tu etapa","🤝 Your stage","🤝 A tua etapa","🤝 Votre étape","🤝 Deine Etappe","🤝 La tua tappa","🤝 同じ区間","🤝 같은 구간","🤝 同一路段","🤝 A túa etapa"],
"fit_pc":["👣 Tu ritmo","👣 Your pace","👣 O teu ritmo","👣 Votre rythme","👣 Dein Tempo","👣 Il tuo ritmo","👣 同じペース","👣 같은 속도","👣 同样步速","👣 O teu ritmo"],
"tr_err":["No se pudo traducir ahora mismo. Puedes verlo en Google Translate.","Couldn't translate right now. You can view it in Google Translate.","Não foi possível traduzir agora. Podes vê-lo no Google Translate.","Traduction impossible pour le moment. Vous pouvez la voir dans Google Translate.","Übersetzung gerade nicht möglich. Du kannst sie in Google Translate ansehen.","Impossibile tradurre ora. Puoi vederlo in Google Translate.","今は翻訳できません。Google Translateで確認できます。","지금은 번역할 수 없어요. Google Translate에서 볼 수 있어요.","暂时无法翻译。可以在 Google Translate 中查看。","Non se puido traducir agora. Podes velo en Google Translate."],
"tr_same":["Este mensaje ya está en tu idioma","This message is already in your language","Esta mensagem já está no teu idioma","Ce message est déjà dans votre langue","Diese Nachricht ist schon in deiner Sprache","Questo messaggio è già nella tua lingua","このメッセージはすでにあなたの言語です","이미 내 언어로 된 메시지예요","这条消息已经是你的语言","Esta mensaxe xa está no teu idioma"],
"tr_auto":["🌐 Traducir el chat automáticamente","🌐 Translate this chat automatically","🌐 Traduzir o chat automaticamente","🌐 Traduire le chat automatiquement","🌐 Chat automatisch übersetzen","🌐 Traduci la chat automaticamente","🌐 チャットを自動翻訳","🌐 채팅 자동 번역","🌐 自动翻译聊天","🌐 Traducir o chat automaticamente"],
"cd_btn":["🏅 Mi tarjeta del peregrino","🏅 My pilgrim card","🏅 O meu cartão de peregrino","🏅 Ma carte de pèlerin","🏅 Meine Pilgerkarte","🏅 La mia tessera del pellegrino","🏅 巡礼者カード","🏅 내 순례자 카드","🏅 我的朝圣者卡片","🏅 A miña tarxeta de peregrino"],
"cd_t":["Tarjeta del peregrino","Pilgrim card","Cartão de peregrino","Carte de pèlerin","Pilgerkarte","Tessera del pellegrino","巡礼者カード","순례자 카드","朝圣者卡片","Tarxeta de peregrino"],
"cd_s":["Compártela en Instagram, WhatsApp o donde quieras.","Share it on Instagram, WhatsApp or anywhere.","Partilha-o no Instagram, WhatsApp ou onde quiseres.","Partagez-la sur Instagram, WhatsApp ou ailleurs.","Teile sie auf Instagram, WhatsApp oder überall.","Condividila su Instagram, WhatsApp o dove vuoi.","InstagramやWhatsAppでシェアしよう。","인스타그램, 왓츠앱 어디든 공유하세요.","分享到 Instagram、WhatsApp 或任何地方。","Compártea en Instagram, WhatsApp ou onde queiras."],
"cd_on":["EN EL CAMINO","ON THE CAMINO","NO CAMINHO","SUR LE CHEMIN","AUF DEM WEG","SUL CAMMINO","巡礼中","순례 중","朝圣路上","NO CAMIÑO"],
"cd_km":["km recorridos","km walked","km percorridos","km parcourus","km gegangen","km percorsi","歩いた距離 km","걸은 km","已走公里","km percorridos"],
"cd_days":["días","days","dias","jours","Tage","giorni","日","일","天","días"],
"cd_stage":["etapa","stage","etapa","étape","Etappe","tappa","区間","구간","路段","etapa"],
"cd_st":["sellos","stamps","carimbos","tampons","Stempel","timbri","スタンプ","스탬프","印章","selos"],
"cd_share":["📤 Compartir","📤 Share","📤 Partilhar","📤 Partager","📤 Teilen","📤 Condividi","📤 シェア","📤 공유","📤 分享","📤 Compartir"],
"cd_save":["⬇️ Guardar imagen","⬇️ Save image","⬇️ Guardar imagem","⬇️ Enregistrer l'image","⬇️ Bild speichern","⬇️ Salva immagine","⬇️ 画像を保存","⬇️ 이미지 저장","⬇️ 保存图片","⬇️ Gardar imaxe"],
"cd_msg":["Mi Camino de Santiago con XACOBEUSLOVE 🐚 xacobeuslove.com","My Camino de Santiago with XACOBEUSLOVE 🐚 xacobeuslove.com","O meu Caminho de Santiago com XACOBEUSLOVE 🐚 xacobeuslove.com","Mon Chemin de Saint-Jacques avec XACOBEUSLOVE 🐚 xacobeuslove.com","Mein Jakobsweg mit XACOBEUSLOVE 🐚 xacobeuslove.com","Il mio Cammino di Santiago con XACOBEUSLOVE 🐚 xacobeuslove.com","XACOBEUSLOVEとサンティアゴ巡礼 🐚 xacobeuslove.com","XACOBEUSLOVE와 함께한 산티아고 순례길 🐚 xacobeuslove.com","我和 XACOBEUSLOVE 的圣地亚哥朝圣之路 🐚 xacobeuslove.com","O meu Camiño de Santiago con XACOBEUSLOVE 🐚 xacobeuslove.com"],
"vd_t":["🎬 Vídeo de perfil","🎬 Profile video","🎬 Vídeo de perfil","🎬 Vidéo de profil","🎬 Profilvideo","🎬 Video del profilo","🎬 プロフィール動画","🎬 프로필 영상","🎬 个人视频","🎬 Vídeo de perfil"],
"vd_s":["Un clip de hasta 15 segundos en el Camino. Los perfiles con vídeo destacan.","A clip of up to 15 seconds on the Camino. Profiles with video stand out.","Um clip de até 15 segundos no Caminho. Os perfis com vídeo destacam-se.","Un clip de 15 secondes maximum sur le Chemin. Les profils avec vidéo se démarquent.","Ein Clip bis 15 Sekunden vom Weg. Profile mit Video fallen auf.","Una clip fino a 15 secondi sul Cammino. I profili con video si notano.","巡礼路での15秒以内の動画。動画付きプロフィールは目立ちます。","순례길에서 찍은 15초 이내 영상. 영상이 있는 프로필이 눈에 띄어요.","一段不超过 15 秒的朝圣路视频。有视频的资料更显眼。","Un clip de ata 15 segundos no Camiño. Os perfís con vídeo destacan."],
"vd_add":["＋ Subir vídeo","＋ Upload video","＋ Carregar vídeo","＋ Ajouter une vidéo","＋ Video hochladen","＋ Carica video","＋ 動画をアップ","＋ 영상 올리기","＋ 上传视频","＋ Subir vídeo"],
"vd_del":["🗑️ Quitar vídeo","🗑️ Remove video","🗑️ Remover vídeo","🗑️ Supprimer la vidéo","🗑️ Video entfernen","🗑️ Rimuovi video","🗑️ 動画を削除","🗑️ 영상 삭제","🗑️ 删除视频","🗑️ Quitar vídeo"],
"vd_long":["El vídeo dura más de 15 segundos. Recórtalo y vuelve a probar.","The video is longer than 15 seconds. Trim it and try again.","O vídeo tem mais de 15 segundos. Corta-o e tenta outra vez.","La vidéo dure plus de 15 secondes. Coupez-la et réessayez.","Das Video ist länger als 15 Sekunden. Kürze es und versuche es erneut.","Il video dura più di 15 secondi. Taglialo e riprova.","動画が15秒を超えています。短くしてもう一度。","영상이 15초보다 길어요. 잘라서 다시 시도하세요.","视频超过 15 秒，剪短后再试。","O vídeo dura máis de 15 segundos. Recórtao e volve probar."],
"vd_big":["El vídeo pesa más de 20 MB.","The video is larger than 20 MB.","O vídeo tem mais de 20 MB.","La vidéo dépasse 20 Mo.","Das Video ist größer als 20 MB.","Il video supera i 20 MB.","動画が20MBを超えています。","영상이 20MB를 넘어요.","视频超过 20 MB。","O vídeo pesa máis de 20 MB."],
"vd_up":["Subiendo vídeo…","Uploading video…","A carregar vídeo…","Envoi de la vidéo…","Video wird hochgeladen…","Caricamento video…","動画をアップ中…","영상 올리는 중…","正在上传视频…","Subindo vídeo…"],
"vd_err":["No se pudo subir el vídeo. Inténtalo más tarde.","Couldn't upload the video. Try again later.","Não foi possível carregar o vídeo. Tenta mais tarde.","Impossible d'envoyer la vidéo. Réessayez plus tard.","Video konnte nicht hochgeladen werden. Später erneut versuchen.","Impossibile caricare il video. Riprova più tardi.","動画をアップできませんでした。後でもう一度。","영상을 올리지 못했어요. 나중에 다시 시도하세요.","视频上传失败，请稍后再试。","Non se puido subir o vídeo. Téntao máis tarde."],
"vd_tap":["🔊 Toca para oír","🔊 Tap for sound","🔊 Toca para ouvir","🔊 Touchez pour le son","🔊 Tippen für Ton","🔊 Tocca per l'audio","🔊 タップで音声","🔊 탭하면 소리","🔊 点击播放声音","🔊 Toca para oír"]};
(function(){var LG=["es","en","pt","fr","de","it","ja","ko","zh","gl"];for(var k in V15T)LG.forEach(function(l,i){if(L[l])L[l][k]=V15T[k][i]})})();
function tf(k,o){var s=t(k);for(var x in o)s=s.split("{"+x+"}").join(o[x]);return s}
function fmtD(d){try{return new Date(d).toLocaleDateString(S.lang==="gl"?"gl-ES":S.lang,{day:"2-digit",month:"2-digit",year:"2-digit"})}catch(e){return""}}
function hashOf(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h}

/* =================== 1. CREDENCIAL CON SELLOS =================== */
function sellos(){return S.sellos||(S.sellos={})}
var INK=["#B3261E","#1D4E89","#2E6B3F","#6A3D9A","#9C4A1A"];
function stampSVG(ref,name,at,size,emo){var h=hashOf(ref),c=INK[h%INK.length],rot=(h%17)-8,id="sp"+(h%99999)+"_"+size,nm=esc(String(name).toUpperCase());
 return'<svg viewBox="0 0 120 120" width="'+size+'" height="'+size+'" class="stp" style="color:'+c+';transform:rotate('+rot+'deg)" aria-label="'+esc(name)+'">'+
  '<defs><path id="'+id+'" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"/></defs>'+
  '<circle cx="60" cy="60" r="57" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="60" cy="60" r="35" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2"/>'+
  '<text font-size="'+(nm.length>18?8.4:nm.length>12?10:11.5)+'" font-weight="800" fill="currentColor" letter-spacing=".6" font-family="Georgia,serif"><textPath href="#'+id+'" startOffset="25%" text-anchor="middle">'+nm+'</textPath></text>'+
  '<text x="60" y="62" font-size="27" text-anchor="middle">'+(emo||"🐚")+'</text>'+
  '<text x="60" y="84" font-size="10.5" font-weight="800" text-anchor="middle" fill="currentColor" font-family="Georgia,serif">'+esc(fmtD(at))+'</text></svg>'}
function bizEmo(k){if(k==="ocio")return"🍷";if(k==="camping")return"⛺";if(k==="caravana")return"🚐";if(k==="town")return"🐚";return"🛏️"}
function mapSubs(){return[["map",t("m_map")],["alert",t("al_tab")],["diary",t("m_diary")],["cred",t("cr_tab")]]}
function credTowns(){return townsList(S.me.camino)}

function vCred(){var T=credTowns(),sl=sellos(),have=T.filter(function(x){return sl["t:"+x]}).length,keys=Object.keys(sl),biz=keys.filter(function(k){return k.indexOf("n:")===0});
 var h=subTabs("mSub",mapSubs(),"cred")+'<h2>📜 '+t("cr_t")+'</h2><p class="sub">'+t("cr_s")+'</p>'+
  '<div class="crbar"><i style="width:'+Math.round(have/Math.max(T.length,1)*100)+'%"></i></div><p class="sub crcnt"><b>'+tf("cr_cnt",{n:keys.length,p:have,t:T.length})+'</b></p>'+
  '<button class="btn g full" id="crHere">'+t("cr_here")+'</button><div id="crNear"></div>'+
  '<div class="cred">'+T.map(function(x,i){var s=sl["t:"+x];return'<div class="crs'+(s?" on":"")+'">'+(s?stampSVG("t:"+x,x,s.at,86,"🐚"):'<div class="crph">'+(i+1)+'</div>')+'<small>'+esc(x)+'</small></div>'}).join("")+'</div>';
 if(biz.length)h+='<h3 class="h3">'+t("cr_biz")+'</h3><div class="cred">'+biz.map(function(k){var s=sl[k];return'<div class="crs on">'+stampSVG(k,s.n,s.at,86,bizEmo(s.k))+'<small>'+esc(s.n)+(s.town?' · '+esc(s.town):'')+'</small></div>'}).join("")+'</div>';
 h+='<button class="btn o full" id="crCard" style="margin-top:14px">'+t("cd_btn")+'</button>';
 $("view").innerHTML=h;addCredTab();$("crHere").onclick=credHere;$("crCard").onclick=openCard;
 if(!vCred.synced&&cloud()){vCred.synced=1;credSync().then(function(ch){if(ch&&S.tab==="map"&&S.mSub==="cred"){var y=scrollY;vCred();scrollTo(0,y)}})}}

async function credHere(){
 if(TEST){var a=stageOf(S.me.camino,S.me.stage).a;stampIt("t:"+a,a,a,"town");return}
 if(cloud()&&!R.neg&&typeof loadNeg==="function")try{await loadNeg()}catch(e){}
 getGPS(function(g){var best=null,bd=1e9;credTowns().forEach(function(x){var q=COORD[x];if(!q)return;var d=kmTo(g,q);if(d<bd){bd=d;best=x}});
  var nb=(R.neg||[]).filter(function(n){return n.lat!=null&&n.lng!=null&&kmTo(g,[+n.lat,+n.lng])<=.2&&!sellos()["n:"+n.id]}).slice(0,4),box=$("crNear");
  if(box)box.innerHTML=nb.map(function(n){return'<button class="btn o full crnb" data-nb="'+esc(n.id)+'">'+bizEmo(n.kind)+' '+esc(tf("cr_near",{n:n.name}))+'</button>'}).join("");
  document.querySelectorAll("[data-nb]").forEach(function(b){b.onclick=function(){var n=(R.neg||[]).find(function(x){return x.id===b.dataset.nb});if(n)stampIt("n:"+n.id,n.name,n.town,n.kind)}});
  if(best&&bd<=2)stampIt("t:"+best,best,best,"town");else if(!nb.length)toast(t("cr_far"))})}

function stampIt(ref,name,town,kind,quiet){var sl=sellos();if(sl[ref]){if(!quiet)toast(t("cr_have"));return false}
 var at=new Date().toISOString();sl[ref]={n:name,town:town||"",k:kind||"town",at:at};save();
 if(cloud())sb.from("sellos").insert({user_id:ME_ID,ref:ref,name:name,town:town||"",kind:kind||"town",at:at}).then(function(){},function(){});
 if(!quiet){buzz([20,40,140]);var d=document.createElement("div");d.className="stfx";d.innerHTML='<div>'+stampSVG(ref,name,at,220,bizEmo(kind))+'</div><b>'+t("cr_done")+'</b><span>'+esc(name)+'</span>';
  document.body.appendChild(d);d.onclick=function(){d.remove()};setTimeout(function(){d.classList.add("out");setTimeout(function(){d.remove()},400)},1900);
  if(S.tab==="map"&&S.mSub==="cred")setTimeout(function(){var y=scrollY;vCred();scrollTo(0,y)},500)}
 return true}

/* sube los sellos hechos sin conexión y baja los de otros móviles */
async function credSync(){if(!cloud())return false;var q=await sb.from("sellos").select("ref,name,town,kind,at");if(q.error)return false;
 var sl=sellos(),ch=false,there={};(q.data||[]).forEach(function(r){there[r.ref]=1;if(!sl[r.ref]){sl[r.ref]={n:r.name,town:r.town,k:r.kind,at:r.at};ch=true}});
 var up=Object.keys(sl).filter(function(k){return!there[k]}).map(function(k){var s=sl[k];return{user_id:ME_ID,ref:k,name:s.n,town:s.town||"",kind:s.k||"town",at:s.at}});
 if(up.length)sb.from("sellos").upsert(up,{onConflict:"user_id,ref",ignoreDuplicates:true}).then(function(){},function(){});
 if(ch)save();return ch}

/* Sello por QR del negocio: xacobeuslove.com/app/?sello=<id> */
(function(){try{var m=/[?&]sello=([0-9a-f-]{36})/i.exec(location.search);if(!m)return;sessionStorage.setItem("xlSello",m[1]);
 history.replaceState(null,"",location.pathname+location.search.replace(/[?&]sello=[^&]*/i,"").replace(/^&/,"?"))}catch(e){}})();
(function waitSello(n){var id=null;try{id=sessionStorage.getItem("xlSello")}catch(e){}if(!id)return;
 if(!(window.S&&S.me&&cloud())){if(n<40)setTimeout(function(){waitSello(n+1)},700);return}
 try{sessionStorage.removeItem("xlSello")}catch(e){}
 sb.from("negocios").select("id,name,town,kind").eq("id",id).maybeSingle().then(function(r){var b=r&&r.data;if(!b){toast("⚠️ QR");return}
  setTimeout(function(){if(!stampIt("n:"+b.id,b.name,b.town,b.kind))toast(t("cr_have"))},600)})})(0);

/* pestaña nueva en Mapa, también cuando Avisos o Diario se repintan solos */
function addCredTab(){var sg=document.querySelector("#view .seg");if(!sg||!sg.querySelector('[data-sub^="mSub|"]'))return;
 if(!sg.querySelector('[data-sub="mSub|cred"]'))sg.insertAdjacentHTML("beforeend",'<button data-sub="mSub|cred">'+t("cr_tab")+'</button>');
 sg.classList.add("s4");var on=sg.querySelector(".on");if(on&&sg.scrollWidth>sg.clientWidth)sg.scrollLeft=Math.max(0,on.offsetLeft-(sg.clientWidth-on.offsetWidth)/2)}
var _vMap15=vMap;vMap=function(){if(S.mSub==="cred")return vCred();_vMap15.apply(this,arguments);addCredTab()};
if(typeof vAlerts==="function"){var _vAl15=vAlerts;vAlerts=function(){var r=_vAl15.apply(this,arguments);addCredTab();return r}}
if(typeof vDiary==="function"){var _vDi15=vDiary;vDiary=function(){var r=_vDi15.apply(this,arguments);addCredTab();return r}}

/* =================== 2. COMPAÑEROS DE ETAPA Y RITMO =================== */
function sameStage(p){return S.me&&camIdx(p.cam||S.me.camino)===camIdx(S.me.camino)&&Math.abs((p.st||1)-(S.me.stage||1))===0}
function samePace(p){return S.me&&(p.pace||2)===(S.me.pace||2)}
function fitScore(p){var me=S.me,sc=camIdx(p.cam||me.camino)===camIdx(me.camino)?0:10;
 sc+=Math.min(Math.abs((p.st||1)-(me.stage||1)),5)*2+Math.abs((p.pace||2)-(me.pace||2))*1.5+Math.min(minsAgo(p)/720,3);return sc}
var _deck15=deck;deck=function(){var d=_deck15.apply(this,arguments);if(!S.me)return d;var u=S._undoId,top=u&&d[0]&&d[0].id===u?d.shift():null;
 var sc={};d.forEach(function(p){sc[p.id]=fitScore(p)});d.sort(function(a,b){return sc[a.id]-sc[b.id]});if(top)d.unshift(top);return d};
function fitBadges(){document.querySelectorAll("#stack .pc").forEach(function(c){var p=person(c.dataset.id),ph=c.querySelector(".ph");if(!p||!ph||ph.querySelector(".fitb"))return;
 var b=(sameStage(p)?'<span>'+t("fit_st")+'</span>':'')+(samePace(p)?'<span>'+t("fit_pc")+'</span>':'')+(p.vid?'<span>🎬</span>':'');
 if(b)ph.insertAdjacentHTML("beforeend",'<div class="fitb">'+b+'</div>')})}

/* =================== 3. EL TIEMPO EN TU ETAPA =================== */
function wxIco(c){return c===0?"☀️":c<=2?"🌤️":c===3?"☁️":c<=48?"🌫️":c<=57?"🌦️":c<=67?"🌧️":c<=77?"🌨️":c<=82?"🌧️":c<=86?"🌨️":"⛈️"}
async function wxGet(town){var q=COORD[town];if(!q)return null;var k="xlwx:"+town,c=null;
 try{c=JSON.parse(localStorage.getItem(k)||"null");if(c&&Date.now()-c.at<3600e3)return c.d}catch(e){}
 if(!navigator.onLine)return c?c.d:null;
 try{var r=await fetch("https://api.open-meteo.com/v1/forecast?latitude="+q[0]+"&longitude="+q[1]+"&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code,wind_speed_10m_max,sunrise&timezone=auto&forecast_days=4");
  if(!r.ok)return c?c.d:null;var d=(await r.json()).daily;try{localStorage.setItem(k,JSON.stringify({at:Date.now(),d:d}))}catch(e){}return d}catch(e){return c?c.d:null}}
function wxTip(d,i){var r=d.precipitation_probability_max[i],mx=d.temperature_2m_max[i],mn=d.temperature_2m_min[i],w=d.wind_speed_10m_max[i];
 return r>=55?t("wx_rain"):mx>=28?t("wx_hot"):w>=40?t("wx_wind"):mn<=3?t("wx_cold"):t("wx_ok")}
function wxLine(d,i){return wxIco(d.weather_code[i])+' '+Math.round(d.temperature_2m_max[i])+'° / '+Math.round(d.temperature_2m_min[i])+'° · 💧'+(d.precipitation_probability_max[i]||0)+'%'}
function wxTown(){return stageOf(S.me.camino,S.me.stage).b}
function wxCard(){if(!S.me||S.tab!=="comp"||(S.cSub||"people")!=="people")return;var town=wxTown();
 wxGet(town).then(function(d){if(!d||S.tab!=="comp"||(S.cSub||"people")!=="people"||$("wxC"))return;
  var a=document.querySelector("#view .ftb")||$("stack")||document.querySelector("#view .card.empty");if(!a)return;
  var i=new Date().getHours()>=15&&d.time.length>1?1:0;
  a.insertAdjacentHTML("beforebegin",'<button class="wxc" id="wxC"><span><b>'+esc(tf(i?"wx_tom":"wx_today",{t:town}))+'</b> '+wxLine(d,i)+'</span><small>'+wxTip(d,i)+' ›</small></button>');
  $("wxC").onclick=function(){wxModal(town,d)};if(typeof fitStack==="function")fitStack()})}
function wxModal(town,d){var loc=S.lang==="gl"?"gl-ES":S.lang;
 modal('<h2>🌦️ '+t("wx_days")+'</h2><p class="sub">'+esc(town)+'</p>'+d.time.map(function(day,i){var wd="";try{wd=new Date(day+"T12:00").toLocaleDateString(loc,{weekday:"long",day:"numeric"})}catch(e){wd=day}
  return'<div class="card wxd"><b>'+esc(wd)+'</b><div class="wxl">'+wxLine(d,i)+' · 💨'+Math.round(d.wind_speed_10m_max[i])+' km/h</div><small>'+wxTip(d,i)+(d.sunrise&&d.sunrise[i]?' · 🌅 '+t("wx_sun")+' '+String(d.sunrise[i]).slice(11,16):'')+'</small></div>'}).join("")+
  '<p class="sub" style="font-size:11px">Open-Meteo.com</p><button class="btn o full" id="wxX">'+t("close")+'</button>');$("wxX").onclick=closeModal}

/* Camino y Citas: insignias en las tarjetas + tiempo */
var _vComp15=vComp;vComp=function(){_vComp15.apply(this,arguments);fitBadges();if(S.tab==="comp")wxCard()};

/* =================== 4. TRADUCCIÓN DENTRO DEL CHAT =================== */
var MMLANG={zh:"zh-CN",gl:"gl-ES"};
function unent(s){try{return new DOMParser().parseFromString(s,"text/html").documentElement.textContent}catch(e){return s}}
/* MyMemory admite 500 bytes por consulta: los mensajes largos (o en japonés, coreano, chino…) van por trozos, cortando por frases o espacios */
function trBytes(s){return new Blob([s]).size}
function trParts(txt){var out=[],cur="";(txt.match(/[^.!?。！？\n]*[.!?。！？\n]+\s*|[^.!?。！？\n]+$/g)||[txt]).forEach(function(f){
 if(trBytes(cur+f)<=450){cur+=f;return}if(cur){out.push(cur);cur=""}
 if(trBytes(f)<=450){cur=f;return}
 (f.match(/\S+\s*|\s+/g)||[]).forEach(function(w){if(trBytes(cur+w)<=450){cur+=w;return}if(cur){out.push(cur);cur=""}
  if(trBytes(w)<=450){cur=w;return}
  Array.from(w).forEach(function(ch){if(trBytes(cur+ch)>450){out.push(cur);cur=""}cur+=ch})})});
 if(cur)out.push(cur);return out}
/* devuelve la traducción, o null si el texto ya está en ese idioma; si el servicio falla, lanza error */
async function mmPart(txt,to){var ac=window.AbortController?new AbortController():null,tm=ac&&setTimeout(function(){ac.abort()},12000),j;
 try{var r=await fetch("https://api.mymemory.translated.net/get?q="+encodeURIComponent(txt)+"&langpair=autodetect|"+(MMLANG[to]||to)+"&de=soporte%40xacobeuslove.com",ac?{signal:ac.signal}:{});j=await r.json()}finally{if(tm)clearTimeout(tm)}
 var d=j&&j.responseData,s=unent(d&&d.translatedText||"");
 if(/DISTINCT LANGUAGES/i.test(s+" "+(j&&j.responseDetails||"")))return null;
 if(!d||+j.responseStatus!==200)throw new Error("tr");
 var from=String(d.detectedLanguage||"").slice(0,2).toLowerCase();if(from&&from===to.slice(0,2))return null;
 if(!s||/MYMEMORY WARNING|QUERY LENGTH|INVALID LANGUAGE|NO QUERY SPECIFIED/i.test(s))throw new Error("tr");
 return s.trim().toLowerCase()===txt.trim().toLowerCase()?null:s}
async function mmTranslate(txt,to){var ps=trParts(txt),out="",any=false;
 for(var i=0;i<ps.length;i++){var p=ps[i],r=p.trim()?await mmPart(p.trim(),to):null;if(r!=null)any=true;out+=(r==null?p.trim():r.trim())+(p.match(/\s*$/)[0]||" ")}
 return any?out.trim():null}
/* primero el traductor del propio navegador, solo si ya está listo (no se queda esperando una descarga); si no, MyMemory */
async function trText(txt,to){
 try{if(window.Translator&&Translator.availability&&window.LanguageDetector&&LanguageDetector.availability&&await LanguageDetector.availability()==="available"){
  var dt=(await (await LanguageDetector.create()).detect(txt))[0],from=dt&&dt.confidence>=.6?dt.detectedLanguage:"";
  if(from&&from!=="und"){if(from.slice(0,2)===to.slice(0,2))return null;
   if(await Translator.availability({sourceLanguage:from,targetLanguage:to})==="available")return await (await Translator.create({sourceLanguage:from,targetLanguage:to})).translate(txt)}}}catch(e){}
 return mmTranslate(txt,to)}
translateText=async function(txt,cb){var to=S.lang,r;
 try{r=await trText(txt,to)}catch(e){
  /* el navegador bloquea las ventanas que no abre un toque: se ofrece un botón */
  modal('<p>⚠️ '+t("tr_err")+'</p><a class="btn full" style="display:block;text-align:center;text-decoration:none" target="_blank" rel="noopener" href="https://translate.google.com/?sl=auto&tl='+(MMLANG[to]&&to==="zh"?"zh-CN":to)+'&text='+encodeURIComponent(txt)+'&op=translate">🌐 Google Translate</a><br><button class="btn o full" id="trX">'+t("close")+'</button>');
  $("trX").onclick=closeModal;return}
 if(S.lang!==to)return;if(r==null){toast(t("tr_same"));return}cb(r)};
/* al recargar el chat los mensajes son objetos nuevos: la traducción se guarda en el que está a la vista */
function trLive(id,m){var c=S.chats[id];return m.id&&c&&c.msgs.filter(function(x){return x.id===m.id})[0]||m}
/* si cambias el idioma de la app, las traducciones hechas al idioma anterior ya no sirven */
function trLang(){if(S.trLang===S.lang)return;if(S.trLang)for(var k in S.chats)(S.chats[k].msgs||[]).forEach(function(m){delete m.tr;delete m.trd});S.trLang=S.lang;TRQ.fail={};save()}
var TRQ={busy:0,fail:{},wait:0};
function autoTr(){var id=curConv,c=id&&S.chats[id];if(!c||!(S.trAuto||{})[id]||TRQ.busy||TRQ.wait||!navigator.onLine)return;
 function key(m){return m.id||(id+"|"+m.at)}
 var todo=c.msgs.slice(-20).filter(function(m){return!m.me&&!m.del&&!m.img&&m.t&&!m.tr&&!m.trd&&m.t!=="📷"&&(TRQ.fail[key(m)]||0)<3});if(!todo.length)return;
 TRQ.busy=1;var m=todo[todo.length-1],to=S.lang,bad=false;
 trText(m.t,to).then(function(r){if(S.lang!==to)return;var x=trLive(id,m);if(x.del)return;if(r)x.tr=r;x.trd=1},function(){bad=true;TRQ.fail[key(m)]=(TRQ.fail[key(m)]||0)+1}).then(function(){TRQ.busy=0;
  /* si el servicio falla se vuelve a intentar al rato, en vez de dejar el mensaje sin traducir para siempre */
  if(bad){TRQ.wait=setTimeout(function(){TRQ.wait=0;autoTr()},20000);return}
  save();if(S.tab==="conv"&&curConv===id)drawMsgs(1);setTimeout(autoTr,250)})}
var _drawMsgs15=drawMsgs;drawMsgs=function(keep){trLang();var ae=keep===1&&$("msgs")&&$("msgs").querySelector(".m"),ai=ae&&ae.dataset.i,at=ae&&ae.getBoundingClientRect().top;
 var r=_drawMsgs15.apply(this,arguments);trChip();
 /* tras cargar mensajes antiguos, el que estabas leyendo se queda exactamente donde estaba */
 if(ae){var ne=$("msgs")&&$("msgs").querySelector('.m[data-i="'+ai+'"]');if(ne){var d=ne.getBoundingClientRect().top-at;if(Math.abs(d)>1)window.scrollBy(0,d)}}
 autoTr();return r};
function trChip(){if(S.tab!=="conv"||!curConv||$("trAuto"))return;var dm=document.querySelector("#view .demo");if(!dm)return;var on=!!(S.trAuto||{})[curConv];
 dm.insertAdjacentHTML("afterend",'<button class="chip trch'+(on?" on":"")+'" id="trAuto" aria-pressed="'+on+'">'+t("tr_auto")+'</button>');
 $("trAuto").onclick=function(){S.trAuto=S.trAuto||{};var id=curConv;if(S.trAuto[id])delete S.trAuto[id];else{S.trAuto[id]=1;TRQ.fail={};if(TRQ.wait){clearTimeout(TRQ.wait);TRQ.wait=0}S.chats[id].msgs.forEach(function(m){if(!m.tr)delete m.trd})}save();
  this.classList.toggle("on",!!S.trAuto[id]);this.setAttribute("aria-pressed",!!S.trAuto[id]);buzz(8);autoTr()}}

/* =================== 5. TARJETA DEL PEREGRINO / COMPOSTELA =================== */
function cardStats(){var st=stagesOf(S.me.camino),ci=camIdx(S.me.camino),done=!!(S.obrDone||{})[ci],n=Math.min(Math.max(S.me.stage||1,1),st.length),km=0;
 for(var i=0;i<(done?st.length:n-1);i++)km+=+st[i].km||0;
 var sl=sellos(),ts=Object.keys(sl).map(function(k){return+new Date(sl[k].at)}).filter(isFinite),first=ts.length?Math.min.apply(null,ts):0,
  end=done?(S.obrDone[ci]||Date.now()):Date.now(),days=first?Math.max(1,Math.ceil((end-first)/864e5)):0;
 return{done:done,km:Math.round(km),n:n,tot:st.length,days:days,st:Object.keys(sl).length}}
function loadImg(src,cors){return new Promise(function(res){var im=new Image();if(cors)im.crossOrigin="anonymous";im.onload=function(){res(im)};im.onerror=function(){res(null)};im.src=src;setTimeout(function(){res(null)},8000)})}
function fitText(x,s,max,size,weight,fam){var f=size;do{x.font=weight+" "+f+"px "+fam;f-=2}while(x.measureText(s).width>max&&f>20);return f}
async function pilgrimCard(){var W=1080,H=1920,cv=document.createElement("canvas");cv.width=W;cv.height=H;var x=cv.getContext("2d"),SER="Cinzel, Georgia, serif",SAN="system-ui, -apple-system, Segoe UI, Roboto, sans-serif",s=cardStats();
 try{await Promise.all([document.fonts.load("800 60px Cinzel"),document.fonts.load("700 60px Cinzel")])}catch(e){}
 var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"#0E4670");g.addColorStop(.55,"#0A345A");g.addColorStop(1,"#051B30");x.fillStyle=g;x.fillRect(0,0,W,H);
 var rg=x.createRadialGradient(W/2,640,40,W/2,640,700);rg.addColorStop(0,"rgba(255,215,106,.28)");rg.addColorStop(1,"rgba(255,215,106,0)");x.fillStyle=rg;x.fillRect(0,0,W,H);
 x.strokeStyle="#D9A93A";x.lineWidth=6;x.strokeRect(36,36,W-72,H-72);x.lineWidth=2;x.strokeRect(54,54,W-108,H-108);
 x.textAlign="center";x.fillStyle="#FFD76A";x.font="800 46px "+SER;x.fillText("XACOBEUSLOVE",W/2,150);
 var ttl=s.done?"COMPOSTELA":t("cd_on");fitText(x,ttl,880,96,"800",SER);x.fillText(ttl,W/2,270);
 /* foto o mascota */
 var ph=(S.me.photos||[])[0],im=ph?await loadImg(ph,true):null;if(!im)im=await loadImg("media/masc1.jpg");
 var cx=W/2,cy=640,r=250;x.save();x.beginPath();x.arc(cx,cy,r,0,Math.PI*2);x.closePath();x.clip();
 if(im){var k=Math.max(2*r/im.width,2*r/im.height);x.drawImage(im,cx-im.width*k/2,cy-im.height*k/2,im.width*k,im.height*k)}else{x.fillStyle="#1D5B8C";x.fillRect(cx-r,cy-r,2*r,2*r)}
 x.restore();x.beginPath();x.arc(cx,cy,r+8,0,Math.PI*2);x.lineWidth=12;x.strokeStyle="#FFD76A";x.stroke();
 x.font="110px serif";x.fillText("🐚",cx+r*.72,cy+r*.85);
 x.fillStyle="#FFFFFF";fitText(x,S.me.name||"",900,84,"800",SER);x.fillText(S.me.name||"",W/2,1030);
 x.fillStyle="#E8D9B5";fitText(x,camName(S.me.camino),900,44,"600",SAN);x.fillText(camName(S.me.camino),W/2,1100);
 /* cifras */
 var col3=[[s.km,t("cd_km")],s.days>=2?[s.days,t("cd_days")]:[s.n+"/"+s.tot,t("cd_stage")],[s.st,t("cd_st")]];
 col3.forEach(function(c,i){var X=W/2+(i-1)*320;x.fillStyle="#FFD76A";x.font="800 104px "+SER;x.fillText(String(c[0]),X,1290);x.fillStyle="#FFFFFF";fitText(x,c[1],290,34,"600",SAN);x.fillText(c[1],X,1345)});
 x.strokeStyle="rgba(255,215,106,.5)";x.lineWidth=2;[-160,160].forEach(function(o){x.beginPath();x.moveTo(W/2+o,1210);x.lineTo(W/2+o,1350);x.stroke()});
 /* sellos */
 var sl=sellos(),ks=Object.keys(sl).sort(function(a,b){return new Date(sl[a].at)-new Date(sl[b].at)}).slice(-5);
 if(ks.length){var sz=170,gap=12,tw=ks.length*sz+(ks.length-1)*gap,x0=W/2-tw/2;x.fillStyle="#FBF4E2";x.beginPath();if(x.roundRect)x.roundRect(x0-26,1430,tw+52,sz+56,26);else x.rect(x0-26,1430,tw+52,sz+56);x.fill();
  for(var i=0;i<ks.length;i++){var k=ks[i],svg=stampSVG(k,sl[k].n,sl[k].at,sz,bizEmo(sl[k].k)).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" ').replace(/transform:rotate\(([-\d]+)deg\)/,"");
   var si=await loadImg("data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg));if(si){x.save();x.translate(x0+i*(sz+gap)+sz/2,1458+sz/2);x.rotate(((hashOf(k)%17)-8)*Math.PI/180);x.drawImage(si,-sz/2,-sz/2,sz,sz);x.restore()}}}
 x.fillStyle="#E8D9B5";x.font="600 36px "+SAN;x.fillText(fmtD(new Date()),W/2,1760);x.fillStyle="#FFD76A";x.font="800 44px "+SER;x.fillText("xacobeuslove.com",W/2,1830);
 return cv}
async function openCard(){modal('<h2>🏅 '+t("cd_t")+'</h2><p class="sub">'+t("cd_s")+'</p><div class="cdw" id="cdW"><div class="cdsp">🐚</div></div><button class="btn g full" id="cdSh" disabled>'+t("cd_share")+'</button><br><br><button class="btn o full" id="cdDl" disabled>'+t("cd_save")+'</button><br><br><button class="btn o full" id="cdX">'+t("close")+'</button>');
 $("cdX").onclick=closeModal;var cv=null,blob=null;try{cv=await pilgrimCard();blob=await new Promise(function(r){cv.toBlob(r,"image/jpeg",.9)})}catch(e){}
 if(!$("cdW"))return;if(!blob){$("cdW").innerHTML="⚠️";return}
 var url=URL.createObjectURL(blob),file=new File([blob],"xacobeuslove-peregrino.jpg",{type:"image/jpeg"});$("cdW").innerHTML='<img src="'+url+'" alt="">';
 function dl(){var a=document.createElement("a");a.href=url;a.download=file.name;document.body.appendChild(a);a.click();a.remove()}
 $("cdDl").disabled=false;$("cdSh").disabled=false;$("cdDl").onclick=dl;
 $("cdSh").onclick=function(){try{if(navigator.canShare&&navigator.canShare({files:[file]})){navigator.share({files:[file],text:t("cd_msg")}).catch(function(){});return}}catch(e){}dl()}}
/* tras ver la llegada al Obradoiro: sello de Santiago y tarjeta */
if(typeof obradoiroShow==="function"){var _obr15=obradoiroShow;obradoiroShow=function(){var had=$("obrV")||$("introV");_obr15.apply(this,arguments);if(had||!$("obrV"))return;
 var tw=credTowns(),sg=tw[tw.length-1];if(sg&&/^Santiago/.test(sg))stampIt("t:"+sg,sg,sg,"town",1);
 var iv=setInterval(function(){if(!$("obrV")){clearInterval(iv);setTimeout(openCard,700)}},500)}}

/* =================== 6. VÍDEO DE PERFIL =================== */
var VIDDEMO=null;
function myVid(){return cloud()?(S.me.video||""):VIDDEMO}
var _mapProfile15=mapProfile;mapProfile=function(r){var p=_mapProfile15(r);if(r&&r.video)p.vid=r.video;return p};
var _rowToMe15=rowToMe;rowToMe=function(r,o){var m=_rowToMe15(r,o);m.video=r.video!==undefined?(r.video||""):((o&&o.video)||"");return m};
var _loadPeople15=loadPeople;loadPeople=async function(){var r=await _loadPeople15.apply(this,arguments);
 try{var ids=R.people.filter(function(p){return p.remote&&/^[0-9a-f-]{36}$/.test(p.id)}).map(function(p){return p.id}).slice(0,150);
  if(ids.length){var q=await sb.from("profiles").select("id,video").in("id",ids).not("video","is",null);if(!q.error)(q.data||[]).forEach(function(x){var p=person(x.id);if(p)p.vid=x.video})}}catch(e){}return r};
/* el vídeo propio, por si el perfil se cargó sin esa columna */
(function ownVid(n){if(!(window.S&&S.me&&cloud())){if(n<30)setTimeout(function(){ownVid(n+1)},1000);return}
 sb.from("profiles").select("video").eq("id",ME_ID).maybeSingle().then(function(q){if(q&&!q.error&&q.data&&(q.data.video||"")!==(S.me.video||"")){S.me.video=q.data.video||"";save();if(S.tab==="me")go("me")}},function(){})})(0);
function vidDur(f){return new Promise(function(res){var v=document.createElement("video"),u=URL.createObjectURL(f),ok=0;v.preload="metadata";v.muted=true;
 v.onloadedmetadata=function(){ok=1;var d=v.duration;URL.revokeObjectURL(u);res(isFinite(d)?d:0)};v.onerror=function(){ok=1;URL.revokeObjectURL(u);res(0)};v.src=u;setTimeout(function(){if(!ok)res(0)},6000)})}
function vidPath(u){var i=String(u||"").indexOf("/videos/");return i>-1?decodeURIComponent(u.slice(i+8).split("?")[0]):null}
function addVideo(){var i=document.createElement("input");i.type="file";i.accept="video/mp4,video/webm,video/quicktime,video/*";
 i.onchange=async function(){var f=i.files&&i.files[0];if(!f)return;if(f.size>20*1048576){toast(t("vd_big"));return}
  var d=await vidDur(f);if(d>16){toast(t("vd_long"));return}
  if(!cloud()){VIDDEMO=URL.createObjectURL(f);go("me");return}
  toast(t("vd_up"));try{var ty=f.type||"video/mp4",ext=ty.indexOf("webm")>-1?"webm":ty.indexOf("quicktime")>-1?"mov":"mp4",path=ME_ID+"/"+Date.now()+"."+ext;
   var r=await sb.storage.from("videos").upload(path,f,{contentType:ty,upsert:false,cacheControl:"604800"});if(r.error)throw r.error;
   var url=sb.storage.from("videos").getPublicUrl(path).data.publicUrl,u=await sb.from("profiles").update({video:url}).eq("id",ME_ID);if(u.error){sb.storage.from("videos").remove([path]);throw u.error}
   var old=vidPath(S.me.video);S.me.video=url;save();if(old)sb.storage.from("videos").remove([old]).then(function(){},function(){});toast(t("saved"));if(S.tab==="me")go("me")}catch(e){toast(t("vd_err"))}};i.click()}
async function delVideo(){if(!cloud()){VIDDEMO=null;go("me");return}var old=vidPath(S.me.video);
 var u=await sb.from("profiles").update({video:null}).eq("id",ME_ID);if(u.error){toast(t("vd_err"));return}S.me.video="";save();if(old)sb.storage.from("videos").remove([old]).then(function(){},function(){});go("me")}
var _vMe15=vMe;vMe=function(){_vMe15.apply(this,arguments);var v=$("view");if(!v||$("vdCard"))return;var u=myVid(),g=v.querySelector(".phgrid"),a=g?g.closest(".card"):v.querySelector(".card");
 var h='<div class="card" id="vdCard"><b class="h3" style="margin:0">'+t("vd_t")+'</b><p class="sub" style="margin:4px 0 10px">'+t("vd_s")+'</p>'+
  (u?'<video class="vdme" src="'+esc(u)+'" muted loop playsinline autoplay preload="metadata"></video><button class="btn o full" id="vdDel">'+t("vd_del")+'</button>':'<button class="btn g full" id="vdAdd">'+t("vd_add")+'</button>')+'</div>';
 if(a)a.insertAdjacentHTML("afterend",h);else v.insertAdjacentHTML("beforeend",h);
 if($("vdAdd"))$("vdAdd").onclick=addVideo;if($("vdDel"))$("vdDel").onclick=function(){if(confirm(t("vd_del")+"?"))delVideo()};
 if(!$("cdMe")){var w=$("obWatch")||$("inst");var b='<button class="btn g full" id="cdMe" style="margin:10px 0">'+t("cd_btn")+'</button>';if(w)w.insertAdjacentHTML("beforebegin",b);else v.insertAdjacentHTML("beforeend",b);$("cdMe").onclick=openCard}};
function vidSlide(u){return'<div class="pvw"><video class="pvid" src="'+esc(u)+'" muted loop playsinline autoplay preload="metadata"></video><button class="pvs">'+t("vd_tap")+'</button></div>'}
function hookVid(){var vw=document.querySelector("#ov .pvw");if(!vw)return;var v=vw.querySelector("video"),b=vw.querySelector(".pvs");
 vw.onclick=function(){v.muted=!v.muted;b.style.display=v.muted?"":"none";v.play().catch(function(){})}}
var _openProfile15=openProfile;openProfile=function(id){var r=_openProfile15.apply(this,arguments),p=person(id),g=document.querySelector("#ov .pgal");
 if(p&&g){if(p.vid){g.insertAdjacentHTML("afterbegin",vidSlide(p.vid));hookVid()}
  else if(p.vid===undefined&&p.remote&&cloud())sb.from("profiles").select("video").eq("id",id).maybeSingle().then(function(q){p.vid=(q&&q.data&&q.data.video)||null;var g2=document.querySelector("#ov .pgal");if(p.vid&&g2&&!g2.querySelector(".pvw")){g2.insertAdjacentHTML("afterbegin",vidSlide(p.vid));hookVid()}},function(){})}
 return r};

/* =================== estilos =================== */
(function(){var s=document.createElement("style");s.textContent=
 ".seg.s4{overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}.seg.s4::-webkit-scrollbar{display:none}.seg.s4 button{flex:1 0 auto;white-space:nowrap;padding:9px 9px;font-size:12.5px}"+
 ".crbar{height:10px;border-radius:6px;background:#E3D7C1;overflow:hidden;margin:6px 0 4px}.crbar i{display:block;height:100%;background:linear-gradient(90deg,#D9A93A,#FFD76A);border-radius:6px;transition:width .6s}"+
 ".crcnt{text-align:center;margin:6px 0 12px}.crnb{margin-top:8px}"+
 ".cred{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:14px 0;padding:14px 10px;border-radius:18px;background:radial-gradient(circle at 30% 20%,#FFFBEF,#F6EBD0);box-shadow:inset 0 0 0 2px #E6D4AE,0 2px 8px rgba(43,33,24,.12)}"+
 ".crs{display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;min-width:0}.crs small{font-size:11px;line-height:1.2;color:#6B5A44;font-weight:700;overflow-wrap:anywhere}"+
 ".crs .stp{opacity:.88;mix-blend-mode:multiply}.crph{width:86px;height:86px;border-radius:50%;border:2px dashed #CDBB98;display:grid;place-items:center;color:#B9A47E;font:800 22px Georgia,serif}"+
 ".stfx{position:fixed;inset:0;z-index:10070;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:rgba(251,244,226,.94);transition:opacity .4s}.stfx.out{opacity:0}"+
 ".stfx>div{animation:thunk .5s cubic-bezier(.2,1.4,.4,1) both}.stfx b{font:800 30px Cinzel,Georgia,serif;color:#0A345A}.stfx span{color:#6B5A44;font-weight:700}"+
 "@keyframes thunk{0%{transform:scale(2.6);opacity:0}60%{transform:scale(.92);opacity:1}100%{transform:scale(1)}}"+
 ".fitb{position:absolute;right:10px;top:10px;max-width:62%;justify-content:flex-end;display:flex;gap:6px;flex-wrap:wrap;z-index:2;pointer-events:none}.fitb span{font:800 12px system-ui,sans-serif;color:#0A345A;background:rgba(255,248,230,.94);padding:5px 9px;border-radius:999px;box-shadow:0 2px 6px rgba(0,0,0,.25);text-shadow:none;font-family:system-ui,sans-serif}"+
 ".wxc{display:flex;flex-direction:column;align-items:flex-start;gap:2px;width:100%;text-align:left;border:0;border-radius:14px;padding:8px 12px;margin:0 0 10px;background:linear-gradient(90deg,#E4F0FA,#F4F8FC);color:#0A345A;font-size:13px;box-shadow:0 1px 4px rgba(10,52,90,.15)}"+
 ".wxc small{font-size:12px;color:#33597D;font-weight:700}.wxd{margin:8px 0;padding:10px 12px}.wxd b{text-transform:capitalize}.wxl{margin:4px 0;font-size:15px}.wxd small{color:#6B5A44}"+
 ".trch{display:block;margin:-4px auto 10px}"+
 ".cdw{display:grid;place-items:center;min-height:200px;margin:8px 0 12px}.cdw img{width:min(100%,300px);border-radius:14px;box-shadow:0 6px 24px rgba(0,0,0,.3)}.cdsp{font-size:44px;animation:spin 1.2s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}"+
 ".vdme{width:100%;max-height:340px;border-radius:14px;background:#000;margin-bottom:10px;object-fit:cover}"+
 ".pvw{flex:0 0 100%;height:min(62vh,420px);border-radius:16px;overflow:hidden;position:relative;scroll-snap-align:center;background:#000}.pvid{width:100%;height:100%;object-fit:cover}"+
 ".pvs{position:absolute;right:10px;bottom:10px;border:0;border-radius:999px;padding:7px 12px;font-weight:800;background:rgba(255,255,255,.9);color:#0A345A}";
 document.head.appendChild(s)})();
