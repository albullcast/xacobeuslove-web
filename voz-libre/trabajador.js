/* Puente entre eSpeak NG (y kuromoji, para leer los kanji) y la página. Licencia: GPL-3.0-or-later (ver COPYING.txt). */
let BASE = "", modulo = null, lista = null, cadena = Promise.resolve(), kj = null; const motores = {};
const trae = async f => { const u = BASE+f; let c = null; try{ c = await caches.open("xl-voz-2"); const r = await c.match(u); if(r) return r; }catch(e){} const r = await fetch(u); if(!r.ok) throw new Error("voz "+r.status); try{ if(c) await c.put(u, r.clone()); }catch(e){} return r; };
const abre = async f => new Response((await trae(f)).body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
const trozoJS = async f => URL.createObjectURL(new Blob([await (await trae(f)).text()], {type:"text/javascript"}));
function motor(l){ return motores[l] = motores[l] || (cadena = cadena.catch(()=>{}).then(async()=>{
  modulo = modulo || (await import(await trozoJS("espeak-ng.js"))).default; lista = lista || await (await trae("idiomas/lista.json")).json();
  const d = await abre("idiomas/"+l+".gz"); globalThis.VOZ_PAQUETE = {files:lista[l], remote_package_size:d.byteLength};
  const m = await modulo({getPreloadedPackage:()=>d}); if(l==="ja") await kanji(); return new m.eSpeakNGWorker();
})).catch(e=>{ delete motores[l]; throw e; }); }
self.VOZ_DIC = (u, fin) => abre("japones/"+u.split("/").pop()).then(b=>fin(null, b), e=>fin(e, null));
const kanji = () => kj = kj || (async()=>{ await import(await trozoJS("japones/kuromoji.js")); return new Promise((ok, mal)=>self.kuromoji.builder({dicPath:"japones/"}).build((e, t)=>e ? mal(e) : ok(t))); })().catch(e=>{ kj = null; throw e; });
onmessage = async e => {
  const o = e.data;
  try{
    BASE = o.base; const w = await motor(o.voz); if(o.texto==null){ postMessage({id:o.id, wav:true}); return; }
    let texto = o.texto; if(o.voz==="ja") texto = (await kanji()).tokenize(texto).map(t=>t.pronunciation && t.pronunciation!=="*" ? t.pronunciation : t.reading && t.reading!=="*" ? t.reading : t.surface_form).join("");
    const trozos = []; w.set_voice(o.voz); w.set_rate(o.ritmo); w.synthesize(texto, c => { if(c && c.length) trozos.push(c); return false; });
    const n = trozos.reduce((a, c)=>a+c.length, 0), sr = w.get_samplerate(), b = new ArrayBuffer(44+n*2), v = new DataView(b), t = (p, s)=>{ for(let i = 0; i < s.length; i++) v.setUint8(p+i, s.charCodeAt(i)); };
    t(0,"RIFF"); v.setUint32(4, 36+n*2, true); t(8,"WAVEfmt "); v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,1,true); v.setUint32(24,sr,true); v.setUint32(28,sr*2,true); v.setUint16(32,2,true); v.setUint16(34,16,true); t(36,"data"); v.setUint32(40,n*2,true);
    const s = new Int16Array(b, 44); let p = 0, max = 1; for(const c of trozos){ s.set(c, p); p += c.length; } for(const x of s) if(Math.abs(x) > max) max = Math.abs(x); const g = Math.min(4, 30000/max); for(let i = 0; i < s.length; i++) s[i] = s[i]*g;
    postMessage({id:o.id, wav:n ? b : null, leido:texto}, n ? [b] : []);
  }catch(x){ postMessage({id:o.id, wav:null, error:String(x)}); }
};
