// Prueba de humo: abre la app de verdad en Chrome, recorre todas las pestañas en los modos a pie, bici y familia
// y falla si aparece cualquier error de JavaScript.
const { chromium } = require('playwright-core');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const errs = [];
  for (const lang of ['es', 'ja']) {
    const p = await (await b.newContext({ viewport: { width: 360, height: 740 } })).newPage();
    p.on('pageerror', e => errs.push(lang + ': ' + e.message));
    await p.addInitScript(() => { try { sessionStorage.setItem('xlIntro', '1') } catch (e) {} });
    await p.route(/^https?:\/\/(?!localhost)/, r => r.abort());
    await p.goto('http://localhost:8099/app/index.html');
    await p.evaluate(l => localStorage.setItem('xl_app_v1', JSON.stringify({ me: { name: 'Prueba', birth: '1990-01-01', country: 'España', langs: 'ES', camino: 'Vía Podiensis desde Le Puy', stage: 40, pace: 2, modes: ['walk', 'dine', 'date'], bio: '', gender: 'f', seek: 'm' }, lang: l, mode: 'walk', seen: {}, chats: {}, blocked: {}, meet: [], joined: {}, tab: 'comp', tut: 1, iosTip: 1, notAsk: 1, introSeen: 1 })), lang);
    await p.reload(); await p.waitForTimeout(1500);
    const ok = await p.evaluate(() => typeof go === 'function' && !!document.getElementById('nav'));
    if (!ok) errs.push(lang + ': la app no arranca');
    for (const mode of ['walk', 'bike', 'fam']) {
      await p.evaluate(m => { if (m === 'bike') setBike(true); if (m === 'fam') setFam(true) }, mode);
      for (const tab of ['comp', 'map', 'alb', 'date', 'chat', 'me']) {
        await p.evaluate(t => { document.querySelectorAll('.tut,#bkSplash').forEach(e => e.remove()); go(t) }, tab);
        await p.waitForTimeout(250);
      }
    }
    await p.close();
  }
  await b.close();
  if (errs.length) { console.log(errs.slice(0, 20).join('\n')); process.exit(1) }
  console.log('app sin errores');
})().catch(e => { console.log('la prueba no pudo correr: ' + e.message); process.exit(1) });
