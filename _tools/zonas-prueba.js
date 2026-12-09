/* LAS ZONAS DE LAS PRUEBAS (9/12/2026, migraciones 1119 y 1121).
 *
 * Desde ese día la tienda no tiene zonas escritas: las pide a la base (`rpc/tienda_zonas`, Ajustes › «Zonas y
 * entregas»), y sin ellas no arranca. Las redes cortan todo POST a la base que no sea el alta, así que la tienda se
 * quedaba esperando las zonas y las redes daban rojo sobre una tienda que andaba.
 *
 * Esto es una FOTO de las zonas que `app.js` tenía escritas hasta el commit 68cde1f, que es contra lo que se
 * escribieron las redes: las pruebas no dependen de lo que Tadeo cambie en Ajustes. Lo que miden es la tienda, no la
 * lista (mismo criterio que `precios-prueba.js`).
 *
 *   const { ZONAS_PRUEBA } = require('./zonas-prueba.js');
 *   await cli.enviar('Page.addScriptToEvaluateOnNewDocument', { source: ZONAS_PRUEBA });
 *
 * El orden con el PREP de cada red no importa: se engancha a `window.fetch` con un setter, así que el `fetch` que
 * la red ponga después igual pasa primero por acá. Solo contesta `tienda_zonas`; lo demás sigue de largo.
 */
'use strict';
const ZONAS = {"ok":true,"zonas":{"estancias":{"nombre":"Estancias del Pilar y Estancias del Río","envio":0,"canal":"Home","horarios":{"Lunes":"18 a 19 hs","Martes":"Takeaway · horario a coordinar","Miércoles":"19 a 21 hs","Jueves":"Takeaway · horario a coordinar","Viernes":"19 a 21 hs","Sábado":"19 a 21 hs","Domingo":"11 a 13 hs"},"deliveryText":"Entregas: Lun · Mié · Vie · Sáb · Dom · Takeaway: Mar · Jue","schedule":"Lunes 18 a 19hs · Miércoles, Viernes y Sábado 19 a 21hs · Domingo 11 a 13hs · Martes y Jueves takeaway (lo pasás a buscar)","showStock":false,"barrios":["Estancias del Pilar","Estancias del Río"],"visible":true,"orden":1},"pilar":{"nombre":"Pilar y Alrededores","envio":5000,"canal":"Pilar","horarios":{"Miércoles":"18 a 21 hs","Viernes":"18 a 21 hs","Sábado":"durante el día"},"deliveryText":"Entregas: miércoles y viernes de 18 a 21 hs · Para el viernes, pedidos hasta el jueves 12 hs","deliveryTextVendedor":"Entregas: viernes durante el día · Pedidos hasta el jueves 12 hs","showStock":false,"barrios":[],"visible":true,"orden":2},"clubes":{"nombre":"Clubes Deportivos","envio":0,"canal":"Clubes","horarios":{"Viernes":"Horario a coordinar"},"deliveryText":"Entrega los viernes en la puerta del club · Pedidos hasta el jueves 12 hs","showStock":false,"barrios":[],"visible":true,"orden":3}},"barrios":[{"zona":"pilar","val":"Tortugas y alrededores","nombre":"Tortugas y alrededores","isRed":true,"badge":"Marcos","subBarrios":"Tortugas Country · El Lucero · Los Tacos · Villa Bertha · Azzurra","subBarriosList":["Tortugas Country","El Lucero","Los Tacos","Villa Bertha","Azzurra"]},{"zona":"pilar","val":"Ayres y alrededores","nombre":"Ayres y alrededores","isRed":true,"badge":"Fini","subBarrios":"Ayres del Pilar · La Lomada · Los Lagartos · Highland","subBarriosList":["Ayres del Pilar","La Lomada","Los Lagartos","Highland"]},{"zona":"pilar","val":"Manzanares","nombre":"Manzanares","isRed":true,"badge":"Rufo","subBarrios":"Manzanares · San Francisco · La Escondida · Manzanares Chico · Cerrillos · CUBA Fátima","subBarriosList":["Manzanares","San Francisco","La Escondida","Manzanares Chico","Cerrillos","CUBA Fátima"]},{"zona":"pilar","val":"Santa Bárbara","nombre":"Santa Bárbara","region":"Tigre","dias":["Viernes","Sábado"],"isRed":true,"badge":"Fede","subBarrios":"Santa Bárbara · Nordelta · Talar del Lago · Rincón de Milberg y 30 barrios más","subBarriosList":["Altamira","Barbarita","Barrancas de San José","Barrancas de Santa María","Barrancas del Lago","Cabos del Lago","Carpinchos","Castaños","El Encuentro","El Golf","El Yacht","Islas del Golf","La Alameda","La Comarca","La Damasia","La Isla","Laguna del Sol","Las Glorietas","Los Alisos","Los Castores","Los Lagos","Los Puentes","Los Sauces","Pacheco Golf","Portezuelo","Rincón de Milberg","San Isidro Labrador","Santa Bárbara","Santa Catalina","Santa María de Tigre","Talar de Pacheco","Talar del Lago I","Talar del Lago II","Virazón"]},{"zona":"pilar","val":"__otro__","nombre":"Otra zona de Pilar","isRed":false,"isOther":true,"badge":"Maleu","subBarrios":"Los Alcanfores · Pilara · El Ocho · Otros","subBarriosList":["Los Alcanfores","Pilara","El Ocho"]}],"extras":{"estancias":[{"iso":"2026-11-22","dayName":"Domingo","timeRange":"17 a 19 hs"},{"iso":"2026-11-23","dayName":"Lunes","timeRange":"11 a 13 hs"},{"iso":"2026-12-07","dayName":"Lunes","timeRange":"11 a 13 hs"}],"pilar":[{"iso":"2026-11-20","dayName":"Viernes","timeRange":"19 a 21 hs","barrios":["Los Alcanfores"]},{"iso":"2026-11-21","dayName":"Sábado","timeRange":"19 a 21 hs","barrios":["Los Alcanfores"]},{"iso":"2026-11-22","dayName":"Domingo","timeRange":"17 a 19 hs","barrios":["Los Alcanfores"]},{"iso":"2026-11-23","dayName":"Lunes","timeRange":"11 a 13 hs","barrios":["Los Alcanfores"]}]},"feriados":{},"exHome":["Los Alcanfores"]};

const ZONAS_PRUEBA = '(' + function (Z) {
  if (window.__zonasPrueba) return;
  window.__zonasPrueba = true;
  function envolver(f) {
    if (!f || f.__zp) return f;
    var g = function (url) {
      var u = String((url && url.url) || url);
      if (u.indexOf('/rpc/tienda_zonas') >= 0) {
        /* (1122) Una red puede sumar tarjetas como si Tadeo las hubiera creado en Ajustes: las siembra en
           `localStorage.__zonasExtra` (un array de tarjetas con la forma de `barrios`) y van antes de «Otra zona». */
        var z = Z;
        try {
          var ex = JSON.parse(localStorage.getItem('__zonasExtra') || 'null');
          if (Array.isArray(ex) && ex.length) {
            z = JSON.parse(JSON.stringify(Z));
            var io = z.barrios.findIndex(function (b) { return b.isOther; });
            z.barrios.splice.apply(z.barrios, [io < 0 ? z.barrios.length : io, 0].concat(ex));
          }
        } catch (e) { z = Z; }
        return Promise.resolve(new Response(JSON.stringify(z), { status: 200, headers: { 'Content-Type': 'application/json' } }));
      }
      return f.apply(this, arguments);
    };
    g.__zp = true;
    return g;
  }
  var actual = envolver(window.fetch);
  Object.defineProperty(window, 'fetch', {
    configurable: true, enumerable: true,
    get: function () { return actual; },
    set: function (v) { actual = envolver(v); }
  });
}.toString() + ')(' + JSON.stringify(ZONAS) + ');';

module.exports = { ZONAS, ZONAS_PRUEBA };
