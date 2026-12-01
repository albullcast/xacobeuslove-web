// XACOBEUS LOVE · Edge Function «push» · notificaciones al móvil
// Supabase > Edge Functions > Deploy a new function > Via Editor. Nombre: push. Pega este código.
// En los ajustes de la función, desactiva «Verify JWT» (la llama la base de datos).
// No hace falta configurar nada más: las claves de notificación se crean solas la primera vez y se guardan en la base de datos.
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const b64u = (a: ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(a))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
let PUB = Deno.env.get("VAPID_PUBLIC") ?? "", PRIV = Deno.env.get("VAPID_PRIVATE") ?? "";
let READY = false;
async function keys() {
  if (READY) return;
  if (!PUB || !PRIV) {
  const q = await sb.from("push_log").select("rid").eq("tbl", "vapid").order("at").limit(1);
  let v = q.data?.[0]?.rid as string | undefined;
  if (!v) {
    const k = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
    const pub = b64u(await crypto.subtle.exportKey("raw", k.publicKey)), jwk = await crypto.subtle.exportKey("jwk", k.privateKey);
    await sb.from("push_log").insert({ tbl: "vapid", rid: pub + "|" + jwk.d });
    v = ((await sb.from("push_log").select("rid").eq("tbl", "vapid").order("at").limit(1)).data?.[0]?.rid as string) ?? pub + "|" + jwk.d;
  }
  [PUB, PRIV] = v.split("|");
  }
  webpush.setVapidDetails("mailto:soporte@xacobeuslove.com", PUB, PRIV);
  READY = true;
}
// km que faltan hasta Santiago al empezar cada etapa, y familia de cada Camino (generado desde la app)
const KM: Record<string, [number, number[]]> = {"Camino Francés":[0,[115,93,68,39,20]],"Camino Portugués":[1,[117,101,85,65,44,25]],"Portugués por la Costa":[2,[155,142,125,100,85,65,44,25]],"Camino del Norte":[3,[194,166,141,120,101,61,39,20]],"Camino Primitivo":[4,[102,82,53,39,20]],"Camino Inglés":[5,[118,90,69,41,17]],"Vía de la Plata":[6,[111,89,70,41,20]],"Camino de Invierno":[7,[130,98,72,46,20]],"Camino Sanabrés":[8,[201,166,133,111,89,70,41,20]],"Fisterra – Muxía":[9,[114,93,60,29]],"Ruta del Mar de Arousa":[10,[98,77,53,25]],"Camino Francés completo":[0,[765,741,720,700,676,654,633,605,577,556,534,510,484,464,444,419,400,374,351,325,307,282,258,232,205,182,154,133,115,93,68,39,20]],"Camino Portugués completo":[1,[608,574,554,521,490,460,429,406,380,369,344,320,304,275,256,241,215,187,153,136,117,101,85,65,44,25]],"Portugués por la Costa completo":[2,[271,247,233,209,188,161,155,142,125,100,85,65,44,25]],"Camino del Norte completo":[3,[819,794,772,751,728,703,683,672,653,621,591,562,547,511,489,461,438,408,388,370,340,315,294,279,261,245,215,194,166,141,120,101,61,39,20]],"Camino Primitivo completo":[4,[308,283,261,241,225,201,181,156,132,102,82,53,39,20]],"Vía de la Plata completa":[6,[976,954,936,908,874,853,829,809,782,767,731,694,660,640,610,572,550,530,502,478,442,410,391,368,343,320,284,252,224,200,166,133,111,89,70,41,20]],"Camino de Invierno completo":[7,[262,234,207,194,166,142,130,98,72,46,20]],"Camino Sanabrés completo":[8,[369,344,321,285,253,225,201,166,133,111,89,70,41,20]],"Vía Podiensis desde Le Puy":[0,[1508,1485,1465,1446,1418,1392,1360,1339,1316,1304,1281,1257,1226,1199,1167,1144,1120,1092,1071,1039,1008,975,954,927,893,863,831,811,787,765,741,720,700,676,654,633,605,577,556,534,510,484,464,444,419,400,374,351,325,307,282,258,232,205,182,154,133,115,93,68,39,20]],"Vía Gebennensis desde Ginebra":[0,[1856,1834,1813,1789,1761,1737,1707,1682,1660,1641,1623,1597,1580,1563,1540,1526,1508,1485,1465,1446,1418,1392,1360,1339,1316,1304,1281,1257,1226,1199,1167,1144,1120,1092,1071,1039,1008,975,954,927,893,863,831,811,787,765,741,720,700,676,654,633,605,577,556,534,510,484,464,444,419,400,374,351,325,307,282,258,232,205,182,154,133,115,93,68,39,20]],"Vía Lemovicensis desde Vézelay":[0,[1685,1660,1639,1604,1574,1542,1516,1487,1462,1444,1423,1410,1391,1366,1344,1312,1294,1270,1240,1214,1196,1178,1155,1123,1099,1068,1039,1019,999,983,966,931,902,882,866,848,836,813,787,765,741,720,700,676,654,633,605,577,556,534,510,484,464,444,419,400,374,351,325,307,282,258,232,205,182,154,133,115,93,68,39,20]],"Vía Turonensis desde París":[0,[1708,1681,1648,1624,1590,1566,1538,1504,1482,1461,1433,1411,1391,1367,1350,1315,1287,1267,1251,1217,1194,1161,1139,1108,1091,1069,1037,1025,990,961,932,906,881,859,835,814,787,765,741,720,700,676,654,633,605,577,556,534,510,484,464,444,419,400,374,351,325,307,282,258,232,205,182,154,133,115,93,68,39,20]],"Vía Tolosana desde Arlés":[0,[1618,1598,1567,1539,1527,1507,1485,1463,1448,1422,1394,1372,1351,1332,1312,1295,1273,1239,1215,1188,1154,1130,1099,1082,1059,1036,1005,978,949,929,899,878,856,838,808,783,756,734,707,676,654,633,605,577,556,534,510,484,464,444,419,400,374,351,325,307,282,258,232,205,182,154,133,115,93,68,39,20]],"Camino Aragonés desde Somport":[0,[838,808,783,756,734,707,676,654,633,605,577,556,534,510,484,464,444,419,400,374,351,325,307,282,258,232,205,182,154,133,115,93,68,39,20]],"Camino del Baztán desde Bayona":[0,[807,783,762,744,724,700,676,654,633,605,577,556,534,510,484,464,444,419,400,374,351,325,307,282,258,232,205,182,154,133,115,93,68,39,20]],"Camino del Norte desde Bayona":[3,[862,834,819,794,772,751,728,703,683,672,653,621,591,562,547,511,489,461,438,408,388,370,340,315,294,279,261,245,215,194,166,141,120,101,61,39,20]],"Camino Vasco del Interior desde Irún":[0,[758,734,714,695,678,655,627,608,577,556,534,510,484,464,444,419,400,374,351,325,307,282,258,232,205,182,154,133,115,93,68,39,20]],"Camino de Madrid desde Madrid":[0,[682,657,632,612,582,549,527,503,478,451,427,402,380,361,351,325,307,282,258,232,205,182,154,133,115,93,68,39,20]],"Camino del Salvador desde León":[4,[428,401,378,364,340,326,308,283,261,241,225,201,181,156,132,102,82,53,39,20]],"Camino Portugués Interior desde Coimbra":[6,[511,485,459,427,400,385,361,341,324,302,284,254,236,218,190,169,153,133,111,89,70,41,20]],"Camino de Levante desde Valencia":[6,[1211,1172,1141,1113,1096,1068,1029,1000,984,944,910,886,854,827,798,773,734,699,674,643,625,610,586,564,536,502,477,446,410,391,368,343,320,284,252,224,200,166,133,111,89,70,41,20]],"Camino Mozárabe desde Granada":[6,[1190,1171,1157,1134,1111,1085,1065,1042,1016,998,978,944,922,888,870,850,821,795,767,731,694,660,640,610,572,550,530,502,478,442,410,391,368,343,320,284,252,224,200,166,133,111,89,70,41,20]],"Camino Mozárabe desde Almería":[6,[1383,1368,1345,1317,1297,1278,1256,1234,1207,1190,1171,1157,1134,1111,1085,1065,1042,1016,998,978,944,922,888,870,850,821,795,767,731,694,660,640,610,572,550,530,502,478,442,410,391,368,343,320,284,252,224,200,166,133,111,89,70,41,20]],"Camino Mozárabe desde Málaga":[6,[1238,1216,1196,1179,1155,1139,1119,1094,1085,1065,1042,1016,998,978,944,922,888,870,850,821,795,767,731,694,660,640,610,572,550,530,502,478,442,410,391,368,343,320,284,252,224,200,166,133,111,89,70,41,20]],"Camino del Sur desde Huelva":[6,[1024,1005,978,951,931,911,886,870,851,829,809,782,767,731,694,660,640,610,572,550,530,502,478,442,410,391,368,343,320,284,252,224,200,166,133,111,89,70,41,20]],"Vía Augusta desde Cádiz":[6,[1156,1129,1103,1074,1046,1013,994,976,954,936,908,874,853,829,809,782,767,731,694,660,640,610,572,550,530,502,478,442,410,391,368,343,320,284,252,224,200,166,133,111,89,70,41,20]],"Camino del Ebro desde Deltebre":[0,[1046,1023,995,982,955,925,904,874,840,810,792,763,742,706,682,657,637,605,577,556,534,510,484,464,444,419,400,374,351,325,307,282,258,232,205,182,154,133,115,93,68,39,20]],"Camino Catalán desde Barcelona":[0,[1176,1156,1126,1114,1088,1066,1037,1013,983,962,941,922,893,875,853,824,793,783,756,734,707,676,654,633,605,577,556,534,510,484,464,444,419,400,374,351,325,307,282,258,232,205,182,154,133,115,93,68,39,20]],"Camino Olvidado desde Bilbao":[0,[676,648,625,597,574,547,522,499,471,451,434,416,394,367,347,334,318,301,273,254,235,218,198,182,154,133,115,93,68,39,20]],"Camino Vadiniense desde San Vicente de la Barquera":[0,[540,514,498,478,452,428,408,388,371,348,325,307,282,258,232,205,182,154,133,115,93,68,39,20]],"Camino Muros–Noia desde Muros":[41,[79,57,39,20]]};
function kmLeft(c: string, st: number): number | null { const r = KM[c]; if (!r) return null; const k = r[1]; return k[Math.min(Math.max(st || 1, 1), k.length) - 1]; }
function famOf(c: string): number { return KM[c]?.[0] ?? -1; }
// manda en tandas en paralelo, para no pasarse del tiempo de la función con muchos destinatarios
async function sendMany(ids: string[], f: (id: string) => Promise<void>) { for (let i = 0; i < ids.length; i += 25) await Promise.allSettled(ids.slice(i, i + 25).map(f)); }
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type" };

const TX: Record<string, string[]> = {
  // es, en, pt, fr, de, it, ja, ko, zh
  msg: ["Nuevo mensaje de {n}", "New message from {n}", "Nova mensagem de {n}", "Nouveau message de {n}", "Neue Nachricht von {n}", "Nuovo messaggio da {n}", "{n}さんから新着メッセージ", "{n}님의 새 메시지", "{n} 发来新消息"],
  photo: ["📷 Te ha enviado una foto", "📷 Sent you a photo", "📷 Enviou-te uma foto", "📷 Vous a envoyé une photo", "📷 Hat dir ein Foto geschickt", "📷 Ti ha inviato una foto", "📷 写真が届きました", "📷 사진을 보냈어요", "📷 给你发了一张照片"],
  open: ["Ábrelo en la app", "Open it in the app", "Abre na app", "Ouvrez l'app", "In der App öffnen", "Aprilo nell'app", "アプリで開く", "앱에서 확인하세요", "在应用中查看"],
  match: ["¡Es un match! 💚", "It's a match! 💚", "É um match! 💚", "C'est un match ! 💚", "Es ist ein Match! 💚", "È un match! 💚", "マッチしました！💚", "매치됐어요! 💚", "配对成功！💚"],
  matchb: ["{n} y tú os habéis gustado", "You and {n} liked each other", "Tu e {n} gostaram um do outro", "{n} et vous vous plaisez", "Du und {n} mögt euch", "Tu e {n} vi piacete", "{n}さんとマッチしました", "{n}님과 서로 좋아요!", "你和 {n} 互相喜欢"],
  gift: ["🎁 Tienes un regalo", "🎁 You have a gift", "🎁 Tens um presente", "🎁 Vous avez un cadeau", "🎁 Du hast ein Geschenk", "🎁 Hai un regalo", "🎁 プレゼントが届きました", "🎁 선물이 도착했어요", "🎁 你收到一份礼物"],
  giftb: ["{n} te ha dejado una mascota en {t}", "{n} left you a mascot in {t}", "{n} deixou-te uma mascote em {t}", "{n} vous a laissé une mascotte à {t}", "{n} hat dir ein Maskottchen in {t} hinterlassen", "{n} ti ha lasciato una mascotte a {t}", "{n}さんが{t}にマスコットを置きました", "{n}님이 {t}에 마스코트를 남겼어요", "{n} 在 {t} 给你留了一个吉祥物"],
  meet: ["🥾 Nueva quedada en tu etapa", "🥾 New meetup on your stage", "🥾 Novo encontro na tua etapa", "🥾 Nouvelle sortie sur votre étape", "🥾 Neues Treffen auf deiner Etappe", "🥾 Nuovo incontro nella tua tappa", "🥾 あなたの区間で新しい集まり", "🥾 내 구간에 새 모임", "🥾 你的路段有新聚会"],
  alert: ["⚠️ Aviso en tu tramo del Camino", "⚠️ Alert on your stretch of the Camino", "⚠️ Aviso no teu troço do Caminho", "⚠️ Alerte sur votre tronçon du Chemin", "⚠️ Warnung auf deinem Wegabschnitt", "⚠️ Avviso nel tuo tratto del Cammino", "⚠️ あなたの区間に警報", "⚠️ 내 순례길 구간 경고", "⚠️ 你的路段有警报"],
  near: ["Cerca de {t}. Ábrelo para verlo", "Near {t}. Open it to see", "Perto de {t}. Abre para ver", "Près de {t}. Ouvrez pour voir", "In der Nähe von {t}. Zum Ansehen öffnen", "Vicino a {t}. Aprilo per vederlo", "{t}付近。開いて確認", "{t} 근처. 열어서 확인하세요", "{t} 附近，打开查看"],
  group: ["Nuevo mensaje en {t}", "New message in {t}", "Nova mensagem em {t}", "Nouveau message dans {t}", "Neue Nachricht in {t}", "Nuovo messaggio in {t}", "{t}に新着メッセージ", "{t}에 새 메시지", "{t} 有新消息"],
};
const LANGS = ["es", "en", "pt", "fr", "de", "it", "ja", "ko", "zh"];
const tr = (k: string, lang: string, v: Record<string, string> = {}) => {
  let s = TX[k][Math.max(0, LANGS.indexOf(lang))];
  for (const x in v) s = s.replace("{" + x + "}", v[x]);
  return s;
};
const nameOf = async (id: string) => ((await sb.from("profiles").select("name").eq("id", id).maybeSingle()).data?.name as string) || "Peregrino";

async function sendTo(uid: string, make: (lang: string) => { title: string; body: string; tag: string }) {
  const { data: subs } = await sb.from("push_subs").select("endpoint,p256dh,auth,lang").eq("user_id", uid);
  for (const s of subs ?? []) {
    const n = make(s.lang || "es");
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify({ ...n, url: "/app/" }), { TTL: 86400, urgency: "high" });
    } catch (e) {
      const code = (e as { statusCode?: number }).statusCode;
      if (code === 404 || code === 410) await sb.from("push_subs").delete().eq("endpoint", s.endpoint);
    }
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  await keys();
  if (req.method === "GET") return Response.json({ key: PUB }, { headers: CORS });
  let table = "", id = "";
  try { ({ table, id } = await req.json()); } catch { return new Response("bad", { status: 400 }); }
  if (!["messages", "matches", "gifts", "meetup_messages", "meetups", "alerts"].includes(table) || !id) return new Response("bad", { status: 400 });
  // la fila tiene que existir y ser reciente (así nadie puede «gastar» avisos de mensajes futuros llamando a mano)
  const { data: row } = await sb.from(table).select("*").eq("id", id).maybeSingle();
  if (!row) return new Response("no");
  const ts = Date.parse((row as any).created_at ?? (row as any).at ?? "");
  if (!isNaN(ts) && Date.now() - ts > 10 * 60_000) return new Response("antiguo");
  // cada aviso se manda una sola vez, aunque alguien llame a la función a mano
  const log = await sb.from("push_log").insert({ tbl: table, rid: String(id) });
  if (log.error) return new Response("ya enviado");
  // se vuelve a leer la fila de la base de datos: la función no se fía de lo que le llega
  if (table === "messages") {
    const { data: m } = await sb.from("messages").select("match_id,sender_id,image").eq("id", id).maybeSingle();
    if (!m) return new Response("no");
    const { data: mt } = await sb.from("matches").select("user_a,user_b").eq("id", m.match_id).maybeSingle();
    if (!mt) return new Response("no");
    const to = mt.user_a === m.sender_id ? mt.user_b : mt.user_a, n = await nameOf(m.sender_id);
    await sendTo(to, (l) => ({ title: tr("msg", l, { n }), body: m.image ? tr("photo", l) : tr("open", l), tag: "m" + m.match_id }));
  } else if (table === "matches") {
    const { data: mt } = await sb.from("matches").select("user_a,user_b").eq("id", id).maybeSingle();
    if (!mt) return new Response("no");
    const na = await nameOf(mt.user_a), nb = await nameOf(mt.user_b);
    await sendTo(mt.user_a, (l) => ({ title: tr("match", l), body: tr("matchb", l, { n: nb }), tag: "x" + id }));
    await sendTo(mt.user_b, (l) => ({ title: tr("match", l), body: tr("matchb", l, { n: na }), tag: "x" + id }));
  } else if (table === "gifts") {
    const { data: g } = await sb.from("gifts").select("from_id,to_id,town").eq("id", id).maybeSingle();
    if (!g) return new Response("no");
    const n = await nameOf(g.from_id);
    await sendTo(g.to_id, (l) => ({ title: tr("gift", l), body: tr("giftb", l, { n, t: g.town }), tag: "g" + id }));
  } else if (table === "tienda_pedidos") {
    // encargo nuevo en la tienda: aviso a los administradores para llevarlo al hotel en Santiago
    const o = row as any;
    const { data: ad } = await sb.from("admins").select("user_id");
    const n = (o.items ?? []).reduce((a: number, it: any) => a + (+it.qty || 0), 0);
    await sendMany((ad ?? []).map((a: any) => a.user_id), (u) => sendTo(u, () => ({ title: "🛍️ Nuevo encargo", body: `${n} artículo(s) · ${o.hotel} · ${o.arrival}`, tag: "t" + id })));
  } else if (table === "meetups" || table === "alerts") {
    // peregrinos activos en los 3 últimos días, del mismo Camino y en la misma etapa o la anterior (los que van a pasar por allí)
    let camino = "", stage = 0, who = "", town = "", onlyBikes = false, onlyFamilies = false;
    if (table === "meetups") {
      const { data: mu } = await sb.from("meetups").select("creator_id,title,stage,place,type").eq("id", id).maybeSingle();
      if (!mu) return new Response("no");
      const { data: cr } = await sb.from("profiles").select("camino,stage").eq("id", mu.creator_id).maybeSingle();
      camino = cr?.camino ?? ""; stage = mu.stage ?? cr?.stage ?? 0; who = mu.creator_id; town = mu.title ?? mu.place ?? ""; onlyFamilies = mu.type === "fam";
    } else {
      const { data: al } = await sb.from("alerts").select("user_id,camino,stage,town,kind").eq("id", id).maybeSingle();
      if (!al) return new Response("no");
      camino = al.camino; stage = al.stage ?? 0; who = al.user_id; town = al.town ?? ""; onlyBikes = al.kind === "bikehelp";
    }
    if (!camino || !stage) return new Response("no");
    const since = new Date(Date.now() - 3 * 864e5).toISOString();
    // mismo Camino o la otra versión del mismo (tramo final / completo): se compara por km que faltan a Santiago
    const fam = famOf(camino), here = kmLeft(camino, stage);
    const cams = fam < 0 ? [camino] : Object.keys(KM).filter((c) => famOf(c) === fam);
    let pq = sb.from("profiles").select("id,camino,stage").in("camino", cams).gte("last_seen", since).neq("id", who);
    if (onlyBikes) pq = pq.eq("bike", true);
    // las quedadas de familias solo se avisan a familias; las demás, a quien no va en familia
    if (table === "meetups") pq = pq.eq("family", onlyFamilies);
    const { data: ps } = await pq.limit(1000);
    // quien se va a cruzar con el sitio: está ahí o un poco antes (hasta 35 km)
    const near = (ps ?? []).filter((p) => {
      if (here == null) return p.camino === camino && p.stage >= stage - 1 && p.stage <= stage;
      const k = kmLeft(p.camino, p.stage); return k != null && k - here >= -5 && k - here <= 35;
    }).slice(0, 300);
    // nadie recibe avisos de alguien a quien ha bloqueado (ni al revés)
    const { data: bl } = await sb.from("blocks").select("blocker_id,blocked_id").or(`blocker_id.eq.${who},blocked_id.eq.${who}`);
    const blocked = new Set((bl ?? []).map((b: any) => (b.blocker_id === who ? b.blocked_id : b.blocker_id)));
    const ids = near.map((p) => p.id).filter((x) => !blocked.has(x));
    await sendMany(ids, (pid) => table === "meetups"
      ? sendTo(pid, (l) => ({ title: tr("meet", l), body: town || tr("open", l), tag: "u" + id }))
      : sendTo(pid, (l) => ({ title: tr("alert", l), body: tr("near", l, { t: town }), tag: "a" + id })));
  } else {
    const { data: m } = await sb.from("meetup_messages").select("meetup_id,sender_id").eq("id", id).maybeSingle();
    if (!m) return new Response("no");
    const { data: mu } = await sb.from("meetups").select("title").eq("id", m.meetup_id).maybeSingle();
    const { data: mem } = await sb.from("meetup_members").select("user_id").eq("meetup_id", m.meetup_id);
    await sendMany((mem ?? []).map((x) => x.user_id).filter((u) => u !== m.sender_id), (u) => sendTo(u, (l) => ({ title: tr("group", l, { t: mu?.title ?? "" }), body: tr("open", l), tag: "q" + m.meetup_id })));
  }
  return new Response("ok");
});
