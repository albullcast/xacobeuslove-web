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
    let pq = sb.from("profiles").select("id").eq("camino", camino).gte("stage", stage - 1).lte("stage", stage).gte("last_seen", since).neq("id", who);
    if (onlyBikes) pq = pq.eq("bike", true);
    // las quedadas de familias solo se avisan a familias; las demás, a quien no va en familia
    if (table === "meetups") pq = pq.eq("family", onlyFamilies);
    const { data: ps } = await pq.limit(300);
    for (const p of ps ?? []) {
      if (table === "meetups") await sendTo(p.id, (l) => ({ title: tr("meet", l), body: town || tr("open", l), tag: "u" + id }));
      else await sendTo(p.id, (l) => ({ title: tr("alert", l), body: tr("near", l, { t: town }), tag: "a" + id }));
    }
  } else {
    const { data: m } = await sb.from("meetup_messages").select("meetup_id,sender_id").eq("id", id).maybeSingle();
    if (!m) return new Response("no");
    const { data: mu } = await sb.from("meetups").select("title").eq("id", m.meetup_id).maybeSingle();
    const { data: mem } = await sb.from("meetup_members").select("user_id").eq("meetup_id", m.meetup_id);
    for (const x of mem ?? []) if (x.user_id !== m.sender_id) await sendTo(x.user_id, (l) => ({ title: tr("group", l, { t: mu?.title ?? "" }), body: tr("open", l), tag: "q" + m.meetup_id }));
  }
  return new Response("ok");
});
