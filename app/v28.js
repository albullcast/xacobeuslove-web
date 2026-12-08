/* XACOBEUSLOVE · v28: el tiempo HORA A HORA de la etapa (salida y llegada) y la MEJOR HORA PARA SALIR,
   para poder retrasar o adelantar la etapa y librarse de la lluvia. Datos de Open-Meteo; sin conexión, la última previsión guardada. */
var V28T={
"wh_t":["Hora a hora","Hour by hour","Hora a hora","Heure par heure","Stunde für Stunde","Ora per ora","1時間ごと","시간별","逐小时","Hora a hora"],
"wh_best":["Mejor hora para salir: {h}","Best time to set off: {h}","Melhor hora para partir: {h}","Meilleure heure pour partir : {h}","Beste Startzeit: {h}","Ora migliore per partire: {h}","出発のおすすめ時刻：{h}","출발하기 좋은 시간: {h}","最佳出发时间：{h}","Mellor hora para saír: {h}"],
"wh_why":["Saliendo a las {h}, con unas {n} h de etapa, la lluvia por el camino no pasa del {p} %.","Leaving at {h}, with about {n} h on the stage, the chance of rain on the way stays at or below {p}%.","Saindo às {h}, com cerca de {n} h de etapa, a chuva pelo caminho não passa de {p} %.","En partant à {h}, pour environ {n} h d'étape, la pluie en chemin ne dépasse pas {p} %.","Mit Start um {h} und etwa {n} Std. Etappe bleibt das Regenrisiko unterwegs bei höchstens {p} %.","Partendo alle {h}, con circa {n} ore di tappa, la pioggia lungo il cammino non supera il {p}%.","{h}に出発すると、約{n}時間の道のりで降水確率は最大{p}%です。","{h}에 출발하면 약 {n}시간 구간 동안 비 올 확률이 최대 {p}%예요.","{h}出发，约{n}小时的路程中降雨概率最高{p}%。","Saíndo ás {h}, con unhas {n} h de etapa, a chuvia polo camiño non pasa do {p} %."],
"wh_dry":["☀️ No se espera lluvia en todo el día.","☀️ No rain expected all day.","☀️ Não se espera chuva durante todo o dia.","☀️ Pas de pluie prévue de la journée.","☀️ Den ganzen Tag kein Regen erwartet.","☀️ Nessuna pioggia prevista per tutto il giorno.","☀️ 一日中雨の予報はありません。","☀️ 하루 종일 비 소식이 없어요.","☀️ 全天预计无雨。","☀️ Non se agarda chuvia en todo o día."],
"wh_rain":["🌧️ Lluvia probable: {r}","🌧️ Rain likely: {r}","🌧️ Chuva provável: {r}","🌧️ Pluie probable : {r}","🌧️ Regen wahrscheinlich: {r}","🌧️ Pioggia probabile: {r}","🌧️ 雨の可能性：{r}","🌧️ 비 가능성: {r}","🌧️ 可能降雨：{r}","🌧️ Chuvia probable: {r}"],
"wh_wet":["Hoy llueve casi todo el día: lleva chubasquero y funda de mochila.","Rain most of the day: take a rain jacket and a backpack cover.","Chove quase todo o dia: leva impermeável e capa para a mochila.","Pluie presque toute la journée : prenez un imperméable et une housse de sac.","Fast den ganzen Tag Regen: Regenjacke und Rucksackhülle mitnehmen.","Piove quasi tutto il giorno: porta l'impermeabile e il coprizaino.","ほぼ一日中雨：レインウェアとザックカバーを。","거의 하루 종일 비: 우비와 배낭 커버를 챙기세요.","几乎全天有雨：请带雨衣和背包罩。","Chove case todo o día: leva chuvasqueiro e funda para a mochila."],
"wh_from":["Salida","Start","Partida","Départ","Start","Partenza","出発","출발","出发","Saída"],
"wh_to":["Llegada","Arrival","Chegada","Arrivée","Ziel","Arrivo","到着","도착","到达","Chegada"],
"wh_hum":["Humedad","Humidity","Humidade","Humidité","Luftfeuchte","Umidità","湿度","습도","湿度","Humidade"],
"wh_off":["Sin conexión: última previsión guardada.","Offline: last saved forecast.","Sem ligação: última previsão guardada.","Hors ligne : dernière prévision enregistrée.","Offline: zuletzt gespeicherte Vorhersage.","Offline: ultima previsione salvata.","オフライン：保存済みの最新予報。","오프라인: 마지막으로 저장된 예보.","离线：显示最近保存的预报。","Sen conexión: última previsión gardada."],
"wh_load":["Cargando la previsión hora a hora…","Loading the hourly forecast…","A carregar a previsão hora a hora…","Chargement des prévisions heure par heure…","Stündliche Vorhersage wird geladen…","Caricamento previsione ora per ora…","1時間ごとの予報を読み込み中…","시간별 예보를 불러오는 중…","正在加载逐小时预报…","Cargando a previsión hora a hora…"],
"wh_na":["No hay previsión hora a hora ahora mismo. Prueba más tarde.","No hourly forecast right now. Try again later.","Sem previsão hora a hora neste momento. Tenta mais tarde.","Pas de prévision horaire pour l'instant. Réessayez plus tard.","Gerade keine stündliche Vorhersage. Später erneut versuchen.","Nessuna previsione oraria al momento. Riprova più tardi.","現在、1時間ごとの予報はありません。後でもう一度。","지금은 시간별 예보가 없어요. 나중에 다시 시도하세요.","暂时没有逐小时预报，请稍后再试。","Agora non hai previsión hora a hora. Proba máis tarde."]};
(function(){var LG=["es","en","pt","fr","de","it","ja","ko","zh","gl"];for(var k in V28T)LG.forEach(function(l,i){if(window.L&&L[l])L[l][k]=V28T[k][i]})})();
(function(){
var css=document.createElement("style");css.textContent=
".whd{display:flex;gap:6px;overflow-x:auto;margin:8px 0}.whd button{flex:none;border:0;border-radius:16px;padding:7px 12px;font-weight:800;background:rgba(127,127,127,.15);color:inherit;cursor:pointer}.whd button.on{background:#F5B800;color:#10202e}"+
".whb{border-radius:14px;padding:10px 12px;margin:6px 0 8px;background:rgba(30,126,88,.14);box-shadow:inset 0 0 0 2px #1E7E58}.whb b{display:block;font-size:16px}.whb small{display:block;opacity:.85;margin-top:3px}"+
".whr{font-size:13px;margin:2px 0 6px;opacity:.9}.wht{width:100%;border-collapse:collapse;font-size:13px}.wht th{font-size:11px;text-align:left;opacity:.7;padding:4px 3px;position:sticky;top:0;background:inherit}"+
".wht td{padding:5px 3px;border-top:1px solid rgba(127,127,127,.18);white-space:nowrap}.wht tr.best td{background:rgba(245,184,0,.16)}.wht .bar{display:inline-block;height:7px;border-radius:4px;background:#3a7bd5;vertical-align:middle;margin-left:4px}"+
".whw{max-height:46vh;overflow:auto;border-radius:12px}";document.head.appendChild(css);
function cacheGet(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}}
async function hourly(town){var q=COORD[town];if(!q)return null;var k="xlwxh:"+town,c=cacheGet(k);
 if(c&&Date.now()-c.at<3600e3)return{h:c.h,off:false};
 if(!navigator.onLine)return c?{h:c.h,off:true}:null;
 try{var r=await fetch("https://api.open-meteo.com/v1/forecast?latitude="+q[0]+"&longitude="+q[1]+"&hourly=temperature_2m,precipitation_probability,precipitation,weather_code,wind_speed_10m,relative_humidity_2m&timezone=auto&forecast_days=4");
  if(!r.ok)return c?{h:c.h,off:true}:null;var h=(await r.json()).hourly;try{localStorage.setItem(k,JSON.stringify({at:Date.now(),h:h}))}catch(e){}return{h:h,off:false}}
 catch(e){return c?{h:c.h,off:true}:null}}
function speed(){try{var m=curMode();return m==="bike"?15:4}catch(e){return 4}}
function pad(n){return("0"+n).slice(-2)+":00"}
function idxOf(h,day){var o={};h.time.forEach(function(t,i){if(t.slice(0,10)===day)o[+t.slice(11,13)]=i});return o}
/* mejor hora: la ventana de la etapa con menos lluvia (primera mitad con el tiempo de la salida, segunda con el de la llegada) */
function best(A,B,day,dur,isToday){var ia=idxOf(A,day),ib=idxOf(B,day),now=new Date().getHours(),res=null;
 for(var s=5;s<=Math.min(14,Math.max(5,21-dur));s++){if(isToday&&s<now)continue;var mx=0,sum=0,ok=true;
  for(var k=0;k<dur;k++){var hr=s+k,src=k<dur/2?A:B,ix=(k<dur/2?ia:ib)[hr];if(ix==null){ok=false;break}var p=src.precipitation_probability[ix]||0;mx=Math.max(mx,p);sum+=p+(src.precipitation[ix]||0)*20}
  if(!ok)continue;var sc=mx*100+sum+Math.abs(s-8)*3;if(!res||sc<res.sc)res={s:s,mx:mx,sc:sc}}
 return res}
function rainRanges(H,day){var ix=idxOf(H,day),out=[],st=null;for(var hr=6;hr<=22;hr++){var i=ix[hr],w=i!=null&&((H.precipitation_probability[i]||0)>=50||(H.precipitation[i]||0)>=.4);
  if(w&&st==null)st=hr;if((!w||hr===22)&&st!=null){out.push(pad(st)+"–"+pad(w&&hr===22?23:hr));st=null}}return out}
function render(box,town0,town1,A,B,days,di,off){var day=days[di],isToday=di===0,km=0;try{km=stageOf(S.me.camino,S.me.stage).km||0}catch(e){}
 var dur=Math.max(1,Math.min(12,Math.round((km||20)/speed()))),b=best(A,B,day,dur,isToday),rr=rainRanges(B,day),loc=S.lang==="gl"?"gl-ES":S.lang;
 var h='<div class="whd">'+days.map(function(d,i){var lb=d;try{lb=new Date(d+"T12:00").toLocaleDateString(loc,{weekday:"short",day:"numeric"})}catch(e){}return'<button data-d="'+i+'" class="'+(i===di?"on":"")+'">'+esc(lb)+'</button>'}).join("")+'</div>';
 if(b&&b.mx<60){h+='<div class="whb"><b>🕗 '+esc(tf("wh_best",{h:pad(b.s)}))+'</b><small>'+esc(tf("wh_why",{h:pad(b.s),n:dur,p:b.mx}))+'</small></div>';
}
 else if(b)h+='<div class="whb" style="background:rgba(58,123,213,.14);box-shadow:inset 0 0 0 2px #3a7bd5"><b>'+esc(t("wh_wet"))+'</b></div>';
 h+='<div class="whr">'+(rr.length?esc(tf("wh_rain",{r:rr.join(", ")})):esc(t("wh_dry")))+'</div>';
 var ia=idxOf(A,day),ib=idxOf(B,day),rows="";
 for(var hr=5;hr<=22;hr++){var i=ib[hr];if(i==null)continue;if(isToday&&hr<new Date().getHours())continue;var p=B.precipitation_probability[i]||0,inb=b&&hr>=b.s&&hr<b.s+dur;
  rows+='<tr class="'+(inb?"best":"")+'"><td><b>'+pad(hr)+'</b></td><td>'+wxIco(B.weather_code[i])+'</td><td>'+Math.round(B.temperature_2m[i])+'°</td><td>💧'+p+'%<span class="bar" style="width:'+Math.round(p*.4)+'px"></span></td><td>'+((B.precipitation[i]||0)>=.1?(+B.precipitation[i]).toFixed(1)+' mm':'')+'</td><td>💨'+Math.round(B.wind_speed_10m[i])+'</td><td>'+Math.round(B.relative_humidity_2m[i])+'%</td></tr>'}
 h+='<p class="sub" style="margin:6px 0 4px">'+esc(t("wh_to"))+': <b>'+esc(town1)+'</b>'+(town0&&town0!==town1?' · '+esc(t("wh_from"))+': '+esc(town0):'')+'</p>'+
  '<div class="whw"><table class="wht"><tr><th></th><th></th><th>°C</th><th>💧</th><th>mm</th><th>km/h</th><th>'+esc(t("wh_hum"))+'</th></tr>'+rows+'</table></div>'+(off?'<p class="sub" style="font-size:11px">'+esc(t("wh_off"))+'</p>':'');
 box.innerHTML=h;[].forEach.call(box.querySelectorAll(".whd button"),function(x){x.onclick=function(){render(box,town0,town1,A,B,days,+x.dataset.d,off)}})}
if(typeof wxModal==="function"){var _wm=wxModal;wxModal=function(town,d){var r=_wm.apply(this,arguments);
 var x=document.getElementById("wxX");if(!x)return r;var box=document.createElement("div");box.id="wxH";box.innerHTML='<h3 style="margin:12px 0 2px">⏱️ '+esc(t("wh_t"))+'</h3><p class="sub">'+esc(t("wh_load"))+'</p>';
 var first=document.querySelector("#ov .sheet .wxd");if(first)first.parentNode.insertBefore(box,first);else x.parentNode.insertBefore(box,x);
 var st=null;try{st=stageOf(S.me.camino,S.me.stage)}catch(e){}var t0=st&&st.a&&COORD[st.a]?st.a:town;
 Promise.all([hourly(t0),t0===town?null:hourly(town)]).then(function(res){var A=res[0],B=res[1]||res[0];if(!document.body.contains(box))return;
  if(!A||!B||!B.h||!B.h.time){box.innerHTML='<h3 style="margin:12px 0 2px">⏱️ '+esc(t("wh_t"))+'</h3><p class="sub">'+esc(t("wh_na"))+'</p>';return}
  var days=[];B.h.time.forEach(function(tm){var dd=tm.slice(0,10);if(days.indexOf(dd)<0)days.push(dd)});
  var today=new Date(),td=today.getFullYear()+"-"+("0"+(today.getMonth()+1)).slice(-2)+"-"+("0"+today.getDate()).slice(-2);days=days.filter(function(dd){return dd>=td});
  if(!days.length){box.innerHTML='<p class="sub">'+esc(t("wh_na"))+'</p>';return}
  var di=(new Date().getHours()>=18&&days.length>1)?1:0;
  var inner=document.createElement("div");box.innerHTML='<h3 style="margin:12px 0 2px">⏱️ '+esc(t("wh_t"))+'</h3>';box.appendChild(inner);
  render(inner,t0,town,A.h,B.h,days,di,(A.off||B.off))})
 return r}}
})();
