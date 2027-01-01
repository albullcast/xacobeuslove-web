/* Puente entre eSpeak NG y la página. Licencia: GPL-3.0-or-later (ver COPYING.txt). */
let listo = null;
onmessage = async e => {
  const o = e.data;
  if(o.js){ listo = (async()=>{ const u = URL.createObjectURL(new Blob([o.js], {type:"text/javascript"})), M = (await import(u)).default, m = await M({getPreloadedPackage:()=>o.data}); return new m.eSpeakNGWorker(); })(); listo.then(()=>postMessage({listo:1}), x=>postMessage({listo:0, error:String(x)})); return; }
  try{
    const w = await listo, trozos = []; w.set_voice(o.voz); w.set_rate(o.ritmo); w.synthesize(o.texto, c => { if(c && c.length) trozos.push(c); return false; });
    const n = trozos.reduce((a, c)=>a+c.length, 0), sr = w.get_samplerate(), b = new ArrayBuffer(44+n*2), v = new DataView(b), t = (p, s)=>{ for(let i = 0; i < s.length; i++) v.setUint8(p+i, s.charCodeAt(i)); };
    t(0,"RIFF"); v.setUint32(4, 36+n*2, true); t(8,"WAVEfmt "); v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,1,true); v.setUint32(24,sr,true); v.setUint32(28,sr*2,true); v.setUint16(32,2,true); v.setUint16(34,16,true); t(36,"data"); v.setUint32(40,n*2,true);
    const s = new Int16Array(b, 44); let p = 0, max = 1; for(const c of trozos){ s.set(c, p); p += c.length; } for(const x of s) if(Math.abs(x) > max) max = Math.abs(x); const g = Math.min(4, 30000/max); for(let i = 0; i < s.length; i++) s[i] = s[i]*g;
    postMessage({id:o.id, wav:n ? b : null}, n ? [b] : []);
  }catch(x){ postMessage({id:o.id, wav:null, error:String(x)}); }
};
