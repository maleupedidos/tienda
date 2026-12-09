const { ZONAS_PRUEBA } = require('./zonas-prueba.js');   /* las zonas vienen de la base desde el 9/12/2026 (1119) */
const conPrecios = require('./precios-prueba.js');   /* los precios vienen de stock_full desde el 14/10/2026 */
/**
 * Cuanto tarda en aparecer la carne (11/9/2026).
 *
 *   node _tools/verificar-carga-carne.js [ancho]      (390 por defecto)
 *
 * POR QUE EXISTE. Tadeo: "cuando cargo la pagina, tarda 10 segundos en que
 * aparezca la carne como categoria y como producto". Era cierto y tenia una
 * causa concreta: la tienda pedia el stock, ESPERABA la respuesta (~4 s) y
 * recien ahi pedia las piezas (otros ~4 s). Ahora:
 *
 *   · las piezas se piden EN PARALELO con el stock;
 *   · y se dibujan de la COPIA de la ultima visita mientras llega la de ahora.
 *
 * La copia trae un riesgo nuevo, y este test lo cubre: una pieza que se vendio
 * desde la ultima visita se ve unos segundos. Si el cliente la elige en ese
 * rato, cuando llega el inventario de ahora tiene que salir del carrito y
 * decirlo — salvo que el pedido ya este en camino.
 *
 * Todo lo del backend se contesta desde la pagina, con demoras a proposito:
 * no sale nada a Apps Script. Si aparece un POST, falla.
 */
const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');

const RAIZ = path.resolve(process.env.RAIZ || path.join(__dirname, '..'));
const ANCHO = Number(process.argv[2] || 390);
const ALTO = ANCHO < 700 ? 844 : 900;
const PUERTO = 8600 + Math.floor(Math.random() * 90);
const RED = '\x1b[31m', VER = '\x1b[32m', DIM = '\x1b[2m', RST = '\x1b[0m';
const CHROMES = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
];
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2' };

/* La ultima visita vio V01, V02 y V03 (desordenadas, y dos con `v`/`of`, como
   los sigue mandando el backend). Desde entonces se vendio V01 y entro V04. */
const COPIA = { CVa: [{ id: 'V03', kg: 1.383, v: 1, of: 5 }, { id: 'V01', kg: 1.064, v: 1, of: 5 }, { id: 'V02', kg: 1.241 }] };
const AHORA = { CVa: [{ id: 'V02', kg: 1.241 }, { id: 'V04', kg: 1.9 }, { id: 'V03', kg: 1.383 }] };
/* (26/11) En Carnes estan tambien el chorizo y la morcilla (8/11, por paquete y solo stock). Aca van sin stock, para
   que "lo unico que hay es el vacio" sea cierto en TODA la categoria y no solo en los cortes. */
const STOCK = { Cho: { f: 0, p: 0 }, Mor: { f: 0, p: 0 } };

function servir() {
  return new Promise((listo, fallo) => {
    const srv = http.createServer((req, res) => {
      let rel = decodeURIComponent(req.url.split('?')[0]);
      if (rel === '/') rel = '/index.html';
      const abs = path.join(RAIZ, rel);
      if (!abs.startsWith(RAIZ) || !fs.existsSync(abs) || fs.statSync(abs).isDirectory()) {
        res.writeHead(404); res.end('no esta'); return;
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(abs).toLowerCase()] || 'application/octet-stream',
                           'Cache-Control': 'no-store' });
      fs.createReadStream(abs).pipe(res);
    });
    srv.on('error', fallo);
    srv.listen(PUERTO, '127.0.0.1', () => listo(srv));
  });
}

function cdp(url) {
  const ws = new WebSocket(url);
  let id = 0; const pend = new Map(); const oyentes = [];
  ws.addEventListener('message', (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pend.has(m.id)) {
      const { ok, mal } = pend.get(m.id); pend.delete(m.id);
      m.error ? mal(new Error(m.error.message)) : ok(m.result);
    } else if (m.method) oyentes.forEach((f) => f(m));
  });
  const listo = new Promise((r, j) => {
    ws.addEventListener('open', r);
    ws.addEventListener('error', () => j(new Error('no conecta con Chrome')));
  });
  return { listo, on: (f) => oyentes.push(f), enviar: (m, p) => new Promise((ok, mal) => {
    const i = ++id; pend.set(i, { ok, mal });
    ws.send(JSON.stringify({ id: i, method: m, params: p || {} }));
  }) };
}

async function esperarPagina(puerto) {
  for (let i = 0; i < 80; i++) {
    try {
      const r = await fetch('http://127.0.0.1:' + puerto + '/json/list');
      const p = (await r.json()).find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
      if (p) return p.webSocketDebuggerUrl;
    } catch (e) { /* todavia no */ }
    await new Promise((s) => setTimeout(s, 250));
  }
  throw new Error('Chrome no abrio');
}
const dormir = (ms) => new Promise((s) => setTimeout(s, ms));

/* El backend, desde la pagina. `copia` es lo que dejo la ultima visita
   (string crudo, para poder probar una rota); las demoras y la respuesta de
   las piezas se leen AL CONTESTAR, asi un escenario las puede cambiar en el
   medio. Un MutationObserver anota cuando aparece la primera pieza. */
function prep(cfg) {
  return `(function () {
  try {
    localStorage.clear();
    localStorage.setItem('maleu_zone', 'estancias');
    ${cfg.copia != null ? 'localStorage.setItem("maleu_piezas_v1", ' + JSON.stringify(cfg.copia) + ');' : ''}
  } catch (e) {}
  var CFG = ${JSON.stringify(cfg)};
  window.__t = {};
  window.__piezasAhora = CFG.piezas;
  window.__demoraPiezas = CFG.demoraPiezas;
  var responder = function (cuerpo, ms, fin) {
    return new Promise(function (ok) {
      setTimeout(function () {
        if (fin && !window.__t[fin]) window.__t[fin] = performance.now();
        ok(new Response(JSON.stringify(typeof cuerpo === 'function' ? cuerpo() : cuerpo),
          { status: 200, headers: { 'Content-Type': 'application/json' } }));
      }, ms);
    });
  };
  var orig = window.fetch;
  window.fetch = function (url, opts) {
    var u = String(url);
    var m = String((opts && opts.method) || 'GET').toUpperCase();
    /* (26/11) La tienda lee de la base PRIMERO (_deLaBaseOApps: tienda_piezas, tienda_stock…; y el catalogo,
       catalogo_tienda) y recien si falla va a Apps Script. Esta red simulaba solo Apps Script, asi que las piezas que
       veia eran las REALES del freezer (P-0650…) y daba 26 rojos sobre una tienda sana. Se corta la base entera: la
       tienda cae a lo simulado aca y al catalogo de respaldo de app.js. Falla al toque, asi que no mueve los tiempos. */
    if (u.indexOf('supabase.co') >= 0) return Promise.reject(new Error('la prueba no lee la base'));
    if (m === 'GET' && u.indexOf('action=piezas_full') >= 0) {
      if (!window.__t.piezasIni) window.__t.piezasIni = performance.now();
      return responder(function () { return window.__piezasAhora; }, window.__demoraPiezas, 'piezasFin');
    }
    if (m === 'GET' && u.indexOf('action=stock_full') >= 0) {
      if (!window.__t.stockIni) window.__t.stockIni = performance.now();
      return responder(${JSON.stringify(conPrecios(STOCK))}, CFG.demoraStock, 'stockFin');
    }
    return orig.apply(this, arguments);
  };
  new MutationObserver(function () {
    if (!window.__t.carne && document.querySelector('.carne-card .pz-fila')) window.__t.carne = performance.now();
  }).observe(document, { childList: true, subtree: true });
})();`;
}

const ELEGIR_ZONA = `(async function () {
  var dormir = function (ms) { return new Promise(function (s) { setTimeout(s, ms); }); };
  /* EL MODAL DE ZONA ES UN BUSCADOR DE DIRECCION (28/9/2026): ya no hay un
     boton por zona. Se escribe el barrio y se toca el resultado, que es lo que
     hace una persona. Antes esto buscaba el boton de zona del paso 1. */
  var _inp = document.getElementById('dir-input');
  if (_inp) { _inp.value = 'Estancias del Pilar'; if (typeof dirBuscar === 'function') dirBuscar(); }
  var z = document.querySelector('#dir-lista .dir-op');
  if (z) { z.click(); await dormir(300); }
  /* El paso de fecha ya no viene atras del de zona: se llega por el chip. */
  if (typeof showDateModal === 'function') { showDateModal(); await dormir(300); }
  var f = document.querySelector('#loc-dates-grid button:not([disabled])');
  if (f) f.click();
  await dormir(300);
  var ov = document.getElementById('loc-overlay');
  return !!(ov && getComputedStyle(ov).display !== 'none');
})()`;

/* Los pesos del vacio que se VEN, en orden. */
const PESOS = `(function () {
  var p = PRODUCTOS.filter(function (x) { return x.abbr === 'CVa'; })[0];
  var card = document.querySelector('.carne-card[data-id="' + p.id + '"]');
  if (!card) return null;
  return [].map.call(card.querySelectorAll('.pz-fila .pz-kg'), function (e) { return e.textContent.trim(); }).join(' · ');
})()`;
const COPIA_GUARDADA = `(function () {
  var c = JSON.parse(localStorage.getItem('maleu_piezas_v1') || 'null');
  if (!c) return null;
  return { hace: Date.now() - c.t, ids: Object.keys(c.m).map(function (a) {
    return a + ':' + c.m[a].map(function (pz) { return pz.id; }).join(','); }).join('|') };
})()`;

async function main() {
  const chrome = CHROMES.find((c) => fs.existsSync(c));
  if (!chrome) { console.error('No encontre Chrome ni Edge'); process.exit(1); }
  const srv = await servir();
  const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'maleu-carga-'));
  const puertoCdp = 9700 + Math.floor(Math.random() * 90);
  const proc = spawn(chrome, ['--headless=new', '--disable-gpu', '--no-first-run',
    '--remote-debugging-port=' + puertoCdp, '--user-data-dir=' + perfil,
    '--window-size=' + ANCHO + ',' + ALTO, 'about:blank'], { stdio: 'ignore' });

  let mal = 0, bien = 0;
  const chk = (ok, t) => { ok ? bien++ : mal++; console.log('  ' + (ok ? VER + 'ok   ' : RED + 'MAL  ') + RST + t); };

  try {
    const cli = cdp(await esperarPagina(puertoCdp));
    await cli.listo;
    await cli.enviar('Page.enable');
    await cli.enviar('Runtime.enable');
    await cli.enviar('Emulation.setDeviceMetricsOverride',
      { width: ANCHO, height: ALTO, deviceScaleFactor: ANCHO < 700 ? 3 : 1, mobile: ANCHO < 700 });
    const posts = [];
    await cli.enviar('Fetch.enable', { patterns: [{ urlPattern: '*script.google.com*' },
      { urlPattern: '*wa.me*' }, { urlPattern: '*whatsapp*' }] });
    cli.on(async (m) => {
      if (m.method !== 'Fetch.requestPaused') return;
      const r = m.params.request;
      try {
        if (r.method !== 'POST' && !/wa\.me|whatsapp/.test(r.url)) {
          await cli.enviar('Fetch.continueRequest', { requestId: m.params.requestId });
          return;
        }
        posts.push(r.url);
        await cli.enviar('Fetch.failRequest', { requestId: m.params.requestId, errorReason: 'BlockedByClient' });
      } catch (e) { /* la pagina ya se fue */ }
    });
    const ev = async (e) => {
      const r = await cli.enviar('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true });
      if (r.exceptionDetails) {
        const d = r.exceptionDetails;
        throw new Error(String((d.exception && (d.exception.description || d.exception.value)) || d.text).slice(0, 200));
      }
      return r.result.value;
    };
    const esperar = async (expr, ms) => {
      for (let i = 0; i < ms / 100; i++) { if (await ev(expr).catch(() => false)) return true; await dormir(100); }
      return false;
    };
    let script = null;
    const abrir = async (cfg) => {
      if (script) await cli.enviar('Page.removeScriptToEvaluateOnNewDocument', { identifier: script });
      await cli.enviar('Page.addScriptToEvaluateOnNewDocument', { source: ZONAS_PRUEBA });
      script = (await cli.enviar('Page.addScriptToEvaluateOnNewDocument', { source: prep(cfg) })).identifier;
      await cli.enviar('Page.navigate', { url: 'http://127.0.0.1:' + PUERTO + '/index.html?c=' + Date.now() });
      await esperar("typeof PRODUCTOS !== 'undefined' && !!document.getElementById('loc-step-zone')", 15000);
      if (await ev(ELEGIR_ZONA)) throw new Error('el modal de zona y fecha sigue abierto');
    };

    // ── 1. Sin copia: las piezas y el stock salen juntos ────────────────
    console.log('\n' + DIM + '== 1. Primera visita, con el backend tardando 2 s en cada consulta ==' + RST);
    await abrir({ piezas: AHORA, demoraPiezas: 2000, demoraStock: 2000 });

    /* LA VIDRIERA ESTA COMPLETA DESDE EL ARRANQUE (28/9/2026).

       Tadeo abrio maleu.com.ar en incognito y saco una captura: estaban Pack
       Pizzas, Pizzas Individuales, Wraps y Empanadas — faltaba Carnes, que va
       tercera. "Deberian aparecer las 9 categorias al instante."

       No era que la carne no estuviera: aparecia a los ~5 s, cuando contesta
       `piezas_full`. Y la copia de la ultima visita tapaba el problema JUSTO
       para el que ya habia entrado, o sea para todos menos el cliente nuevo.

       Esto se mide ANTES de que el backend conteste (tarda 2 s a proposito) y
       sin copia: es exactamente la primera pantalla de alguien que entra por
       primera vez. */
    const alInstante = JSON.parse(await ev(`JSON.stringify({
      cats: [].map.call(document.querySelectorAll('.cat-tile-name'), function (e) { return e.textContent.trim(); }),
      carnes: [].some.call(document.querySelectorAll('.carne-card'), function (c) { return /Cargando/i.test(c.textContent); }),
      cuentaCarnes: (function () {
        var t = [].filter.call(document.querySelectorAll('.cat-tile'), function (b) {
          return /Carnes/.test((b.querySelector('.cat-tile-name') || {}).textContent || ''); })[0];
        return t ? ((t.querySelector('.cat-tile-count') || {}).textContent || '').trim() : '(no esta)'; })(),
      piezasFin: !!(window.__t && window.__t.piezasFin) })`));
    chk(!alInstante.piezasFin, 'CONTROL: se mide antes de que el backend conteste (si ya contesto, lo de abajo no prueba nada)');
    chk(alInstante.cats.indexOf('Carnes') >= 0,
        'Carnes esta en la vidriera desde el primer instante (' + alInstante.cats.join(' | ') + ')');
    chk(alInstante.carnes, 'y los cortes dicen que las piezas vienen en camino, sin afirmar que no hay');
    /* Un numero inventado es tan mentira como un "Sin stock" inventado. */
    chk(alInstante.cuentaCarnes === '', 'el tile de Carnes no dice "Sin stock" ni un numero que no sabe: "' + alInstante.cuentaCarnes + '"');

    chk(await esperar('!!window.__t.carne', 8000), 'la carne aparece');
    let t = await ev('window.__t');
    chk(t.piezasIni != null && t.stockIni != null && Math.abs(t.piezasIni - t.stockIni) < 300,
        'las piezas se piden junto con el stock (' + Math.round(t.piezasIni - t.stockIni) + ' ms de diferencia)');
    chk(t.piezasIni < t.stockFin, 'y ANTES de que vuelva el stock — antes iban una detras de la otra');
    chk(t.carne - t.stockIni < 3200, 'la carne se ve a los ' + Math.round(t.carne - t.stockIni) +
        ' ms del primer pedido (en fila serian 4000 o mas)');
    chk(await ev(PESOS) === '1,241 kg · 1,383 kg · 1,900 kg', 'de la mas chica a la mas grande: ' + await ev(PESOS));
    let g = await ev(COPIA_GUARDADA);
    chk(!!g && g.ids === 'CVa:V02,V03,V04' && g.hace < 60000, 'queda guardada la copia para la proxima visita (' + JSON.stringify(g) + ')');

    // ── 2. Con copia: se dibuja al instante y se corrige sola ───────────
    console.log('\n' + DIM + '== 2. Vuelve con una copia de hace 1 hora, y el backend tarda 6 s ==' + RST);
    await abrir({ copia: JSON.stringify({ t: Date.now() - 3600e3, m: COPIA }), piezas: AHORA, demoraPiezas: 6000, demoraStock: 500 });
    chk(await esperar('!!window.__t.carne', 4000), 'la carne aparece sin esperar al backend');
    t = await ev('window.__t');
    chk(!t.piezasFin, 'y es de la copia: el inventario de ahora todavia no llego');
    chk(await ev(PESOS) === '1,064 kg · 1,241 kg · 1,383 kg', 'ordenada por peso aunque la copia traiga `v`/`of`: ' + await ev(PESOS));
    /* Acotado a las cards de carne: el catalogo entero dice "La oferta de
       combos no es acumulable", que es otra cosa. */
    chk(!(await ev("[].some.call(document.querySelectorAll('.carne-card'), function (c) { return /OFF|oferta/i.test(c.textContent) || !!c.querySelector('s'); })")),
        'ni "OFF", ni "oferta", ni un precio tachado en las cards de carne');
    /* El cliente elige, en ese rato, justo la que ya se vendio. */
    await ev("togglePieza('CVa','V01')");
    chk(await ev("!!piezaCart['V01']"), 'elige la de 1,064 kg, que ya no existe');
    chk(await esperar('!!window.__t.piezasFin', 9000), 'llega el inventario de ahora');
    await dormir(400);
    chk(await ev("!piezaCart['V01']"), 'y la pieza vendida sale del carrito');
    const aviso = await ev("document.getElementById('toast').textContent");
    chk(/1,064 kg/.test(aviso) && /ya se vendió/.test(aviso), 'avisando cual: "' + aviso + '"');
    chk(await ev('cartCount()') === 0, 'el contador del carrito lo refleja (' + await ev('cartCount()') + ')');
    chk(await ev(PESOS) === '1,241 kg · 1,383 kg · 1,900 kg', 'la card pasa al inventario de ahora: ' + await ev(PESOS));
    g = await ev(COPIA_GUARDADA);
    chk(!!g && g.ids === 'CVa:V02,V03,V04', 'y la copia se actualiza (' + (g && g.ids) + ')');

    // ── 3. Con un pedido en camino, el carrito no se toca ───────────────
    console.log('\n' + DIM + '== 3. Pedido en camino ==' + RST);
    await ev("togglePieza('CVa','V02')");
    await ev("window.__piezasAhora = { CVa: [{ id: 'V03', kg: 1.383 }, { id: 'V04', kg: 1.9 }] }; window.__demoraPiezas = 200; _enviando = true;");
    await ev('_refrescarPiezas()');
    chk(await ev("!!piezaCart['V02']"), 'la pieza que el backend acaba de vender (la de este pedido) sigue en el carrito');
    await ev('_enviando = false');
    await ev('_refrescarPiezas()');
    chk(await ev("!piezaCart['V02']"), 'sin pedido en camino, la misma situacion si la saca');

    // ── 4. Sin piezas: la copia se borra ────────────────────────────────
    await ev('window.__piezasAhora = {}');
    await ev('_refrescarPiezas()');
    chk(await ev(COPIA_GUARDADA) === null, 'si el backend dice que no queda ninguna, la copia se borra');

    // ── 5. Una copia vencida o rota no se usa ───────────────────────────
    console.log('\n' + DIM + '== 5. Copias que NO se usan ==' + RST);
    await abrir({ copia: JSON.stringify({ t: Date.now() - 13 * 3600e3, m: COPIA }), piezas: AHORA, demoraPiezas: 4000, demoraStock: 300 });
    await dormir(800);
    /* Lo que importa es que NO SE USEN LAS PIEZAS VIEJAS: son piezas que ya no
       existen, y ofrecerlas es prometer carne que no hay. Desde el 28/9/2026
       la card si se dibuja mientras el inventario de ahora viene en camino
       —Tadeo: "deberian aparecer las 9 categorias al instante"—, asi que medir
       "no hay card" seria medir la regla vieja. Se mide que no haya ni una
       pieza para tocar y que la card lo diga. */
    const venc = JSON.parse(await ev(`JSON.stringify({
      cards: document.querySelectorAll('.carne-card').length,
      filas: document.querySelectorAll('.carne-card .pz-fila').length,
      cargando: /Cargando/i.test((document.querySelector('.carne-card') || {}).textContent || '') })`));
    chk(venc.filas === 0, 'una copia de hace 13 horas no se usa: cero piezas para elegir (' + venc.filas + ')');
    chk(venc.cards === 0 || venc.cargando, 'y si la card esta, dice que las piezas vienen en camino');
    chk(await esperar('!!window.__t.carne', 6000), 'y cuando llega, aparece');
    await abrir({ copia: '{esto no es json', piezas: AHORA, demoraPiezas: 1500, demoraStock: 300 });
    chk(await esperar('!!window.__t.carne', 6000), 'una rota se ignora sin romper nada, y la carne aparece igual');

    // ── 6. Los cortes sin stock se muestran, y solo cuando lo sabemos ───
    /* Tadeo, 11/9/2026: "si bien ya no hay algunos gustos de carne por no
       tener stock, estaria bueno que avisemos". AHORA trae solo vacio: los
       otros cuatro cortes tienen que aparecer con "Sin stock", al final y en
       chico. Y si el inventario NO llego, ninguno: no saber no es no haber. */
    console.log('\n' + DIM + '== 6. Cortes sin stock ==' + RST);
    const CARNES = `JSON.stringify((function () {
      var sec = document.getElementById('cat-carnes');
      var cards = sec ? [].map.call(sec.querySelectorAll('.carne-card'), function (c) {
        var p = PRODUCTOS.filter(function (x) { return String(x.id) === c.getAttribute('data-id'); })[0];
        return { a: p && p.abbr, agot: c.classList.contains('agotada'), h: Math.round(c.getBoundingClientRect().height),
          chapas: [].map.call(c.querySelectorAll('.chapa-prod'), function (x) { return x.textContent.trim(); }).join('+'),
          filas: c.querySelectorAll('.pz-fila').length, txt: c.textContent };
      }) : [];
      var tile = [].filter.call(document.querySelectorAll('.cat-tile'), function (t) { return /Carnes/.test(t.textContent); })[0];
      /* Cuantos cortes por peso vende la zona: "los cinco" del 11/9 hoy son mas, y la red no tiene que envejecer cuando
         entra uno nuevo. Y si hay en Carnes algo que no es un corte (chorizo, morcilla), el chip existe por ellos. */
      var todos = PRODUCTOS.filter(function (x) { return esPorPeso(x) && !x.baja && _zonaPermite(x.zonas) && !_productoBloqueadoPorBarrio(x); }).length;
      var otros = getActiveProducts().filter(function (x) { return x.cat === 'Carnes' && !esPorPeso(x); }).length;
      return { estado: piezasEstado, cards: cards, todos: todos, otros: otros, tile: tile ? tile.querySelector('.cat-tile-count').textContent : null,
        chip: !!document.querySelector('.cat-nav-btn[data-slug="carnes"]'),
        desborde: document.documentElement.scrollWidth > window.innerWidth };
    })())`;
    await abrir({ piezas: AHORA, demoraPiezas: 300, demoraStock: 300 });
    chk(await esperar('!!window.__t.carne', 6000), 'con solo vacio en el inventario, la carne aparece');
    let c6 = JSON.parse(await ev(CARNES));
    /* CON ALGO EN EL FREEZER, SOLO SE MUESTRA LO QUE HAY (24/9/2026).
       Hasta ese dia se dibujaban los cinco y los agotados iban al final, en
       chico, diciendo "Sin stock". Tadeo lo dio vuelta la manana de la ruleta:
       "queda feo que diga sin stock, que solo aparezcan los productos de carne
       que ya tenemos las piezas confirmadas". Ese dia habia dos cortes de
       cinco, y la seccion se leia como una carniceria vacia.
       El caso "no hay NADA" se sigue midiendo mas abajo, y ahi los cinco vuelven
       a mostrarse: sin eso la categoria Carnes desapareceria entera. */
    chk(c6.cards.map((x) => x.a).join(',') === 'CVa',
        'con vacio en el inventario, es el UNICO corte que se dibuja (' + (c6.cards.map((x) => x.a).join(',') || 'ninguno') + ')');
    const disp6 = c6.cards.filter((x) => !x.agot);
    chk(c6.cards.every((x) => !x.agot), 'no queda ningun corte marcado agotado a la vista');
    chk(!/Sin stock/.test(disp6[0].txt) && disp6[0].filas === 3, 'el vacio no dice "Sin stock" y muestra sus 3 piezas');
    chk(c6.tile === '1 opción', 'el tile de Carnes cuenta lo que se puede elegir: "' + c6.tile + '"');
    chk(c6.chip, 'y el chip de Carnes sigue en la barra');
    chk(!c6.desborde, 'no desborda a lo ancho');
    await ev("(function(){ var i = document.getElementById('buscador-input'); i.value = 'picaña'; buscarEnCatalogo(); })()");
    const busq6 = JSON.parse(await ev(`JSON.stringify({ vis: [].map.call(document.querySelectorAll('#catalog-root .product-card[data-id]:not(.busq-oculto)'),
      function (c) { return c.classList.contains('agotada') ? 'agotada' : 'otra'; }).join(','),
      info: (document.getElementById('buscador-info') || {}).textContent || '' })`));
    chk(busq6.vis === '', 'buscar "picaña" no la trae: hoy no esta en la vidriera (' + JSON.stringify(busq6.vis) + ')');
    await ev('limpiarBusqueda()');

    await ev('window.__piezasAhora = {}; window.__demoraPiezas = 100;');
    await ev('_refrescarPiezas()');
    c6 = JSON.parse(await ev(CARNES));
    chk(c6.estado === 'vacio' && c6.todos >= 5 && c6.cards.length === c6.todos && c6.cards.every((x) => x.agot),
        'si el backend dice que no queda ninguna, todos los cortes quedan a la vista con "Sin stock" (' + c6.estado + ', ' + c6.cards.length + ' de ' + c6.todos + ')');
    chk(c6.tile === 'Sin stock' && c6.chip, 'el tile dice "Sin stock" y el chip de Carnes sigue llevando a algo');

    await ev('window.__piezasAhora = { ok: false, error: "se cayo" };');
    await ev('_refrescarPiezas()');
    c6 = JSON.parse(await ev(CARNES));
    chk(c6.estado === 'vacio' && c6.cards.length === c6.todos,
        'un refresco que falla no borra un "Sin stock" que era cierto (' + c6.estado + ', ' + c6.cards.length + ' de ' + c6.todos + ' cards)');

    await abrir({ piezas: { ok: false, error: 'se cayo' }, demoraPiezas: 300, demoraStock: 300 });
    chk(await esperar('!!window.__t.piezasFin', 4000), 'con el backend caido desde el arranque, la respuesta llega');
    await dormir(300);
    c6 = JSON.parse(await ev(CARNES));
    /* El chip de Carnes: sin ningun corte, queda solo si en la categoria hay otra cosa (el chorizo, la morcilla). */
    chk(c6.estado === 'sin-datos' && c6.cards.length === 0 && c6.chip === (c6.otros > 0),
        'y no se muestra ningun corte: sin inventario no se afirma "sin stock" (' + c6.estado + ', ' + c6.cards.length + ' cards, chip ' + c6.chip + ', ' + c6.otros + ' de Carnes que no son cortes)');

    chk(posts.length === 0, 'no salio ningun POST (' + posts.length + ')');
  } catch (e) {
    mal++;
    console.log('  ' + RED + 'ROTO ' + RST + e.message);
  } finally {
    try { proc.kill(); } catch (e) {}
    srv.close();
    try { fs.rmSync(perfil, { recursive: true, force: true }); } catch (e) {}
  }
  console.log('\n' + (mal ? RED : VER) + bien + ' ok · ' + mal + ' mal' + RST + '  (' + ANCHO + 'px)');
  process.exit(mal ? 1 : 0);
}

main();
