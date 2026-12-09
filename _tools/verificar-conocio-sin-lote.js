/* «¿Cómo nos conociste?» SIN LOTE (1128, 9/12/2026).

   NUEVO=<tel de 10 que nunca compró> VIEJO=<tel de 10 que ya compró> ANCHO=393|1440 node _tools/verificar-conocio-sin-lote.js

   Hasta el 1128 la tienda preguntaba solo con barrio Y lote completos: el que no tiene lote (o todavía no lo escribió)
   nunca la veía. Ahora alcanza el teléfono: la base (`casa_es_nueva`, solo lectura) mira el teléfono y, si hay, barrio +
   lote. Sirve la tienda local, completa Pilar › Manzanares sin lote y el teléfono, y mira si aparece la pregunta. Los
   teléfonos van por variable de entorno (el repo es público). No toca el carrito ni confirma nada. */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const { abrir, evaluar } = require(path.join(__dirname, '..', '..', 'maleupedidos.github.io', '_tools', 'pruebas', 'cdp.js'));
const RAIZ = path.join(__dirname, '..'), PUERTO = 8179;
const W = Number(process.env.ANCHO || 393), NUEVO = String(process.env.NUEVO || ''), VIEJO = String(process.env.VIEJO || '');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
const pausa = ms => new Promise(r => setTimeout(r, ms));
let ok = 0, mal = 0;
const chk = (t, c, d) => { if (c) { ok++; console.log('  ok   ' + t); } else { mal++; console.log('  MAL  ' + t + (d !== undefined ? '  -> ' + JSON.stringify(d).slice(0, 400) : '')); } };

(async () => {
  if (NUEVO.length !== 10 || VIEJO.length !== 10) { console.log('Faltan NUEVO y VIEJO (10 dígitos)'); process.exit(1); }
  const srv = http.createServer((req, res) => {
    let rel = decodeURIComponent(req.url.split('?')[0]); if (rel === '/') rel = '/index.html';
    const abs = path.join(RAIZ, rel);
    if (!abs.startsWith(RAIZ) || !fs.existsSync(abs) || fs.statSync(abs).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(abs).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    fs.createReadStream(abs).pipe(res);
  }).listen(PUERTO, '127.0.0.1');
  const cli = await abrir(); const ev = e => evaluar(cli, e);
  try {
    await cli.enviar('Page.enable'); await cli.enviar('Runtime.enable');
    await cli.enviar('Emulation.setDeviceMetricsOverride', { width: W, height: W > 800 ? 900 : 852, deviceScaleFactor: 1, mobile: W <= 800 });
    /* Nada sale a la base salvo las lecturas: cualquier alta se corta acá. */
    await cli.enviar('Page.addScriptToEvaluateOnNewDocument', { source: `window.__err=[];window.addEventListener('error',function(e){window.__err.push(String(e.message));});
      window.__cortados=[];(function(){var f=window.fetch;window.fetch=function(u,x){var s=String(u&&u.url||u);if(/rpc\\/(tienda_alta|pedido_alta|alta)/.test(s)){window.__cortados.push(s);return Promise.resolve(new Response('{"ok":false}',{status:200}));}return f.apply(this,arguments);};})();` });
    await cli.enviar('Page.navigate', { url: 'http://127.0.0.1:' + PUERTO + '/index.html' });
    for (let i = 0; i < 120; i++) { try { if (await ev(`typeof _conocioChequear==='function'&&!!document.getElementById('f-conocio-wrap')`)) break; } catch (e) {} await pausa(250); }
    await pausa(2500);
    const poner = (tel, lote) => ev(`(function(){ currentZone='pilar';
      var s=document.getElementById('f-pilar-barrio'); if(s){ if(![].some.call(s.options,function(o){return o.value==='Manzanares';})){ var o=document.createElement('option'); o.value='Manzanares'; o.textContent='Manzanares'; s.appendChild(o); } s.value='Manzanares'; }
      document.getElementById('f-lote-pilar').value=${JSON.stringify(lote)};
      var a=document.getElementById('f-tel-area'); if(a&&[].some.call(a.options,function(o){return o.value==='11';}))a.value='11';
      document.getElementById('f-tel-num').value=${JSON.stringify(tel)}.slice(2);
      _conocio.clave=''; _conocio.pidiendo=''; _conocio.preguntar=false; _conocioPintar();
      return JSON.stringify({tel:_telLocal(), dom:_conocioDomicilio()}); })()`);
    const esperarRespuesta = async () => { for (let i = 0; i < 40; i++) { const p = await ev(`_conocio.pidiendo`); if (!p) break; await pausa(150); } return ev(`document.getElementById('f-conocio-wrap').hidden===false`); };

    let d = await poner(NUEVO, ''); await ev(`_conocioChequear(); 1`);
    chk('Pilar › Manzanares sin lote, teléfono nuevo: pregunta ' + d, await esperarRespuesta() === true);
    d = await poner(VIEJO, ''); await ev(`_conocioChequear(); 1`);
    chk('Pilar › Manzanares sin lote, teléfono que ya compró: no pregunta', await esperarRespuesta() === false);
    d = await poner(NUEVO, '9'); await ev(`_conocioChequear(); 1`);
    chk('con lote y teléfono nuevo: pregunta (como antes)', await esperarRespuesta() === true);
    chk('consola sin errores', await ev(`JSON.stringify(window.__err)`) === '[]', await ev(`JSON.stringify(window.__err)`));
    chk('ningún alta salió', await ev(`window.__cortados.length`) === 0);
  } catch (e) { mal++; console.log('  MAL  revento: ' + e.message); }
  finally { srv.close(); }
  console.log('\n  ' + ok + ' ok · ' + mal + ' mal (' + W + ' px)');
  process.exit(mal ? 1 : 0);
})();
