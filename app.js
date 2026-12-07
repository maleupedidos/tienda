/* ══════════════════════════════════════════════════
   MALEU — PILAR GLOBAL
   Unifica Home + Delivery en una sola web
   ══════════════════════════════════════════════════ */

/* ── EL ?v= DE LAS FOTOS ──
   Lo mismo que `app.js?v=` pero para las imagenes, y por la misma razon.

   El 10/9/2026 se optimizaron las fotos —8,7 MB a 3,5— y despues de publicar el
   navegador SEGUIA bajando las viejas. Medido contra maleu.com.ar, la misma URL
   contestaba distinto: sin query 222.347 bytes (la vieja), con una query nueva
   113.648 (la nueva). GitHub Pages las sirve con `Cache-Control: max-age=14400`,
   asi que el CDN y el navegador tenian guardada esa URL exacta por 4 horas.

   O sea que cambiar una foto —corregir una que salio mal, subir la del producto
   nuevo— podia no verse en todo el dia, sin ningun error y sin forma de darse
   cuenta desde aca: `curl` con una query distinta contesta con la nueva y te
   hace creer que esta todo bien.

   El mapa lo REGENERA `_tools/cachebuster.py` con el md5 de cada archivo, entre
   los dos anclajes de abajo. No se edita a mano. Una foto que no este en el mapa
   se sirve sin query — el comportamiento de antes, nunca un link roto. */
/* IMG_V:INICIO */
var IMG_V = {
  "aceite-arbosana-1l.jpg": "e3bab6e6",
  "aceite-arbosana-500.jpg": "5f512ce4",
  "aceite-coratina-1l.jpg": "2c94d208",
  "aceite-coratina-500.jpg": "03b550b8",
  "carne-asado-banderita.jpg": "e6311475",
  "carne-asado-cotilla.jpg": "60ca58d9",
  "carne-bife-chorizo.jpg": "ec9ec4b4",
  "carne-chorizo.jpg": "6b0bb9b7",
  "carne-colita.jpg": "7b2882a1",
  "carne-cortes.jpg": "ada9a490",
  "carne-entrana.jpg": "c9bbf036",
  "carne-lomo.jpg": "7f188d99",
  "carne-matambre.jpg": "0bd57d07",
  "carne-matambrito-cerdo.jpg": "9e7f86f4",
  "carne-morcilla.jpg": "ece7d169",
  "carne-ojo-bife.jpg": "819ef24d",
  "carne-peceto.jpg": "2bb317d2",
  "carne-picana.jpg": "05684de8",
  "carne-vacio-entero.jpg": "c1827fc5",
  "carne-vacio.jpg": "be8621f0",
  "categoria-carnes.jpg": "7b69d315",
  "combo-finde.jpg": "4e0022fd",
  "combo-freezer.jpg": "2d59c6e7",
  "combo-mesa.jpg": "c99aab14",
  "combo-noche.jpg": "e39cfeea",
  "combo-semana.jpg": "b99c561e",
  "empanadas-carne-v2.jpg": "6de21882",
  "empanadas-cebolla-v2.jpg": "b33521e2",
  "empanadas-jamon-v2.jpg": "68b20155",
  "empanadas-verdura-v2.jpg": "314eb060",
  "favicon.png": "f3493058",
  "franui-new.jpg": "945b0cfa",
  "logo-icono.png": "d8163724",
  "logo-maleu-blanco.png": "0327ed85",
  "logo-maleu.png": "80e04e45",
  "og-maleu.jpg": "718f79e6",
  "pack-cebolla-queso-cocida.jpg": "2cff2442",
  "pack-jamon-queso-cocida.jpg": "069f34ca",
  "pack-muzarella-cocida.jpg": "44659df8",
  "pizza-cebolla-cocida.jpg": "251a9b16",
  "pizza-jamon-morron-cocida.jpg": "60a0bf43",
  "pizza-jamon-queso-cocida.jpg": "3ac5829a",
  "pizza-margarita-cocida.jpg": "1e619ec7",
  "pizza-muzarella-cocida.jpg": "ae0a07d5",
  "sorrentinos-brie.jpg": "1ff072a2",
  "sorrentinos-calabaza-v2.jpg": "025b9781",
  "sorrentinos-cordero-v2.jpg": "d07c39e4",
  "sorrentinos-espinaca.jpg": "cbbebff6",
  "sorrentinos-jamon-v2.jpg": "b95db8e0",
  "sorrentinos-langostinos.jpg": "95c70b57",
  "sorrentinos-pollo-puerro.jpg": "4cbe12c1",
  "tarta-calabaza.jpg": "7566975b",
  "tarta-jamon-queso.jpg": "ad0ddeaa",
  "tarta-pollo.jpg": "ad152a1c",
  "tarta-verdura.jpg": "253ea9ae",
  "torta-coco.jpg": "6713d6d8",
  "torta-golosa.jpg": "7a2cba95",
  "torta-la-bo.jpg": "7be6808c",
  "torta-lemon.jpg": "4a545bf8",
  "wrap-carne.jpg": "9515ce4f",
  "wrap-pollo.jpg": "9a5102fd"
};
/* IMG_V:FIN */
function fotoUrl(nombre) {
  var n = String(nombre || '');
  if (/^https?:\/\//.test(n)) return n;   /* (703) una foto cargada desde el ERP como dirección entera */
  return 'img/' + n + (IMG_V[n] ? '?v=' + IMG_V[n] : '');
}

/* ── PRODUCTOS ── */
const PRODUCTOS = [
  { id:1,  cat:"Pizzas Individuales",   nombre:"Pizza Margarita",              desc:"Tomate fresco, mozzarella y albahaca. La que nunca falla.",                        img:"pizza-margarita-cocida.jpg", emoji:"🍕", top:true, chips:["Para 1–2 personas","1 pizza grande","Al horno en 12 min"] },
  { id:2,  cat:"Pizzas Individuales",   nombre:"Pizza Jamón y Queso",           desc:"Mucho jamón, mucho queso. Simple, efectiva y sin dramas.",                        img:"pizza-jamon-queso-cocida.jpg", emoji:"🍕", chips:["Para 1–2 personas","1 pizza grande","Al horno en 12 min"] },
  { id:3,  cat:"Pizzas Individuales",   nombre:"Pizza Cebolla Caramelizada",    desc:"Cebolla bien dulce con queso cremoso. Para los que saben.",                       img:"pizza-cebolla-cocida.jpg", emoji:"🍕", chips:["Para 1–2 personas","1 pizza grande","Al horno en 12 min"] },
  { id:4,  cat:"Pizzas Individuales",   nombre:"Pizza Jamón y Morrón",          desc:"Con jamón, morrón rojo y orégano. Completa y sabrosa.",                           img:"pizza-jamon-morron-cocida.jpg", emoji:"🍕", chips:["Para 1–2 personas","1 pizza grande","Al horno en 12 min"] },
  { id:19, cat:"Pizzas Individuales",   nombre:"Pizza Muzzarella",              desc:"Puro queso derretido sobre salsa de tomate. La clásica que nunca sobra.",          img:"pizza-muzarella-cocida.jpg", emoji:"🍕", chips:["Para 1–2 personas","1 pizza grande","Al horno en 12 min"] },
  { id:5,  cat:"Pack Pizzas x2",  nombre:"Pack Muzzarella x2",            desc:"Dos pizzas de muzzarella para tener siempre una cena resuelta en el freezer.",   img:"pack-muzarella-cocida.jpg", emoji:"🍕", top:true, unid:2, unidQue:"pizza", chips:["Para 3–4 personas","2 pizzas grandes","Al horno en 12 min"] },
  { id:6,  cat:"Pack Pizzas x2",  nombre:"Pack Jamón y Queso x2",         desc:"Dos pizzas de jamón y queso. Una para hoy, otra para cuando quieras.",             img:"pack-jamon-queso-cocida.jpg", emoji:"🍕", unid:2, unidQue:"pizza", chips:["Para 3–4 personas","2 pizzas grandes","Al horno en 12 min"] },
  { id:7,  cat:"Pack Pizzas x2",  nombre:"Pack Cebolla y Queso x2",       desc:"Dos pizzas con cebolla caramelizada. Guardá una para mañana.",                   img:"pack-cebolla-queso-cocida.jpg", emoji:"🍕", unid:2, unidQue:"pizza", chips:["Para 3–4 personas","2 pizzas grandes","Al horno en 12 min"] },
  { id:8,  cat:"Sorrentinos",      nombre:"Sorrentinos Cordero al Malbec", desc:"Cordero, zanahoria, apio, cebolla y especias. Distinto y muy rico.",             img:"sorrentinos-cordero-v2.jpg", emoji:"🍝", chips:["Para 2–3 personas","600g · 16 unidades","Listos en 4 min"] },
  { id:9,  cat:"Sorrentinos",      nombre:"Sorrentinos Jamón y Queso",     desc:"Relleno cremoso y generoso. El favorito de la familia.",                         img:"sorrentinos-jamon-v2.jpg", emoji:"🍝", top:true, chips:["Para 2–3 personas","600g · 16 unidades","Listos en 4 min"] },
  { id:10, cat:"Sorrentinos",      nombre:"Sorrentinos Calabaza y Queso",  desc:"Suave, dulce y sabroso. Relleno cremoso de calabaza y queso.",                   img:"sorrentinos-calabaza-v2.jpg", emoji:"🍝", chips:["Para 2–3 personas","600g · 16 unidades","Listos en 4 min"] },
  { id:20, cat:"Sorrentinos",      nombre:"Sorrentinos Queso Brie",        desc:"Queso brie cremoso y perfumado. Gourmet sin vueltas.",                          img:"sorrentinos-brie.jpg",      emoji:"🍝", chips:["Para 2–3 personas","600g · 16 unidades","Listos en 4 min"] },
  { id:21, cat:"Sorrentinos",      nombre:"Sorrentinos Langostinos al Azafrán", desc:"Langostinos y azafrán en masa casera. Muy gourmet.",                      img:"sorrentinos-langostinos.jpg",emoji:"🍝", chips:["Para 2–3 personas","600g · 16 unidades","Listos en 4 min"] },
  { id:22, cat:"Sorrentinos",      nombre:"Sorrentinos Pollo y Puerro",    desc:"Pollo tierno con puerro salteado. Suave, sabroso y muy rendidor.",              img:"sorrentinos-pollo-puerro.jpg",emoji:"🍝", chips:["Para 2–3 personas","600g · 16 unidades","Listos en 4 min"] },
  { id:23, cat:"Sorrentinos",      nombre:"Sorrentinos Espinaca",          desc:"Espinaca con queso cremoso. Verde, suave, tradicional.",                         img:"sorrentinos-espinaca.jpg",   emoji:"🍝", chips:["Para 2–3 personas","600g · 16 unidades","Listos en 4 min"] },
  { id:11, cat:"Empanadas",        nombre:"Empanadas Carne a Cuchillo x8", desc:"Carne cortada a cuchillo, jugosa y bien condimentada. Las que piden todos.",     img:"empanadas-carne-v2.jpg", emoji:"🥟", top:true, unid:8, unidQue:"empanada", chips:["Para 2–4 personas","8 empanadas","Al horno hasta dorar"] },
  { id:12, cat:"Empanadas",        nombre:"Empanadas Jamón y Queso x8",    desc:"Cremosas por dentro, doraditas por fuera. Para cualquier momento.",              img:"empanadas-jamon-v2.jpg", emoji:"🥟", unid:8, unidQue:"empanada", chips:["Para 2–4 personas","8 empanadas","Al horno hasta dorar"] },
  { id:17, cat:"Empanadas",        nombre:"Empanadas Cebolla y Queso Azul x8",  desc:"Cebolla caramelizada con queso azul. Intensas y cremosas.",               img:"empanadas-cebolla-v2.jpg", emoji:"🥟", unid:8, unidQue:"empanada", chips:["Para 2–4 personas","8 empanadas","Al horno hasta dorar"] },
  { id:18, cat:"Empanadas",        nombre:"Empanadas Verdura x8",          desc:"Relleno de verdura fresca y queso. Livianas y riquísimas.",                      img:"empanadas-verdura-v2.jpg", emoji:"🥟", unid:8, unidQue:"empanada", chips:["Para 2–4 personas","8 empanadas","Al horno hasta dorar"] },
  { id:24, cat:"Tartas",   nombre:"Tarta Pollo y Verdeo",          desc:"Pollo y verdeo. Sustanciosa y bien rendidora.",                                                                  img:"tarta-pollo.jpg", emoji:"🥧", chips:["Para 1–2 personas","Tarta de 16 cm","Al horno en 10 min"] },
  { id:25, cat:"Tartas",   nombre:"Tarta Jamón y Queso",           desc:"El clásico. Mucho jamón, mucho queso. Hecha como en casa.",                                                                  img:"tarta-jamon-queso.jpg", emoji:"🥧", chips:["Para 1–2 personas","Tarta de 16 cm","Al horno en 10 min"] },
  { id:26, cat:"Tartas",   nombre:"Tarta Calabaza",                desc:"Calabaza con queso rallado y semillas de girasol arriba. Sabor a horno familiar.",                                                                  img:"tarta-calabaza.jpg", emoji:"🥧", chips:["Para 1–2 personas","Tarta de 16 cm","Al horno en 10 min"] },
  { id:27, cat:"Tartas",   nombre:"Tarta Verdura",                 desc:"Verdura con queso rallado. Liviana y rica.",                                                                  img:"tarta-verdura.jpg", emoji:"🥧", chips:["Para 1–2 personas","Tarta de 16 cm","Al horno en 10 min"] },
  /* Wraps de Sevuchitas, de a 2 (22/10/2026). Hasta que lleguen sus fotos usan
     las de los wraps anteriores, con la chapa «Nuevo». Los de Claudia Polito
     quedan con `baja`: no se muestran, pero un carrito viejo guardado en el
     celular que los tenga no se rompe al abrir. */
  { id:42, cat:"Wraps",    nombre:"Wrap Pollo x2",                 desc:"Dos wraps rellenos de pollo. Pre-cocidos, listos al horno en pocos minutos.",                                      img:"wrap-pollo.jpg", emoji:"🌯", nuevo:true, unid:2, unidQue:"wrap", chips:["Para 2 personas","2 wraps","Listos al horno"] },
  { id:43, cat:"Wraps",    nombre:"Wrap Bondiola x2",              desc:"Dos wraps rellenos de bondiola. Pre-cocidos, listos al horno en pocos minutos.",                                   img:"wrap-carne.jpg", emoji:"🌯", nuevo:true, unid:2, unidQue:"wrap", chips:["Para 2 personas","2 wraps","Listos al horno"] },
  { id:44, cat:"Wraps",    nombre:"Wrap Veggie x2",                desc:"Dos wraps vegetarianos. Pre-cocidos, listos al horno en pocos minutos.",                                           img:"wrap-pollo.jpg", emoji:"🌯", nuevo:true, unid:2, unidQue:"wrap", chips:["Para 2 personas","2 wraps","Listos al horno"] },
  { id:28, cat:"Wraps",    nombre:"Wrap Carne",                    desc:"Wrap relleno de carne. Bien condimentado, listo al horno.",                                                       img:"wrap-carne.jpg", emoji:"🌯", baja:true, chips:["Para 1–2 personas","Listo al horno en 10 min"] },
  { id:29, cat:"Wraps",    nombre:"Wrap Pollo",                    desc:"Wrap relleno de pollo. Sabroso y rendidor.",                                                                      img:"wrap-pollo.jpg", emoji:"🌯", baja:true, chips:["Para 1–2 personas","Listo al horno en 10 min"] },
  { id:13, cat:"Franuis", nombre:"Franui Leche",            desc:"Frambuesas bañadas en chocolate con leche y blanco. El cierre perfecto.",        img:"franui-new.jpg", emoji:"🍫", chips:["Para 2–3 personas","Listo para servir"] },
  { id:14, cat:"Tortas", nombre:"Torta Golosa",                  desc:"Masa de chocolate, dulce de leche, mousse de chocolate y almendras acarameladas.", img:"torta-golosa.jpg", emoji:"🎂", chips:["Para 8–10 personas","Lista para cortar y servir"] },
  { id:15, cat:"Tortas", nombre:"Torta Lemon Crumble",           desc:"Base sablée, relleno de limón y crumble crocante espolvoreado.",                 img:"torta-lemon.jpg", emoji:"🎂", chips:["Para 8–10 personas","Lista para cortar y servir"] },
  { id:16, cat:"Tortas", nombre:"Torta Coco",                    desc:"Base crocante, dulce de leche y relleno de coco. Generosa y sin vueltas.",       img:"torta-coco.jpg", emoji:"🎂", chips:["Para 8–10 personas","Lista para cortar y servir"] },
  /* Torta "La Bo", de Flor de Postres (13/11/2026). Id 53 del ERP (TLB). Es un rollo; la porción la dio Tadeo
     ("como las demás"). Ese día salió "Torta entera" de las cuatro: no suma nada. */
  { id:53, abbr:"TLB", cat:"Tortas", nuevo:true, nombre:"Torta \"La Bo\"",            desc:"Un clásico uruguayo de chocolate y galletitas crocantes, con relleno de dulce de leche.", img:"torta-la-bo.jpg", emoji:"🎂", chips:["Para 8–10 personas","Lista para cortar y servir"] },
  /* ═══ ALMACÉN — aceite de oliva Estilo Oliva (13/11/2026) ═══
     Ids 49-52 del ERP. Categoría "Almacén" y no "Aceites": Maleu es distribuidora, y lo próximo que no sea
     congelado (sal, conservas, lo que sea) entra acá sin renombrar nada. Se vende en todos los canales. */
  { id:49, abbr:"AdO500Ar", cat:"Almacén", nuevo:true, nombre:"Aceite de Oliva Arbosana 500 ml", desc:"Aceite de oliva virgen extra de sabor suave y frutado, con un toque a almendra. Es el más liviano de los dos: acompaña la comida sin taparla.", img:"aceite-arbosana-500.jpg", emoji:"🫒", chips:["500 ml","Botella de vidrio","Sabor suave"] },
  { id:50, abbr:"AdO500Co", cat:"Almacén", nuevo:true, nombre:"Aceite de Oliva Coratina 500 ml", desc:"Aceite de oliva virgen extra de sabor intenso, con notas verdes y más cuerpo. Para quienes buscan un aceite que se sienta en cada plato.", img:"aceite-coratina-500.jpg", emoji:"🫒", chips:["500 ml","Botella de vidrio","Sabor intenso"] },
  { id:51, abbr:"AdO1LAr", cat:"Almacén", nuevo:true, nombre:"Aceite de Oliva Arbosana 1 L", desc:"Aceite de oliva virgen extra de sabor suave, en botella de un litro. Rinde más y sirve para rellenar la de vidrio.", img:"aceite-arbosana-1l.jpg", emoji:"🫒", chips:["1 litro","Botella PET","Sabor suave"] },
  { id:52, abbr:"AdO1LCo", cat:"Almacén", nuevo:true, nombre:"Aceite de Oliva Coratina 1 L", desc:"Aceite de oliva virgen extra de sabor más intenso, en botella de un litro. Rinde más y sirve para rellenar la de vidrio.", img:"aceite-coratina-1l.jpg", emoji:"🫒", chips:["1 litro","Botella PET","Sabor intenso"] },
  /* ═══ CARNES — Maleu Carnes (Lucas Moresco) ════════════════
     Se venden POR KILO y por PIEZA: el cliente elige la pieza que se lleva,
     con su peso exacto. Ver el bloque PIEZAS mas abajo.

     Los `id` son los del ERP (HOME_PRODUCT_COLS 30-34), no inventados: con
     otro numero el backend no encuentra la columna y el pedido se cobra sin
     guardarse. Los precios salen de la hoja Productos.

     `abbr` es la llave con la que se cruzan las piezas y la que entiende el
     backend. `porPeso` lo confirma `action=precios` (u:"kg") al cargar.

     DONDE SE VENDE: Estancias, y desde el 14/9/2026 tambien lo que Maleu
     entrega en "Otra zona de Pilar". Tadeo: "para las entregas que haga yo que
     no sean de mis vendedores, deberia estar involucrada la carne". Lo decide
     `_pilarEntregaMaleu`.

     Y DESDE EL 30/9/2026, TAMBIEN EN LOS BARRIOS CON VENDEDOR. Tadeo: "que los
     vendedores tambien puedan vender carne... la carne es producto de Maleu,
     los vendedores tienen que vender todo el catalogo". Estuvo cerrado hasta
     ese dia y NO era una decision comercial: la hoja `Red` no tenia donde
     guardar los kilos. El pedido entraba, el total salia bien, y los kilos no
     caian en ningun lado — sin error y sin log —, y encima la pieza quedaba
     marcada como vendida sin aparecer en ningun pedido, asi que dos clientes se
     podian llevar la misma.
     Lo abrio Backend (@737): la hoja Red paso de 74 a 80 columnas —los cinco
     cortes mas `Pesaje`— y `RED_PRODUCT_COLS` mapea los ids 30-34. Verificado
     contra el `Code.js` publicado antes de sacar el bloqueo de aca.

     NO en Clubes, y por lo mismo que antes: `CLUBES_PRODUCT_COLS` no conoce
     esos ids. Eso no lo decide esta linea sino `zonas`, que no incluye clubes.
     Lo vigila `node _tools/verificar-pedido.js`, que cruza el catalogo entero
     contra los mapas reales del ERP. */
  { id:30, abbr:"CCo", cat:"Carnes", porPeso:true, zonas:["estancias","pilar"], nombre:"Colita de Cuadril", desc:"Jugosa al horno y perfecta a la parrilla. Un corte que nunca falla.", img:"carne-colita.jpg", emoji:"\ud83e\udd69", chips:["Fresca, no congelada","Envasada al vac\u00edo"] },
  /* El chip "2 tiras por paquete" (10/9/2026) se saco el 22/10/2026: Preguntas
     dice que no se promete cuantas tiras trae, y la ficha no puede decir otra cosa. */
  { id:31, abbr:"CEn", cat:"Carnes", porPeso:true, zonas:["estancias","pilar"], nombre:"Entra\u00f1a",           desc:"Fina, sabrosa y r\u00e1pida. La que sale primero de la parrilla.",          img:"carne-entrana.jpg", emoji:"\ud83e\udd69", chips:["Fresca, no congelada","Envasada al vac\u00edo"] },
  { id:32, abbr:"CLo", cat:"Carnes", porPeso:true, zonas:["estancias","pilar"], nombre:"Lomo",  desc:"El corte m\u00e1s tierno. Cada pieza dice si viene con cord\u00f3n o sin cord\u00f3n: elegila como la quer\u00e9s.", img:"carne-lomo.jpg", emoji:"\ud83e\udd69", chips:["Fresco, no congelado","Envasado al vac\u00edo"] },
  { id:33, abbr:"CPi", cat:"Carnes", porPeso:true, zonas:["estancias","pilar"], nombre:"Pica\u00f1a (tapa de cuadril)", desc:"La tapa de cuadril: el corte brasilero que se volvi\u00f3 infaltable. Con su tapa de grasa.",  img:"carne-picana.jpg", emoji:"\ud83e\udd69", chips:["Fresca, no congelada","Envasada al vac\u00edo"] },
  { id:34, abbr:"CVa", cat:"Carnes", porPeso:true, zonas:["estancias","pilar"], nombre:"Vac\u00edo porcionado", desc:"El cl\u00e1sico del asado argentino, en porciones. Paciencia y fuego bajo.", img:"carne-vacio.jpg", emoji:"\ud83e\udd69", chips:["Fresco, no congelado","Envasado al vac\u00edo","Porcionado"] },
  /* Los cortes de LM Carnes (7/10/2026): ids 35-41 del ERP (HOME_PRODUCT_COLS
     CJ-CP, PILAR CB-CH, RED CM-CS). Precios de la lista de Lucas. */
  { id:35, abbr:"CVE", cat:"Carnes", porPeso:true, zonas:["estancias","pilar"], nombre:"Vac\u00edo entero", desc:"La pieza entera, como la pide el asador. Para una parrillada en serio.", img:"carne-vacio-entero.jpg", emoji:"\ud83e\udd69", chips:["Fresco, no congelado","Envasado al vac\u00edo","Pieza entera"] },
  { id:36, abbr:"CBC", cat:"Carnes", porPeso:true, zonas:["estancias","pilar"], nombre:"Bife de Chorizo", desc:"Jugoso y con su borde de grasa. El cl\u00e1sico de la parrilla.", img:"carne-bife-chorizo.jpg", emoji:"\ud83e\udd69", chips:["Fresco, no congelado","Envasado al vac\u00edo"] },
  { id:37, abbr:"COB", cat:"Carnes", porPeso:true, zonas:["estancias","pilar"], nombre:"Ojo de Bife", desc:"Bien marmolado, tierno y lleno de sabor. Vuelta y vuelta.", img:"carne-ojo-bife.jpg", emoji:"\ud83e\udd69", chips:["Fresco, no congelado","Envasado al vac\u00edo"] },
  /* 18/11/2026: todos los cortes disponibles se ofrecen en Home y barrios de Pilar, incluidos representantes. */
  { id:38, abbr:"CMa", cat:"Carnes", porPeso:true, zonas:["estancias","pilar"], nombre:"Matambre entero", desc:"A la parrilla, a la pizza o arrollado. Rinde un mont\u00f3n. Viene congelado.", img:"carne-matambre.jpg", emoji:"\ud83e\udd69", chips:["Congelado","Envasado al vac\u00edo","Pieza entera"] },   /* (18/11/2026, Tadeo) congelado, igual que el peceto: desc y chip (en la base, la 792) */
  { id:39, abbr:"CAC", cat:"Carnes", porPeso:true, zonas:["estancias","pilar"], nombre:"Asado Costilla Especial", desc:"El asado en placa, con su hueso. Fuego bajo y sin apuro.", img:"carne-asado-cotilla.jpg", emoji:"\ud83e\udd69", chips:["Fresco, no congelado","Envasado al vac\u00edo"] },
  { id:40, abbr:"CAB", cat:"Carnes", porPeso:true, zonas:["estancias","pilar"], nombre:"Asado Banderita", desc:"Tiras con el hueso cruzado. Se hace r\u00e1pido y queda crocante.", img:"carne-asado-banderita.jpg", emoji:"\ud83e\udd69", chips:["Fresco, no congelado","Envasado al vac\u00edo"] },
  { id:41, abbr:"CPe", cat:"Carnes", porPeso:true, zonas:["estancias","pilar"], nombre:"Peceto feteado", desc:"Magro y tierno, ya cortado en fetas. Para milanesas o a la plancha. Viene congelado.", img:"carne-peceto.jpg", emoji:"\ud83e\udd69", chips:["Congelado","Envasado al vac\u00edo","Feteado"] },
  { id:45, abbr:"CMC", cat:"Carnes", porPeso:true, nuevo:true, zonas:["estancias","pilar"], nombre:"Matambrito de cerdo", desc:"Tierno y jugoso. A la parrilla o al horno, con lim\u00f3n o a la pizza.", img:"carne-matambrito-cerdo.jpg", emoji:"\ud83e\udd69", chips:["Fresco, no congelado","Envasado al vac\u00edo","Cerdo"] },
  /* Chorizo y morcilla, de Carm\u00edn y Fuegos (8/11/2026). Por PAQUETE, no por kilo: van en su propia categor\u00eda
     para no caer en la grilla de piezas de Carnes. Se venden en todos los canales (Red incluida), as\u00ed que sin `sinVendedor`. */
  { id:47, abbr:"Cho", cat:"Carnes", nuevo:true, ancha:true, zonas:["estancias","pilar"], nombre:"Chorizo", desc:"El cl\u00e1sico que abre el asado. Directo a la parrilla, o en un chori con pan.", img:"carne-chorizo.jpg", emoji:"\ud83c\udf2d", chips:["Paquete x 4","Para la parrilla"] },
  { id:48, abbr:"Mor", cat:"Carnes", nuevo:true, ancha:true, zonas:["estancias","pilar"], nombre:"Morcilla", desc:"La que no puede faltar en la previa del asado. Fuego suave y paciencia.", img:"carne-morcilla.jpg", emoji:"\ud83c\udf2d", chips:["Paquete x 4","Para la parrilla"] },
];

const CATEGORIAS = [
  { nombre:"Pack Pizzas x2",      icono:"🍕", nota:"Pack de 2 unidades · Perfectas para tener siempre a mano" },
  { nombre:"Pizzas Individuales", icono:"🍕", nota:"Pre-cocidas · Listas en minutos · Al horno directo desde el freezer" },
  /* La carne va TERCERA, pegada a las dos de pizzas, no al final: lo pidio
     Tadeo el 10/9/2026. `img` es propia a proposito: sin ella la foto saldria
     del primer corte de la zona, y cambiaria sola el dia que se reordene la
     lista. Hasta el 13/9/2026 era carne-cortes.jpg, una foto de stock que no
     es ninguno de los cortes que se venden; del 13 al 14/9, la colita cruda.
     Desde el 14/9 es carne a la parrilla, cortada (la paso Tadeo): las demas
     categorias muestran el producto cocinado, y la carne cruda desentonaba. */
  { nombre:"Carnes",              icono:"🥩", nota:"Cortes frescos de Maleu Carnes (el peceto y el matambre, congelados), chorizo y morcilla · Los cortes los elegís por pieza y sabés su peso exacto antes de pedirlos", img:"categoria-carnes.jpg" },
  { nombre:"Wraps",               icono:"🌯", nota:"Pre-cocidos · Listos al horno en pocos minutos" },
  { nombre:"Empanadas",           icono:"🥟", nota:"x8 unidades · Congeladas, listas para el horno · Cocinar hasta dorar" },
  { nombre:"Sorrentinos",         icono:"🍝", nota:"600g · 16 unidades · Rinde 3 porciones · Solo 4 minutos de cocción", tip:"Hervir agua · Agregar sorrentinos · 4 min con olla destapada · Retirar con espumadera y servir" },
  { nombre:"Tartas",              icono:"🥧", nota:"Pre-cocidas · 16cm · Listas al horno en 10 min", tip:"Precalentar horno al máximo 10 min · Hornear 10 min · Servir" },
  { nombre:"Franuis",             icono:"🍫", nota:"Frambuesas bañadas en chocolate · Listas para servir" },
  { nombre:"Tortas",              icono:"🎂", nota:"Listas para cortar y servir" },
  { nombre:"Almacén",             icono:"🫒", nota:"Aceite de oliva virgen extra · Para tener siempre en la cocina", img:"aceite-arbosana-500.jpg" },
];

/* ── EL CATÁLOGO VIENE DE LA BASE (703, 14/11/2026) ──
   Tadeo: «Dar de alta» deja el producto listo en todos lados, sin tocar código. `catalogo_tienda` (pública, solo lo
   de vidriera: nombre, categoría, foto, descripción, chips…; nada de costo ni stock) devuelve los mismos objetos que
   la lista de arriba, que queda de RESPALDO: primer arranque sin red, o la base sin contestar. Medido el día que se
   cargó: 52 de 52 idénticos y en el mismo orden.
   Se cambia EN EL LUGAR (`PRODUCTOS` es el mismo arreglo) y cada producto conserva lo que la tienda le agrega al
   andar (el precio, el stock): eso sigue llegando de `tienda_stock`, como siempre. `_catBaja` = el dueño lo sacó de
   la tienda, y le gana al «dado de baja» del stock. Al abrir se usa la copia de la última visita (`maleu_cat_tienda`). */
const _CAT_DEF = ['id','cat','nombre','desc','img','emoji','top','chips','unid','unidQue','nuevo','baja','abbr','porPeso','zonas','sinVendedor','ancha','_catBaja'];
function _catTiendaArmar(l) {
  if (!Array.isArray(l) || l.length < 20) return null;
  if (!l.every(function (x) { return x && Number(x.id) > 0 && x.nombre && x.cat; })) return null;
  var viejo = {}; PRODUCTOS.forEach(function (p) { viejo[p.id] = p; });
  return l.map(function (x) {
    var p = {};
    Object.keys(x).forEach(function (k) { if (k !== 'baja') p[k] = x[k]; });
    p.id = Number(x.id);
    if (x.baja) { p.baja = true; p._catBaja = true; }
    var v = viejo[p.id];
    if (v) Object.keys(v).forEach(function (k) { if (_CAT_DEF.indexOf(k) < 0 && !(k in p)) p[k] = v[k]; });   /* precio, stock… */
    return p;
  });
}
function _catTiendaFirma(arr) {
  return JSON.stringify(arr.map(function (p) { var o = {}; _CAT_DEF.forEach(function (k) { if (k in p && k !== '_catBaja' && k !== 'abbr') o[k] = (k === 'baja') ? !!p[k] : p[k]; }); return o; }));
}
function _catTiendaAplicar(l) {
  var nueva = _catTiendaArmar(l); if (!nueva) return false;
  if (_catTiendaFirma(nueva) === _catTiendaFirma(PRODUCTOS)) {
    /* Igual de vidriera: solo se anota quién está fuera de la tienda (por si después lo pisa el stock). */
    nueva.forEach(function (n) { var p = PRODUCTOS.filter(function (x) { return x.id === n.id; })[0]; if (p && n._catBaja) p._catBaja = true; if (p && n.abbr && !p.abbr) p.abbr = n.abbr; });
    return false;
  }
  PRODUCTOS.length = 0; nueva.forEach(function (p) { PRODUCTOS.push(p); });
  return true;
}
try { _catTiendaAplicar(JSON.parse(localStorage.getItem('maleu_cat_tienda') || 'null')); } catch (e) {}

/* ── PRODUCTOS CLUBES (precios especiales, solo pizzas) ── */
const PRODUCTOS_CLUBES = [
  { id:'pmu', cat:"Pizzas Individuales",  nombre:"Pizza Muzzarella",           desc:"Puro queso derretido sobre salsa de tomate. La clásica que nunca sobra.",   precio:7900,  img:"pizza-muzarella-cocida.jpg", emoji:"🍕", chips:["1 pizza grande","Al horno en 12 min"] },
  { id:'pjq', cat:"Pizzas Individuales",  nombre:"Pizza Jamón y Queso",        desc:"Mucho jamón, mucho queso. Simple, efectiva y sin dramas.",                  precio:8300,  img:"pizza-jamon-queso-cocida.jpg", emoji:"🍕", chips:["1 pizza grande","Al horno en 12 min"] },
  { id:'pcc', cat:"Pizzas Individuales",  nombre:"Pizza Cebolla Caramelizada", desc:"Cebolla bien dulce con queso cremoso. Para los que saben.",                 precio:8000,  img:"pizza-cebolla-cocida.jpg", emoji:"🍕", chips:["1 pizza grande","Al horno en 12 min"] },
  { id:'pma', cat:"Pizzas Individuales",  nombre:"Pizza Margarita",            desc:"Tomate fresco, mozzarella y albahaca. La que nunca falla.",                  precio:8000,  img:"pizza-margarita-cocida.jpg", emoji:"🍕", chips:["1 pizza grande","Al horno en 12 min"] },
  { id:'pjm', cat:"Pizzas Individuales",  nombre:"Pizza Jamón y Morrón",       desc:"Con jamón, morrón rojo y orégano. Completa y sabrosa.",                     precio:8000,  img:"pizza-jamon-morron-cocida.jpg", emoji:"🍕", chips:["1 pizza grande","Al horno en 12 min"] },
  { id:'pp1', cat:"Pack Pizzas x2", nombre:"Pack Muzzarella x2",         desc:"Dos pizzas de muzzarella. Cena resuelta para todo el equipo.",              precio:13000, img:"pack-muzarella-cocida.jpg", emoji:"🍕", top:true, unid:2, unidQue:"pizza", chips:["2 pizzas grandes","Al horno en 12 min"] },
  { id:'pp2', cat:"Pack Pizzas x2", nombre:"Pack Jamón y Queso x2",      desc:"Dos pizzas de jamón y queso. El clásico del tercer tiempo.",               precio:13000, img:"pack-jamon-queso-cocida.jpg", emoji:"🍕", unid:2, unidQue:"pizza", chips:["2 pizzas grandes","Al horno en 12 min"] },
  { id:'pp3', cat:"Pack Pizzas x2", nombre:"Pack Cebolla y Queso x2",    desc:"Dos pizzas con cebolla caramelizada. Siempre piden más.",                  precio:13000, img:"pack-cebolla-queso-cocida.jpg", emoji:"🍕", unid:2, unidQue:"pizza", chips:["2 pizzas grandes","Al horno en 12 min"] },
  { id:'ecac', cat:"Empanadas", nombre:"Empanadas Carne a Cuchillo x8", desc:"Carne cortada a cuchillo, jugosa y bien condimentada. Las que piden todos.", precio:18400, img:"empanadas-carne-v2.jpg", emoji:"🥟", unid:8, unidQue:"empanada", chips:["8 empanadas","Al horno hasta dorar"] },
  { id:'ejyq', cat:"Empanadas", nombre:"Empanadas Jamón y Queso x8",    desc:"Cremosas por dentro, doraditas por fuera. Para cualquier momento.",          precio:16000, img:"empanadas-jamon-v2.jpg", emoji:"🥟", unid:8, unidQue:"empanada", chips:["8 empanadas","Al horno hasta dorar"] },
  { id:'ecyq', cat:"Empanadas", nombre:"Empanadas Cebolla y Queso Azul x8", desc:"Cebolla caramelizada con queso azul. Intensas y cremosas.",              precio:16000, img:"empanadas-cebolla-v2.jpg", emoji:"🥟", unid:8, unidQue:"empanada", chips:["8 empanadas","Al horno hasta dorar"] },
  { id:'evc',  cat:"Empanadas", nombre:"Empanadas Verdura x8",          desc:"Relleno de verdura fresca y queso. Livianas y riquísimas.",                  precio:16000, img:"empanadas-verdura-v2.jpg", emoji:"🥟", unid:8, unidQue:"empanada", chips:["8 empanadas","Al horno hasta dorar"] },
];
const CATEGORIAS_CLUBES = [
  { nombre:"Pack Pizzas x2",      icono:"🍕", nota:"Pack de 2 unidades · Ideal para compartir en equipo" },
  { nombre:"Pizzas Individuales", icono:"🍕", nota:"Individuales · Pre-cocidas · Al horno directo desde el freezer" },
  { nombre:"Empanadas",           icono:"🥟", nota:"x8 unidades · Congeladas, listas para el horno · Cocinar hasta dorar" },
];
// Los productos de clubes se agregan a PROD_MAP después de su declaración (ver más abajo)

/* Restricción de producto por SUB-BARRIO. En "Ayres del Pilar" (zona de Fini)
   NO se pueden vender sorrentinos: Fini sí los vende en sus otros barrios, pero
   en Ayres del Pilar no. Se ocultan del catálogo, de las categorías y de los
   combos, y se purgan del carrito si el cliente cambia a ese barrio.
   (13/07/2026, pedido de Tadeo.) */
function _catBloqueadaPorBarrio(cat) {
  return currentZone === 'pilar'
      && cat === 'Sorrentinos'
      && (selectedPilarBarrio === 'Ayres del Pilar' || selectedPilarBarrioName === 'Ayres del Pilar');
}
/* Lo mismo, por producto. `sinVendedor` marca lo que no tiene donde guardarse
   en la hoja `Red`.

   HOY NO LO LLEVA NINGUN PRODUCTO (30/9/2026): lo tenian los cinco cortes de
   carne y se les saco cuando Backend le agrego las columnas a la hoja. El
   mecanismo se deja porque el modo de falla que cubre es real y silencioso —un
   producto que se cobra y no se guarda— y el dia que entre uno que la hoja Red
   no conozca, la defensa tiene que existir antes que el producto.

   Que hoy no lo use nadie significa que NO ESTA PROBADO contra un caso vivo.
   Lo que si esta probado es la regla de fondo, y en un lugar mejor:
   `verificar-pedido.js` cruza el catalogo entero contra `RED_PRODUCT_COLS` y
   `CLUBES_PRODUCT_COLS` del `Code.js` real, asi que un producto ofrecido donde
   no se puede guardar corta ahi aunque nadie se acuerde de este flag. */
function _productoBloqueadoPorBarrio(p) {
  if (!p) return false;
  if (_catBloqueadaPorBarrio(p.cat)) return true;
  return !!(p.sinVendedor && currentZone === 'pilar' && !_pilarEntregaMaleu());
}
/* Saca del carrito los productos bloqueados por el barrio actual. Devuelve
   cuantas piezas de carne saco (0 si ninguna) o true si solo saco productos:
   la carne se avisa aparte, porque el cliente la eligio pieza por pieza.
   (cart y PROD_MAP se inicializan más abajo; se usa en runtime.) */
function _purgeCartBloqueados() {
  var changed = false, piezas = 0;
  Object.keys(cart).forEach(function(id) {
    var p = PROD_MAP[id];
    if (p && _productoBloqueadoPorBarrio(p)) { delete cart[id]; changed = true; }
  });
  Object.keys(piezaCart).forEach(function (pid) {
    if (_productoBloqueadoPorBarrio(PROD_MAP[piezaCart[pid].id])) { delete piezaCart[pid]; piezas++; }
  });
  return piezas || changed;
}

/* El modo `?autopedido=1` se ELIMINO el 8/9/2026.

   Existio del 1/9 al 8/9 para un caso real: un cliente de Estancias
   pidio 3 Sorrentinos Espinaca — que en ese momento era exclusivo de Pilar y
   aca no se mostraba. Con el parametro se veia el catalogo completo y Tadeo
   cargaba el pedido por el cliente.
   El 10/9/2026 ese caso dejo de existir: Tadeo abrio los 4 sorrentinos premium
   a Estancias, asi que el cliente los pide solo. El modo sigue eliminado por
   el motivo de abajo, que no tiene nada que ver con el catalogo.

   El problema no era que anduviera mal. Era que convertia a la tienda en una
   SEGUNDA pantalla para cargar pedidos, en paralelo a la tab AUTOPEDIDO del
   ERP. Dos caminos para lo mismo se despegan solos, y este no tiene los
   controles del otro: ni el stock del freezer, ni el origen, ni "ya me pago",
   ni el resumen para WhatsApp segun el momento del pedido.

   Esos cuatro productos viven ahora en el catalogo de la tab AUTOPEDIDO, en un
   bloque "por encargo" que dice que no salen del freezer y que origen
   corresponde. Aca `_zonaPermite` vuelve a filtrar SIEMPRE, sin excepcion. */

/* Unico lugar que decide si un producto o combo se muestra en la zona actual.
   Antes esta condicion estaba repetida en tres lados y era facil que una
   quedara sin actualizar. */
/* La chapita "Nuevo" no siempre es global. Los 4 sorrentinos premium se
   abrieron a Estancias el 10/9/2026 y ahi son novedad, pero en Pilar los
   venimos vendiendo hace meses: decirle "Nuevo" a alguien que ya los compro
   gasta la unica chapita que hace que un cliente frecuente vuelva a mirar el
   catalogo. `nuevo` sigue siendo el flag de siempre (novedad en todos lados);
   `nuevoEn` lo acota a las zonas donde de verdad lo es. */
function _esNuevo(p) {
  if (p.nuevo) return true;
  return !!(p.nuevoEn && p.nuevoEn.indexOf(currentZone) >= 0);
}

function _zonaPermite(zonas) {
  if (!zonas) return true;
  return zonas.indexOf(currentZone) >= 0;
}

/* Productos y categorías activos según zona */
function getActiveProducts() {
  if (currentZone === 'clubes') return PRODUCTOS_CLUBES;
  return PRODUCTOS.filter(function(p) {
    if (p.baja) return false;   // se dejo de vender (22/10/2026, wraps de Claudia)
    if (!_zonaPermite(p.zonas)) return false;
    if (_productoBloqueadoPorBarrio(p)) return false;
    /* La carne se muestra solo cuando SABEMOS que hay: mientras el inventario
       viaja, o si no se pudo traer, no se dibuja ningun corte. Decir "sin
       stock" sin haber mirado seria mentir: no saber no es lo mismo que no hay.

       Sabiendolo, un corte sin piezas se muestra con "Sin stock" SOLO si no
       hay ninguna pieza de ningun corte — la regla esta explicada entera arriba
       de `_corteSeMuestra`. Cuando se muestra va al final de su categoria
       (renderCatalog) y en chico, para no empujar los que si hay. */
    if (!_corteSeMuestra(p)) return false;
    return true;
  });
}
function getActiveCategories() {
  var cats = currentZone === 'clubes' ? CATEGORIAS_CLUBES : CATEGORIAS;
  return cats.filter(function(c) { return !_catBloqueadaPorBarrio(c.nombre); });
}

/* Las categorias que de verdad se VEN: las que tienen al menos un producto
   activo en esta zona.

   Existe porque el criterio vivia en tres lugares y uno no filtraba: el chip
   "Carnes" se dibujaba en el nav aunque no hubiera ni una pieza, y al tocarlo
   no pasaba nada — su seccion no existe. Un boton que no hace nada es peor
   que no tener boton: el cliente concluye que la tienda esta rota. */
function getCategoriasVisibles() {
  var prods = getActiveProducts();
  return getActiveCategories().filter(function (c) {
    return prods.some(function (p) { return p.cat === c.nombre; });
  });
}

/* ══════════════════════════════════════════════════
   COMBOS — bundles configurables con precio fijo cerrado
   ──────────────────────────────────────────────────
   Un combo es una PLANTILLA con `slots` (ranuras). Cada slot es "elegí N de
   este conjunto de opciones válidas". El cliente arma el combo en un modal y
   recién entonces lo agrega; cada CONFIGURACIÓN distinta es una instancia
   distinta del carrito.
   - precio: fijo cerrado (NO suma de componentes). No apila 10%/promos/cupón.
   - slots[].options: { cat:'Tartas' }  (todas las de la zona) | { ids:[28,29] }.
   - slots[].pick: cuántas unidades elige (default 1).
   - Un slot con 1 sola opción válida = componente fijo (no muestra selector).
   - Un combo aparece en una zona solo si TODOS sus slots tienen >=1 opción.
   El combo se EXPANDE a productos reales al escribir al Sheet (stock/caja/
   abastecimiento/analytics intactos). El precio original "tachado" se calcula
   según la selección concreta.

   comboCart: { [signature]: { comboId, qty, comp:[{id,qty}], picks:[{label,prodId,nombre}] } }
   ══════════════════════════════════════════════════ */
// Placeholder común hasta tener artes definitivos de cada combo.
const COMBO_PLACEHOLDER_IMG = 'pack-muzarella-cocida.jpg';
const COMBOS = [
  // ── PERMANENTES ──
  {
    id: 'cmb_descubri_semana',
    nombre: 'Descubrí Maleu · Semana',
    desc: 'Conocé los productos ideales para el día a día.',
    personas: '2 a 3 personas',
    img: 'combo-semana.jpg', fullCard: true,
    emoji: '🎁',
    zonas: ['estancias', 'pilar'],
    slots: [
      { label: 'Tarta',       unidad: 'tarta',               pick: 1, options: { cat: 'Tartas' } },
      /* El wrap salio el 22/10/2026: los de Claudia se dejaron de vender y los de
         Sevuchitas vienen de a 2 ($20.000), no entran en el precio del combo. */
      { label: 'Sorrentinos', unidad: 'pack de sorrentinos', pick: 1, options: { ids: [10, 9, 8] } },  // Calabaza, J&Q, Cordero
      { label: 'Postre',      unidad: 'Franui',              pick: 1, options: { ids: [13] } },
    ],
  },
  {
    id: 'cmb_descubri_finde',
    nombre: 'Descubrí Maleu · Fin de Semana',
    desc: 'Probá los clásicos de Maleu para compartir.',
    personas: '2 a 3 personas',
    img: 'combo-finde.jpg', fullCard: true,
    emoji: '🎁',
    zonas: ['estancias', 'pilar'],
    slots: [
      { label: 'Pizza premium', unidad: 'pizza individual',      pick: 1, options: { cat: 'Pizzas Individuales' } },
      { label: 'Empanadas',     unidad: 'pack de empanadas x8',  pick: 1, options: { cat: 'Empanadas' } },
      { label: 'Postre',        unidad: 'Franui',                pick: 1, options: { ids: [13] } },
    ],
  },
  {
    id: 'cmb_noche_casa',
    nombre: 'Noche en Casa',
    desc: 'Una cena rica y lista en minutos para dos personas.',
    personas: '2 personas',
    img: 'combo-noche.jpg', fullCard: true,
    emoji: '🎁',
    zonas: ['estancias', 'pilar'],
    slots: [
      { label: 'Pizza',  unidad: 'pack de pizzas clásicas x2', pick: 1, options: { cat: 'Pack Pizzas x2' } },
      { label: 'Postre', unidad: 'Franui',                     pick: 1, options: { ids: [13] } },
    ],
  },
  {
    id: 'cmb_mesa_familiar',
    nombre: 'Mesa Familiar',
    desc: 'Una solución práctica para una comida en familia.',
    personas: '4 a 5 personas',
    img: 'combo-mesa.jpg', fullCard: true,
    emoji: '🎁',
    zonas: ['estancias', 'pilar'],
    slots: [
      { label: 'Tarta',     unidad: 'tarta',                 pick: 2, options: { cat: 'Tartas' } },      // dos iguales o distintas
      { label: 'Empanadas', unidad: 'pack de empanadas x8',  pick: 1, options: { cat: 'Empanadas' } },
      { label: 'Postre',    unidad: 'Franui',                pick: 1, options: { ids: [13] } },
    ],
  },
  {
    id: 'cmb_freezer_lleno',
    nombre: 'Freezer Lleno',
    desc: 'Resolvé varias comidas de la semana en un solo pedido.',
    personas: '4 a 6 personas',
    img: 'combo-freezer.jpg', fullCard: true,
    emoji: '🎁',
    zonas: ['estancias', 'pilar'],
    slots: [
      { label: 'Pizza',       unidad: 'pack de pizzas clásicas x2', pick: 2, options: { cat: 'Pack Pizzas x2' } },  // dos iguales o distintas
      { label: 'Sorrentinos', unidad: 'pack de sorrentinos',        pick: 1, options: { ids: [10, 9, 8] } },
      { label: 'Empanadas',   unidad: 'pack de empanadas x8',       pick: 1, options: { cat: 'Empanadas' } },
      { label: 'Tarta',       unidad: 'tarta',                      pick: 2, options: { cat: 'Tartas' } },           // dos iguales o distintas
    ],
  },
];
const COMBO_MAP = {}; COMBOS.forEach(c => COMBO_MAP[c.id] = c);

/* Opciones válidas de un slot en la zona actual (array de productos). */
function slotOptions(slot) {
  let prods;
  if (slot.options && slot.options.ids) {
    prods = slot.options.ids.map(id => PROD_MAP[id]).filter(Boolean);
  } else if (slot.options && slot.options.cat) {
    prods = getActiveProducts().filter(p => p.cat === slot.options.cat);
  } else { prods = []; }
  return prods.filter(p => _zonaPermite(p.zonas) && !_productoBloqueadoPorBarrio(p));
}
/* ¿El combo tiene al menos un slot con opción a elegir (más de 1)? */
function comboHasChoices(c) { return (c.slots || []).some(s => slotOptions(s).length > 1); }
/* ¿El combo se puede mostrar en la zona? Todos los slots con >=1 opción. */
function comboAvailableInZone(c) {
  if (!_zonaPermite(c.zonas)) return false;
  if (!c.slots || !c.slots.length) return false;
  return c.slots.every(s => slotOptions(s).length >= 1);
}
function getActiveCombos() {
  if (currentZone === 'clubes') return [];
  return COMBOS.filter(comboAvailableInZone);
}
/* Saca el prefijo de categoría redundante del nombre de una opción según el
   label del slot. Ej: slot "Empanadas" + "Empanadas Carne x8" → "Carne x8". */
function _optLabel(nombre, slotLabel) {
  if (!nombre) return '';
  const l = (slotLabel || '').trim().toLowerCase();
  if (l && nombre.toLowerCase().indexOf(l + ' ') === 0) return nombre.slice(l.length + 1);
  return nombre;
}
/* Selección por defecto: primera opción de cada slot (repite si pick>1). */
function defaultSelection(c) {
  return (c.slots || []).map(slot => {
    const opts = slotOptions(slot);
    const pick = slot.pick || 1;
    const sel = [];
    for (let k = 0; k < pick; k++) { const p = opts[k % opts.length] || opts[0]; sel.push(p ? p.id : null); }
    return sel;
  });
}
/* Igual que defaultSelection pero prefiriendo gustos que SÍ tengan stock. Se
   usa solo al abrir el configurador: si el gusto por defecto estaba agotado, el
   modal abría directo en "Sin stock para esta combinación" y parecía que el
   combo entero no se podía armar. La selección "cruda" se sigue usando para el
   precio tachado, para que no baile según el stock del día. */
function defaultSelectionInStock(c) {
  const usado = {};
  return (c.slots || []).map(slot => {
    const opts = slotOptions(slot);
    const pick = slot.pick || 1;
    const sel = [];
    for (let k = 0; k < pick; k++) {
      let elegido = null;
      for (let i = 0; i < opts.length; i++) {
        const libre = optionAvailable(opts[i].id);
        if (libre === Infinity || libre - (usado[opts[i].id] || 0) > 0) { elegido = opts[i]; break; }
      }
      // Si no hay nada libre, caemos al default de siempre (el modal avisará).
      if (!elegido) elegido = opts[k % opts.length] || opts[0];
      if (elegido) { usado[elegido.id] = (usado[elegido.id] || 0) + 1; sel.push(elegido.id); }
      else sel.push(null);
    }
    return sel;
  });
}
/* Resuelve una selección (array alineado a slots, cada uno array de prodIds)
   en componentes mergeados {comp:[{id,qty}], picks:[{label,prodId,nombre}]}. */
function resolveComp(c, selections) {
  const compMap = {}; const picks = [];
  (c.slots || []).forEach((slot, i) => {
    (selections[i] || []).forEach(pid => {
      if (pid == null) return;
      const key = String(pid);
      compMap[key] = (compMap[key] || 0) + 1;
      const p = PROD_MAP[pid];
      picks.push({ label: slot.label, prodId: pid, nombre: p ? p.nombre : '' });
    });
  });
  const comp = Object.entries(compMap).map(([id, qty]) => ({ id: isNaN(id) ? id : +id, qty }));
  return { comp, picks };
}
/* Firma única de una configuración (combo + componentes elegidos). */
function comboSignature(comboId, comp) {
  return comboId + '|' + comp.map(ci => ci.id + 'x' + ci.qty).sort().join(',');
}
/* Valor individual (precio "tachado") de una lista de componentes. */
function comboNaturalSumComp(comp) {
  return comp.reduce((s, ci) => { const p = PROD_MAP[ci.id]; return s + (p ? p.precio * ci.qty : 0); }, 0);
}

/* Unidades de un producto ya comprometidas (productos sueltos + instancias de
   combo), opcionalmente excluyendo una firma (para evaluar cuántas más entran). */
function _unitsConsumed(prodId, excludeSig) {
  let n = cart[prodId] || 0;
  Object.keys(comboCart).forEach(sig => {
    if (sig === excludeSig) return;
    const inst = comboCart[sig]; if (!inst) return;
    inst.comp.forEach(ci => { if (String(ci.id) === String(prodId)) n += ci.qty * inst.qty; });
  });
  return n;
}
/* Máximo de instancias de esta configuración que entran dado el stock libre. */
function compMaxTotal(comp, excludeSig) {
  let cap = Infinity;
  comp.forEach(ci => {
    const sc = getStockCap(ci.id);                  // null/undefined = ilimitado
    if (sc === null || sc === undefined) return;
    const otros = _unitsConsumed(ci.id, excludeSig);
    cap = Math.min(cap, Math.floor((sc - otros) / ci.qty));
  });
  return cap;
}
/* Máximo de instancias del combo eligiendo el MEJOR gusto disponible en cada
   slot, en vez de dar por sentado el gusto por defecto.

   Antes las cards usaban compMaxTotal(defaultSelection(c)), que mira solo la
   primera opción de cada slot. Bastaba que se acabara UN gusto (típicamente el
   Franui, que es la única opción del slot Postre en todos los combos, o la
   primera tarta de la lista) para que TODOS los combos se mostraran "Sin
   stock" — cuando en realidad el combo se puede armar perfecto con los otros
   gustos. Acá sumamos las unidades libres de todas las opciones del slot: si
   entre todas alcanzan, el combo está disponible.

   Los slots de un mismo combo no comparten productos entre sí (ver COMBOS), así
   que sumar por slot no double-countea. */
function comboBestMax(c, excludeSig) {
  var libre = {};
  function libreDe(id) {
    if (libre[id] === undefined) {
      var sc = getStockCap(id);
      libre[id] = (sc === null || sc === undefined)
        ? Infinity
        : Math.max(0, sc - _unitsConsumed(id, excludeSig));
    }
    return libre[id];
  }
  var cap = Infinity;
  (c.slots || []).forEach(function(slot) {
    var opts = slotOptions(slot);
    if (!opts.length) { cap = 0; return; }
    var total = 0, hayIlimitada = false;
    opts.forEach(function(p) {
      var f = libreDe(p.id);
      if (f === Infinity) hayIlimitada = true;
      else total += f;
    });
    if (hayIlimitada) return;  // alguna opción sin tope → este slot no limita
    cap = Math.min(cap, Math.floor(total / (slot.pick || 1)));
  });
  return cap;
}

/* Disponibilidad de una opción suelta (cuántas unidades libres quedan ahora). */
function optionAvailable(prodId) {
  const sc = getStockCap(prodId);
  if (sc === null || sc === undefined) return Infinity;
  return sc - _unitsConsumed(prodId, null);
}

/* Subtotales separados: productos sueltos vs combos (a precio cerrado). */
/* ══ PIEZAS DE CARNE ═════════════════════════════════════════
   La carne se vende por pieza, y cada pieza pesa distinto porque viene
   envasada al vacio. El cliente elige cual se lleva.
   ═════════════════════════════════════════════════════════════ */

/* Un peso en kilos, como se escribe en Argentina: coma decimal y hasta tres
   decimales, que es lo que da una balanza. 1.24 -> "1,240 kg" */
function kgTexto(kg) {
  var n = Number(kg) || 0;
  return n.toFixed(3).replace('.', ',') + ' kg';
}

/* Lo que sale una pieza: su peso por el precio del kilo.
   Se redondea al peso porque no existe el centavo, y se redondea UNA sola vez
   — si cada pantalla redondeara por su cuenta, el total del carrito no daria
   igual que la suma de las lineas. */
function piezaPrecio(prod, kg) {
  return Math.round((Number(kg) || 0) * (prod ? prod.precio : 0));
}

/* Las piezas disponibles de un corte, sin las que ya estan en el carrito.
   Devuelve [] si el corte no tiene ninguna, y tambien si todavia no llegaron
   los datos: quien lo llame tiene que mirar `piezasEstado` para saber cual de
   las dos cosas es. */
function piezasDe(abbr) {
  var lista = piezasMap[abbr];
  if (!lista || !lista.length) return [];
  return lista.filter(function (pz) { return !piezaCart[pz.id]; });
}

/* ── LA SUGERENCIA DE CARNE EN EL CARRITO (13/9/2026) ──
   Tadeo: "que la sugerencia sea con algo que realmente tengamos: le sumás una
   pieza de colita de x peso". 229 de las 262 casas de Estancias nunca
   compraron carne (medido en el ERP el 11/9/2026), y la carne va en la misma
   entrega: no agrega un viaje.

   Sale del MISMO inventario que la grilla de Carnes (piezasDe, que ya saca
   las piezas del carrito), asi que no puede ofrecer una pieza que no existe.
   Si se vende mientras el carrito esta abierto, togglePieza la rechaza y la
   conciliacion la saca; y la sugerencia se repinta con cada refresco del
   inventario (cuelga de renderCatalog) y con cada cambio del carrito (updateUI).

   Sale solo si:
   · hay algo en el carrito — a un carrito vacio no se le sugiere nada;
   · no hay carne adentro — el que ya eligio su pieza no necesita otra oferta;
   · la zona vende carne y hay piezas (hayPiezas: sin inventario conocido no
     se afirma nada).

   Ofrece hasta DOS cortes, una pieza de cada uno: la mas chica, que es el
   paso mas facil de dar, y un link a ver todas. El orden de los cortes es de
   mayor a menor margen, medido en el ERP: sugerir primero lo que menos deja
   seria empujar justo la venta que menos conviene. Los numeros no van aca:
   el repo es publico. Un corte nuevo que no este en la lista entra al final. */
var SUG_CARNE_ORDEN = ['CVE', 'CBC', 'COB', 'CAC', 'CAB', 'CPe', 'CPi', 'CCo', 'CLo', 'CEn', 'CVa', 'CMa', 'CMC'];
var SUG_CARNE_MAX = 2;

function _sugerenciaCarne() {
  if (cartCount() === 0 || piezasAgrupadas().length || !hayPiezas()) return [];
  var activos = {};
  getActiveProducts().forEach(function (p) { if (esPorPeso(p)) activos[p.abbr] = p; });
  var out = [];
  SUG_CARNE_ORDEN.concat(Object.keys(activos)).forEach(function (abbr) {
    if (out.length >= SUG_CARNE_MAX || !activos[abbr]) return;
    if (out.some(function (x) { return x.p.abbr === abbr; })) return;
    var libres = piezasDe(abbr);
    if (!libres.length) return;
    out.push({ p: activos[abbr], pz: libres.slice().sort(_piezaOrden)[0], n: libres.length });
  });
  return out;
}

/* ── Y AL REVES: EL QUE SOLO LLEVA CARNE (13/9/2026) ──
   Tadeo, el mismo dia: "si la experiencia del cliente solo va por la carne y
   ve el carrito, estaria bueno poner: ¿queres sumar algo mas? Tenemos pizzas,
   sorrentinos, empanadas, tartas, wraps". Misma caja, mismo lugar, la regla
   dada vuelta:
   · sale solo si el carrito tiene carne y NADA mas (ni productos ni combos);
   · ofrece hasta TRES productos de categorias distintas, porque lo que se
     quiere decir es "tenemos de todo": una pizza, unos sorrentinos, unas
     empanadas — no tres pizzas;
   · primero los "Lo mas pedido" (top:true, que cura Tadeo), despues el resto
     en el orden del catalogo;
   · solo lo que se puede pedir PARA LA FECHA ELEGIDA, con getStockCap: el
     mismo tope que el boton "+ Agregar". Si la margarita no hay para hoy, la
     pizza que se ofrece es otra. Nunca ofrece algo que no hay. */
var SUG_MALEU_MAX = 3;
var _sugVistas = {};
/* Como se nombra una categoria adentro de una frase. Una categoria nueva que no
   este aca entra con su nombre en minuscula: se lee raro, pero no se pierde. */
var SUG_GRUPO = { 'Pizzas Individuales': 'pizzas', 'Pack Pizzas x2': 'pizzas', 'Sorrentinos': 'sorrentinos',
  'Empanadas': 'empanadas', 'Tartas': 'tartas', 'Wraps': 'wraps', 'Franuis': 'postres', 'Tortas': 'postres', 'Almacén': 'aceite de oliva' };
function _sugGrupo(cat) { return SUG_GRUPO[cat] || String(cat || '').toLowerCase(); }
function _hayParaLaFecha(p) {
  var cap = getStockCap(p.id);
  return cap === null || cap === undefined || cap > 0;
}

/* (26/11/2026) «Carne» es la CATEGORÍA, no solo lo que va por pieza. Desde el 8/11 en Carnes están también el chorizo y
   la morcilla (por paquete, sin `porPeso`), y con eso la sugerencia le decía «También tenemos … y carnes» —y le ofrecía
   un chorizo— a alguien que justo lleva solo carne. Lo que se le ofrece es lo que NO es carne; y el chorizo en el carrito
   cuenta como carne: el que lleva vacío y chorizo sigue llevando solo carne. */
function _esCarneSug(p) { return !!p && (esPorPeso(p) || p.cat === 'Carnes'); }
function _sugerenciaMaleu() {
  var nada = { prods: [], grupos: [] };
  if (!piezasAgrupadas().length) return nada;
  if (Object.keys(cart).some(function (id) { return cart[id] > 0 && !_esCarneSug(PROD_MAP[id]); }) || Object.keys(comboCart).length) return nada;
  var hay = getActiveProducts().filter(function (p) { return !_esCarneSug(p) && _hayParaLaFecha(p); });
  var grupos = [];
  hay.forEach(function (p) { var g = _sugGrupo(p.cat); if (grupos.indexOf(g) === -1) grupos.push(g); });
  var usados = {}, prods = [];
  hay.filter(function (p) { return p.top; }).concat(hay.filter(function (p) { return !p.top; })).forEach(function (p) {
    var g = _sugGrupo(p.cat);
    if (prods.length >= SUG_MALEU_MAX || usados[g]) return;
    usados[g] = true;
    prods.push(p);
  });
  return { prods: prods, grupos: grupos };
}

/* "pizzas, sorrentinos y empanadas" */
function _sugLista(arr) {
  return arr.length > 1 ? arr.slice(0, -1).join(', ') + ' y ' + arr[arr.length - 1] : (arr[0] || '');
}
function _sugFila(img, nombre, det, onclick) {
  return '<div class="sug-fila">' +
    '<img class="sug-img" src="' + fotoUrl(img) + '" alt="" loading="lazy" width="48" height="48" onerror="this.style.visibility=\'hidden\'">' +
    '<div class="sug-info"><div class="sug-nom">' + nombre + '</div><div class="sug-det">' + det + '</div></div>' +
    '<button type="button" class="sug-btn" onclick="' + onclick + '">+ Sumar</button>' +
  '</div>';
}

/* Una sola caja para las dos sugerencias: nunca salen juntas (una pide que
   haya carne y la otra que no), y dos carteles de "sumá algo" seguidos serian
   mucho. data-tipo dice cual es, para medirla. */
function _pintarSugerencia() {
  var el = $id('cart-sug');
  if (!el) return;
  var tipo = '', html = '';
  var carne = _sugerenciaCarne();
  if (carne.length) {
    tipo = 'carne';
    html = '<div class="sug-t">¿Le sumás carne?</div>' +
      /* (13/11) Si alguna sugerida es congelada (el peceto), no se dice «fresca»: lo dicen sus chips. */
      '<div class="sug-s">' + (carne.some(function (x) { return /congelad/i.test((x.p.chips || []).join(' ')) && !/no congelad/i.test((x.p.chips || []).join(' ')); }) ? 'Envasada al vacío' : 'Fresca, envasada al vacío') + ', y va en la misma entrega.</div>' +
      carne.map(function (x) {
        return _sugFila(x.p.img, x.p.nombre,
          'Pieza de ' + kgTexto(x.pz.kg) + ' · <strong>' + ars(piezaPrecio(x.p, x.pz.kg)) + '</strong>',
          'sumarPiezaSugerida(\'' + x.p.abbr + '\',\'' + x.pz.id + '\')');
      }).join('') +
      '<button type="button" class="sug-ver" onclick="verDesdeCarrito(\'carne\')">Ver todas las piezas</button>';
  } else {
    var m = _sugerenciaMaleu();
    if (m.prods.length) {
      tipo = 'maleu';
      var lista = _sugLista(m.grupos);
      html = '<div class="sug-t">¿Le sumás algo más?</div>' +
        '<div class="sug-s">También tenemos ' + lista + '. Va todo en la misma entrega.</div>' +
        m.prods.map(function (p) {
          var porc = (p.chips || []).filter(function (c) { return /^Para /.test(c); })[0];
          /* "Para 3-4 personas" solo en la compu: en el celular el carrito deja
             ~110px para el nombre y el renglon se partia en tres. */
          return _sugFila(p.img, p.nombre, (porc ? '<span class="sug-porc">' + porc + ' · </span>' : '') + '<strong>' + ars(p.precio) + '</strong>',
            'sumarProductoSugerido(\'' + p.id + '\')');
        }).join('') +
        '<button type="button" class="sug-ver" onclick="verDesdeCarrito(\'todo\')">Ver todo lo que tenemos</button>';
    }
  }
  if (!tipo) { el.innerHTML = ''; el.hidden = true; el.removeAttribute('data-tipo'); return; }
  el.hidden = false;
  el.setAttribute('data-tipo', tipo);
  el.innerHTML = '<div class="sug">' + html + '</div>';
}

/* Por togglePieza, el mismo camino que la grilla: si la pieza ya se vendio,
   lo dice ahi y no se agrega nada. */
function sumarPiezaSugerida(abbr, id) {
  if (piezaCart[id]) { _pintarSugerencia(); return; }
  togglePieza(abbr, id);
  if (piezaCart[id]) {
    _track('sugerencia_carne', { id: abbr, kg: piezaCart[id].kg, value: piezaCart[id].precio, zone: currentZone });
  } else {
    _pintarSugerencia();
  }
}

/* Por addToCart, el mismo camino que "+ Agregar": respeta el tope de la fecha
   y dice si no entro. */
function sumarProductoSugerido(id) {
  var p = PROD_MAP[id];
  if (p && addToCart(String(id))) {
    _track('sugerencia_maleu', { id: p.id, item_name: p.nombre, value: p.precio, zone: currentZone });
  } else {
    _pintarSugerencia();
  }
}

function verDesdeCarrito(que) {
  if ($id('cart-sidebar').classList.contains('open')) toggleCart();
  // Lo mismo que goToForm: dejar terminar la animacion de cierre.
  setTimeout(function () {
    if (que === 'carne') scrollToCat(slugify('Carnes'));
    else scrollToProductos();
  }, 380);
}

/* ¿Este producto se vende por peso? Sale del catalogo, que a su vez lo saca de
   la hoja Productos (col Q). No hay ninguna lista de cortes escrita a mano
   aca: si manana un producto de Maleu pasa a venderse por kilo, entra solo. */
function esPorPeso(p) { return !!(p && p.porPeso); }

/* Cuantas piezas de este corte hay en el carrito, cuantos kilos y cuanta
   plata suman. */
function piezasEnCarrito(abbr) {
  var n = 0, kg = 0, total = 0;
  Object.keys(piezaCart).forEach(function (pid) {
    var it = piezaCart[pid];
    if (it.abbr === abbr && !it.reserva) { n++; kg += it.kg; total += it.precio; }
  });
  return { n: n, kg: kg, total: total };
}

/* Poner o sacar una pieza del carrito. Es un interruptor y no un +/-: la
   pieza es unica, o te la llevas o no. */
function togglePieza(abbr, piezaId) {
  if (!piezaCart[piezaId] && _sinPrecios()) return;   /* sacar una pieza siempre se puede */
  if (_pedirZonaAntes(function () {
        if (!getActiveProducts().some(function (p) { return p.abbr === abbr; })) {
          _noEstaEnEstaZona('La carne'); return;
        }
        togglePieza(abbr, piezaId);
      }, 'carne')) return;
  if (piezaCart[piezaId]) {
    var fuera = piezaCart[piezaId];
    delete piezaCart[piezaId];
    var queda = carneEnCarrito();
    toast('Sacaste ' + fuera.nombre + ' de ' + kgTexto(fuera.kg) +
          (queda.cortes ? ' · te quedan ' + carneTotalTexto(queda) + ' de carne' : ''));
  } else {
    var prod = PRODUCTOS.filter(function (x) { return x.abbr === abbr; })[0];
    var pz = (piezasMap[abbr] || []).filter(function (x) { return x.id === piezaId; })[0];
    /* Si la pieza ya no esta en el inventario es porque el catalogo se
       refresco y alguien se la llevo. Decirlo es mejor que agregar algo que
       no existe. */
    if (!prod || !pz) { toast('⚠️ Esa pieza ya no está disponible', 3000); return; }
    piezaCart[piezaId] = { abbr: abbr, id: prod.id, kg: pz.kg,
                           precio: piezaPrecio(prod, pz.kg), nombre: prod.nombre, variante: pz.var || '' };
    /* Desde la segunda pieza dice cuanto va sumando: es el momento en que el
       cliente arma el asado y saca la cuenta. Con la primera repetiria el
       mismo numero dos veces. */
    var lleva = carneEnCarrito();
    toast('✓ ' + prod.nombre + (pz.var ? ' ' + pz.var : '') + ' de ' + kgTexto(pz.kg) + ' agregado' +
          (Object.keys(piezaCart).length > 1 ? ' · llevás ' + carneTotalTexto(lleva) + ' de carne' : ''));
    _track('add_to_cart', { id: prod.abbr || prod.id, item_name: prod.nombre + ' ' + kgTexto(pz.kg),
                            price: piezaCart[piezaId].precio, zone: currentZone });
  }
  /* updateUI y no updateCart: esa funcion NO EXISTE en este archivo y la
     llame de memoria. Parsea perfecto y revienta recien al tocar la pieza,
     que es el peor momento. updateFormVisibility va con ella — es lo mismo
     que hace modifyCart, que es el camino equivalente para los productos por
     unidad. */
  updateUI();
  updateFormVisibility();
  /* Se repinta SOLO la card del corte y no el catalogo entero: al agregar la
     pieza aparece el resumen, la card crece, y redibujar todo le mueve el
     scroll al que esta eligiendo. */
  _repintarCarne(abbr);
}

/* querySelectorAll y no querySelector: un producto puede estar dibujado dos
   veces (su categoria y "Lo mas pedido"), y las dos copias tienen que decir lo
   mismo. Hoy ningun corte esta destacado, pero el dia que lo este esto ya
   funciona. */
function _repintarCarne(abbr) {
  var prod = PRODUCTOS.filter(function (x) { return x.abbr === abbr; })[0];
  if (!prod) return;
  var cards = document.querySelectorAll('.carne-card[data-id="' + prod.id + '"]');
  if (!cards.length) return;
  var html = carneCardHTML(prod);
  cards.forEach(function (card) {
    var tmp = document.createElement('div');
    tmp.innerHTML = html;
    card.replaceWith(tmp.firstElementChild);
  });
}

/* LA LISTA DE PIEZAS SE DESPLIEGA (11/9/2026).

   El 11/9 a la tarde se probo elegir la carne por rango de peso (no llego a
   publicarse), y esa misma tarde Tadeo y Lucas lo dieron vuelta: "si hacemos
   por rango estariamos
   categorizando por precio y perdiendo plata: cada peso de pieza tiene un
   precio distinto". Vuelven todas las piezas, cada una con su peso y su precio.

   Pero una tanda de 80 kg son 10 a 25 piezas por corte, y en una columna de
   filas de 48px eso tapa el resto del catalogo. Por eso van en una GRILLA de
   botones grandes —como los talles de una tienda de ropa— y, cuando son
   muchas, se ven las primeras seis y un boton despliega el resto. Seis son
   tres filas en el celular (dos columnas) y dos en la compu (tres).

   Se pliega recien desde nueve: esconder una o dos detras de un boton es un
   toque de mas para nada.

   Lo que el cliente ya eligio se ve SIEMPRE, este plegada o no: si elige la de
   1,9 kg con la lista abierta y la cierra, su pieza no puede desaparecer. */
var PZ_A_LA_VISTA = 6;
var PZ_PLEGAR_DESDE = 9;
/* Que cortes estan desplegados. Vive fuera del DOM porque la card se redibuja
   entera al elegir una pieza y con cada refresco del catalogo: guardado en la
   card, cada toque la volveria a plegar. */
var pzDesplegado = {};

function verPiezas(abbr, btn) {
  var abrir = !pzDesplegado[abbr];
  pzDesplegado[abbr] = abrir;
  var cards = [].slice.call(document.querySelectorAll('.carne-card'));
  var idx = btn ? cards.indexOf(btn.closest('.carne-card')) : -1;
  var antes = btn ? btn.getBoundingClientRect().top : null;
  _repintarCarne(abbr);
  /* Al PLEGAR, las piezas que se esconden estan arriba del boton y el boton
     sube: el scroll se corre lo mismo para que quede bajo el dedo. Sin eso,
     con la lista abierta abajo de todo, al cerrarla aparecés en el medio del
     corte siguiente sin saber donde estas. Al desplegar no hace falta: lo
     nuevo aparece justo donde estas mirando. */
  if (!abrir && antes !== null && idx >= 0) {
    var nueva = document.querySelectorAll('.carne-card')[idx];
    var b = nueva && nueva.querySelector('.pz-mas');
    /* El html tiene `scroll-behavior:smooth`, y con eso este scrollBy se
       animaria: el boton se iria de abajo del dedo y volveria medio segundo
       despues. Se apaga para este salto y se devuelve como estaba. */
    if (b) {
      var raiz = document.documentElement, antesSB = raiz.style.scrollBehavior;
      raiz.style.scrollBehavior = 'auto';
      window.scrollBy(0, b.getBoundingClientRect().top - antes);
      raiz.style.scrollBehavior = antesSB;
    }
  }
  if (abrir) _track('ver_piezas', { id: abbr, zone: currentZone });
}

function piezasSubtotal() {
  return Object.keys(piezaCart).reduce(function (s, k) { return s + piezaCart[k].precio; }, 0);
}
function piezasCount() { return Object.keys(piezaCart).length; }

/* Las piezas del carrito, agrupadas por corte y ordenadas de la mas chica a
   la mas grande. Tres colitas sueltas se leen como tres productos distintos,
   y son el mismo corte en tres pedazos.

   Existe como funcion porque este agrupado se dibuja en TRES lados —el
   carrito, el resumen del formulario y el mensaje de WhatsApp— y las tres
   tienen que decir lo mismo. Escrito tres veces, se despega. */
function piezasAgrupadas() {
  var porCorte = {};
  Object.keys(piezaCart).forEach(function (pid) {
    var it = piezaCart[pid];
    (porCorte[it.abbr] = porCorte[it.abbr] || []).push({ pid: pid, kg: it.kg, precio: it.precio, nombre: it.nombre, reserva: !!it.reserva });
  });
  return Object.keys(porCorte).map(function (abbr) {
    var lista = porCorte[abbr].sort(function (a, b) { return a.kg - b.kg; });
    return {
      abbr: abbr,
      nombre: lista[0].nombre,
      lista: lista,
      /* Un corte va con piezas O con reserva, nunca las dos (ver LA RESERVA DE
         CARNE POR KILO): con una reserva, el grupo es esa reserva. */
      reserva: lista.some(function (x) { return x.reserva; }),
      kg: lista.reduce(function (t, x) { return t + x.kg; }, 0),
      total: lista.reduce(function (t, x) { return t + x.precio; }, 0)
    };
  });
}

/* CUANTA CARNE LLEVA EN TOTAL (18/11/2026). Un cliente, armando el asado: «es
   clave saber cuantos kilos de carne estoy comprando en total». Cada corte ya
   decia sus kilos; la suma no estaba en ningun lado.

   Suma los cortes por peso (piezas y reservas). Chorizo y morcilla quedan
   afuera: van por paquete y no tienen peso cargado, y uno inventado haria
   mentir al total.

   Las piezas estan PESADAS (se pesan en RECIBIR CARNE y se cobran por ese
   peso), asi que su suma es exacta y se dice con los gramos, igual que cada
   pieza. Solo una reserva la vuelve aproximada: ahi se redondea al decimo,
   porque tres decimales de algo que todavia no se peso es precision falsa. */
function carneEnCarrito() {
  var kg = 0, aprox = false, cortes = 0;
  piezasAgrupadas().forEach(function (g) { kg += g.kg; cortes++; if (g.reserva) aprox = true; });
  return { kg: kg, aprox: aprox, cortes: cortes };
}
function carneTotalTexto(c) {
  c = c || carneEnCarrito();
  return c.aprox
    ? String(Math.round(c.kg * 10) / 10).replace('.', ',') + ' kg aprox.'
    : kgTexto(c.kg);
}

/* Traer el inventario del backend: `piezas_full`, el equivalente publico de
   `stock_full`. (`action=carnePiezas` NO sirve: pide token de sesion y la
   tienda no tiene.) Devuelve true solo si llego un inventario de verdad: es lo
   que decide si se puede conciliar el carrito contra el. */
function fetchPiezas() {
  return _deLaBaseOApps('tienda_piezas', 'piezas_full')
    .then(function (d) {
      /* Se pide FORMA, no que la respuesta exista: un {ok:false, err:"..."}
         tiene claves y pasaria un chequeo de "vino algo". Es el mismo error
         que en el ERP vacio la tabla de precios entera. */
      if (!d || typeof d !== 'object' || d.ok === false) { _piezasFallo(); return false; }
      var r = _piezasLimpiar(d);
      piezasMap = r.mapa;
      /* `_reserva` es un objeto y no un array: _piezasLimpiar ya lo salta. */
      reservaInfo = _reservaLimpiar(d._reserva);
      /* 'vacio' y no 'sin-datos': el backend CONTESTO y dijo que no queda
         ninguna pieza. Es un dato, y la tienda lo muestra ("Sin stock"). Un
         fallo de red es otra cosa y queda en 'sin-datos' (_piezasFallo). */
      piezasEstado = r.hubo ? 'ok' : 'vacio';
      _piezasGuardarCopia(r.mapa, r.hubo, reservaInfo);
      return true;
    })
    .catch(function () { _piezasFallo(); return false; });
}

/* Del crudo que manda el backend (o de la copia guardada) a lo que dibuja la
   tienda: sin piezas rotas, y cada corte ordenado. Es UNA funcion porque la
   usan los dos caminos: si la copia se limpiara distinto que la respuesta, la
   primera pintada y la segunda dirian cosas distintas. */
function _piezasLimpiar(d) {
  var mapa = {}, hubo = 0;
  Object.keys(d || {}).forEach(function (abbr) {
    var lista = d[abbr];
    if (!Array.isArray(lista)) return;
    var ok = lista.filter(function (pz) {
      return pz && pz.id && Number(pz.kg) > 0;
    }).map(_piezaDeRespuesta);
    ok.sort(_piezaOrden);
    if (ok.length) { mapa[abbr] = ok; hubo += ok.length; }
  });
  return { mapa: mapa, hubo: hubo };
}

/* LA COPIA DE LA ULTIMA VISITA (11/9/2026).

   `piezas_full` tarda ~4 s, como cualquier consulta a Apps Script, y sin copia
   la categoria Carnes aparecia recien ahi: tercera en el catalogo, empujando
   para abajo todo lo que ya estabas mirando. Con la copia se dibuja al
   instante y se corrige sola cuando llega la de ahora. Si en ese rato elegiste
   una pieza que ya se vendio, _piezasConciliarCarrito te la saca y te lo dice.

   Vence a las 12 horas: la de la semana pasada son piezas que ya no existen, y
   mostrarlas aunque sea unos segundos es prometer carne que no hay. */
var PIEZAS_COPIA = 'maleu_piezas_v1';
var PIEZAS_COPIA_MS = 12 * 3600 * 1000;
function _piezasGuardarCopia(mapa, hubo, reserva) {
  try {
    if (hubo || reserva) localStorage.setItem(PIEZAS_COPIA, JSON.stringify({ t: Date.now(), m: mapa, r: reserva || null }));
    else localStorage.removeItem(PIEZAS_COPIA);
  } catch (e) { /* sin lugar o bloqueado: se pide igual, solo tarda mas */ }
}
function _piezasLeerCopia() {
  try {
    var c = JSON.parse(localStorage.getItem(PIEZAS_COPIA) || 'null');
    if (!c || typeof c.m !== 'object' || !(Date.now() - Number(c.t) < PIEZAS_COPIA_MS)) return;
    var r = _piezasLimpiar(c.m), res = _reservaLimpiar(c.r);
    if (!r.hubo && !res) return;
    piezasMap = r.mapa;
    reservaInfo = res;
    piezasEstado = r.hubo ? 'ok' : 'vacio';
  } catch (e) { /* una copia rota se ignora: se espera la de ahora */ }
}

/* Si llega el inventario de ahora y una pieza del carrito ya no esta, es que
   se la llevo otro cliente: se saca y se dice. Sin esto el pedido saldria con
   una pieza que no existe, y habria que resolverlo a mano despues de cobrado.

   No se toca con un pedido en camino: ese carrito ya se mando, y la pieza que
   "desaparece" es la suya, que el backend acaba de marcar como vendida. */
function _piezasConciliarCarrito() {
  if (_enviando) return [];
  var hay = {};
  Object.keys(piezasMap).forEach(function (a) {
    piezasMap[a].forEach(function (pz) { hay[pz.id] = true; });
  });
  var fuera = [];
  Object.keys(piezaCart).forEach(function (pid) {
    if (esReservaPid(pid)) return;   // no es una pieza: _reservasConciliarCarrito
    if (!hay[pid]) { fuera.push(piezaCart[pid]); delete piezaCart[pid]; }
  });
  return fuera;
}

/* De cada pieza se toma el id y el peso, y nada mas.

   Del 11/9/2026 a la tarde el backend manda ademas `v` (la pieza es de la
   tanda anterior) y `of` (su % de oferta), y durante unas horas la tienda puso
   esas primero y con el precio tachado. Tadeo lo dio de baja el mismo dia:
   "te cancelo la idea del descuento a carne antigua. Pone todo en orden, de
   menor a mayor". Si el backend los sigue mandando, se ignoran: el precio de
   una pieza es su peso por el kilo, y su lugar en la lista, su peso. */
function _piezaDeRespuesta(pz) {
  /* (917, 28/11/2026) la variante del corte: el lomo viene con o sin cordón según la pieza */
  return { id: String(pz.id), kg: Number(pz.kg), var: pz.var ? String(pz.var) : '' };
}

/* De la mas chica a la mas grande: el que compra carne casi siempre busca
   "una de kilo y medio", y ordenadas se encuentra de un vistazo. A igual peso
   decide el id, para que dos piezas iguales no se crucen en cada refresco. */
function _piezaOrden(a, b) {
  return (a.kg - b.kg) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
}

/* Que piezas hay, en una linea. Sirve para saber si el inventario cambio
   sin comparar objeto por objeto.

   Arranca diciendo si el inventario es CONOCIDO: de "cargando" a "el backend
   dijo que no hay ninguna" las piezas son las mismas (ninguna), pero la
   pantalla cambia — aparecen los cortes con "Sin stock". Sin esa marca, la
   firma no cambiaba y el catalogo no se repintaba nunca. */
function _piezasFirma() {
  /* VA EL ESTADO ENTERO, NO "SE SABE O NO" (28/9/2026).

     Hasta hoy esto empezaba con 'k' o 'u' —conocido o no— y alcanzaba, porque
     `cargando` y `sin-datos` dibujaban lo mismo: nada. Desde que `cargando`
     muestra los cortes con "Cargando las piezas", los dos estados pintan
     distinto y la firma tiene que poder distinguirlos: cuando la consulta
     falla, las piezas siguen siendo ninguna, la firma no cambiaba, el catalogo
     no se repintaba y quedaban cinco cards diciendo "Cargando..." PARA
     SIEMPRE — que es justo lo que el comentario de `_piezasFallo` prohibe.

     Es el mismo bug que ya esta anotado un estado mas atras, el 11/9: "de
     cargando a vacio las piezas son las mismas —ninguna— pero la pantalla
     cambia". Volvio a aparecer al agregar el tercer estado, asi que ahora va
     el estado tal cual y no un resumen de el.

     Con la reserva adentro: si cambian los kilos que quedan, los cortes que
     se reservan tienen que repintarse aunque las piezas sean las mismas. */
  return piezasEstado + '#' + Object.keys(piezasMap).sort().map(function (a) {
    return a + ':' + piezasMap[a].map(function (pz) { return pz.id + '@' + pz.kg; }).join(',');
  }).join('|') + '#R' + (reservaInfo ? JSON.stringify(reservaInfo) : '');
}

/* Un refresco que falla NO borra lo que ya sabemos.

   Solo la primera consulta puede concluir "no hay datos". Despues, si ya
   habia piezas —o si el backend ya habia dicho que no quedaba ninguna—, se
   deja: un corte de red de un segundo no puede dejar al cliente con cinco
   cortes que dicen "Cargando..." y no se pueden comprar, ni hacer
   desaparecer un "Sin stock" que era cierto.
   Es la misma regla de siempre — no saber no es lo mismo que no hay. */
function _piezasFallo() {
  if (Object.keys(piezasMap).length || piezasEstado === 'vacio') return;   // ya sabemos: se queda
  piezasEstado = 'sin-datos';
}

/* ── LA RESERVA DE CARNE POR KILO (17/9/2026) ──
   Lucas, en la reunion del 17/9: "la carne me entra los viernes, y en la
   pagina solo figura el stock que tenemos. Me gustaria que el cliente pueda
   reservar: no un peso exacto, cierta cantidad de kilos". Y el porque: "la
   gente hace el super para el asado con tiempo; si no, van a ver que hay solo
   entraña y se van a ir".

   Un corte SIN piezas y con carne en camino ofrece "Reservar": el cliente
   elige kilos y el pedido entra A CONFIRMAR. Cuando llega la carne, Lucas le
   asigna las piezas que mas se acercan, las pesa ("Pesar la carne" en el ERP)
   y le confirma el peso y el precio.

   El dato es `piezas_full._reserva` = { llega:'aaaa-mm-dd', cortes:{abbr:kg} }:
   los kilos que quedan para reservar de la compra que Lucas cargo como
   "Pedida". El tope (un % de lo pedido) y lo ya reservado los calcula el ERP.
   Sin esa clave no se ofrece nada, que es el estado de siempre.

   Lo que garantiza la tienda (contrato con Backend, 17/9/2026):
   · un corte va con piezas O con reserva, nunca los dos: la hoja tiene UNA
     columna de kilos por corte, y Lucas no sabria que parte pesar;
   · solo se ofrece para cortes sin piezas: el que tiene piezas se elige pieza
     por pieza, como siempre;
   · la entrega es el dia que llega o uno posterior;
   · desde 1 kg y de a medio kilo: una pieza envasada pesa de 1 a 2 kg y no se
     corta.

   En el carrito vive adentro de `piezaCart`, con la clave "R:<abbr>" y
   `reserva:true`. Asi el total, el 10% en efectivo, los cupones, el pixel y el
   ultimo pedido la cuentan sin tocarlos: es carne con precio estimado. Lo que
   cambia es como se DICE (reserva, aprox.) y lo que viaja al ERP (sin piezas,
   con reserva:true). */
var RES_MIN = 1, RES_PASO = 0.5;
function _resClave(abbr) { return 'R:' + abbr; }
function esReservaPid(pid) { return String(pid).indexOf('R:') === 0; }
function reservaEnCarrito(abbr) { return piezaCart[_resClave(abbr)] || null; }
function hayReservaEnCarrito() { return Object.keys(piezaCart).some(esReservaPid); }
function _corteDe(abbr) { return PRODUCTOS.filter(function (x) { return x.abbr === abbr; })[0]; }
/* LA MINIATURA DEL CARRITO (23/9/2026)

   Cada renglon mostraba el `emoji` del producto: una pizza 🍕 para las tres
   pizzas, un 🥩 para los cinco cortes. O sea que en el carrito los productos
   se veian todos iguales — y la foto de verdad la teniamos ahi al lado, es la
   misma que se ve en la card del catalogo.

   Mostrar la foto es lo que hace cualquier tienda, y ademas resuelve algo
   practico: al revisar el pedido antes de confirmarlo, el cliente reconoce lo
   que eligio de un vistazo en vez de leer tres nombres parecidos.

   El emoji queda de respaldo por si algun dia entra un producto sin foto. */
function _miniCarrito(o) {
  if (o && o.img) {
    return '<img class="cart-item-thumb" src="' + fotoUrl(o.img) + '" alt="" loading="lazy" ' +
           'width="46" height="46" onerror="this.classList.add(\'sin-foto\')">';
  }
  return '<span class="cart-item-emoji">' + ((o && o.emoji) || '') + '</span>';
}

/* "1,5 kg" y "2 kg": en una reserva los gramos no existen. */
function _kgCorto(kg) { return String(Math.round((Number(kg) || 0) * 1000) / 1000).replace('.', ',') + ' kg'; }

/* Del crudo del backend (o de la copia) a algo usable: fecha valida, kilos de a
   medio y solo cortes que la tienda vende por peso. Cualquier otra cosa es null
   y no se ofrece nada: mejor sin reserva que con una inventada. */
function _reservaLimpiar(r) {
  if (!r || typeof r !== 'object' || !/^\d{4}-\d{2}-\d{2}$/.test(String(r.llega || ''))) return null;
  var cortes = {}, hay = false;
  Object.keys(r.cortes || {}).forEach(function (abbr) {
    var kg = Math.floor((Number(r.cortes[abbr]) || 0) / RES_PASO) * RES_PASO;
    if (esPorPeso(_corteDe(abbr)) && kg >= RES_MIN) { cortes[abbr] = kg; hay = true; }
  });
  return hay ? { llega: String(r.llega), cortes: cortes } : null;
}

/* Desde que dia se puede entregar: el que dice el ERP, u hoy si la compra
   viene atrasada (el viernes paso y todavia no se cargaron las piezas). */
function reservaLlega() {
  if (!reservaInfo) return '';
  var hoy = new Date(Date.now() - 3 * 3600 * 1000).toISOString().slice(0, 10);
  return reservaInfo.llega > hoy ? reservaInfo.llega : hoy;
}
/* Cuantos kilos se pueden reservar de este corte: 0 si tiene piezas (esas se
   eligen una por una) o si no viene en la compra. */
function reservaMaxKg(p) {
  if (!esPorPeso(p) || !reservaInfo || !carneAgotada(p)) return 0;
  return reservaInfo.cortes[p.abbr] || 0;
}
/* La primera fecha que el calendario ofrece desde que llega la carne. Sale de
   la MISMA funcion que arma el calendario: no puede ofrecer un dia que no
   existe. null = no hay dia para entregarla, y entonces no se reserva. */
function _reservaPrimeraFecha() {
  var llega = reservaLlega();
  if (!llega || !currentZone) return null;
  var g = _getNextDeliveryDatesGrouped(currentZone);
  var todas = g.thisWeek.concat(g.nextWeek, g.later);
  for (var i = 0; i < todas.length; i++) if (todas[i].iso >= llega) return todas[i];
  return null;
}
function reservable(p) { return reservaMaxKg(p) >= RES_MIN && !!_reservaPrimeraFecha(); }
/* ¿La fecha elegida sirve? Sin fecha, o con "Cualquier dia", si: la del
   formulario se controla al mandar el pedido. */
function _fechaSirveReserva(iso) { return !iso || iso === 'any' || iso >= reservaLlega(); }
function _fechaElegidaParaReserva() { return selectedDateIsFlexible ? null : selectedDeliveryDate; }

/* Sumar o sacar medio kilo. Desde cero, el primer toque pone el minimo. */
function cambiarReserva(abbr, delta) {
  /* LA OCTAVA PUERTA (23/9/2026). El dia que la tienda paso a preguntar la zona
     en el primer "+ Agregar" se cerraron siete puertas al carrito; esta rama
     venia de antes y traia una octava que ese dia no existia. Sin la puerta,
     alguien reserva kilos sin haber dicho de donde es y el pedido se va a la
     hoja equivocada — o peor, a una zona que ni vende carne.

     Al retomar se chequea que el corte exista EN LA ZONA elegida: `_corteDe`
     mira PRODUCTOS, que en Clubes no es el catalogo, asi que sin este chequeo
     se podia reservar carne en una zona que no la vende. */
  if (_pedirZonaAntes(function () {
        if (!getActiveProducts().some(function (x) { return x.abbr === abbr; })) {
          _noEstaEnEstaZona('La carne'); return;
        }
        cambiarReserva(abbr, delta);
      }, 'reserva')) return;
  var p = _corteDe(abbr);
  if (!p) return;
  var it = reservaEnCarrito(abbr), max = reservaMaxKg(p);
  if (delta > 0 && _sinPrecios()) return;
  if (delta > 0 && !it) {
    if (max < RES_MIN) { toast('⚠️ Ya no quedan kilos de ' + p.nombre + ' para reservar', 3500); _repintarCarne(abbr); return; }
    if (!_fechaSirveReserva(_fechaElegidaParaReserva())) { reservarParaOtraFecha(abbr); return; }
  }
  var kg = it ? Math.round((it.kg + delta) / RES_PASO) * RES_PASO : (delta > 0 ? RES_MIN : 0);
  if (kg < RES_MIN) kg = 0;
  if (kg > max) {
    kg = max;
    if (max >= RES_MIN) toast('Es todo lo que queda para reservar de ' + p.nombre + ': ' + _kgCorto(max), 3500);
  }
  if (kg <= 0) {
    delete piezaCart[_resClave(abbr)];
    if (it) toast('Sacaste la reserva de ' + p.nombre);
  } else {
    piezaCart[_resClave(abbr)] = { abbr: abbr, id: p.id, kg: kg, precio: piezaPrecio(p, kg), nombre: p.nombre, reserva: true };
    if (!it) {
      toast('✓ Reservaste ' + _kgCorto(kg) + ' de ' + p.nombre + ' · te confirmamos el peso cuando llegue', 4000);
      _track('add_to_cart', { id: p.abbr, item_name: p.nombre + ' reserva ' + _kgCorto(kg),
                              price: piezaCart[_resClave(abbr)].precio, zone: currentZone });
      if (typeof gtag === 'function') gtag('event', 'reserva_carne', { id: p.abbr, kg: kg, llega: reservaInfo ? reservaInfo.llega : '', zone: currentZone });
    }
  }
  updateUI();
  updateFormVisibility();
  _repintarCarne(abbr);
}

/* La fecha elegida es antes de que llegue: se pregunta con la MISMA hoja que
   "Pedir para el vie 18", porque tambien mueve la entrega de todo el pedido. */
function reservarParaOtraFecha(abbr, yaPregunto) {
  var p = _corteDe(abbr), f = _reservaPrimeraFecha();
  if (!p || !f) { toast('⚠️ Ya no se puede reservar ' + (p ? p.nombre : 'ese corte'), 3000); return; }
  if (!yaPregunto) {
    _preguntarOtraFecha({ nombre: p.nombre, img: p.img, f: f, id: p.id,
                          seguir: function () { reservarParaOtraFecha(abbr, true); } });
    return;
  }
  var antes = selectedDeliveryDate;
  setDeliveryDate(f.iso, f.dayName, { sinScroll: true });
  cambiarReserva(abbr, RES_PASO);
  if (reservaEnCarrito(abbr)) {
    /* El aviso va DESPUES: el de "Reservaste" pisaria el cambio de fecha. */
    toast('✓ Reservaste ' + _kgCorto(RES_MIN) + ' de ' + p.nombre + ' · tu entrega ' +
          (f.isTomorrow ? 'ahora es mañana' : 'pasó al ' + _diaYFecha(f.iso)), 4500);
    if (typeof gtag === 'function') gtag('event', 'fecha_por_stock', { id: p.id, item_name: p.nombre, desde: antes, hasta: f.iso, zone: currentZone, reserva: 1 });
  }
}

/* Si la fecha pasa a un dia en que la carne todavia no llego, la reserva sale
   y se dice. Y los cortes se repintan: su boton depende de la fecha. */
function _reservasSegunFecha() {
  var sel = _fechaElegidaParaReserva(), fuera = 0;
  if (sel && !_fechaSirveReserva(sel)) {
    Object.keys(piezaCart).forEach(function (pid) { if (esReservaPid(pid)) { delete piezaCart[pid]; fuera++; } });
  }
  if (reservaInfo) Object.keys(reservaInfo.cortes).forEach(_repintarCarne);
  if (fuera) {
    updateUI();
    updateFormVisibility();
    toast('⚠️ La carne reservada llega ' + _paraCuando(reservaLlega()) + ': para ' + _paraCuando(sel) +
          ' no la podemos llevar, así que salió de tu carrito', 5000);
  }
}

/* Llego el inventario de ahora: una reserva que ya no entra se saca o se
   achica, y se dice. Pasa en tres casos — llego la carne (ahora hay piezas y
   se elige pieza por pieza), otros reservaron lo que quedaba, o el proveedor
   no trajo ese corte y Lucas lo saco de la compra. Con un pedido en camino no
   se toca, igual que las piezas. Devuelve los avisos. */
function _reservasConciliarCarrito() {
  if (_enviando) return [];
  var avisos = [];
  Object.keys(piezaCart).forEach(function (pid) {
    if (!esReservaPid(pid)) return;
    var it = piezaCart[pid], p = _corteDe(it.abbr), max = reservaMaxKg(p);
    if (!p || max < RES_MIN || !_reservaPrimeraFecha()) {
      delete piezaCart[pid];
      avisos.push(p && !carneAgotada(p)
        ? 'Llegó la carne: tu reserva de ' + it.nombre + ' salió del carrito y ahora podés elegir tu pieza'
        : 'Ya no se puede reservar ' + it.nombre + ' y salió de tu carrito');
    } else if (it.kg > max) {
      it.kg = max;
      it.precio = piezaPrecio(p, max);
      avisos.push('De ' + it.nombre + ' quedan ' + _kgCorto(max) + ' para reservar: ajustamos tu reserva');
    }
  });
  return avisos;
}

/* El cuerpo de la card de un corte que se reserva. */
function _reservaCuerpoHTML(p) {
  var it = reservaEnCarrito(p.abbr), max = reservaMaxKg(p);
  var h = '<div class="res-caja">' +
    '<div class="res-t">Llega ' + _paraCuando(reservaLlega()) + '</div>' +
    '<p class="res-s">Reservá los kilos que quieras. Cuando llegue te armamos las piezas que más se acerquen y te confirmamos el peso y el precio.</p>';
  if (it) {
    h += '<div class="res-pie">' +
        '<div class="card-qty-controls">' +
          '<button class="card-qty-btn remove" type="button" aria-label="Medio kilo menos" onclick="cambiarReserva(\'' + p.abbr + '\',-' + RES_PASO + ')">−</button>' +
          '<span class="card-qty-val res-kg">' + _kgCorto(it.kg) + '</span>' +
          '<button class="card-qty-btn" type="button" aria-label="Medio kilo más" onclick="cambiarReserva(\'' + p.abbr + '\',' + RES_PASO + ')"' + (it.kg >= max ? ' disabled' : '') + '>+</button>' +
        '</div>' +
        '<span class="res-aprox">aprox. <strong>' + ars(it.precio) + '</strong></span>' +
      '</div>' +
      (it.kg >= max ? '<p class="res-tope">Es todo lo que queda para reservar.</p>' : '');
  } else if (!_fechaSirveReserva(_fechaElegidaParaReserva())) {
    h += '<button class="add-btn add-btn-otra-fecha res-btn" type="button" onclick="reservarParaOtraFecha(\'' + p.abbr + '\')">' +
      'Reservar para ' + _fechaCorta(_reservaPrimeraFecha()) + '</button>';
  } else {
    h += '<button class="add-btn res-btn" type="button" onclick="cambiarReserva(\'' + p.abbr + '\',' + RES_PASO + ')">' +
      'Reservar ' + _kgCorto(RES_MIN) + ' · aprox. ' + ars(piezaPrecio(p, RES_MIN)) + '</button>';
  }
  return h + '</div>';
}

/* ¿Hay algo de carne para comprar? */
function hayPiezas() {
  return piezasEstado === 'ok' && Object.keys(piezasMap).length > 0;
}

/* ¿Sabemos que hay de carne? Sí si el backend contesto, con piezas ('ok') o
   sin ninguna ('vacio'). Decide si los cortes se dibujan. */
function _carneConocida() {
  return piezasEstado === 'ok' || piezasEstado === 'vacio';
}

/* Un corte sin ninguna pieza en el inventario. Mira el INVENTARIO y no las
   piezas libres: si el cliente tiene en su carrito la ultima, el corte no esta
   agotado para el — tiene que seguir a la vista con su pieza tildada. */
function carneAgotada(p) {
  return esPorPeso(p) && !(piezasMap[p.abbr] || []).length;
}

/* ¿SE MUESTRA UN CORTE QUE NO TIENE PIEZAS? (24/9/2026)

   Tadeo, unas horas antes de la ruleta: "queda feo que diga sin stock, yo los
   sacaria por el momento, y que solo aparezcan los productos de carne que ya
   tenemos las piezas confirmadas". Ese dia el proveedor no habia traido entrana, lomo
   ni picaña, asi que de cinco cortes habia dos: la seccion se leia como una
   carniceria vacia justo cuando entraba gente nueva por el evento.

   Es lo contrario de lo que el mismo pidio el 11/9 —"si bien ya no hay algunos
   gustos, estaria bueno que avisemos"—, y las dos veces tenia razon, porque el
   caso no era el mismo. UN corte agotado entre cuatro que estan es un aviso
   util: "hoy no hay entrana, vuelvo". TRES agotados de cinco no avisan nada,
   nada mas muestran lo que falta.

   Por eso la regla no es "no mostrar nunca" ni "mostrar siempre", sino ESTA:
   un corte sin piezas se esconde MIENTRAS HAYA OTRO CORTE CON PIEZAS. La
   vidriera se llena con lo que hay.

   Y si no hay NINGUNA pieza de ningun corte, se muestran todos con "Sin
   stock", que es el comportamiento del 11/9. No es una excepcion caprichosa:
   sin eso la categoria Carnes desapareceria entera del catalogo, de los chips
   y del buscador, y eso si se lee como "aca no venden carne" — que es
   exactamente lo que ese cambio vino a evitar.

   NO HACE FALTA ACORDARSE DE NADA. El dia que entren piezas de los tres que
   faltan, aparecen solos; el dia que se acabe todo, vuelven los cinco avisando.
   No hay interruptor que quede prendido de mas. */
function _corteSeMuestra(p) {
  if (!esPorPeso(p)) return true;
  /* MIENTRAS EL INVENTARIO VIAJA, EL CORTE SE DIBUJA IGUAL (28/9/2026).

     Tadeo abrio maleu.com.ar en incognito y la categoria Carnes no estaba:
     "deberian aparecer las 9 categorias al instante". Medido contra
     produccion, `piezas_full` tarda unos 5 s, y hasta que contesta la tienda
     no dibujaba NINGUN corte — asi que la vidriera arrancaba sin Carnes y
     cuando el inventario llegaba empujaba para abajo todo lo que el cliente
     estaba mirando.

     La copia de la ultima visita tapaba esto... para el que ya habia entrado.
     El cliente NUEVO —el unico que todavia no sabe que vendemos carne— nunca
     la tiene. O sea que el agujero le pegaba justo al que mas importa.

     La card ya sabia dibujar este estado ("Cargando las piezas de esta
     semana"), y su comentario decia que nadie se lo pedia nunca. Ahora si.

     NO ES LO MISMO QUE UN FALLO. `cargando` es "viene en camino"; `sin-datos`
     es "se cayo la consulta", y ahi el corte sigue sin dibujarse: dejar cinco
     cards diciendo "Cargando..." para siempre seria prometer una carne que
     nadie va a poder elegir. Lo dice el comentario de `_piezasFallo`. */
  if (piezasEstado === 'cargando') return true;
  if (!_carneConocida()) return false;          // fallo la consulta: no se dibuja
  if (!carneAgotada(p)) return true;            // tiene piezas: va
  /* UN CORTE QUE SE PUEDE RESERVAR NO ESTA AGOTADO: hay carne en camino y se
     vende hoy. Esconderlo apagaria la reserva entera cada vez que otro corte
     tenga piezas — o sea casi siempre, que es justo cuando sirve. Lo agarro
     `verificar-reserva.js` apenas se escribio la regla de arriba. */
  if (reservaMaxKg(p) > 0) return true;
  return !hayPiezas();                          // agotado de verdad: solo si no hay de NADA
}

function productsSubtotal() {
  return Object.entries(cart).reduce(function(s, e) { const p = PROD_MAP[e[0]]; return s + (p ? p.precio * e[1] : 0); }, 0);
}
function combosSubtotal() {
  return Object.values(comboCart).reduce((s, inst) => { const c = COMBO_MAP[inst.comboId]; return s + (c ? c.precio * inst.qty : 0); }, 0);
}
/* ¿Hay al menos un combo en el carrito? Si hay, se inhabilitan TODOS los
   descuentos del pedido (10% efectivo y cupones): el combo ya es precio
   cerrado promocional y no acumula con nada. */
function combosInCart() { return Object.keys(comboCart).length > 0; }

/* LA BASE DEL DESCUENTO AUTOMATICO (el 10% en efectivo).

   Hasta el 11/9/2026 habia otro: 10% por superar $100.000. Lo dio de baja
   Tadeo: "saquemos el 10% off superando los $100.000 porque con la carne ahora
   es muy facil". Con dos piezas de lomo ya se pasa el umbral, y el descuento
   se comia el margen de la carne entero (ver abajo). Los descuentos puntuales
   se arman a mano desde el AUTOPEDIDO del ERP.

   Productos sueltos + carne. Los combos NO: son precio cerrado promocional y
   no acumulan con nada.

   La carne SI, por decision de Tadeo del 10/9/2026: "el 10% en efectivo es
   para cualquier compra de Maleu. incluyendo carne". Se lo plantee al reves
   —con el 10% puesto, lo que deja la entrana y lo que deja el lomo casi
   desaparecen— y lo reafirmo: la decision es comercial y esta tomada.

   LOS NUMEROS NO VAN ACA, este repo es publico. Salen de la hoja Productos
   del ERP, que es de donde hay que sacarlos el dia que se revisen los
   margenes de la carne. Lo dice el comentario de SUG_CARNE_ORDEN y hasta el
   28/9/2026 este bloque lo contradecia con los porcentajes escritos.

   Existe como funcion y no repetida en cada lugar porque son SEIS los que la
   miran (el descuento, su etiqueta, el incentivo del carrito, el hint de
   pago y las dos barras de promo). Con seis copias, cambiar la regla una vez
   mas significaria acordarse de seis. */
function descontableSubtotal() { return productsSubtotal() + piezasSubtotal(); }

/* ── ZONAS ── */
const TAKEAWAY_HORARIO = "Takeaway · horario a coordinar";
const ZONAS = {
  /* 14/9/2026: Estancias del Río volvió a esta zona (desde el 10/8 estaba en
     "Otra zona de Pilar"). Tadeo: "son los 2 barrios a atacar, son muy
     parecidos y deberían ir juntos". Mismos días, envío gratis y el 10% en
     efectivo; el pedido va a la hoja Home con el barrio "Estancias del Río". */
  estancias: {
    nombre: "Estancias del Pilar y Estancias del Río",
    envio: 0,
    canal: "Home",
    /* 29/10/2026: martes y jueves, TAKEAWAY (el cliente lo pasa a buscar, sin envío y con el
       horario a coordinar). Sin hora escrita, `_cierreDelDiaMs` deja pedir el día entero, así que
       un jueves se puede pedir para ese mismo jueves. El texto viaja como `horario` y el ERP lo
       guarda en «Horario Cliente»: «Takeaway» es la marca de que no va en el reparto. */
    horarios: { "Lunes":"18 a 19 hs", "Martes":TAKEAWAY_HORARIO, "Miércoles":"19 a 21 hs", "Jueves":TAKEAWAY_HORARIO, "Viernes":"19 a 21 hs", "Sábado":"19 a 21 hs", "Domingo":"11 a 13 hs" },
    deliveryText: "Entregas: Lun · Mié · Vie · Sáb · Dom · Takeaway: Mar · Jue",
    schedule: "Lunes 18 a 19hs · Miércoles, Viernes y Sábado 19 a 21hs · Domingo 11 a 13hs · Martes y Jueves takeaway (lo pasás a buscar)",
    showStock: false
  },
  pilar: {
    nombre: "Pilar y Alrededores",
    envio: 5000,
    canal: "Pilar",
    // 06/07/26: se había sacado el miércoles (solo viernes). 14/9/2026: vuelve
    // el miércoles para lo que entrega Maleu ("Otra zona de Pilar"). Los
    // barrios con vendedor siguen solo el viernes: el vendedor reparte ese día,
    // y un pedido suyo es "a pedido" (entra en la orden del jueves), así que un
    // miércoles no habría con qué armarlo. Lo decide _pilarEntregaMaleu.
    /* El SABADO existe en la zona desde el 30/9/2026 y NO es para todos: lo
       entrega el vendedor que lo tenga declarado en su `dias`. Lo que decide
       quien lo ve es `_diasDeZonaRed()`, no esta lista — acá sólo tiene que
       estar para que el calendario sepa qué horario decir. */
    /* 22/10/2026: lo que entrega Maleu tiene franja fija, 18 a 21 hs. Se acabo
       el "a coordinar": desde el 19/10 no sale ningun WhatsApp con el que
       coordinar. El sabado y lo de los vendedores dicen "durante el día": lo
       resuelve _horarioDeZona(), no esta lista. */
    horarios: { "Miércoles":"18 a 21 hs", "Viernes":"18 a 21 hs", "Sábado":"durante el día" },
    deliveryText: "Entregas: miércoles y viernes de 18 a 21 hs · Para el viernes, pedidos hasta el jueves 12 hs",
    deliveryTextVendedor: "Entregas: viernes durante el día · Pedidos hasta el jueves 12 hs",
    showStock: false
  },
  clubes: {
    nombre: "Clubes Deportivos",
    envio: 0,
    canal: "Clubes",
    horarios: { "Viernes":"Horario a coordinar" },
    deliveryText: "Entrega los viernes en la puerta del club · Pedidos hasta el jueves 12 hs",
    showStock: false
  }
};

/* EL CANAL DEL CLIENTE ES EL MAIL (22/10/2026). Desde el 19/10 no sale ningun
   WhatsApp de confirmacion (se acabo el cupo de WATI), asi que la compra deja
   de mandar al cliente a WhatsApp: las dudas, el pedido que la web no llego a
   registrar y los cambios van a esta casilla. WhatsApp queda solo en
   contacto.html, como un canal mas. */
var MAIL_PEDIDOS = 'pedidos@maleu.com.ar';
function _mailto(asunto, cuerpo) {
  return 'mailto:' + MAIL_PEDIDOS + '?subject=' + encodeURIComponent(asunto || '') +
    (cuerpo ? '&body=' + encodeURIComponent(cuerpo) : '');
}
/* Una sola puerta para abrir el mail: las redes la reemplazan para ver que se
   abrio sin que el navegador salga a buscar un programa de correo. */
function _abrirMail(href) { window.location.href = href; }
function _pintarDudaMail(n) {
  var a = $id('send-done-wa');
  if (a) a.href = _mailto(n ? 'Pedido #' + n : 'Mi pedido');
}
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxmrG5YVSshcYezk8lXFx_uxb7NFGcb9EfTXc7dsIN4rZyj73CET4mk_aKPFPDY2wNi/exec";
/* EL STOCK Y LAS PIEZAS SALEN DE LA BASE (27/10/2026, migracion 170). Apps Script tardaba 4 a 13 s
   en cada una; la base contesta sin pasar por Apps Script. `tienda_stock` y `tienda_piezas` son lo UNICO que
   la base le abre a la tienda (sin login): devuelven lo mismo que `stock_full` y `piezas_full`
   menos lo que la tienda no usa, y nada de costo, proveedor ni pedidos. La clave es la publica
   (`sb_publishable_`): esta hecha para ir en el codigo del navegador.
   Si la base no contesta en 5 s, o contesta algo que no tiene forma, se pide a Apps Script como
   siempre: la tienda nunca se queda sin stock por la base. */
const SB_URL_TIENDA = "https://xhaxmyvhygxynwjqrarm.supabase.co";
const SB_KEY_TIENDA = "sb_publishable_IVIVgOV-t_ugcQz1zQNwsw_U-4yOMZG";
/* `args` (180-184): el cuerpo para la base ({p: {...}}) y `qs` lo mismo para Apps Script («&tel=…»).
   `soloSi` (185/186): la base vale solo si contesta eso (un cupón válido, un pedido encontrado); si no,
   puede estar atrasada (un cupón recién cargado, un pedido que la réplica todavía no subió) y se
   pregunta a Apps Script como siempre. El anti-caché va en `_` y no en `t`: en seguimiento `t` es el código. */
function _deLaBaseOApps(rpc, accion, args, qs, soloSi) {
  const apps = () => fetch(APPS_SCRIPT_URL + '?action=' + accion + (qs || '') + '&_=' + Date.now(), { cache: 'no-store' }).then(r => r.json());
  if (typeof AbortController !== 'function') return apps();
  const ctl = new AbortController(), reloj = setTimeout(() => ctl.abort(), 5000);
  return fetch(SB_URL_TIENDA + '/rest/v1/rpc/' + rpc, { method: 'POST', cache: 'no-store', signal: ctl.signal,
      headers: { apikey: SB_KEY_TIENDA, Authorization: 'Bearer ' + SB_KEY_TIENDA, 'Content-Type': 'application/json' }, body: JSON.stringify(args || {}) })
    .then(r => { if (!r.ok) throw new Error('la base contesto ' + r.status); return r.json(); })
    .then(d => { if (!d || typeof d !== 'object' || Array.isArray(d)) throw new Error('sin forma'); return d; })
    .then(d => { if (soloSi && !soloSi(d)) throw new Error('la base no lo tiene'); return d; })
    .catch(() => apps())
    .finally(() => clearTimeout(reloj));
}
// Meses del cumpleaños — definido arriba para que initCumpleBlock() (llamado en el init) lo tenga listo.
var CUMPLE_MESES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const STOCK_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTOq210U9LeSxvXbx_sdglHS0K9DZP8H_5pGXC-WwlMo8AE4UacIN0bpagQqAr79XeJNQ1Nm1eql271/pub?gid=792614962&single=true&output=csv';

/* ── AJUSTES ESPECIALES POR SEMANA ──
   Feriados que se BLOQUEAN del calendario (no hay entrega ese día).
   Entregas EXTRA agregadas puntualmente (días que normalmente no se
   entregan pero que esta semana sí). Después de la fecha pasada se
   ignoran solas.

   Semana del 28/04 al 03/05/2026:
   - Jue 30/04: entrega Home extra 19-21hs. Como Vie 01/05 es feriado
     (Día del Trabajador), la gente con casa de fin de semana llega el
     Jue y conviene tener delivery ese día. El Vie 01/05 SÍ se entrega
     normal — es feriado pero buen momento de ventas. */
const FERIADOS_BLOQUEADOS = {
  // Vacío — no hay días bloqueados esta semana
};
/* Fin de semana largo del 20 al 23/11/2026 (Tadeo, 20/11; historia de Instagram publicada). Estancias del Pilar y del
   Río: viernes 20 y sábado 21 de 19 a 21 (lo de siempre), DOMINGO 22 de 17 a 19 (en vez de 11 a 13) y LUNES 23, feriado,
   de 11 a 13. Por fecha: el martes 24 vuelve sola la regla semanal. El corte del día (`_cierreDelDiaMs`) también mira
   esta lista: si no, el domingo cerraba a las 13:30 aunque se entregue a las 17. */
const ENTREGAS_EXTRA = {
  estancias: [
    { iso: '2026-11-22', dayName: 'Domingo', timeRange: '17 a 19 hs' },
    { iso: '2026-11-23', dayName: 'Lunes', timeRange: '11 a 13 hs' },
    /* Feriado del lunes 7/12/2026 (Tadeo y Lucas, vía Organizador, 4/12 12:43): ese lunes de 11 a 13 en vez de 18 a 19.
       Solo esa fecha. El martes 8 (feriado) queda Takeaway como siempre. */
    { iso: '2026-12-07', dayName: 'Lunes', timeRange: '11 a 13 hs' }
  ],
  /* Los Alcanfores (Tadeo, 20/11 11:56: la historia es para los 3 barrios privados): las mismas franjas que Estancias, solo
     este fin de semana. Es de «Otra zona de Pilar», que entrega miércoles y viernes de 18 a 21: `barrios` hace que la
     entrada valga SOLO para ese barrio (Pilara, El Ocho y el resto no cambian). El martes 24 vuelve sola. */
  pilar: [
    { iso: '2026-11-20', dayName: 'Viernes', timeRange: '19 a 21 hs', barrios: ['Los Alcanfores'] },
    { iso: '2026-11-21', dayName: 'Sábado', timeRange: '19 a 21 hs', barrios: ['Los Alcanfores'] },
    { iso: '2026-11-22', dayName: 'Domingo', timeRange: '17 a 19 hs', barrios: ['Los Alcanfores'] },
    { iso: '2026-11-23', dayName: 'Lunes', timeRange: '11 a 13 hs', barrios: ['Los Alcanfores'] }
  ]
};
/* (20/11/2026) Las entregas extra de una zona; las que dicen `barrios`, solo si el cliente eligió uno de esos. */
function _barrioElegidoExtra() {
  var sel = (typeof $id === 'function') ? $id('f-pilar-barrio') : null;
  return (sel && sel.value) || selectedPilarBarrio || selectedPilarBarrioName || '';
}
function _extrasDe(zone) {
  return (ENTREGAS_EXTRA[zone] || []).filter(function (e) {
    if (!e.barrios) return true;
    return zone === currentZone && e.barrios.indexOf(_barrioElegidoExtra()) !== -1;
  });
}
function _esEntregaExtra(zone, iso) { return _extrasDe(zone).some(function (e) { return e.iso === iso; }); }
/* Stock estricto extendido: entregas Home dentro de esta ventana topan
   al stock real aunque la fecha esté a >24hs. Pensado para semanas con
   feriado donde no se puede reponer al proveedor. Después del timestamp
   se desactiva sola. */
const STOCK_ESTRICTO_HASTA_MS = {
  estancias: Date.UTC(2026, 4, 4, 3, 0, 0) // Lun 04/05 00:00 AR = 03:00 UTC
};

/* ── RESTRICCIONES TEMPORALES ──
   Pilar y Alrededores: del 29/04 hasta el Domingo 03/05/2026 inclusive.
   Durante esa ventana, los pedidos de Pilar deben (a) topar al stock
   real del depósito y (b) solo aceptar barrios cubiertos por vendedores
   Red activos (hoy: Marcos Bottcher en El Lucero / Los Tacos). Vuelve
   automáticamente a la normalidad el Lunes 04/05 (en realidad la zona
   se reabre el Mié 06/05 que es el próximo día de entrega Pilar).
   Vencido el timestamp, la restricción se desactiva sola sin tocar nada. */
const PILAR_RESTRICCION_HASTA_MS = Date.UTC(2026, 4, 4, 2, 59, 59); // Dom 03/05 23:59:59 AR = Lun 04/05 02:59:59 UTC
function isPilarRestricted() {
  if (currentZone !== 'pilar') return false;
  return Date.now() < PILAR_RESTRICCION_HASTA_MS;
}

/* Cutoff del Viernes de esta semana para Pilar.
   - Marcos (barrio Red): Jue 13:00 → Marcos necesita el pedido el Jue tarde
     para repartirlo en Garín el Vie.
   - Otro barrio: Jue 21:00 → Tadeo va el Vie a la mañana al proveedor a
     buscar y reparte el Vie a la noche.
   Si no se eligió barrio aún (caso modal de bienvenida), usamos el cutoff
   más permisivo (Otro = Jue 21:00) para no ocultar de más. El day-picker
   del checkout, una vez elegido el barrio, vuelve a evaluar.

   Devuelve true si HOY ya pasó el cutoff aplicable y el Vie de esta semana
   debe quedar oculto. */
function _isFridayCutoffPast() {
  // Desde 12/05/2026 ambos cutoffs (Red y no-Red) están alineados al cierre
  // de OC con proveedor: Jueves 12:00 hs AR. Después de ese momento, el Vie
  // de esta semana ya no es ofrecible.
  var nowAR = new Date(Date.now() - 3 * 3600 * 1000);
  var arDow = nowAR.getUTCDay(); // 0=Dom..6=Sáb
  var arHour = nowAR.getUTCHours();
  return (arDow === 4 && arHour >= 12) || arDow === 5 || arDow === 6;
}
/* Zonas cuyo reparto sale del recorrido del viernes y por lo tanto dependen
   del cierre de OC del jueves 12hs: Pilar y Clubes. Estancias no entra — tiene
   entregas cinco días por semana y se abastece distinto.
   14/08/26: Clubes se sumó acá. Antes no tenía cutoff de ningún tipo, así que
   un club podía pedir el viernes a la tarde para ese mismo viernes y había que
   sacar mercadería del depósito para cubrirlo. */
function _zonaDependeDelCutoffViernes(zone) {
  return zone === 'pilar' || zone === 'clubes';
}
/* ¿Esta fecha ISO es el viernes de ESTA semana y el cutoff ya pasó? Sirve para
   descartar una fecha ya elegida (guardada en localStorage) que dejó de ser
   ofrecible mientras el cliente no estaba mirando. */
function _fechaBloqueadaPorCutoff(zone, iso) {
  if (!iso || iso === 'any') return false;
  if (_esEntregaExtra(zone, iso)) return false;   /* (20/11/2026) la entrega extra no tiene el corte del jueves */
  if (!_zonaDependeDelCutoffViernes(zone)) return false;
  if (!_isFridayCutoffPast()) return false;
  var nowAR = new Date(Date.now() - 3 * 3600 * 1000);
  var today = new Date(Date.UTC(nowAR.getUTCFullYear(), nowAR.getUTCMonth(), nowAR.getUTCDate()));
  var diffToMonday = (today.getUTCDay() + 6) % 7;
  var viernes = new Date(today);
  viernes.setUTCDate(today.getUTCDate() - diffToMonday + 4);
  return iso === viernes.toISOString().slice(0, 10);
}

/* ── ESTADO ── */
let cart = {};
let comboCart = {}; // { [signature]: { comboId, qty, comp, picks } } — instancias configuradas
/* Las piezas de carne elegidas. Cada una es UNICA: no hay cantidad, esta o no
   esta. { "PZ-0012": {abbr, id, kg, precio, nombre} } */
let piezaCart = {};
/* El inventario que manda el backend: { "CCo": [{id, kg}, ...] }, ya ordenado. */
let piezasMap = {};
/* 'cargando' | 'ok' | 'sin-datos'. Se mira para no afirmar que algo no hay
   cuando en realidad todavia no lo sabemos — no saber no es lo mismo que no
   hay, y decirlo al reves es la forma mas facil de perder una venta. */
let piezasEstado = 'cargando';
/* Lo que se puede RESERVAR de la carne que esta en camino: { llega, cortes:
   {abbr: kg} } o null. Ver LA RESERVA DE CARNE POR KILO. Va antes de leer la
   copia porque la copia tambien la trae. */
let reservaInfo = null;
_piezasLeerCopia();

/* EL CARRITO SOBREVIVE A UNA RECARGA (29/9/2026)

   Hasta hoy los tres carritos vivian SOLO en memoria: el que recargaba la
   tienda con el pedido armado lo perdia entero y sin un aviso. Quedo anotado
   como pendiente ese mismo dia al darle URL propia al checkout, que es lo que
   lo volvio facil de encontrar — pero el agujero no lo abrio eso: una recarga,
   un "atras" de mas, o que el sistema cierre la pestaña de fondo para liberar
   memoria, que en un iPhone pasa todo el tiempo.

   Vive en el navegador y no en el ERP, por lo mismo que "Lo que pediste la
   ultima vez": la tienda es publica y no tiene login, y un endpoint que
   devuelva el carrito de un telefono seria una puerta a los datos de cualquiera
   (ver LAS CUENTAS DE CLIENTE, 28/9/2026).

   VENCE A LAS 12 HORAS, el mismo plazo que la copia de piezas y por el mismo
   motivo: adentro puede haber una pieza de carne que ya se vendio y cantidades
   armadas contra un freezer que cambio. Lo que aguanta mas que eso no es un
   carrito, es un recuerdo.

   Lo que NO guarda: la zona (la escribe `setZone`), la fecha (`_loadSavedDate`)
   ni los datos del cliente (`guardarDatosCliente`). Cada cosa la sigue
   guardando quien ya la guardaba — dos formas de guardar el mismo dato es como
   se despegan las cosas en este repo. */
var CARRITO_COPIA = 'maleu_carrito_v1';
var CARRITO_COPIA_MS = 12 * 3600 * 1000;
/* Lo leido al arrancar, aparte. `applyZone()` vacia los tres carritos y en el
   arranque corre ANTES de que se los pueda restaurar: leer a una variable
   primero es lo que evita que el arranque se pise su propia copia. */
var _cartCopia = null;

function _cartGuardar() {
  try {
    var vacio = !Object.keys(cart).length && !Object.keys(comboCart).length
             && !Object.keys(piezaCart).length;
    /* Con la zona provisoria no se guarda. El cliente todavia no dijo de donde
       es, y la puerta del primer "+ Agregar" (`_pedirZonaAntes`) hace que no
       pueda haber nada adentro; si hubiera, anotarlo seria guardar un carrito
       de una zona que nunca eligio — el mismo motivo por el que `maleu_zone`
       tampoco se escribe hasta que elige. */
    if (vacio || zonaProvisoria || !currentZone) {
      localStorage.removeItem(CARRITO_COPIA);
      return;
    }
    localStorage.setItem(CARRITO_COPIA, JSON.stringify({
      t: Date.now(), z: currentZone, c: cart, k: comboCart, p: piezaCart
    }));
  } catch (e) { /* sin lugar o bloqueado: el carrito sigue andando en memoria */ }
}
function _cartLeerCopia() {
  try {
    var c = JSON.parse(localStorage.getItem(CARRITO_COPIA) || 'null');
    if (c && typeof c === 'object') _cartCopia = c;
  } catch (e) { /* una copia rota se ignora: se arranca con el carrito vacio */ }
}

/* Se llama UNA vez, en el arranque, con la zona ya resuelta.

   Cada cosa vuelve solo si TODAVIA se puede pedir en esta zona: un producto que
   salio del catalogo, un combo dado de baja, o un corte de carne en un barrio
   con vendedor no pueden volver al carrito. Ese ultimo es el que cuesta plata:
   los pedidos de un barrio con vendedor van a la hoja `Red`, que no tiene
   columnas de kilos, asi que la carne se cobraria y no se guardaria en ningun
   lado (ver LA CARNE EN UN BARRIO CON VENDEDOR, 14/9/2026).

   Lo que NO se chequea aca es el stock, y no es un olvido: cuando esto corre
   `fetchStock` todavia no volvio — tarda unos segundos. El tope lo aplica el
   propio `fetchStock` cuando llega, que ya recorta el carrito y lo avisa. Es la
   misma division que con las piezas, que se dibujan de la copia y se concilian
   con `_piezasConciliarCarrito` cuando llega el inventario de ahora. */
function _cartRestaurar() {
  var c = _cartCopia; _cartCopia = null;
  if (!c || zonaProvisoria || !currentZone) return;
  /* Otra zona: no se restaura. Es la misma regla que `applyZone()`, que vacia
     el carrito al cambiar de zona porque el catalogo y los precios cambian. */
  if (c.z !== currentZone) return;
  if (!(Date.now() - Number(c.t) < CARRITO_COPIA_MS)) return;

  var hubo = 0, fuera = 0;
  var _sigueEnLaZona = function (id) {
    var p = PROD_MAP[id];
    return !!p && _enLaZona(id) && !_productoBloqueadoPorBarrio(p);
  };

  Object.keys(c.c || {}).forEach(function (id) {
    var q = Math.floor(Number(c.c[id]));
    if (!(q > 0)) return;
    if (!_sigueEnLaZona(id)) { fuera++; return; }
    cart[id] = q; hubo++;
  });

  Object.keys(c.k || {}).forEach(function (sig) {
    var inst = c.k[sig];
    var q = inst ? Math.floor(Number(inst.qty)) : 0;
    if (!inst || !(q > 0)) return;
    var vive = !!COMBO_MAP[inst.comboId] && getActiveCombos().some(function (x) {
      return String(x.id) === String(inst.comboId);
    });
    if (!vive) { fuera++; return; }
    comboCart[sig] = { comboId: inst.comboId, qty: q, comp: inst.comp, picks: inst.picks || [] };
    hubo++;
  });

  Object.keys(c.p || {}).forEach(function (pid) {
    var it = c.p[pid];
    if (!it || !it.abbr || !(Number(it.precio) > 0) || !(Number(it.kg) > 0)) return;
    var corte = _corteDe(it.abbr);
    if (!corte || !_sigueEnLaZona(corte.id)) { fuera++; return; }
    piezaCart[pid] = it; hubo++;
  });

  if (!hubo && !fuera) return;
  /* El repintado completo del carrito y de las cards. Es el mismo que corre en
     cualquier cambio de combo: escribir esas seis llamadas de nuevo aca serian
     dos formas de hacer lo mismo.

     NO PARECE HACER FALTA Y HACE FALTA. Sacandolo, el numerito del carrito y la
     barra de abajo siguen bien —los repinta `_formObs`, el IntersectionObserver
     del formulario, que se dispara solo al arrancar— asi que todo se ve
     correcto. Lo que queda mal son las CARDS: la del producto que esta en el
     carrito sigue diciendo "+ Agregar" con dos unidades adentro. Medido el
     29/9/2026 reinyectando el bug: con el badge como chequeo, pasaba en verde. */
  _afterComboChange();
  updateStockDisplay();
  if (fuera) {
    toast('⚠️ ' + (fuera === 1
      ? 'Un producto de tu pedido ya no está y salió del carrito'
      : fuera + ' productos de tu pedido ya no están y salieron del carrito'), 5000);
  }
}
_cartLeerCopia();
/* El observer que resalta el chip de la categoria que estas mirando. Vive
   afuera para poder desconectar el anterior en cada repintado. */
let _catObserver = null;
let currentZone = null; // 'estancias' | 'pilar' | 'clubes'
let stockMap = {};            // stock físico actual (lo que hay en el depósito)
let stockProyectadoMap = {};
/* (3/12/2026, 1021) LO QUE LLEGA, POR PRODUCTO, DE LOS PROVEEDORES B Y C. `tienda_llegadas` da, para cada producto de un
   proveedor B o C, la categoría y cuándo llega cada OC abierta: [[ms, cantidad libre], …]. Vacío = la regla de siempre. */
let llegadasMap = {};  // físico + Σ cantidad OC "Pedido" pendientes
let vendedoresRed = []; // {nombre, wa, barrios:[], partido, localidad}
let barrioToVendedor = {}; // { 'El Lucero': {nombre, wa, partido, localidad}, ... }
let _enviando = false;
let selectedDeliveryDate = null;     // ISO "YYYY-MM-DD"
let selectedDeliveryDayName = null;  // "Lunes" | "Miércoles" | etc.
let selectedDateIsFlexible = false;  // true cuando el cliente elige "Cualquier día"
let selectedPilarZona = null;        // zona canonical elegida en paso 2 (ej: 'Ayres y alrededores')
let selectedPilarZonaName = null;
let selectedPilarBarrio = null;      // sub-barrio elegido en paso 3 (ej: 'Ayres del Pilar', '__otro__')
let selectedPilarBarrioName = null;

/* Lista de barrios que se muestran en el paso 2 del modal de bienvenida
   cuando el cliente eligió Pilar y Alrededores. Los marcados isRed son
   los de vendedores Red (Marcos) y entran en flujo "a pedido". El resto
   se comporta como Home: tope al stock real si la fecha está cerca. */
// Rediseño 13/07/2026: 4 ZONAS grandes (antes 7 barrios sueltos + Otro).
// Cada zona = 1 vendedor Red (o Tadeo para "Otra zona"). Los sub-barrios se
// listan como texto informativo dentro de la card, pero el valor que va al
// backend es el nombre de la zona (que también está en Sheets Vendedores col
// "Barrios" para que el routing barrioToVendedor haga match). Escalable: si
// suma otro vendedor, se agrega una card.
const BARRIOS_PILAR_MODAL = [
  {
    val: 'Tortugas y alrededores',
    nombre: 'Tortugas y alrededores',
    isRed: true, badge: 'Marcos',
    subBarrios: 'Tortugas Country · El Lucero · Los Tacos · Villa Bertha · Azzurra',
    subBarriosList: ['Tortugas Country', 'El Lucero', 'Los Tacos', 'Villa Bertha', 'Azzurra']
  },
  {
    val: 'Ayres y alrededores',
    nombre: 'Ayres y alrededores',
    isRed: true, badge: 'Fini',
    subBarrios: 'Ayres del Pilar · La Lomada · Los Lagartos · Highland',
    subBarriosList: ['Ayres del Pilar', 'La Lomada', 'Los Lagartos', 'Highland']
  },
  {
    val: 'Manzanares',
    nombre: 'Manzanares',
    isRed: true, badge: 'Rufo',
    subBarrios: 'Manzanares · San Francisco · La Escondida · Manzanares Chico · Cerrillos · CUBA Fátima',
    /* "Manzanares" va en su propia lista porque es un barrio DE VERDAD y no solo
       el nombre que le pusimos a la zona: la gente dice "vivo en Manzanares".
       Con "Tortugas y alrededores" y "Ayres y alrededores" no pasa — nadie vive
       ahi—, y por eso esos dos no estan y este si. */
    subBarriosList: ['Manzanares', 'San Francisco', 'La Escondida', 'Manzanares Chico', 'Cerrillos', 'CUBA Fátima']
  },
  {
    /* TIGRE (30/9/2026). Los 34 barrios de Fede D'Andrea, que arrancó ese día.
       Los pasó él en su reunión y por eso se escriben tal cual los dijo.

       NO ES PILAR, y queda adentro de la zona `pilar` igual: el cliente ya no
       elige zona —desde el 28/9 escribe su barrio y la tienda la deduce—, así
       que el nombre interno de la zona no se le muestra. Lo que sí le llega es
       el ruteo, y ese es el mismo que el de los otros tres vendedores: hoja
       Red, viernes, envío $3.000, sin carne.

       `region` existe para que los textos que SÍ se leen no le digan "Pilar" a
       alguien de Nordelta. El día que Tigre necesite su propio envío, sus
       propios días o su propio canal, deja de alcanzar con esto y pasa a ser
       una zona de ZONAS — no forzarlo desde acá. */
    /* SANTA BARBARA, no "Tigre y alrededores" (30/9/2026). Tadeo, al verlo:
       "no sirve el 'y alrededores'. nosotros nos manejamos por barrio privado".
       Asi que la zona canonica es un barrio de verdad —donde esta Fede— y no
       una etiqueta nuestra. Tiene que ser IGUAL a la primera entrada de su col
       "Barrios" en la hoja Vendedores, que es de donde sale `zonaCanon`.

       Y esa primera entrada no es decorativa: el ERP la usa ademas como la
       direccion de retiro del vendedor en la Orden de Compra (`_dirVendedorRed`
       devuelve `barrios[0]`). Si alguien "ordena la lista alfabeticamente" en
       la planilla, la OC de Fede pasa a decir "Altamira" y alguien va a buscar
       mercaderia al lugar equivocado. Lo encontro Backend al sacar la zona.

       Santa Barbara esta ademas en `subBarriosList`, igual que Manzanares: es
       un barrio donde la gente vive de verdad, no solo el nombre de la zona. */
    val: 'Santa Bárbara',
    nombre: 'Santa Bárbara',
    region: 'Tigre',
    /* VIERNES Y SABADO, A COORDINAR (30/9/2026). Se lo prometimos a Fede en su
       reunion y era lo unico de esa charla que la tienda no podia cumplir: los
       dias salian de la ZONA y el sabado no existia en Pilar para nadie.
       Ahora cada zona de vendedor declara los suyos; sin `dias`, viernes. */
    dias: ['Viernes', 'Sábado'],
    isRed: true, badge: 'Fede',
    subBarrios: 'Santa Bárbara · Nordelta · Talar del Lago · Rincón de Milberg y 30 barrios más',
    subBarriosList: [
      'Altamira', 'Barbarita', 'Barrancas de San José', 'Barrancas de Santa María',
      'Barrancas del Lago', 'Cabos del Lago', 'Carpinchos', 'Castaños',
      'El Encuentro', 'El Golf', 'El Yacht', 'Islas del Golf',
      'La Alameda', 'La Comarca', 'La Damasia', 'La Isla',
      'Laguna del Sol', 'Las Glorietas', 'Los Alisos', 'Los Castores',
      'Los Lagos', 'Los Puentes', 'Los Sauces', 'Pacheco Golf',
      'Portezuelo', 'Rincón de Milberg', 'San Isidro Labrador', 'Santa Bárbara',
      'Santa Catalina', 'Santa María de Tigre', 'Talar de Pacheco',
      'Talar del Lago I', 'Talar del Lago II', 'Virazón'
    ]
  },
  {
    val: '__otro__',
    nombre: 'Otra zona de Pilar',
    isRed: false, isOther: true, badge: 'Maleu',
    // 10/08/26: Los Alcanfores y Estancias del Río se mudaron acá desde la zona
    // Estancias. 14/9/2026: Estancias del Río volvió a Estancias; Los
    // Alcanfores se queda. Esta zona la entrega Maleu: miércoles y viernes.
    subBarrios: 'Los Alcanfores · Pilara · El Ocho · Otros',
    subBarriosList: ['Los Alcanfores', 'Pilara', 'El Ocho']  // '__otro__' se agrega dinámico para el input libre
  }
];

/* Barrios que hasta el 10/08/2026 eran zona Estancias (canal Home) y pasaron
   a "Otra zona de Pilar". Cambian los días de entrega (ahora solo viernes),
   pero por decisión comercial NO pierden los dos beneficios que tenían como
   Home: envío gratis y 10% OFF en efectivo. Por eso getShipping() y
   cashDiscountActive() los tratan como excepción dentro de la zona Pilar.
   14/9/2026: Estancias del Río volvió a la zona Estancias, así que queda uno. */
const BARRIOS_EX_HOME = ['Los Alcanfores'];
function _pilarBarrioEsExHome() {
  if (currentZone !== 'pilar') return false;
  // Mismo criterio que _pilarBarrioIsRed(): el dropdown puede estar vacío si
  // renderPilarBarrios() todavía no corrió, así que caemos al estado JS.
  var sel = $id('f-pilar-barrio');
  var val = (sel && sel.value) || selectedPilarBarrio || '';
  return BARRIOS_EX_HOME.indexOf(val) !== -1;
}

/* Devuelve la ZONA canonical actualmente elegida (o null si no hay).
   Soporta que selectedPilarBarrio sea la zona (Ayres y alrededores) O un
   sub-barrio (Ayres del Pilar) — para el segundo caso resuelve la zona vía
   barrioToVendedor.zonaCanon (que se llena desde Sheets Vendedores). */
function _getPilarZonaActual() {
  var candidato = selectedPilarZona || selectedPilarBarrio;
  if (!candidato) return null;
  var i;
  for (i = 0; i < BARRIOS_PILAR_MODAL.length; i++) {
    if (BARRIOS_PILAR_MODAL[i].val === candidato) return BARRIOS_PILAR_MODAL[i];
  }
  // Retro-compat: si es un sub-barrio viejo, resolvemos vía barrioToVendedor.
  var v = barrioToVendedor[_dirNorm(candidato)];
  if (v && v.zonaCanon) {
    for (i = 0; i < BARRIOS_PILAR_MODAL.length; i++) {
      if (BARRIOS_PILAR_MODAL[i].val === v.zonaCanon) return BARRIOS_PILAR_MODAL[i];
    }
  }
  return null;
}

/* EL VENDEDOR DE UN BARRIO, con el mismo respaldo que `_pilarBarrioIsRed()`.

   Mirar solo `barrioToVendedor[barrio]` alcanzaba mientras cada barrio elegible
   estuviera en la col "Barrios" de la hoja Vendedores. Dejo de alcanzar el
   30/9/2026, al agregar "Tortugas Country" al codigo: ese barrio no esta en la
   planilla, asi que `_pilarBarrioIsRed()` decia "lo atiende un vendedor" por la
   zona canonica y el pedido se iba igual a la hoja Pilar. **La pantalla decia una
   cosa y la planilla guardaba otra**, que es la peor forma de perder una venta:
   nadie se entera.

   Las dos preguntas —"¿lo atiende un vendedor?" y "¿cual?"— tienen que estar de
   acuerdo, asi que ahora comparten el respaldo: la ZONA elegida
   (`selectedPilarZona`), que la escribe el buscador y no depende de ninguna
   respuesta del servidor.

   NO REEMPLAZA a tener el barrio en la planilla: el barrio exacto es lo que se
   guarda en la fila, y con el respaldo se guarda el nombre de la zona. Es una
   red, no la forma correcta de cargar un vendedor. */
function _vendedorDeBarrio(barrio) {
  if (!barrio) return null;
  var directo = barrioToVendedor[_dirNorm(barrio)];
  if (directo) return directo;
  /* Respaldo: la zona canonica. Se busca un barrio de la planilla que tenga esa
     zona, y se devuelve su vendedor con el barrio que el cliente eligio. */
  var zona = _getPilarZonaActual();
  if (!zona || !zona.isRed) return null;
  var claves = Object.keys(barrioToVendedor || {});
  for (var i = 0; i < claves.length; i++) {
    var v = barrioToVendedor[claves[i]];
    if (v && v.zonaCanon && _dirNorm(v.zonaCanon) === _dirNorm(zona.val)) {
      return { nombre: v.nombre, wa: v.wa, alias: v.alias || '', partido: v.partido,
               localidad: v.localidad, barrio: barrio, zonaCanon: v.zonaCanon };
    }
  }
  return null;
}

/* ¿Este pedido de Pilar lo entrega MALEU, y no un vendedor? (14/9/2026)
   Decide dos cosas que van juntas: el miércoles (los vendedores reparten solo
   el viernes) y la carne (sus pedidos van a la hoja Red, que no tiene columnas
   para ella).

   Mira la ZONA elegida en el modal y no solo el barrio: `_pilarBarrioIsRed`
   reconoce un barrio de vendedor recién cuando llega la lista de vendedores de
   la planilla, y mientras tanto diria "no es de vendedor" y ofreceria carne y
   miércoles a un cliente de Fini. Sin zona elegida, no: ante la duda, lo que
   no se le puede prometer a nadie. */
function _pilarEntregaMaleu() {
  if (currentZone !== 'pilar') return false;
  /* Al cliente que trajimos nosotros lo entregamos nosotros, viva donde viva
     (24/9/2026). Hasta hoy el unico caso era "Otra zona de Pilar", y por eso
     esta funcion exigia `isOther`: con esa condicion sola, el de Manzanares que
     entra por la ruleta salia de la hoja Red —bien— pero se quedaba con los
     viernes del vendedor y sin carne, que es media promesa. */
  if (_esNuestro()) return true;
  var z = _getPilarZonaActual();
  if (!z || !z.isOther) return false;
  return !_pilarBarrioIsRed();
}

/* Hook para ocultar una zona/barrio temporalmente (feriados, arranque de un
   vendedor nuevo, etc.). Actualmente no hay ninguno oculto (Fini arrancó
   13/07/26 con Ayres y alrededores). Para volver a usar, retornar true
   cuando corresponda. */
/* UNA ZONA DE VENDEDOR NO SE OFRECE SI NINGUN VENDEDOR LA CUBRE (30/9/2026).

   El agujero, medido el mismo dia que se cargo Tigre: una zona marcada `isRed`
   en el codigo hace que `_pilarBarrioIsRed()` diga "lo atiende un vendedor"
   —viernes, sin carne, envio $3.000— pero `vendedorMatch` sale de la hoja
   `Vendedores`, y si el vendedor todavia no esta cargado ahi queda en null. Con
   null, `enviarPedido` cae en `canal: z.canal` = **Pilar**. O sea: la pantalla
   promete un vendedor y el pedido se va a la hoja de Maleu, que tendria que
   entregar en Nordelta.

   Es el mismo modo de falla que el de "Tortugas Country" esa misma mañana
   —barrio en el codigo y no en la planilla— pero una zona entera en vez de un
   barrio. Por eso la regla es general y no un parche para Tigre: la zona
   aparece sola el dia que su vendedor existe, y desaparece sola si lo dan de
   baja.

   SI TODAVIA NO SABEMOS NADA (`barrioToVendedor` vacio, los primeros segundos
   de una primera visita) no se esconde ninguna: esconder las cuatro por no
   haber recibido la respuesta seria romper lo que hoy anda. Esa ventana la
   cubre la copia de la ultima visita (`maleu_vendedores`). */
/* LOS DIAS DE UNA ZONA DE VENDEDOR (30/9/2026).

   Hasta este dia los dias salian de la ZONA y el filtro era literal: "barrio
   con vendedor = solo Viernes". A Fede se le prometieron viernes Y sabado en su
   reunion, y eso no se podia cumplir sin que el sabado apareciera tambien en
   "Otra zona de Pilar", donde Maleu no reparte los sabados.

   Ahora cada zona declara los suyos. Sin `dias`, viernes — que es lo que hacen
   los otros tres y lo que hacia el codigo antes, asi que agregar este campo no
   le cambio el dia a nadie. */
function _diasDeZonaRed(zona) {
  return (zona && zona.dias) || ['Viernes'];
}

/* Los dias de la zona que el cliente tiene elegida ahora, para los textos y
   para el calendario. Sin zona, viernes. */
function _diasDelVendedorActual() {
  return _diasDeZonaRed(_getPilarZonaActual());
}

/* "los viernes" · "los viernes y sabados". Se arma en un solo lugar porque lo
   dicen el buscador de barrios, el hero y el cartel de entrega, y ya paso una
   vez que tres carteles dijeran cosas distintas del mismo hecho. */
function _diasEnPalabras(dias) {
  /* Los dias terminados en `s` ya son plurales: "los viernes", no "vierness".
     "sabado" y "domingo" si lo llevan. */
  var d = (dias || []).map(function (x) {
    var s = String(x).toLowerCase();
    return s.charAt(s.length - 1) === 's' ? s : s + 's';
  });
  if (!d.length) return 'los viernes';
  if (d.length === 1) return 'los ' + d[0];
  return 'los ' + d.slice(0, -1).join(', ') + ' y ' + d[d.length - 1];
}

function _barrioOculto(val) {
  var b = BARRIOS_PILAR_MODAL.filter(function (x) { return x.val === val; })[0];
  if (!b || !b.isRed) return false;
  /* SOLO LAS ZONAS DONDE MALEU NO LLEGA. Una zona de Pilar sin vendedor no se
     esconde: ahi Maleu entrega igual —miercoles y viernes, es su propia zona—
     asi que esconderla seria perder la venta en vez de protegerla. Es el caso
     concreto de Fini, que se va a fines de enero: Ayres tiene que seguir
     comprando aunque su fila no este.

     Con `region` es al reves: si nadie la atiende, no hay quien entregue. */
  if (!b.region) return false;
  var claves = Object.keys(barrioToVendedor || {});
  if (!claves.length) return false;
  var subs = b.subBarriosList || [];
  var cubierta = claves.some(function (k) {
    var v = barrioToVendedor[k];
    if (!v) return false;
    if (v.zonaCanon && _dirNorm(v.zonaCanon) === _dirNorm(b.val)) return true;
    return subs.some(function (s) { return _dirNorm(s) === _dirNorm(v.barrio); });
  });
  return !cubierta;
}

/* ── LOS VENDEDORES DE LA ULTIMA VISITA (29/9/2026) ──────────────────────────

   LA CUARTA DEFENSA de `_pilarBarrioIsRed()`, y la que cubre a un vendedor que
   todavia no esta escrito en `BARRIOS_PILAR_MODAL`.

   Las tres de esa funcion se quedan cortas para un vendedor NUEVO que entra solo
   por la hoja `Vendedores`: las dos primeras miran el barrio en
   `barrioToVendedor`, que llega recien con `action=vendedores` (unos segundos),
   y la tercera mira su ZONA canonica contra la lista del codigo — donde un
   vendedor nuevo no esta. En esa ventana, el cliente que VUELVE (con su barrio
   ya guardado en `localStorage`) pasa por "no es de vendedor": se le ofrece
   carne y miercoles, y si manda el pedido ahi, se va a la hoja Pilar en vez de a
   la Red. Es la venta del vendedor, cobrada por nosotros — el mismo agujero que
   se cerro el 28/9 para los tres de hoy, reabierto para el cuarto.

   `maleu_vendedores` ya se guardaba en cada visita y ya se usaba de respaldo
   cuando el fetch falla. Lo unico que faltaba era leerla AL ARRANCAR, que es
   donde esta la ventana.

   VENCE A LOS 7 DIAS, y el plazo es holgado a proposito: la copia se reescribe
   en cada visita, asi que solo alcanza a alguien que no entro en una semana — y
   a ese, igual, la respuesta de ahora lo corrige a los segundos. El error que
   este plazo podria causar (decir que un barrio es de un vendedor que se fue) es
   mucho menos grave que el que evita. */
var VENDEDORES_COPIA = 'maleu_vendedores';
var VENDEDORES_COPIA_MS = 7 * 24 * 3600 * 1000;

/* UN BARRIO PUEDE TENER VARIOS REPRESENTANTES (3/11/2026). Tadeo: Lourdes y Marcos en Tortugas, «es competencia».
   La tienda tiene que mostrar lo mismo que decide el backend al entrar el pedido (`_pdZonaPrio_` + `_pdReparteBarrio_`
   de Code.js): de los representantes que cubren el barrio, el de menor «Prioridad» (la lista ya llega ordenada; vacia =
   despues, y entre iguales el orden de la hoja). Cubrir = la misma comparacion del backend: sin mayusculas, tildes,
   puntos ni letras dobles («Azurra.» = «Azzurra»), sin «y alrededores», y uno contiene al otro. Antes el ultimo de la
   lista pisaba al primero y el cartel decia Marcos aunque el pedido fuera a Lourdes. */
function _barrioLoose(t) {
  return _dirNorm(String(t || '').replace(/\s+y alrededores\s*$/i, ''))
    .replace(/^barrio (cerrado |privado )?/, '')
    .replace(/[^a-z0-9 ]+/g, ' ').replace(/([a-z])\1+/g, '$1').replace(/\s+/g, ' ').trim();
}
function _repCubre(v, barrio) {
  var bp = _barrioLoose(barrio);
  if (!bp) return false;
  var l = v.barrios || [];
  for (var i = 0; i < l.length; i++) {
    var b = _barrioLoose(l[i]);
    if (b.length < 4) continue;
    if (bp === b || bp.indexOf(b) >= 0 || (bp.length >= 4 && b.indexOf(bp) >= 0)) return true;
  }
  return false;
}
function _repsPorPrioridad(lista) {
  return (lista || []).map(function (v, i) { return { v: v, i: i }; }).sort(function (a, b) {
    var pa = (a.v.prioridad != null && a.v.prioridad !== '') ? Number(a.v.prioridad) : 1e9;
    var pb = (b.v.prioridad != null && b.v.prioridad !== '') ? Number(b.v.prioridad) : 1e9;
    return (pa - pb) || (a.i - b.i);
  }).map(function (x) { return x.v; });
}
/* El representante que se muestra (y al que va el pedido) para un barrio, o null. */
function _repDeBarrio(barrio) {
  for (var i = 0; i < vendedoresRed.length; i++) if (_repCubre(vendedoresRed[i], barrio)) return vendedoresRed[i];
  return null;
}
function _vendedoresPoner(lista) {
  vendedoresRed = _repsPorPrioridad(lista);
  barrioToVendedor = {};
  /* Primero las zonas: cada representante cae en la zona de su primer barrio, o en una nueva. */
  _zonasDeLosDatos();
  vendedoresRed.forEach(function (v) {
    /* Convencion de la col "Barrios" de la hoja Vendedores: el PRIMER item es
       la ZONA canonica ("Tortugas y alrededores"). Los demas son sub-barrios,
       que tambien matchean por retro-compatibilidad. Si esa zona ya existe con
       otro nombre (Lourdes: «Tortugas»), la canonica es la de la tarjeta. */
    var zonaCanon = v._zona || (v.barrios || [])[0] || '';
    (v.barrios || []).forEach(function (b) {
      var k = _dirNorm(b);
      if (barrioToVendedor[k]) return;
      var d = _repDeBarrio(b) || v;
      barrioToVendedor[k] = {
        nombre: d.nombre, wa: d.wa, alias: d.alias || '', partido: d.partido,
        localidad: d.localidad, barrio: b, zonaCanon: d._zona || zonaCanon
      };
    });
  });
  _zonasChapita();
}
/* (25/11/2026) LA CHAPITA DE CADA ZONA SALE DE QUIÉN LA ATIENDE HOY. Fini dejó de ser representante y la tarjeta «Ayres y
   alrededores» seguía diciendo «Fini»: la chapita escrita a mano se pisaba solo cuando la zona tenía dos representantes.
   Ahora: si la zona tiene DUEÑO en los datos (un representante activo cuyo primer barrio es esa zona), queda la chapita
   que ya le puso `_zonasDeLosDatos` (la escrita, con su apodo: «Rufo»; o la del primero por prioridad si son varios).
   Si no tiene dueño, la del primero por prioridad que atiende alguno de sus barrios («Ayres y alrededores» → Lourdes);
   y si nadie, «Maleu» (la zona la entrega Maleu). */
function _zonasChapita() {
  BARRIOS_PILAR_MODAL.forEach(function (z) {
    if (z.isOther) return;
    var dueno = (vendedoresRed || []).some(function (v) { return _zonaDeBarrio(String((v.barrios || [])[0] || '')) === z; });
    if (dueno) return;
    var claves = [z.val].concat(z.subBarriosList || []).map(_barrioLoose);
    var r = (vendedoresRed || []).filter(function (v) {
      return (v.barrios || []).some(function (b) { return claves.indexOf(_barrioLoose(b)) >= 0; });
    })[0];
    z.badge = r ? (String(r.nombre || '').trim().split(/\s+/)[0] || 'Maleu') : 'Maleu';
  });
}
/* LAS ZONAS SALEN DE LOS DATOS (2/11/2026, Tadeo: una sola tienda y Maleu reparte por zona). Cada representante
   activo de la hoja Vendedores es una zona: la col «Barrios» empieza con el nombre de la zona y sigue con sus barrios
   (es la misma convencion que el ruteo). Las que ya estan escritas abajo en `BARRIOS_PILAR_MODAL` conservan lo que
   tienen de mas (los dias, la region); un representante nuevo aparece solo, con viernes como dia. Se agregan antes
   de la «Otra zona de Pilar», que queda ultima. Los barrios se editan desde el ERP, Ajustes > Representantes.
   (3/11/2026) UNA ZONA POR BARRIO, NO POR REPRESENTANTE: si el primer barrio de un representante ya es una zona o un
   barrio de una zona (Lourdes: «Tortugas» → «Tortugas y alrededores»), se suma a ESA tarjeta con los barrios que le
   falten, sin repetidos. La tarjeta lleva el nombre del primero por prioridad que la cubre. */
function _zonaDeBarrio(zc) {
  var k = _barrioLoose(zc);
  if (!k) return null;
  for (var i = 0; i < BARRIOS_PILAR_MODAL.length; i++) {
    var z = BARRIOS_PILAR_MODAL[i];
    if (z.isOther) continue;
    if (_barrioLoose(z.val) === k) return z;
    if ((z.subBarriosList || []).some(function (s) { return _barrioLoose(s) === k; })) return z;
  }
  return null;
}
function _zonasDeLosDatos() {
  var conDueno = {};
  (vendedoresRed || []).forEach(function (v) {
    var zc = String((v.barrios || [])[0] || '').trim();
    if (!zc) return;
    var subs = (v.barrios || []).slice(1).map(function (x) { return String(x).trim(); }).filter(Boolean);
    var z = _zonaDeBarrio(zc);
    if (z) {
      v._zona = z.val;
      (conDueno[z.val] = conDueno[z.val] || []).push(v);
      var lista = (z.subBarriosList || []).slice(), suma = 0;
      [zc].concat(subs).forEach(function (b) {
        if (_barrioLoose(b) === _barrioLoose(z.val)) return;
        if (lista.some(function (s) { return _barrioLoose(s) === _barrioLoose(b); })) return;
        lista.push(b); suma++;
      });
      if (suma) {
        z.subBarriosList = lista;
        z.subBarrios = lista.slice(0, 6).join(' · ') + (lista.length > 6 ? ' · …' : '');
      }
      return;
    }
    v._zona = zc;
    conDueno[zc] = [v];
    var nz = { val: zc, nombre: zc, isRed: true, deLosDatos: true,
              badge: String(v.nombre || '').trim().split(/\s+/)[0],
              subBarrios: subs.slice(0, 6).join(' · ') + (subs.length > 6 ? ' · …' : ''),
              subBarriosList: subs.length ? subs : [zc] };
    if (v.partido && String(v.partido).trim() !== 'Pilar') nz.region = String(v.partido).trim();
    var i = -1;
    for (var k = 0; k < BARRIOS_PILAR_MODAL.length; k++) if (BARRIOS_PILAR_MODAL[k].isOther) { i = k; break; }
    if (i < 0) BARRIOS_PILAR_MODAL.push(nz); else BARRIOS_PILAR_MODAL.splice(i, 0, nz);
  });
  /* En una zona compartida la chapita nombra al primero por prioridad (el que recibe al cliente que no es de nadie);
     en las de un solo representante queda la que estaba escrita («Rufo», no «Rufino»). */
  BARRIOS_PILAR_MODAL.forEach(function (z) {
    var rs = conDueno[z.val];
    if (rs && rs.length > 1) z.badge = String(rs[0].nombre || '').trim().split(/\s+/)[0] || z.badge;
  });
}
function _vendedoresGuardarCopia(lista) {
  try {
    if (lista && lista.length) {
      localStorage.setItem(VENDEDORES_COPIA, JSON.stringify({ ts: Date.now(), vendedores: lista }));
    }
  } catch (e) { /* sin lugar o bloqueado: se pide igual */ }
}
function _vendedoresLeerCopia() {
  try {
    var c = JSON.parse(localStorage.getItem(VENDEDORES_COPIA) || 'null');
    if (!c || !Array.isArray(c.vendedores) || !c.vendedores.length) return false;
    if (!(Date.now() - Number(c.ts) < VENDEDORES_COPIA_MS)) return false;
    _vendedoresPoner(c.vendedores);
    return true;
  } catch (e) { return false; }
}
_vendedoresLeerCopia();

/* Tope estricto de stock — depende de la fecha de entrega elegida.
   Solo aplica en zona Estancias (Pilar y Clubes nunca tienen tope).

   Regla: si la fecha elegida está a <24hs del horario más temprano de
   entrega de ese día, no hay tiempo de reponer vía OC al proveedor.
   Por lo tanto, el cliente solo puede pedir lo que hay en el freezer.

   Si la fecha es a más de 24hs → modo abierto con info (puede pedir
   cualquier cantidad porque hay margen de reposición).

   Si elige "Cualquier día" o no eligió fecha → modo abierto con info
   también (asumimos que es flexible). */
/* Devuelve el modo de stock a aplicar según zona, barrio y fecha de
   entrega elegida. Tres valores:
     - 'ilimitado': sin tope, cliente pide lo que quiera.
     - 'proyectado': tope = físico + lo que viene en camino (OC "Pedido").
     - 'real': tope = stock físico actual.
   Regla operativa: Tadeo cierra OC con proveedor Jue 12hs AR. Lo que el
   cliente pida para entregas posteriores al próximo Vie depende de si
   alcanzó esa OC (antes Jue 12hs → ilimitado) o ya no (después → proyectado).

   Sin argumento mira la fecha elegida. Con una fecha ISO contesta "¿cómo sería
   si eligiera ESTA?" — lo usa el botón "Pedir para el vie 18" de una card sin
   stock (13/9/2026). Es la misma función y no una copia a propósito: el ERP la
   saca de este archivo (`probar-stock-modo.js`) y la compara con la de la tab
   «+». Llamada sin argumento se comporta exactamente igual que antes. */
function getStockMode(isoFecha) {
  var conFecha = isoFecha !== undefined;
  var fecha = conFecha ? isoFecha : selectedDeliveryDate;
  // Clubes y Pilar Red siempre ilimitado (el calendario los bloquea por
  // cutoff si la fecha no aplica; el stock en sí no tiene tope).
  if (currentZone === 'clubes') return 'ilimitado';
  if (currentZone === 'pilar' && _pilarBarrioIsRed()) return 'ilimitado';
  // Restricción Pilar temporal (29/4 - 3/5/2026, ya vencida). Compat.
  if (isPilarRestricted()) {
    if (!conFecha && selectedDateIsFlexible) return 'real';
    if (!fecha) return 'real';
    var pms = _deliveryStartMs(fecha);
    if (pms && pms < PILAR_RESTRICCION_HASTA_MS) return 'real';
    return 'ilimitado';
  }
  if (currentZone !== 'estancias' && currentZone !== 'pilar') return 'ilimitado';
  if (!conFecha && selectedDateIsFlexible && !selectedDeliveryDate) return 'ilimitado';
  if (!fecha) return 'ilimitado';
  var deliveryDay = _isoToUTCMidnightMs(fecha);
  if (deliveryDay == null) return 'ilimitado';
  var todayDay = _todayARMidnightMs();
  if (deliveryDay < todayDay) return 'real';
  var todayDow = new Date(todayDay).getUTCDay();
  var daysToFriday = (5 - todayDow + 7) % 7;
  var proximoVie = todayDay + daysToFriday * 86400000;
  var siguienteVie = proximoVie + 7 * 86400000;
  if (deliveryDay < proximoVie) return 'real';
  if (deliveryDay >= siguienteVie) return 'ilimitado';
  // Entrega entre próximo_vie y siguiente_vie: depende del cutoff_OC.
  // cutoff_OC = Jue anterior 12hs AR = Jue 00:00 UTC + 15hs.
  var cutoffOC = proximoVie - 86400000 + 15 * 3600 * 1000;
  return Date.now() < cutoffOC ? 'ilimitado' : 'proyectado';
}
function _todayARMidnightMs() {
  var nowAR = new Date(Date.now() - 3 * 3600 * 1000);
  return Date.UTC(nowAR.getUTCFullYear(), nowAR.getUTCMonth(), nowAR.getUTCDate());
}
function _isoToUTCMidnightMs(iso) {
  if (!iso) return null;
  var p = iso.split('-'); if (p.length !== 3) return null;
  return Date.UTC(+p[0], +p[1] - 1, +p[2]);
}
function isStockLimited() {
  var m = getStockMode();
  return m === 'real' || m === 'proyectado';
}
/* True si la fecha de entrega ISO cae ANTES del próximo Viernes
   (incluyendo hoy si aún no es Vie). Regla operativa: tope al stock real
   para entregas anteriores al próximo Vie; modo abierto desde el Vie en
   adelante. Cumple los casos de Home y Pilar no-Red:
     Hoy Mar 12 → Mié 13 = stock (antes del Vie 15), Vie 15 = ilimitado.
     Hoy Dom 9  → Lun 10 = stock (antes del Vie 14), Mié 12 = stock,
                  Vie 14 = ilimitado.
   Si hoy es Vie, el "próximo Vie" es hoy mismo → todas las entregas
   futuras (incl. la de hoy) caen como ilimitado.
   Si hoy es Sáb, el "próximo Vie" es +6 días → entregas Dom/Lun/Mar/Mié/Jue
   intermedios quedan como stock. */
function _isDeliveryBeforeNextFriday(iso) {
  if (!iso) return false;
  var parts = iso.split('-'); if (parts.length !== 3) return false;
  var nowAR = new Date(Date.now() - 3 * 3600 * 1000);
  var today = new Date(Date.UTC(nowAR.getUTCFullYear(), nowAR.getUTCMonth(), nowAR.getUTCDate()));
  var d = Date.UTC(+parts[0], +parts[1] - 1, +parts[2]);
  if (d < today.getTime()) return false;
  var todayDow = today.getUTCDay(); // 0=Dom..6=Sáb
  // Distancia al próximo Vie (5 = Vie). Si hoy es Vie, daysToFriday=0.
  var daysToFriday = (5 - todayDow + 7) % 7;
  var fridayMs = today.getTime() + daysToFriday * 86400000;
  return d < fridayMs;
}
/* Devuelve true si el barrio elegido en Pilar pertenece a un vendedor Red
   (hoy Marcos: El Lucero / Los Tacos / Villa Bertha). Si todavía no eligió
   barrio, devuelve false (no-Red por default → más estricto). */
/* ═══════════════════════════════════════════════════════════════════
   EL CLIENTE QUE TRAJIMOS NOSOTROS (24/9/2026)

   Tadeo, despues de la mesa de Grupo Matriz y con la ruleta de Los Robles al
   dia siguiente: "si una persona de Manzanares [el barrio de Rufo] entra por
   la ruleta, le va a dirigir el pedido a Rufino, y eso esta mal, porque Rufino
   no hizo nada para conseguir este cliente. A los 3 vendedores les pagamos lo
   que les pagamos porque ellos se mueven para conseguir clientes".

   Hasta hoy la tienda ruteaba por GEOGRAFIA: barrio con vendedor -> hoja Red,
   y el vendedor cobra su 17% mas los $3.000 del envio. Da igual quien haya
   conseguido al cliente. Ahora la tienda rutea por QUIEN LO TRAJO, que es lo
   que se esta pagando.

   Un cliente es "nuestro" cuando llego por un canal de Maleu:
     · giro la ruleta y tiene su cupon `RUL-…`  (el caso de Los Robles);
     · o entro por un link nuestro con `?r=lucas|tadeo|joaco` — el mismo
       parametro que ya usan los QR de la ruleta (`o` = de donde salio,
       `d` = el lugar, `r` = quien lo consiguio).

   Y se queda guardado: el que compra a la semana siguiente sigue siendo
   nuestro. Es la contracara de lo que se le paga al vendedor — si el cliente
   es suyo lo es siempre, y si es nuestro, tambien.

   EL CORTE VA ACA Y NO EN EL ERP. Se podia cortar en tres lugares: la tienda
   al elegir el canal, el backend al rutear, o la hoja Red al liquidar. Los dos
   ultimos ya escribieron plata y habria que corregirla; este no escribio nada
   todavia. (Verificado con Backend, 24/9/2026.)
   ═══════════════════════════════════════════════════════════════════ */
var ORIGEN_NUESTRO = 'maleu_origen';

/* Guarda de donde vino, una sola vez: el primer canal que lo trajo es el que
   vale. Si vuelve por otro link no le cambiamos el dueño. */
function _guardarOrigenNuestro(o) {
  try {
    if (localStorage.getItem(ORIGEN_NUESTRO)) return;
    localStorage.setItem(ORIGEN_NUESTRO, JSON.stringify(o));
  } catch (e) {}
}
function _origenNuestro() {
  try { return JSON.parse(localStorage.getItem(ORIGEN_NUESTRO) || 'null'); } catch (e) { return null; }
}
function _esNuestro() { return !!_origenNuestro(); }

/* ── EL CLIENTE QUE TRAJO UN VENDEDOR (28/9/2026) ──

   La politica de Red que armo Joaco le da a cada vendedor un codigo propio
   (MARCOS10) con 10% off en la primera compra, y de ahi sale su bono de
   $15.000 cuando ese cliente vuelve a comprar dentro de 60 dias. Para que eso
   exista, el pedido tiene que decir QUIEN lo trajo.

   Son dos cosas distintas y no se pueden mezclar:
     · `_esNuestro()`      lo trajo Maleu (la ruleta, un QR, una campania)
                           => NO lo atiende un vendedor  (regla del 24/9)
     · `_vendedorQueTrajo()` lo trajo ESE vendedor
                           => la venta es suya, la traiga el barrio o no

   NO se toca el ruteo por barrio. Un cliente del barrio de Rufo que usa
   MARCOS10 sigue yendo a la hoja de Rufo, y el pedido viaja diciendo que lo
   trajo Marcos: a quien se le paga lo decide el ERP, que es donde vive la
   liquidacion. Decidirlo aca seria repartir plata de otros desde el navegador
   del cliente. */
var ORIGEN_VENDEDOR = 'maleu_vendedor_trajo';

function _guardarVendedorQueTrajo(usuario, cupon) {
  try {
    if (!usuario) return;
    /* El primero que lo trajo es el que vale, igual que con el origen
       nuestro: si el cliente vuelve con otro codigo, sigue siendo del que lo
       consiguio. */
    if (localStorage.getItem(ORIGEN_VENDEDOR)) return;
    localStorage.setItem(ORIGEN_VENDEDOR, JSON.stringify({
      v: String(usuario).trim().toLowerCase(), cupon: cupon || '', t: Date.now()
    }));
  } catch (e) {}
}
function _vendedorQueTrajo() {
  try {
    var o = JSON.parse(localStorage.getItem(ORIGEN_VENDEDOR) || 'null');
    return (o && o.v) ? o : null;
  } catch (e) { return null; }
}

/* Un link nuestro marca al cliente como nuestro (24/9/2026). Son los mismos
   tres parametros que ya usan los QR de la ruleta:
     o = folleto | colegio | evento | meta   (de donde salio)
     d = el lugar, texto libre               (ej. "Los Robles")
     r = lucas | tadeo | joaco               (quien lo consiguio)
   Alcanza con UNO de los tres. Despues se borran de la barra de direcciones,
   igual que el cupon: el link que el cliente comparta no tiene por que arrastrar
   de donde salio. */
/* ── EL LINK DE UNA CAMPAÑA NO ES UN ORIGEN DE CLIENTE (12/10/2026) ──

   Los templates de WhatsApp llevan `?o=wati-<jugada>-<a|b>` para saber por cual
   boton entro el pedido. Hasta este dia ese `o` caia en `_guardarOrigenNuestro`
   como cualquier otro: el cliente quedaba marcado "nuestro" para siempre y
   dejaba de ser del vendedor de su barrio, por haber tocado un boton. Y como
   ahi vale el primero, de la segunda campaña en adelante no quedaba rastro.

   Son dos preguntas distintas. De quien es el cliente: el primero que lo trajo,
   para siempre. De que campaña vino ESTA visita: el ultimo link que toco, y
   vence a los 14 dias. Por eso va en otra clave y con otra regla. */
var CAMPANIA_LS = 'maleu_campania', CAMPANIA_DIAS = 14;
function _esLinkDeCampania(o) { return /^wati-/i.test(String(o || '')); }
function _guardarCampania(c) {
  try {
    localStorage.setItem(CAMPANIA_LS, JSON.stringify({ c: String(c).trim().toLowerCase(), t: Date.now() }));
  } catch (e) {}
}
function _campaniaVigente() {
  try {
    var o = JSON.parse(localStorage.getItem(CAMPANIA_LS) || 'null');
    if (!o || !o.c) return '';
    if (!(Date.now() - Number(o.t || 0) < CAMPANIA_DIAS * 86400000)) { localStorage.removeItem(CAMPANIA_LS); return ''; }
    return o.c;
  } catch (e) { return ''; }
}

(function () {
  try {
    var p = new URLSearchParams(location.search);
    var o = (p.get('o') || '').trim(), d = (p.get('d') || '').trim(), r = (p.get('r') || '').trim();
    var esCampania = _esLinkDeCampania(o);
    if (esCampania) { _guardarCampania(o); o = ''; }
    if (o || r) _guardarOrigenNuestro({ o: o || 'link', d: d, r: r, t: Date.now() });
    if (o || r || esCampania) {
      var u = new URL(location.href);
      ['o', 'd', 'r'].forEach(function (k) { u.searchParams.delete(k); });
      history.replaceState(history.state, '', u.pathname + u.search + u.hash);
    }
  } catch (e) {}
})();
/* Repinta lo que depende de quien entrega. Hace falta cuando la marca aparece
   DESPUES del arranque, que es el caso del cupon: el backend lo valida por
   fetch, y para entonces el calendario y el catalogo ya estan dibujados con
   los dias del vendedor. No se llama a applyZone(), que vacia el carrito. */
function _repintarPorOrigen() {
  try {
    _updateZoneChip();
    _pintarHeroEntregas();
    if (typeof renderPilarBarrios === 'function' && currentZone === 'pilar') renderPilarBarrios();
    renderDayPicker();
    renderCatalog();
    renderCatNav();
    updateUI();
    updateStockDisplay();
    updatePromoBar();
  } catch (e) {}
}

/* Lo que se le manda al ERP para que sepa quien lo trajo: "ruleta · Los Robles
   · lucas". El cupon `RUL-…` ya viaja aparte y el ERP lo puede cruzar con el
   lead, pero un link con `?r=` no tiene cupon y sin esto no dejaria rastro. */
function _origenNuestroTexto() {
  var o = _origenNuestro(); if (!o) return '';
  return [o.o, o.d, o.r].filter(function (x) { return x; }).join(' · ');
}

function _pilarBarrioIsRed() {
  /* La pregunta que contesta esta funcion es "¿a este pedido lo atiende un
     vendedor?", no "¿este barrio queda en su zona?" — y de eso cuelgan los
     dias de entrega, el envio, el alias al que se transfiere, el tope de stock
     y si se ofrece carne. Para un cliente que trajimos nosotros la respuesta
     es NO, aunque viva en Manzanares.

     Se corta aca, en la raiz, y no en cada uno de los seis lugares que
     preguntan: es la leccion que este repo ya aprendio dos veces (los botones
     muertos del 10/9 y la franja del 10% del 23/9). */
  if (_esNuestro()) return false;
  var sel = $id('f-pilar-barrio');
  // Priorizar selectedPilarBarrio (estado JS) sobre el dropdown — el dropdown
  // puede tener value='' si la option aún no fue cargada por renderPilarBarrios.
  var val = (sel && sel.value) || selectedPilarBarrio || '';
  if (!val || val === '__otro__') return false;
  // Defensa 1: barrioToVendedor cargado desde Sheets (puede no haber llegado todavía).
  if (barrioToVendedor[_dirNorm(val)]) return true;
  // Defensa 2: lista hardcodeada en BARRIOS_PILAR_MODAL (siempre disponible).
  for (var i = 0; i < BARRIOS_PILAR_MODAL.length; i++) {
    if (BARRIOS_PILAR_MODAL[i].val === val && BARRIOS_PILAR_MODAL[i].isRed) return true;
  }
  /* DEFENSA 3: LA ZONA CANONICA (28/9/2026).

     Las dos de arriba miran el BARRIO —"El Lucero"—, y eso solo se reconoce
     cuando llego `action=vendedores` de la planilla: la lista de aca abajo
     tiene las ZONAS ("Tortugas y alrededores"), no sus barrios. O sea que
     mientras la planilla no conteste, un cliente de El Lucero pasaba por "no
     es de vendedor": se le ofrecia carne y miercoles, y su pedido se iba a la
     hoja Pilar en vez de a la Red — la venta de Marcos, cobrada por nosotros.

     `selectedPilarZona` SI guarda el valor canonico y no depende de ninguna
     respuesta: lo escribe el buscador al resolver el barrio, y antes lo
     escribia el paso 2 del modal. Preguntarle a el cierra el hueco.

     Lo encontro `verificar-entrada.js` al reescribirlo para el buscador: en el
     test el backend esta simulado, asi que `barrioToVendedor` llega vacio — y
     ahi el agujero se ve siempre, no de vez en cuando. */
  for (var j = 0; j < BARRIOS_PILAR_MODAL.length; j++) {
    if (BARRIOS_PILAR_MODAL[j].val === selectedPilarZona && BARRIOS_PILAR_MODAL[j].isRed) return true;
  }
  return false;
}
/* Modo "abierto con info": muestra cartel celeste "Hoy hay N en stock ·
   Pedís más para fecha futura". Aplica solo cuando el modo es 'ilimitado'
   en Estancias o Pilar no-Red, y el stock físico es bajo. */
function isStockInfoMode() {
  if (getStockMode() !== 'ilimitado') return false;
  if (currentZone === 'estancias') return true;
  if (currentZone === 'pilar' && !_pilarBarrioIsRed()) return true;
  return false;
}
/* Hora de inicio de entrega (UTC ms) para una fecha ISO dada.
   Lun 18hs · Mié/Vie/Sáb 19hs · Dom 11hs · Pilar 19hs · Clubes 19hs. */
function _deliveryStartMs(iso) {
  if (!iso || iso === 'any') return null;
  var parts = iso.split('-'); if (parts.length !== 3) return null;
  var y = +parts[0], m = +parts[1] - 1, d = +parts[2];
  var date = new Date(Date.UTC(y, m, d));
  var dow = date.getUTCDay(); // 0=Dom..6=Sáb
  var hourAR;
  if (dow === 1) hourAR = 18;        // Lunes 18hs
  else if (dow === 0) hourAR = 11;   // Domingo 11hs
  else hourAR = 19;                   // Mié/Vie/Sáb 19hs (y Pilar/Clubes)
  // AR (UTC-3) → UTC = AR + 3
  date.setUTCHours(hourAR + 3, 0, 0, 0);
  return date.getTime();
}
/* Fin del día calendario AR (00:00 del día siguiente) para una fecha ISO.
   Se usa para decidir si la fecha calendario ya pasó. Mantenemos la fecha
   disponible hasta las 23:59 hs AR de ese mismo día, aunque la ventana de
   entrega haya terminado a las 21hs. */
/* ¿DESDE QUE MOMENTO YA NO TIENE SENTIDO PEDIR PARA ESE DIA? (28/9/2026)

   HASTA HOY DEVOLVIA LA MEDIANOCHE, o sea el fin del dia entero, y el unico
   lugar que la usa la leia creyendo otra cosa: su comentario dice "si la
   entrega ya termino, saltar". O sea que el filtro existia y NO SACABA "HOY"
   NUNCA.

   Lo encontro el simulador de experiencia de cliente: un lunes a las 19:16,
   con el reparto de Estancias de 18 a 19 ya hecho, la tienda ofrecia
   "HOY - 18 a 19 hs" y dejaba armar el pedido entero. El cliente paga por
   transferencia y espera una entrega que no existe.

   Cuanto duraba el agujero, en Estancias: lunes 18-19, miercoles/viernes/
   sabado 19-21 y domingo 11-13, aceptando siempre hasta medianoche, son
   ~34 horas por semana ofreciendo lo imposible. El peor es el domingo: se
   reparte a las 11 y se seguia vendiendo trece horas mas.

   EL CORTE ES EL INICIO DE LA FRANJA, NO EL FINAL. Si el reparto sale a las
   18, pedir a las 18:30 tampoco llega: lo que importa no es cuando termina el
   recorrido, es cuando deja de poder entrar un pedido a ese recorrido.

   SIN HORA DECLARADA NO SE INVENTA NINGUNA. Pilar y Clubes dicen "A
   coordinar", asi que ahi se mantiene el dia entero, que es lo que hacia
   antes. Si esas zonas tienen una hora de salida, se escribe en `horarios`
   y esto la toma solo.

   Se renombro a proposito: el nombre viejo decia "fin de la entrega" y hacia
   otra cosa, y eso es exactamente lo que dejo pasar el bug. */
/* EL CORTE DEL DÍA ES UNA HORA FIJA, NO EL INICIO DE LA FRANJA (11/11/2026, decisión de Tadeo). Ese miércoles
   mandó una campaña por WhatsApp y a las 19:00 —cuando empezaba el reparto de 19 a 21— la tienda dejó de ofrecer
   «hoy» justo cuando llegaban los pedidos (esa noche se abrió a mano hasta las 20:30 con una excepción por fecha,
   que se borró al poner esta regla). Desde ese día, en las zonas con hora declarada, un día de entrega se puede
   pedir hasta CIERRE_HOY de ese mismo día. La hora se edita desde el ERP: Ajustes › Config operativa ›
   TIENDA_CIERRE_HOY (llega en `stock_full._cierreHoy`, ver _aplicarPrecios); 21:30 hasta que llegue.
   Lo de arriba sobre «el corte es el inicio de la franja» quedó como historia: Tadeo eligió aceptar el pedido y
   resolverlo en el recorrido.

   SEGUNDA VUELTA, EL MISMO 11/11: no es una hora fija sino MINUTOS DESPUÉS DEL FIN DE LA FRANJA. Con «21:30» para
   todos los días, un domingo (franja de 11 a 13) se habría vendido «para hoy» ocho horas después del reparto. Lo que
   Tadeo quiso decir con 21:30 era «media hora después de que termina el de 19 a 21». Hoy: 30 minutos, o sea
   mié/vie/sáb 21:30 y dom 13:30. TIENDA_CIERRE_HOY guarda los minutos («30»); si alguien escribe una hora («21:30»)
   también se entiende, como hora fija. Franja sin fin escrito («19hs»): se toma su inicio. */
var CIERRE_HOY = '30';
function _cierreDelDiaMs(iso, zone) {
  if (!iso || iso === 'any') return null;
  var parts = iso.split('-'); if (parts.length !== 3) return null;
  var y = +parts[0], mes = +parts[1] - 1, dia = +parts[2];

  var DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  /* (20/11/2026) La franja DE ESA FECHA: una entrega extra (ENTREGAS_EXTRA) cambia el horario y con él el corte. */
  var franja = _getHorarioForFecha(zone || currentZone, DIAS[new Date(Date.UTC(y, mes, dia)).getUTCDay()], iso);
  var hora = franja.match(/(\d{1,2})/);
  var horas = franja.match(/(\d{1,2})(?:[:.](\d{2}))?\s*(?:a|-|–)\s*(\d{1,2})(?:[:.](\d{2}))?/);
  var cfg = String(CIERRE_HOY || '').trim();
  var hc = cfg.match(/^(\d{1,2}):(\d{2})$/), mins = /^\d{1,3}$/.test(cfg) ? +cfg : null;

  var d;
  if (hora && hc) {
    /* Una hora fija («21:30»). AR es UTC-3: las 21:30 de allá son las 00:30 UTC del día siguiente. */
    d = new Date(Date.UTC(y, mes, dia));
    d.setUTCHours(+hc[1] + 3, +hc[2], 0, 0);
  } else if (hora && mins !== null) {
    /* Minutos después del FIN de la franja: «19 a 21hs» + 30 → 21:30. Sin fin escrito, desde el inicio. */
    var hFin = horas ? +horas[3] : +hora[1], mFin = horas && horas[4] ? +horas[4] : 0;
    d = new Date(Date.UTC(y, mes, dia));
    d.setUTCHours(hFin + 3, mFin + mins, 0, 0);
  } else if (hora) {
    /* AR es UTC-3: las 18 de alla son las 21 UTC. Si la suma pasa de 24, el
       Date avanza de dia solo, que es lo correcto. */
    d = new Date(Date.UTC(y, mes, dia));
    d.setUTCHours(+hora[1] + 3, 0, 0, 0);
  } else {
    d = new Date(Date.UTC(y, mes, dia + 1));
    d.setUTCHours(3, 0, 0, 0);
  }
  return d.getTime();
}
let _formVisible = false;
const PROD_MAP = {}; PRODUCTOS.forEach(p => PROD_MAP[p.id] = p);
PRODUCTOS_CLUBES.forEach(p => PROD_MAP[p.id] = p);

const PROD_ABBR = {
  5:'PPM', 6:'PPJyQ', 7:'PPCyQ',
  8:'SCo', 9:'SJyQ', 10:'SCa',
  11:'ECaC', 12:'EJyQ', 17:'ECyQ', 18:'EV',
  14:'TG', 15:'TLC', 16:'TC', 13:'F',
  1:'PMa', 2:'PJyQ', 3:'PCC', 4:'PJyM', 19:'PMu',
  20:'SQB', 21:'SL', 22:'SPyP', 23:'SE',
  24:'TP', 25:'TJyQ', 26:'TCa', 27:'TV',
  28:'RC', 29:'RP',
  42:'WPo', 43:'WBo', 44:'WVe',   // Wraps Sevuchitas x2 (22/10/2026)
  45:'CMC',                        // Matambrito de cerdo (29/10/2026)
  47:'Cho', 48:'Mor',               // Chorizo y Morcilla, por paquete (8/11/2026)
  49:'AdO500Ar', 50:'AdO500Co', 51:'AdO1LAr', 52:'AdO1LCo', 53:'TLB',  // Aceites y Torta La Bo (13/11/2026)
  // Clubes (IDs string)
  'pmu':'PMu', 'pma':'PMa', 'pjq':'PJyQ', 'pcc':'PCC', 'pjm':'PJyM',
  'pp1':'PPM', 'pp2':'PPJyQ', 'pp3':'PPCyQ',
  'ecac':'ECaC', 'ejyq':'EJyQ', 'ecyq':'ECyQ', 'evc':'EV',
};
/* (703) Un producto que vino de la base trae su `abbr`: así el stock y el precio lo encuentran sin tocar esta lista. */
function _catTiendaMapas() {
  Object.keys(PROD_MAP).forEach(function (k) { delete PROD_MAP[k]; });
  PRODUCTOS.forEach(function (p) { PROD_MAP[p.id] = p; if (p.abbr && !PROD_ABBR[p.id]) PROD_ABBR[p.id] = p.abbr; });
  PRODUCTOS_CLUBES.forEach(function (p) { PROD_MAP[p.id] = p; });
}
_catTiendaMapas();
function _catTiendaPedir() {
  if (typeof AbortController !== 'function') return;
  const ctl = new AbortController(), reloj = setTimeout(() => ctl.abort(), 8000);
  fetch(SB_URL_TIENDA + '/rest/v1/rpc/catalogo_tienda', { method: 'POST', cache: 'no-store', signal: ctl.signal,
      headers: { apikey: SB_KEY_TIENDA, Authorization: 'Bearer ' + SB_KEY_TIENDA, 'Content-Type': 'application/json' }, body: '{}' })
    .then(r => { if (!r.ok) throw new Error('la base contesto ' + r.status); return r.json(); })
    .then(d => {
      const l = d && d.productos; if (!Array.isArray(l)) return;
      try { localStorage.setItem('maleu_cat_tienda', JSON.stringify(l)); } catch (e) {}
      if (!_catTiendaAplicar(l)) return;
      _catTiendaMapas();
      const sinPrecio = PRODUCTOS.some(p => !p.baja && !(p.precio > 0));
      try { renderCatalog(); } catch (e1) {}
      try { updateUI(); } catch (e2) {}
      if (sinPrecio) { try { fetchStock(); } catch (e3) {} }   /* un producto nuevo: que traiga su precio ya */
    })
    .catch(() => {})   /* sin la base: queda la lista de la última visita, o la escrita */
    .finally(() => clearTimeout(reloj));
}

/* ── HELPERS ── */
function $id(id) { return document.getElementById(id); }
/* Sin precio todavia (14/10/2026): «$…», nunca un numero. Desde ese dia los
   precios no estan escritos aca: llegan de la planilla con `stock_full`, y
   hasta que llegan no hay precio que mostrar — ni uno viejo. */
function ars(n) { return (typeof n === 'number' && isFinite(n)) ? '$' + n.toLocaleString('es-AR') : '$…'; }

/* EL PRECIO DE UNA CARD, Y DEBAJO CUANTO SALE UNA (1/10/2026)
   "$17.000 / $8.500 por pizza". Es lo que hace visible el ahorro del pack:
   la misma pizza suelta esta en la categoria de arriba a $11.200, y hasta hoy
   el cliente tenia que dividir de cabeza para enterarse.

   Lo llevan SOLO los productos con `unid`, que son los que traen mas de una
   unidad Y donde el numero ayuda a decidir: los packs de pizza y las
   empanadas. Los sorrentinos traen 16 y NO lo llevan a proposito — nadie los
   compra pensando cuanto sale cada uno, y el chip ya dice "600g - 16
   unidades"; ponerlo seria ruido en la linea que mas se mira.

   No compara contra el producto suelto, aunque seria la frase que mas vende:
   un "Pack Cebolla y Queso" no tiene UN individual equivalente (el suelto es
   "Cebolla Caramelizada"), asi que el ahorro saldria de una equivalencia
   inventada. El numero se muestra y el cliente compara solo.

   Una sola fuente para los cuatro lugares que arman el precio de una card.
   En el carrito NO va: ahi ya elegiste, y el precio por unidad no decide
   nada. Los combos tampoco: tienen precio cerrado y su lista de que incluyen. */
function _precioDeCard(p) {
  var h = '<span class="product-price">' + ars(p.precio) + '</span>';
  if (p.unid > 1 && p.unidQue && p.precio % p.unid === 0) {
    h += '<span class="precio-unidad">' + ars(p.precio / p.unid) + ' por ' + p.unidQue + '</span>';
  } else {
    /* El renglon se emite VACIO en los que no lo llevan, con `min-height` en
       el CSS. Sin esto los precios bailan 22px entre una columna y la otra
       —el de la card con renglon queda mas arriba— y es justo la linea que el
       ojo barre a lo ancho en una grilla. Medido: alinea las dos columnas y
       la card NO crece ni un pixel, porque ocupa espacio que ya estaba muerto
       entre la descripcion y el boton. */
    h += '<span class="precio-unidad" aria-hidden="true"></span>';
  }
  return h;
}
function cartTotal() { return productsSubtotal() + combosSubtotal() + piezasSubtotal(); }
function cartCount() { return Object.values(cart).reduce((a,b)=>a+b, 0) + Object.values(comboCart).reduce((a,inst)=>a+(inst.qty||0), 0) + piezasCount(); }

/* ── SALDO A FAVOR DEL CLIENTE (auto-detección por teléfono) ──
   Cuando el cliente termina de escribir el teléfono en el checkout, consultamos
   al backend si tiene saldo a favor de compras anteriores. Si sí, mostramos un
   banner y aplicamos automáticamente como descuento al total.
   El monto aplicado se manda al backend en `saldoAplicado` del postData, y queda
   registrado en hoja Saldos Clientes como "Aplicación" + col BI/BL del pedido. */
var _saldoCliente = { tel: '', saldo: 0, ultimoFetch: 0 };
function getSaldoAFavor() {
  // Aplicar saldo solo si: tenemos saldo>0, hay teléfono válido y hay carrito.
  // No aplicar más que el subtotal (no puede dejar el pedido en negativo).
  if (!_saldoCliente.saldo || _saldoCliente.saldo <= 0) return 0;
  var sub = cartTotal();
  if (sub <= 0) return 0;
  return Math.min(_saldoCliente.saldo, sub);
}
function checkSaldoCliente() {
  try {
    var inp = $id('f-telefono');
    if (!inp) return;
    var tel = String(inp.value || '').replace(/\D/g, '');
    if (tel.length < 8) {
      // No es un teléfono válido todavía — limpiar banner
      _saldoCliente = { tel: '', saldo: 0, ultimoFetch: 0 };
      _toggleSaldoBanner();
      _updateCartTotals();
      return;
    }
    // Cache: no re-fetch si es el mismo número en los últimos 30s
    if (_saldoCliente.tel === tel && (Date.now() - _saldoCliente.ultimoFetch) < 30000) return;
    _saldoCliente.tel = tel;
    _saldoCliente.ultimoFetch = Date.now();
    /* (180) La base primero (tienda_saldo_cliente: solo con el teléfono, solo el saldo). */
    _deLaBaseOApps('tienda_saldo_cliente', 'saldoCliente', { p: { tel: tel } }, '&tel=' + encodeURIComponent(tel))
      .then(function(data){
        if (data && data.ok) {
          _saldoCliente.saldo = Number(data.saldo) || 0;
        } else {
          _saldoCliente.saldo = 0;
        }
        _toggleSaldoBanner();
        _updateCartTotals();
      })
      .catch(function(){ /* silencioso: si falla, simplemente no aplica saldo */ });
  } catch(e) {}
}
function _toggleSaldoBanner() {
  var banner = $id('saldoFavorBanner');
  var monto = $id('saldoFavorMonto');
  if (!banner || !monto) return;
  if (_saldoCliente.saldo > 0) {
    banner.style.display = '';
    monto.textContent = ars(_saldoCliente.saldo);
  } else {
    banner.style.display = 'none';
  }
}
function _updateCartTotals() {
  // Re-render todos los lugares que muestran el total (cart pop, resumen final).
  try { if (typeof updateUI === 'function') updateUI(); } catch(e){}
}
function getShipping() {
  if (!currentZone) return 0;
  // Cupón tipo ENVIO → envío gratis sin importar la zona/barrio.
  if (getCouponShippingOverride()) return 0;
  const z = ZONAS[currentZone];
  // En Pilar:
  //   Red (Marcos: El Lucero / Los Tacos / Villa Bertha / Azzurra): $3.000
  //     El envío queda para el vendedor, no para Maleu (Maleu cobra 83% del
  //     facturado sin envío, así que el envío entero se queda con Marcos).
  //   NO-Red (Pilara, El Ocho, Otro barrio): $5.000 — lo reparte Tadeo.
  if (currentZone === 'pilar') {
    // Ex-Home (Los Alcanfores / Estancias del Río): conservan el envío gratis
    // que tenían cuando eran zona Estancias.
    if (_pilarBarrioEsExHome()) return 0;
    return _pilarBarrioIsRed() ? 3000 : z.envio;
  }
  return z.envio;
}
function pilarIsOtroBarrio() {
  if (currentZone !== 'pilar') return false;
  var el = $id('f-pilar-barrio');
  return !!(el && el.value === '__otro__');
}
// El unico descuento automatico: 10% en efectivo, en Home (Estancias) y en los
// ex-Home de Pilar (Los Alcanfores / Estancias del Río, ver BARRIOS_EX_HOME).
// El de "10% +$100K" (Home y Pilar no-Red) se dio de baja el 11/9/2026: ver
// arriba de descontableSubtotal. Si vuelve, tiene que volver TAMBIEN en la
// salvaguarda de _doPostHome del ERP, que recalcula el descuento de cada pedido
// de la tienda: con una sola de las dos puntas, el cliente ve un total y el ERP
// guarda otro.
function cashDiscountActive() {
  /* Con la zona provisoria no se afirma: el 10% es de Estancias y de los dos
     ex-Home, y en un barrio con vendedor no aplica. Prometerselo a alguien que
     todavia no dijo de donde es seria mentirle a la mitad de los que entran.

     Va ACA y no en la franja de arriba. Por el descuento preguntan tres
     lugares —la franja, el incentivo del carrito y el cartel del medio de
     pago—, y apagar uno solo deja los otros dos prendidos: la primera version
     tapaba la franja en `updatePromoBar` y `updateUI` se la volvia a encender
     dos lineas despues. Es la leccion de siempre de este repo: se arregla en
     la raiz, no en los call sites. (23/9/2026)

     SE SACO EL 15/10/2026, en todos lados. Tadeo: "nos pasamos a un
     monotributo mas grande y ya no lo necesito. Vamos a fidelizar con
     templates para clientes activos y regalando productos". Se apaga aca, en
     la raiz, por lo mismo de arriba: la franja, el incentivo del carrito, el
     cartel del medio de pago y el total preguntan todos por esta funcion. El
     ERP (`_descAutoPedido_`) ya no lo da: si volviera, tiene que volver en las
     dos puntas. */
  return false;
}
function discountsActive() {
  // Hay algun descuento automatico en la zona — decide la promo bar y el
  // incentivo del carrito. Desde el 11/9/2026 es solo el del efectivo.
  return cashDiscountActive();
}

/* ── CUPÓN aplicado ─────────────────────────────────────────
   Estado: appliedCoupon = {codigo, tipo, valor, scope, mensaje, stack}
   o null si no hay cupón.

   Regla por producto: gana el descuento más alto entre cupón y auto
   (el 10% en efectivo). El cupón aplica solo a su scope (todo, cat, prod),
   y el auto aplica solo a lo que NO está cubierto por el cupón. */
let appliedCoupon = null;

function _itemsInCart() {
  var items = Object.entries(cart).map(function(e) {
    const p = PROD_MAP[e[0]]; if (!p) return null;
    return { id: p.id, abbr: PROD_ABBR[p.id] || '', cat: p.cat, precio: p.precio, qty: e[1] };
  }).filter(Boolean);
  /* Cada pieza de carne entra como un item de una unidad, con SU precio (el
     de esa pieza, no el del kilo). Sin esto un cupon que dice "TODO" no
     cubriria la carne y el cliente veria un descuento mas chico del que le
     prometieron — y de paso el 10% automatico se le aplicaria encima al
     pedazo que el cupon no toco. */
  Object.keys(piezaCart).forEach(function (pid) {
    var g = piezaCart[pid];
    items.push({ id: g.id, abbr: g.abbr, cat: 'Carnes', precio: g.precio, qty: 1 });
  });
  return items;
}
function _subtotalForScope(scope) {
  if (!scope) return 0;
  const ix = scope.indexOf(':');
  const key = (ix >= 0 ? scope.substring(0, ix) : scope).trim().toUpperCase();
  const val = ix >= 0 ? scope.substring(ix + 1).trim() : '';
  return _itemsInCart().reduce(function(sum, it) {
    var match = false;
    if (key === 'TODO') match = true;
    else if (key === 'CATEGORIA' && it.cat === val) match = true;
    else if (key === 'PRODUCTO' && it.abbr === val) match = true;
    return sum + (match ? it.precio * it.qty : 0);
  }, 0);
}
/* ¿Vale un cupon en esta zona? (24/9/2026)

   No, cuando el pedido lo atiende un VENDEDOR: esos van a la hoja Red, que va
   sin descuentos, y el ERP los recalcularia igual — el cliente veria un total y
   la planilla guardaria otro.

   Si en Estancias y en lo que entrega Maleu en Pilar. Y ojo con el caso que
   parece una excepcion y no lo es: el cliente que trajimos nosotros por la
   ruleta, aunque viva en el barrio de Rufo, NO lo atiende un vendedor
   —`_pilarBarrioIsRed()` ya devuelve false para el— asi que su premio vale. Que
   las dos reglas cuelguen de la misma funcion es lo que las mantiene de
   acuerdo. */
function cuponValeEnEstaZona() {
  return !(currentZone === 'pilar' && _pilarBarrioIsRed());
}
function getCouponDiscount() {
  if (!appliedCoupon) return 0;
  if (!cuponValeEnEstaZona()) return 0;
  const sub = _subtotalForScope(appliedCoupon.scope);
  if (sub <= 0) return 0;
  if (appliedCoupon.tipo === 'PCT')  return Math.round(sub * (appliedCoupon.valor / 100));
  if (appliedCoupon.tipo === 'ARS')  return Math.min(appliedCoupon.valor, sub);
  return 0;
}
function couponAppliesToAll() {
  // Cupón con scope=TODO cubre toda la base imponible para auto-descuentos
  return appliedCoupon && /^TODO\b/i.test(appliedCoupon.scope || 'TODO');
}

/* CUANTO MAS se ahorra pagando en efectivo — que no siempre es el 10%.

   Con un cupon que NO se suma (`stack:false`) y que cubre todo el carrito, el
   efectivo **no agrega nada**: su base queda en cero. Es el caso del premio de
   la ruleta desde el 24/9/2026 — Tadeo subio el premio de 10% a 15% justamente
   para que NO se sumen, asi el premio siempre vale mas que el descuento que esa
   persona ya tenia, y el techo queda en 15% y no en 25%.

   Existe aparte de `getCashDiscount()` porque hay tres carteles que preguntan
   "¿le conviene pagar en efectivo?" ANTES de que elija como paga, y con la
   cuenta vieja los tres le prometian un 10% que no iba a ver. */
function ahorroPorEfectivo() {
  if (!cashDiscountActive()) return 0;
  // Base = subtotal NO cubierto por el cupón (la parte del cupón ya tiene su descuento).
  // Excepción: si cupón=ENVIO, no afecta base. Si cupón con stack=true, base = subtotal completo.
  const total = descontableSubtotal();
  let base = total;
  if (appliedCoupon && cuponValeEnEstaZona() && appliedCoupon.tipo !== 'ENVIO' && !appliedCoupon.stack) {
    const cubierto = _subtotalForScope(appliedCoupon.scope);
    base = Math.max(0, total - cubierto);
  }
  if (base <= 0) return 0;
  return Math.round(base * 0.10);
}
function getCashDiscount() {
  // El 10% en efectivo, y nada mas: el de "+$100K" se dio de baja el 11/9/2026.
  // La base sale de descontableSubtotal(): productos + carne, sin los combos
  // (precio cerrado, no acumulan). El porque esta escrito arriba de esa funcion.
  const sel = document.querySelector('input[name="pago"]:checked');
  const isCash = sel && sel.value === 'Efectivo';
  if (!isCash) return 0;
  return ahorroPorEfectivo();
}
function getDiscountLabel() {
  const sel = document.querySelector('input[name="pago"]:checked');
  const isCash = sel && sel.value === 'Efectivo';
  // El cupón se muestra en su propia línea; esta es la del automático.
  if (isCash && cashDiscountActive()) return '10% OFF Efectivo';
  return '';
}
/* (7/12/2026, migraciones 1083-1085) CUMPLEAÑOS: 15 % en Estancias (canal Home) si el cliente cumple entre hoy y dentro de
   7 días y ya teníamos su cumple antes de esa semana. Lo decide la base (`tienda_cumple_pct`, palanca CUMPLE_DESCUENTO) y
   lo aplica igual al recibir el alta (`_alta_importes`): acá es para mostrar el mismo total. No se suma con nada: si el %
   sobre el subtotal de lista es MAYOR que cupón + efectivo + ahorro de combos, lo reemplaza. El payload no cambia. */
var _cumpleTienda = { tel: '', pct: 0, pide: '' };
function _comboAhorroTotal() {
  return Object.values(comboCart).reduce(function (s, inst) {
    var c = COMBO_MAP[inst.comboId]; if (!c) return s;
    return s + Math.max(0, comboNaturalSumComp(inst.comp) - c.precio) * inst.qty;
  }, 0);
}
function _cumpleChequear() {
  var tel = (typeof _telLocal === 'function') ? _telLocal() : '';
  if (tel.length !== TEL_LARGO || tel === _cumpleTienda.tel || tel === _cumpleTienda.pide) return;
  if (typeof AbortController !== 'function' || typeof SB_URL_TIENDA === 'undefined') return;
  _cumpleTienda.pide = tel;
  var ctl = new AbortController(), reloj = setTimeout(function () { ctl.abort(); }, 5000);
  fetch(SB_URL_TIENDA + '/rest/v1/rpc/tienda_cumple_pct', { method: 'POST', cache: 'no-store', signal: ctl.signal,
      headers: { apikey: SB_KEY_TIENDA, Authorization: 'Bearer ' + SB_KEY_TIENDA, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p: { tel: tel } }) })
    .then(function (r) { return r.ok ? r.json() : null; })
    .catch(function () { return null; })
    .then(function (d) {
      clearTimeout(reloj);
      if (_cumpleTienda.pide !== tel) return;
      var antes = _cumpleTienda.pct;
      _cumpleTienda = { tel: tel, pct: (d && d.ok === true && Number(d.pct) > 0) ? Number(d.pct) : 0, pide: '' };
      if (_cumpleTienda.pct !== antes) { try { updateUI(); } catch (_e) {} try { updateFormSummary(); } catch (_e2) {} }
      if (_cumpleTienda.pct > 0) _track('cumple_descuento', { zone: currentZone });
    });
}
/* Lo que se le resta al carrito (cartTotal, que ya trae los combos a su precio) cuando gana el cumpleaños; 0 si no. */
function descuentoCumple() {
  if (currentZone !== 'estancias' || !(_cumpleTienda.pct > 0)) return 0;
  var tel = (typeof _telLocal === 'function') ? _telLocal() : '';
  if (tel !== _cumpleTienda.tel) return 0;
  var combo = _comboAhorroTotal(), natural = cartTotal() + combo;
  var c = Math.round(natural * _cumpleTienda.pct) / 100;
  if (c <= getCouponDiscount() + getCashDiscount() + combo) return 0;
  return Math.max(0, c - combo);
}
function getTotalDiscount() {
  // Total combinado de cupón + auto. Lo usa el shipping bar, el WhatsApp y el total final.
  var cu = descuentoCumple();
  if (cu > 0) return cu;
  return getCouponDiscount() + getCashDiscount();
}
function getCouponShippingOverride() {
  // Si cupón=ENVIO, devuelve true para anular el envío
  if (!cuponValeEnEstaZona()) return false;
  return appliedCoupon && appliedCoupon.tipo === 'ENVIO';
}


/* ── UI cupón ─────────────────────────────────────────────── */
function toggleCouponBox() {
  var btn = $id('coupon-toggle'), box = $id('coupon-box');
  var open = box.style.display === 'none';
  box.style.display = open ? '' : 'none';
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  if (open) setTimeout(function() { var inp = $id('f-cupon'); if (inp) inp.focus(); }, 50);
}
function _showCouponMsg(txt, cls) {
  var el = $id('coupon-msg'); if (!el) return;
  el.textContent = txt || '';
  el.className = 'coupon-msg' + (cls ? ' ' + cls : '');
}
function applyCoupon() {
  var inp = $id('f-cupon');
  var btn = $id('coupon-apply-btn');
  var code = (inp.value || '').trim().toUpperCase();
  if (!code) { _showCouponMsg('Escribí el código del cupón', 'err'); return; }
  if (code.length < 3) { _showCouponMsg('Código muy corto', 'err'); return; }

  btn.disabled = true; btn.textContent = '...';
  _showCouponMsg('', '');

  var items = _itemsInCart();
  /* (185) La base primero (tienda_validar_cupon: solo por código); si no lo da por válido, Apps Script. */
  var itemsJson = JSON.stringify(items);
  _deLaBaseOApps('tienda_validar_cupon', 'validarCupon', { p: { codigo: code, itemsJson: itemsJson } },
      '&codigo=' + encodeURIComponent(code) + '&itemsJson=' + encodeURIComponent(itemsJson), function (d) { return d.ok === true; })
    .then(function(d) {
      btn.disabled = false; btn.textContent = 'Aplicar';
      if (!d.ok) {
        _showCouponMsg(d.error || 'No pudimos validar el cupón', 'err');
        return;
      }
      appliedCoupon = {
        codigo:  d.codigo,
        tipo:    d.tipo,
        valor:   d.valor,
        scope:   d.scope,
        mensaje: d.mensaje,
        stack:   !!d.stack
      };
      // Cerrar el input y mostrar el card. _renderCouponApplied decide el copy según
      // si el descuento ya se está aplicando o si está pending (sin productos del scope).
      $id('coupon-box').style.display = 'none';
      $id('coupon-toggle').style.display = 'none';
      _renderCouponApplied();
      _track('coupon_applied', { code: d.codigo, scope: d.scope });
      updateUI();
    })
    .catch(function(err) {
      btn.disabled = false; btn.textContent = 'Aplicar';
      _showCouponMsg('Sin conexión. Probá de nuevo.', 'err');
    });
}
function removeCoupon() {
  // Cupones discontinuados (el bloque ya no existe en la tienda). Mantener
  // null-safe: removeCoupon() se sigue llamando en el reset post-envío.
  appliedCoupon = null;
  var ca = $id('coupon-applied'); if (ca) { ca.style.display = 'none'; ca.classList.remove('pending'); }
  var cb = $id('coupon-box'); if (cb) cb.style.display = 'none';
  var ct = $id('coupon-toggle'); if (ct) { ct.style.display = ''; ct.setAttribute('aria-expanded', 'false'); }
  var inp = $id('f-cupon'); if (inp) inp.value = '';
  _showCouponMsg('', '');
  updateUI();
}

/* Render del card del cupón aplicado.
   Estado ACTIVE: hay descuento aplicándose → card verde con monto.
   Estado PENDING: cupón válido pero todavía no agregaron productos del
   scope → card naranja/amarillo invitando a sumar (ej. "agregá un
   sorrentino y se activa el 20% off"). */
function _renderCouponApplied() {
  if (!appliedCoupon) return;
  var card = $id('coupon-applied');
  if (!card) return;
  var disc = getCouponDiscount();
  var codeEl = $id('coupon-applied-code');
  var msgEl  = $id('coupon-applied-msg');

  // Etiqueta linda del scope (ej "CATEGORIA:Sorrentinos" → "Sorrentinos")
  var scopeNice = '';
  if (appliedCoupon.scope) {
    var ix = appliedCoupon.scope.indexOf(':');
    if (ix >= 0) scopeNice = appliedCoupon.scope.substring(ix + 1).trim();
  }

  if (disc > 0) {
    // Activo: descuento aplicándose ahora
    card.classList.remove('pending');
    codeEl.textContent = appliedCoupon.codigo + ' aplicado';
    msgEl.textContent  = appliedCoupon.mensaje || '';
  } else {
    // Pending: el cupón está cargado pero no hay productos del scope
    card.classList.add('pending');
    codeEl.textContent = appliedCoupon.codigo + ' listo para usar';
    if (scopeNice) {
      msgEl.textContent = '¡Adelante! Sumá ' + scopeNice + ' al pedido y activá tu ' +
        (appliedCoupon.tipo === 'PCT' ? appliedCoupon.valor + '% OFF' : 'descuento') + '.';
    } else {
      msgEl.textContent = appliedCoupon.mensaje || '¡Adelante, usalo en tu pedido!';
    }
  }
  card.style.display = '';
}
function slugify(str) {
  return str.toLowerCase().replace(/[áäâà]/g,'a').replace(/[éëêè]/g,'e').replace(/[íïîì]/g,'i').replace(/[óöôò]/g,'o').replace(/[úüûù]/g,'u').replace(/ñ/g,'n').replace(/[^a-z0-9]/g,'-').replace(/-+/g,'-').replace(/^-|-$/g,'');
}

/* ── VENDEDORES RED (Pilar) ── */
function fetchVendedores() {
  /* Los tres caminos que arman `barrioToVendedor` —la respuesta, la copia al
     arrancar y la copia cuando el fetch falla— pasan por aca. Estaba escrito
     dos veces; dos formas de armar el mismo mapa es como se despegan las cosas
     en este repo. */
  /* (182) La base primero (tienda_vendedores). */
  _deLaBaseOApps('tienda_vendedores', 'vendedores')
    .then(d => {
      _vendedoresPoner(d.vendedores || []);
      _vendedoresGuardarCopia(vendedoresRed);
      renderPilarBarrios();
    })
    .catch(function() {
      /* Sin respuesta, la copia de la ultima visita. No es un lujo: sin ella un
         cliente de un vendedor pasaria por "no es de vendedor" todo el rato que
         el backend este caido. */
      if (_vendedoresLeerCopia()) renderPilarBarrios();
    });
}
function renderPilarBarrios() {
  var sel = $id('f-pilar-barrio');
  if (!sel) return;
  var restricted = isPilarRestricted();
  var zona = _getPilarZonaActual();
  var curSubBarrio = sel.value || '';

  // Si el cliente todavía no eligió zona en el welcome, dropdown vacío.
  if (!zona) {
    sel.innerHTML = '<option value="">Elegí tu zona primero</option>';
    var info0 = $id('pilar-restriccion-info');
    if (info0) info0.style.display = restricted ? '' : 'none';
    return;
  }

  sel.innerHTML = '<option value="">Elegí tu barrio</option>';
  // Sub-barrios de la zona activa. Estos VALORES matchean 1:1 con Sheets
  // Vendedores col Barrios → barrioToVendedor los usa para el routing al
  // vendedor correcto (Fini para 'Ayres del Pilar', etc.).
  /* DE LA A A LA Z, y por `textContent` (30/9/2026). Lo primero lo pidio Tadeo
     al sumar los 34 barrios de Tigre: un desplegable de 34 en el orden en que
     estan escritos en el codigo no se puede recorrer. Lo segundo es por las
     dudas — hoy estos valores salen del codigo, pero el dia que alguno venga
     de la planilla, concatenarlo al innerHTML seria abrir una puerta que hoy
     no existe. Se ordena una COPIA: `subBarriosList` se usa tal cual en otros
     lados y el orden en que Tadeo los escribio es su orden. */
  (zona.subBarriosList || []).slice().sort(function (a, b) {
    var x = _dirNorm(a), y = _dirNorm(b);
    return x < y ? -1 : (x > y ? 1 : 0);
  }).forEach(function (b) {
    var o = document.createElement('option');
    o.value = b;
    o.textContent = b;
    sel.appendChild(o);
  });
  // 'Otra zona de Pilar' agrega opción "Otro barrio" con input libre para
  // que el cliente escriba la dirección exacta (ej. calle + número).
  /* (2/11/2026) Tambien en la zona de un representante: el cliente escribe su barrio tal cual (Belgrano C, Palermo)
     y el pedido va igual a esa zona (`_vendedorDeBarrio` cae a la zona elegida). */
  if ((zona.isOther || zona.isRed) && !restricted) {
    sel.innerHTML += '<option value="__otro__">' + (zona.isOther ? 'Otro barrio (escribo la dirección)' : 'Otro barrio de esta zona (lo escribo)') + '</option>';
  }

  // Preservar la selección del cliente si sigue siendo válida en la zona nueva
  if (curSubBarrio && Array.from(sel.options).some(function(o){ return o.value === curSubBarrio; })) {
    sel.value = curSubBarrio;
  }

  var info = $id('pilar-restriccion-info');
  if (info) info.style.display = restricted ? '' : 'none';
}
function onPilarBarrioChange() {
  var val = $id('f-pilar-barrio').value;
  var fieldOtro = $id('field-pilar-otro');
  if (fieldOtro) fieldOtro.style.display = val === '__otro__' ? '' : 'none';
  // Sincronizar con el barrio guardado del modal
  if (val) {
    var match = BARRIOS_PILAR_MODAL.filter(function(b) { return b.val === val; })[0];
    var nombre = match ? match.nombre : val;
    selectedPilarBarrio = val;
    selectedPilarBarrioName = nombre;
    try { localStorage.setItem('maleu_pilar_barrio', JSON.stringify({ val: val, nombre: nombre, ts: Date.now() })); } catch(e) {}
  }
  updatePilarVendedorLabel();
  updatePilarDiasEntrega();
  updatePromoBar();
  _updateZoneChip();
  _pintarHeroEntregas();
  /* Sorrentinos bloqueados en Ayres del Pilar: sacarlos del carrito y
     re-renderizar catálogo + nav (oculta o reaparece la categoría y sus chips
     según el barrio). renderCatalog() ya repinta el nav y los tiles.

     LA CARNE YA NO SE SACA (30/9/2026): se vende en los barrios con vendedor
     desde que la hoja Red tiene columnas de kilos. El aviso que estaba acá
     —"la carne la entregamos nosotros: en los barrios con vendedor no está"—
     se fue con el bloqueo. `_purgeCartBloqueados` sigue contando piezas por si
     algún día vuelve a haber un producto por peso que un barrio no pueda
     recibir; hoy ese contador siempre da 0. */
  var _sacadas = _purgeCartBloqueados();
  if (typeof _sacadas === 'number' && _sacadas > 0) {
    toast('⚠️ Lo que tenías de carne salió de tu carrito: en tu barrio no lo entregamos', 5000);
  }
  if (typeof renderCatalog === 'function') renderCatalog();
  // Si cambió Red ↔ no-Red, el cap de stock puede cambiar — refrescar
  _ensureCartFitsDate();
  updateStockDisplay();
  updateUI();
  updateShippingBar();
}
// Si el barrio tiene vendedor Red asignado, limitar días de entrega a Viernes
function updatePilarDiasEntrega() {
  if (currentZone !== 'pilar') return;
  // Re-renderiza el calendario con los días habilitados según el vendedor asignado al barrio.
  renderDayPicker();
}
function updatePilarVendedorLabel() {
  var label = $id('pilar-vendedor-label');
  if (!label) return;
  var val = $id('f-pilar-barrio').value;
  var text = '';
  if (val === '__otro__') {
    var otro = ($id('f-direccion') && $id('f-direccion').value || '').trim();
    if (otro) text = 'Te lo entrega Maleu';
  } else if (val) {
    var v = barrioToVendedor[_dirNorm(val)];
    if (v && v.nombre) text = 'El vendedor es ' + v.nombre;
  }
  if (text) { label.textContent = text; label.style.display = ''; }
  else { label.textContent = ''; label.style.display = 'none'; }
  // Si ya eligió método de pago, re-evaluar visibilidad del alias maleump
  if (typeof onPagoChange === 'function') onPagoChange();
}

/* ── ZONA + FECHA (modal de bienvenida) ── */
/* ── EL FONDO SE QUEDA QUIETO ──────────────────────────────────────
   Lo pidio Tadeo el 10/9/2026: "cuando pongo ver pedido... lo que esta atras
   deberia estar estable y fijo, y no se deberia poder scrollear".

   Habia DOS mecanismos conviviendo y solo uno funciona en el iPhone:

   | quien              | usaba                          | frena en iOS |
   | modal de zona      | clase modal-open (html + body) | SI           |
   | carrito, combo,    | body.style.overflow='hidden'   | NO           |
   | envio, menu        |                                |              |

   `overflow:hidden` sobre el body lo IGNORA Safari en iOS — por eso se notaba
   justo en el carrito, que es el que mas se abre. Lo que sirve es la clase,
   que ademas pone `touch-action:none`, o sea que tampoco responde al dedo.

   Lleva la CUENTA DE QUIEN lo pidio, con nombre, y no un contador ni un
   booleano: los paneles se superponen (desde el carrito se va al formulario y
   encima aparece el overlay de envio) y ademas hay cierres que corren sin que
   ese panel estuviera abierto. Con un contador, ese cierre de mas le devolveria
   el scroll al fondo con OTRO panel todavia abierto; con nombres, cerrar dos
   veces el combo no le saca el bloqueo al carrito. */
var _fondoQuietoPor = {};
function _fondoQuieto(quien, bloquear) {
  if (bloquear) _fondoQuietoPor[quien] = true;
  else delete _fondoQuietoPor[quien];
  var on = false;
  for (var k in _fondoQuietoPor) { if (_fondoQuietoPor.hasOwnProperty(k)) { on = true; break; } }
  document.body.classList.toggle('modal-open', on);
  document.documentElement.classList.toggle('modal-open', on);
}

function _setOverlay(show) {
  var ov = $id('loc-overlay');
  if (!ov) return;
  ov.classList.toggle('hidden', !show);
  _fondoQuieto('zona', show);
  if (!show) _catalogoALaVista();
}

/* ═══════════════════════════════════════════════════════════════════
   LA TIENDA ABRE EN EL CATALOGO (23/9/2026)

   Hasta hoy el catalogo arrancaba tapado por el modal: zona, y despues
   fecha. Para alguien de Estancias eran 2 pantallas antes de ver un precio;
   para alguien de Pilar, 4 (zona, zona de Pilar, barrio, fecha). Tadeo,
   mirando entrar a un cliente nuevo: "es bastante dificil el flujo...
   demasiada informacion 'de donde sos', 'cuando queres que te entregue'. Lo
   primero que quieren es ver que vendo y que precios tengo".

   La zona y la fecha son para ENTREGAR, no para MIRAR. Preguntarlas antes
   es pedirle el domicilio a alguien que todavia no entro al local. Ahora:

     entra        -> el catalogo entero, con precios, sin nada encima
     primer "+"   -> una pantalla, tres botones: donde entregamos
     el dia       -> en el formulario, que es donde ya esta decidiendo

   Mientras no elige, la tienda trabaja con una zona PROVISORIA —Estancias,
   el catalogo mas grande y de donde sale la mayor parte de las ventas— que
   NO se guarda en localStorage: el cliente no eligio nada, y guardarla seria
   decidir por el. Todo lo que seria una afirmacion sobre su zona se calla
   hasta que elija: los dias de entrega del hero y la franja del 10% (que en
   un barrio con vendedor no aplica).

   Sin fecha elegida `getStockMode()` devuelve 'ilimitado', asi que el
   catalogo se ve completo y sin carteles de "Sin stock" — que es justo lo
   que vino a ver. El tope real entra cuando elige el dia en el formulario:
   `selectDayPicker` llama a `setDeliveryDate`, y de ahi cuelga
   `_ensureCartFitsDate`, que recorta y lo dice.
   ═══════════════════════════════════════════════════════════════════ */
var ZONA_PROVISORIA = 'estancias';
var zonaProvisoria = false;
var _zonaOrigen = 'entrada';   // de donde salio la pregunta, para medirla
var _zonaPend = null;          // lo que el cliente estaba haciendo cuando se le pregunto

/* La puerta. Devuelve true si FRENO lo que se estaba por hacer — el que la
   llama tiene que cortar ahi —, y corre `seguir` cuando la zona ya quedo
   elegida.

   Va en las funciones que el cliente toca (addToCart, togglePieza, los
   combos) y no adentro de modifyCart: para retomar hay que volver a hacer lo
   MISMO que pidio, y eso solo lo sabe la funcion de arriba. */
function _pedirZonaAntes(seguir, motivo) {
  if (!zonaProvisoria) return false;
  _zonaPend = seguir || null;
  _track('zona_pedida', { motivo: motivo || 'agregar' });
  showZoneModal('agregar');
  return true;
}
/* Un solo lugar cierra el modal con la zona ya completa. Si el cliente venia
   de tocar "+ Agregar" se retoma eso y NO se sube arriba de todo: esta
   mirando ese producto. */
function _cerrarModalZona() {
  _setOverlay(false);
  var seguir = _zonaPend; _zonaPend = null;
  if (seguir) { seguir(); return; }
  window.scrollTo(0, 0);
}
/* El producto puede no existir en la zona recien elegida. Pasa de verdad:
   entra por el catalogo provisorio de Estancias, toca un pack y elige Clubes,
   que tiene otro catalogo. Agregarlo igual meteria en el carrito algo que la
   pantalla no muestra. */
function _enLaZona(id) {
  return getActiveProducts().some(function (p) { return String(p.id) === String(id); });
}
function _noEstaEnEstaZona(nombre) {
  var z = ZONAS[currentZone];
  toast('⚠️ ' + (nombre || 'Eso') + ' no lo tenemos en ' + ((z && z.nombre) || 'esta zona'), 4000);
}
/* El cartel de arriba del catalogo, mientras la zona sea provisoria. */
function _updateZonaCta() {
  var cta = $id('zona-cta'); if (!cta) return;
  cta.hidden = !zonaProvisoria;
}
/* "Entro al catalogo", una vez por visita. Antes esto lo marcaba
   `select_zone`, porque elegir zona ERA entrar. Ahora se entra sin elegir
   nada, asi que el momento es otro y el evento tambien — si no, el publico de
   remarketing de Meta se quedaria solo con los que eligieron zona, y el
   denominador para medir este cambio no existiria. */
var _vioCatalogo = false;
function _catalogoALaVista() {
  if (_vioCatalogo) return;
  _vioCatalogo = true;
  _track('ver_catalogo', { zone: currentZone, provisoria: zonaProvisoria ? 1 : 0 });
}

function setZone(zone) {
  currentZone = zone;
  zonaProvisoria = false;
  localStorage.setItem('maleu_zone', zone);
  _track('select_zone', { zone: zone, origen: _zonaOrigen });
  applyZone();
  // Clubes: la entrega es siempre Viernes "a coordinar" en la puerta del
  // club, no tiene sentido preguntar fecha. Se setea automáticamente.
  if (zone === 'clubes') {
    _setClubesDefaultDate();
    _cerrarModalZona();
    return;
  }
  // Pilar: cuando el cliente elige Pilar EXPLÍCITAMENTE desde el modal,
  // siempre mostrar el paso barrio (puede que quiera cambiarlo). El skip
  // del paso barrio solo aplica en el INIT cuando ya entra con zona+barrio
  // guardados y NO está pasando por el modal de zona.
  if (zone === 'pilar') {
    welcomeShowBarrioStep();
    return;
  }
  /* El paso de fecha ya no es parte de la entrada (23/9/2026). Si el cliente
     tenia una fecha guardada y vigente se respeta; si no, entra sin fecha —el
     catalogo se ve entero— y el dia lo elige en el formulario o desde el
     chip 📅. */
  if (!_loadSavedDate()) _olvidarFecha();
  _cerrarModalZona();
}
function welcomeShowBarrioStep() {
  _hideAllSteps();
  var step = $id('loc-step-barrio');
  if (step) step.style.display = '';
  renderWelcomeBarrioGrid();
}
function welcomeBackFromDate() {
  /* Botón "← Volver" del paso fecha. Desde el 23/9/2026 a ese paso se llega
     SOLO desde el chip 📅, asi que volver es cerrar: mandarlo a reelegir zona
     y barrio —que es lo que hacia— seria devolverle el interrogatorio que
     este cambio vino a sacar. */
  _setOverlay(false);
}
function renderWelcomeBarrioGrid() {
  var grid = $id('loc-barrios-grid');
  if (!grid) return;
  grid.innerHTML = BARRIOS_PILAR_MODAL.filter(function(b){ return !_barrioOculto(b.val); }).map(function(b) {
    var classes = ['loc-zona-card'];
    if (b.isRed) classes.push('is-red');
    if (b.isOther) classes.push('is-other');
    // Badge del vendedor: solo el nombre. La "Otra zona" la entrega Maleu y usa
    // estilo naranja. En la tienda no se nombra a Tadeo (13/9/2026): es una marca.
    var badgeCls = 'loc-zona-vendedor' + (b.isOther ? ' is-maleu' : '');
    var badge = '<span class="' + badgeCls + '">' + (b.badge || '') + '</span>';
    var subBarrios = b.subBarrios ? '<span class="loc-zona-sub">' + b.subBarrios + '</span>' : '';
    // Escapo comillas simples del nombre para el onclick
    var valEsc = b.val.replace(/'/g, "\\'");
    var nombreEsc = b.nombre.replace(/'/g, "\\'");
    return '<button type="button" class="' + classes.join(' ') + '"'
         + ' onclick="setPilarBarrio(\'' + valEsc + '\',\'' + nombreEsc + '\')">'
         + '<div class="loc-zona-head">'
         +   '<span class="loc-zona-name">' + _ico('pin') + b.nombre + '</span>'
         +   badge
         + '</div>'
         + subBarrios
         + '</button>';
  }).join('');
}
/* Paso 2 del welcome: el cliente eligió una ZONA canonical (Tortugas /
   Ayres / Manzanares / Otra). Guardamos la zona y avanzamos al paso 3
   (sub-barrio) — no vamos directo a fecha porque ahora el cliente debe
   elegir su barrio específico dentro de la zona. */
function setPilarBarrio(val, nombre) {
  _guardarPilarZona(val, nombre);
  welcomeShowSubBarrioStep();
}
/* GUARDAR SE SEPARO DE AVANZAR DE PASO (28/9/2026), porque ahora hay dos
   caminos: el de los pasos —que guarda y avanza— y el buscador de direccion,
   que resuelve zona, barrio y sub barrio de una sola vez y no tiene adonde
   avanzar. Sin separarlos, el buscador tendria que llamar al paso siguiente y
   cerrarlo enseguida: un parpadeo, y una copia de este guardado esperando a
   desincronizarse. */
function _guardarPilarZona(val, nombre) {
  selectedPilarZona = val;
  selectedPilarZonaName = nombre;
  try {
    localStorage.setItem('maleu_pilar_zona', JSON.stringify({
      val: val, nombre: nombre, ts: Date.now()
    }));
  } catch(e) {}
  // Refresca el dropdown del form (los sub-barrios de la zona nueva).
  if (typeof renderPilarBarrios === 'function') renderPilarBarrios();
  _updateZoneChip();
}

/* Paso 3 del welcome: el cliente eligió el sub-barrio dentro de la zona.
   Con eso la zona esta completa y se cierra: desde el 23/9/2026 no hay paso
   de fecha atras. */
function setPilarSubBarrio(val, nombre) {
  selectedPilarBarrio = val;
  selectedPilarBarrioName = nombre || val;
  try {
    localStorage.setItem('maleu_pilar_barrio', JSON.stringify({
      val: val, nombre: nombre || val, ts: Date.now()
    }));
  } catch(e) {}
  var sel = $id('f-pilar-barrio');
  if (sel) {
    sel.value = val;
    if (typeof onPilarBarrioChange === 'function') onPilarBarrioChange();
  }
  _updateZoneChip();
  if (!_loadSavedDate()) _olvidarFecha();
  _cerrarModalZona();
}

/* Muestra el paso 3 (sub-barrio) con las cards individuales de la zona
   elegida. Se llama desde setPilarBarrio (avance normal) o desde el
   botón "← Cambiar barrio" del paso fecha si el cliente vuelve. */
function welcomeShowSubBarrioStep() {
  _hideAllSteps();
  var step = $id('loc-step-subbarrio');
  if (step) step.style.display = '';
  renderWelcomeSubBarrioGrid();
}

function renderWelcomeSubBarrioGrid() {
  var grid = $id('loc-subbarrios-grid');
  if (!grid) return;
  var zona = _getPilarZonaActual();
  if (!zona) { grid.innerHTML = ''; return; }
  var subs = (zona.subBarriosList || []).slice();
  // 'Otra zona': agregamos "Otro barrio" con input libre (mismo comportamiento
  // que en el dropdown del form).
  var cards = subs.map(function(nombre) {
    var valEsc = nombre.replace(/'/g, "\\'");
    var nombreEsc = nombre.replace(/'/g, "\\'");
    return '<button type="button" class="loc-zona-card is-simple"'
         + ' onclick="setPilarSubBarrio(\'' + valEsc + '\',\'' + nombreEsc + '\')">'
         +   '<span class="loc-zona-name">' + _ico('pin') + nombre + '</span>'
         + '</button>';
  });
  if (zona.isOther) {
    cards.push(
      '<button type="button" class="loc-zona-card is-simple is-other"'
    + ' onclick="setPilarSubBarrio(\'__otro__\',\'Otro barrio\')">'
    +   '<span class="loc-zona-name">' + _ico('pin') + 'Otro barrio</span>'
    +   '<span class="loc-zona-sub">Escribís la dirección al confirmar</span>'
    + '</button>'
    );
  }
  grid.innerHTML = cards.join('');
}

function _loadSavedPilarZona() {
  try {
    var raw = JSON.parse(localStorage.getItem('maleu_pilar_zona') || 'null');
    if (!raw || !raw.val) return false;
    selectedPilarZona = raw.val;
    selectedPilarZonaName = raw.nombre || '';
    return true;
  } catch(e) { return false; }
}
function _loadSavedPilarBarrio() {
  try {
    var raw = JSON.parse(localStorage.getItem('maleu_pilar_barrio') || 'null');
    if (!raw || !raw.val) return false;
    selectedPilarBarrio = raw.val;
    selectedPilarBarrioName = raw.nombre || '';
    var sel = $id('f-pilar-barrio');
    if (sel) {
      sel.value = raw.val;
      if (typeof onPilarBarrioChange === 'function') onPilarBarrioChange();
    }
    _updateZoneChip();
    return true;
  } catch(e) { return false; }
}
function _setClubesDefaultDate() {
  // Próximo Viernes (a coordinar). Marcamos como flexible para que no
  // muestre el chip "📅 Fecha" y para que el stock siempre sea abierto.
  var fri = _getNextDeliveryOf('clubes', 'Viernes');
  selectedDateIsFlexible = true;
  if (fri) {
    selectedDeliveryDate = fri.iso;
    selectedDeliveryDayName = fri.dayName;
  }
  try {
    localStorage.setItem('maleu_delivery_date', JSON.stringify({
      iso: selectedDeliveryDate, dayName: selectedDeliveryDayName,
      flexible: true, zone: 'clubes', ts: Date.now()
    }));
  } catch(e) {}
  _updateDateChip();
  _preselectDayPicker();
}
/* ?nuevo=1 — VOLVER A SER UN CLIENTE NUEVO (28/9/2026)

   Tadeo, probando el modal: "ya cargue que soy de estancias y no puedo, quiero
   ser un usuario nuevo para la tienda". La zona, los datos del cliente, el
   ultimo pedido y la copia del inventario viven en `localStorage`, asi que la
   segunda visita nunca vuelve a ser la primera — y la primera es justo la que
   hay que mirar, porque es la del cliente que no nos conoce.

   SOLO CORRE EN LOCAL, y no es precaucion de mas: en produccion este parametro
   seria un link que le borra a cualquiera su nombre, su telefono y su ultimo
   pedido con solo abrirlo. Aca no existe — `maleu.com.ar` ni lo mira.

   Va arriba de todo: si corriera despues, la tienda ya leyo la zona guardada y
   dibujo el catalogo con ella. */
(function () {
  try {
    var local = location.hostname === '127.0.0.1' || location.hostname === 'localhost';
    if (!local || location.search.indexOf('nuevo=1') < 0) return;
    localStorage.clear();
    sessionStorage.clear();
    var u = new URL(location.href);
    u.searchParams.delete('nuevo');
    /* `replace` y no `href`: sin esto, el volver del navegador te trae de nuevo
       al link que limpia, y limpia otra vez. */
    location.replace(u.pathname + u.search + u.hash);
  } catch (e) {}
})();

/* ══════════ EL MODAL DE ZONA ES UN BUSCADOR DE DIRECCION (28/9/2026) ══════════

   Tadeo, mirando la tienda en incognito: "que el modal de zona sea uno comun y
   corriente como cualquier otra tienda... arranquemos a comportarnos como una
   tienda online seria y profesional".

   EL PROBLEMA NO ERA EL DISENO, ERA LA PREGUNTA. Hasta hoy el modal preguntaba
   "¿sos de Estancias, de Pilar o de un club?" — que es como organizamos
   NOSOTROS el reparto, no algo que el cliente sepa contestar. Alguien de El
   Lucero no tiene por que saber que eso es "Tortugas y alrededores" y que lo
   atiende Marcos. Eran hasta cuatro pantallas antes de ver un precio.

   Ahora se pregunta lo unico que el cliente sabe: donde vive. Escribe su
   barrio, y la zona, el vendedor, los dias, el envio y el alias los resolvemos
   por detras.

   LA LISTA SE DERIVA, NO SE ESCRIBE. Sale de `BARRIOS_PILAR_MODAL` —la misma
   que arma los pasos y el desplegable del formulario— mas los barrios que
   llegan de la planilla (`action=vendedores`). Una lista escrita a mano seria
   una segunda copia esperando a quedar vieja el dia que entre un vendedor.

   CLUBES NO ESTA, a proposito. Tadeo, el 28/9: "maleu ahora es 100% para
   consumidor final... que nos pidan las cantidades por WhatsApp y nosotros
   hacemos el autopedido". El canal sigue vivo y la zona sigue funcionando por
   link directo —son 87 pedidos desde febrero y no se le rompe la tienda a
   nadie que tenga el link guardado—, pero deja de ser una puerta publica. */

/* Los destinos que el buscador conoce. `txt` es lo que el cliente escribe. */
function _dirDestinos() {
  var out = [
    { txt: 'Estancias del Pilar', zona: 'estancias', grupo: 'Estancias' },
    { txt: 'Estancias del R\u00edo', zona: 'estancias', privado: 'Estancias del R\u00edo', grupo: 'Estancias' }
  ];
  BARRIOS_PILAR_MODAL.forEach(function (b) {
    if (_barrioOculto(b.val)) return;
    (b.subBarriosList || []).forEach(function (sub) {
      if (out.some(function (d) { return _barrioLoose(d.txt) === _barrioLoose(sub); })) return;   /* (3/11/2026) Azurra = Azzurra */
      out.push({ txt: sub, zona: 'pilar', pz: b.val, pzNombre: b.nombre, sub: sub,
                 grupo: b.region || 'Pilar' });
    });
  });
  /* Los que llegan de la planilla y todavia no estan en la lista de arriba.
     Asi un barrio nuevo de un vendedor se busca sin tocar el codigo.

     MENOS LA ZONA CANONICA (30/9/2026). La col "Barrios" de la hoja Vendedores
     arranca con la zona —"Tortugas y alrededores", "Ayres y alrededores"— y eso
     no es una direccion: es como agrupamos NOSOTROS el reparto. Nadie vive en
     "Ayres y alrededores", y al cliente de El Lucero no le dice nada. Tadeo, al
     ver la lista: "sacá tortugas y alrededores y ayres y alrededores".

     Un barrio que ademas se llama como su zona —Manzanares— sigue apareciendo,
     porque esta escrito en su propio `subBarriosList` unas lineas mas arriba.
     Esa diferencia no se puede deducir de los datos: hay que declararla. */
  Object.keys(barrioToVendedor || {}).forEach(function (k) {
    var v = barrioToVendedor[k];
    if (!v || !v.barrio) return;
    if (v.zonaCanon && _dirNorm(v.barrio) === _dirNorm(v.zonaCanon)) return;
    var ya = out.some(function (d) { return _barrioLoose(d.txt) === _barrioLoose(v.barrio); });
    if (ya) return;
    var zc = v.zonaCanon || '__otro__';
    var zona = BARRIOS_PILAR_MODAL.filter(function (b) { return b.val === zc; })[0];
    out.push({ txt: v.barrio, zona: 'pilar', pz: zc, pzNombre: (zona && zona.nombre) || zc, sub: v.barrio,
               grupo: (zona && zona.region) || 'Pilar' });
  });
  /* POR ZONA, Y DE LA A A LA Z ADENTRO DE CADA UNA (30/9/2026).

     La primera version ordenaba A-Z a secas, y Tadeo lo vio en la tienda: con
     los 34 de Tigre sumados, arriba de todo quedaban "Ayres del Pilar",
     "Azzurra" y "Cerrillos", y Estancias del Pilar —de donde sale la mayor
     parte de la venta— caia septimo, enterrado entre barrios de vendedores.

     Una persona reconoce su ZONA antes que su barrio, asi que el grupo es lo
     que la orienta y el A-Z es lo que la deja encontrar adentro. Estancias va
     primero porque es el mercado principal; el resto, por el orden en que se
     fueron sumando.

     Se ordena por el texto normalizado y no con localeCompare a secas: asi
     "Ángeles" cae en la A y no despues de la Z. */
  var ORDEN = ['Estancias', 'Pilar', 'Tigre'];
  var pos = function (g) {
    var i = ORDEN.indexOf(g || 'Pilar');
    return i === -1 ? ORDEN.length : i;   // un grupo nuevo va al final, no arriba
  };
  out.sort(function (a, b) {
    var ga = pos(a.grupo), gb = pos(b.grupo);
    if (ga !== gb) return ga - gb;
    var x = _dirNorm(a.txt), y = _dirNorm(b.txt);
    return x < y ? -1 : (x > y ? 1 : 0);
  });
  return out;
}

/* Sin acentos y en minuscula: quien escribe "rio" tiene que encontrar "R\u00edo". */
function _dirNorm(t) {
  return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}

function _dirCoinciden(texto) {
  var q = _dirNorm(texto);
  var todos = _dirDestinos();
  if (!q) return todos;
  /* Los que EMPIEZAN con lo escrito van primero: quien tipea "los" espera
     "Los Alcanfores" antes que "Ayres del Pilar". */
  /* (3/11/2026) Tambien sin letras dobles ni puntos: «Azurra» tiene que encontrar «Azzurra». */
  var q2 = _barrioLoose(texto);
  var empieza = [], contiene = [];
  todos.forEach(function (d) {
    var n = _dirNorm(d.txt), n2 = _barrioLoose(d.txt);
    if (n.indexOf(q) === 0 || (q2 && n2.indexOf(q2) === 0)) empieza.push(d);
    else if (n.indexOf(q) >= 0 || (q2 && n2.indexOf(q2) >= 0)) contiene.push(d);
  });
  return empieza.concat(contiene);
}

function dirBuscar() {
  var inp = $id('dir-input'), lista = $id('dir-lista');
  if (!inp || !lista) return;
  var res = _dirCoinciden(inp.value);
  lista.innerHTML = '';
  /* LOS ENCABEZADOS DE ZONA van SOLO con la lista completa (30/9/2026).
     Buscando, el orden deja de ser el de la lista —los que EMPIEZAN con lo
     escrito van primero— asi que un encabezado arriba de un resultado de otra
     zona mentiria. Con 57 barrios, la lista sin buscar es la que hay que poder
     recorrer con el dedo; la filtrada ya es corta. */
  var conGrupos = !_dirNorm(inp.value);
  var grupoAnterior = '';
  res.forEach(function (d, i) {
    if (conGrupos) {
      var g = d.grupo || 'Pilar';
      if (g !== grupoAnterior) {
        grupoAnterior = g;
        var h = document.createElement('div');
        h.className = 'dir-grupo';
        h.textContent = g;
        /* No es un boton y no se puede tocar: es un rotulo. */
        h.setAttribute('aria-hidden', 'true');
        lista.appendChild(h);
      }
    }
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'dir-op';
    b.onclick = function () { _dirElegir(d); };
    var n = document.createElement('span');
    n.className = 'dir-op-nombre';
    n.textContent = d.txt;            // sale de la planilla: nunca por innerHTML
    var s2 = document.createElement('span');
    s2.className = 'dir-op-dato';
    s2.textContent = _dirResumen(d);
    b.appendChild(n); b.appendChild(s2);
    lista.appendChild(b);
  });
  /* SIEMPRE AL FINAL, tambien cuando no hay ninguna coincidencia: el que vive
     en un barrio que no tenemos cargado no se puede quedar sin salida. */
  var otro = document.createElement('button');
  otro.type = 'button';
  otro.className = 'dir-op dir-op-otro';
  otro.onclick = _dirOtro;
  var on = document.createElement('span');
  on.className = 'dir-op-nombre';
  on.textContent = res.length ? 'No encuentro mi barrio' : 'Mi barrio no est\u00e1 en la lista';
  var od = document.createElement('span');
  od.className = 'dir-op-dato';
  od.textContent = 'Escribilo vos \u00b7 Entregas mi\u00e9rcoles y viernes';
  otro.appendChild(on); otro.appendChild(od);
  lista.appendChild(otro);
}

/* SOLO LOS DIAS, NO EL ENVIO (28/9/2026). La primera version decia tambien
   cuanto salia el envio de cada barrio, y Tadeo lo saco apenas lo vio:
   "sacaria el envio, solo mostraria los dias de entrega".

   Tiene razon y es la misma idea que el resto del rediseno: el precio del
   envio ahi es ruido, y encima es lo primero que lee alguien que todavia no
   miro un solo producto. El envio se ve igual en el carrito, cuando ya sabe
   que esta comprando. Lo que si sirve para elegir el barrio es cuando
   entregamos ahi. */
function _dirResumen(d) {
  if (d.zona === 'estancias') return 'Entregas lun, mi\u00e9, vie, s\u00e1b y dom';
  var zona = BARRIOS_PILAR_MODAL.filter(function (b) { return b.val === d.pz; })[0] || {};
  /* Los dias salen de la zona, no de un texto escrito a mano: el de Fede
     entrega viernes y sabado, y el buscador es donde el cliente lo lee ANTES
     de elegir su barrio. Si dijera "los viernes" para todos, el sabado que la
     tienda si le va a ofrecer despues seria una sorpresa. */
  /* Este renglon habla de DIAS y nada mas. El horario ("a coordinar") sale en
     el calendario, que es donde el cliente elige. Es la misma decision que
     tomo Tadeo el 28/9 con el envio: "sacaria el envio, solo mostraria los
     dias de entrega" — lo que sobra acá es lo primero que lee alguien que
     todavia no miro un producto. */
  if (zona.isRed) return 'Entregas ' + _diasEnPalabras(_diasDeZonaRed(zona));
  return 'Entregas mi\u00e9rcoles y viernes';
}

/* Resuelve zona + zona de Pilar + barrio de una sola vez y cierra. */
function _dirElegir(d) {
  if (d.zona === 'estancias') {
    setZone('estancias');
    /* LO QUE YA DIJO NO SE LE VUELVE A PREGUNTAR (28/9/2026).

       Tadeo, probando el flujo: "recien puse que soy de Estancias del Pilar y
       en el formulario me aparece para elegir mi barrio privado". Tenia razon:
       el buscador y el campo "Barrio Privado" del formulario preguntan
       exactamente lo mismo, y preguntarlo dos veces es de un formulario, no de
       una tienda.

       Queda marcado, no escondido: si se equivoco al elegir, lo corrige ahi
       mismo. Lo que se saca es el trabajo, no la posibilidad.

       El SUB barrio (Champagnat Alto, El Golf...) si se sigue pidiendo, y no
       es lo mismo: el buscador nunca lo pregunto, y es lo que necesita el que
       reparte para encontrar la casa. */
    var privado = d.privado || d.txt;
    var bp = $id('f-barrio-privado');
    /* SOLO SI CAMBIA, Y RECUPERANDO EL SUB BARRIO.

       El `change` de este campo repuebla la lista de sub barrios
       (`filtrarSubBarrios`), asi que dispararlo cuando el valor YA era ese le
       borra al cliente el sub barrio que `loadClientData` acababa de devolver:
       volvia el barrio privado y el lote, y "Champagnat Alto" quedaba vacio.
       Lo agarro `verificar-datos-cliente.js` en la visita del que vuelve.

       Y cuando si cambia de verdad, se vuelven a cargar los datos guardados:
       `loadClientData` no pisa nada que tenga algo escrito, asi que completa
       el sub barrio sin tocar lo demas. */
    if (bp && privado && bp.value !== privado) {
      for (var i = 0; i < bp.options.length; i++) {
        if (bp.options[i].value === privado) { bp.selectedIndex = i; break; }
      }
      bp.dispatchEvent(new Event('change', { bubbles: true }));
      if (typeof loadClientData === 'function') loadClientData();
    }
    return;
  }
  currentZone = 'pilar';
  zonaProvisoria = false;
  try { localStorage.setItem('maleu_zone', 'pilar'); } catch (e) {}
  _track('select_zone', { zone: 'pilar', origen: _zonaOrigen, barrio: d.sub });
  applyZone();
  _guardarPilarZona(d.pz, d.pzNombre);
  setPilarSubBarrio(d.sub, d.sub);
}

/* "No encuentro mi barrio": lo escribe el cliente y lo entrega Maleu. Tadeo,
   28/9: "el envio sera miercoles o viernes". Es el mismo destino que ya existia
   como "Otra zona de Pilar > Otro barrio", con la diferencia de que ahora se
   llega en un toque en vez de en cuatro. */
/* «MI BARRIO NO ESTA EN LA LISTA» PREGUNTA LA ZONA (2/11/2026). Hasta hoy armaba un pedido de Pilar con lo que se
   escribiera: asi entro Hock con «Palermo» y Salvador eligio Santa Barbara viviendo en Belgrano C. Ahora el cliente
   elige en que zona queda su casa —las de Maleu y las de cada representante, que salen de los datos— y adentro
   escribe su barrio tal cual. Si no cae en ninguna, «todavia no llegamos» y deja su telefono como lead: nunca un
   pedido con un barrio que no es el suyo. */
function _dirOtro() {
  _hideAllSteps();
  var step = $id('loc-step-otrazona');
  if (!step) { _dirOtroPilar(); return; }
  step.style.display = '';
  var grid = $id('otrazona-grid');
  if (!grid) return;
  grid.innerHTML = '';
  var tarjeta = function (titulo, sub, badge, cls, alTocar) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'loc-zona-card ' + (cls || '');
    var h = document.createElement('div'); h.className = 'loc-zona-head';
    var n = document.createElement('span'); n.className = 'loc-zona-name'; n.textContent = titulo;   // de la planilla: nunca por innerHTML
    h.appendChild(n);
    if (badge) { var bd = document.createElement('span'); bd.className = 'loc-zona-vendedor' + (cls === 'is-other' ? ' is-maleu' : ''); bd.textContent = badge; h.appendChild(bd); }
    b.appendChild(h);
    if (sub) { var s = document.createElement('span'); s.className = 'loc-zona-sub'; s.textContent = sub; b.appendChild(s); }
    b.onclick = alTocar;
    grid.appendChild(b);
  };
  BARRIOS_PILAR_MODAL.forEach(function (z, i) {
    if (!z.isRed || _barrioOculto(z.val)) return;
    tarjeta(z.nombre, (z.region || 'Pilar') + (z.subBarrios ? ' \u00b7 ' + z.subBarrios : ''), z.badge, 'is-red', function () { _dirOtroEnZona(i); });
  });
  tarjeta('Otro barrio de Pilar', 'Lo entregamos nosotros \u00b7 mi\u00e9rcoles y viernes', 'Maleu', 'is-other', _dirOtroPilar);
  tarjeta('Mi zona no est\u00e1', 'Todav\u00eda no llegamos: dejanos tu tel\u00e9fono y te avisamos', '', 'is-sin-zona', _dirSinZona);
}
function _dirOtroEnZona(i) {
  var z = BARRIOS_PILAR_MODAL[i];
  if (!z) return;
  var inp = $id('dir-input'), escrito = (inp && inp.value || '').trim();
  currentZone = 'pilar';
  zonaProvisoria = false;
  try { localStorage.setItem('maleu_zone', 'pilar'); } catch (e) {}
  _track('select_zone', { zone: 'pilar', origen: _zonaOrigen, barrio: 'otro:' + z.val });
  applyZone();
  _guardarPilarZona(z.val, z.nombre);
  if (typeof renderPilarBarrios === 'function') renderPilarBarrios();
  setPilarSubBarrio('__otro__', 'Otro barrio');
  var libre = $id('f-direccion');
  if (escrito && libre && !libre.value) { libre.value = escrito; libre.dispatchEvent(new Event('input', { bubbles: true })); }
}
function _dirSinZona() {
  _hideAllSteps();
  var step = $id('loc-step-lead');
  if (step) step.style.display = '';
  var inp = $id('dir-input'), b = $id('lead-barrio');
  if (b && inp && !b.value) b.value = (inp.value || '').trim();
  var m = $id('lead-msg'); if (m) { m.textContent = ''; m.className = 'lead-msg'; }
}
function leadEnviar() {
  var nom = ($id('lead-nombre') || {}).value || '', tel = String(($id('lead-tel') || {}).value || '').replace(/\D/g, ''),
      bar = String(($id('lead-barrio') || {}).value || '').trim(), m = $id('lead-msg'), btn = $id('lead-btn');
  var decir = function (txt, ok) { if (m) { m.textContent = txt; m.className = 'lead-msg' + (ok ? ' ok' : ' err'); } };
  if (tel.length < 10) { decir('Poné tu teléfono con el código de área (por ejemplo 11 3688 7500).'); return; }
  if (!bar) { decir('Contanos tu barrio.'); return; }
  if (btn) btn.disabled = true;
  _tiendaEscribir('tienda_lead', 'tiendaLead', { nombre: String(nom).trim(), tel: tel, barrio: bar })
    .then(function (d) {
      if (d && d.ok) { decir('¡Listo! Te avisamos apenas lleguemos a ' + bar + '.', true); _track('lead_sin_zona', { barrio: bar }); }
      else { decir((d && d.error) || 'No lo pudimos guardar. Probá de nuevo.'); if (btn) btn.disabled = false; }
    })
    .catch(function () { decir('No lo pudimos guardar. Probá de nuevo.'); if (btn) btn.disabled = false; });
}
function _dirOtroPilar() {
  var inp = $id('dir-input');
  var escrito = (inp && inp.value || '').trim();
  currentZone = 'pilar';
  zonaProvisoria = false;
  try { localStorage.setItem('maleu_zone', 'pilar'); } catch (e) {}
  _track('select_zone', { zone: 'pilar', origen: _zonaOrigen, barrio: 'otro' });
  applyZone();
  _guardarPilarZona('__otro__', 'Otra zona de Pilar');
  /* Lo que escribio no se toma como barrio: puede ser media direccion, o el
     nombre de una calle. Va al campo libre del formulario, que es donde el
     cliente lo termina de escribir y donde lo lee el que reparte. */
  setPilarSubBarrio('__otro__', 'Otro barrio');
  if (escrito) {
    /* `f-direccion` es el campo libre que aparece con "Otro barrio", adentro
       de `field-pilar-otro`. Se llena solo si esta vacio: lo que el cliente ya
       haya escrito manda. */
    var libre = $id('f-direccion');
    if (libre && !libre.value) {
      libre.value = escrito;
      libre.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }
}

function showZoneModal(origen) {
  // Reabrir desde el chip "📍", desde el cartel del catalogo, o porque el
  // cliente toco "+ Agregar" sin haber elegido zona todavia.
  _zonaOrigen = origen || 'chip';
  welcomeShowZoneStep();
  _setOverlay(true);
}
function showDateModal() {
  // Reabrir desde el chip "📅 Fecha". En Clubes no aplica (Vie en cancha).
  if (currentZone === 'clubes') return;
  welcomeShowDateStep();
  _setOverlay(true);
}
function welcomeBackToZone() {
  welcomeShowZoneStep();
}
function _hideAllSteps() {
  var ids = ['loc-step-zone', 'loc-step-barrio', 'loc-step-subbarrio', 'loc-step-date', 'loc-step-otrazona', 'loc-step-lead'];
  ids.forEach(function(id) { var el = $id(id); if (el) el.style.display = 'none'; });
}
function welcomeShowZoneStep() {
  _hideAllSteps();
  $id('loc-step-zone').style.display = '';
  /* La lista se pinta al abrir, con todos los barrios a la vista: un campo
     vacio y nada abajo no dice que se puede escribir ahi. No se le pone el
     foco a proposito — en un celular eso levanta el teclado y tapa la lista
     justo cuando el cliente la quiere leer. */
  if (typeof dirBuscar === 'function') dirBuscar();
}
/* Aviso contextual del cutoff, para las zonas que dependen del recorrido del
   viernes (Pilar y Clubes).

   Por qué existe: el cliente frecuente entra con zona y fecha ya guardadas, así
   que este cartel es el único lugar donde nos lee cómo funciona el recorrido. Y
   lo que necesita saber cambia según el día — el reparto es el viernes y los
   pedidos cierran el jueves 12hs (mismo cutoff que _isFridayCutoffPast, el que
   además esconde el viernes del calendario).

   Dónde se muestra: en Pilar, en el paso "¿para cuándo?" del modal. En Clubes
   NO hay paso de fecha (la fecha se asigna sola en _setClubesDefaultDate), así
   que va en el hero, que es lo primero que ven al entrar.

   Devuelve null en Estancias, que no depende de este cutoff. */
/* Sin emoji adelante (23/9/2026). Cada uno viaja con su `tone` —info,
   urgente, entregando— y el tono es el que pinta el cartel de naranja, de
   amarillo o de verde. El ⏰ 📦 📅 🚚 repetia en simbolo lo que el color ya
   decia, y cuatro emojis distintos en cuatro variantes del mismo cartel se
   leen como cuatro avisos distintos. */
function _cutoffNote(zone) {
  zone = zone || currentZone;
  if (!_zonaDependeDelCutoffViernes(zone)) return null;
  var esClub = zone === 'clubes';
  /* "en Pilar y Alrededores" estaba escrito a mano, y desde que existe la zona
     de Tigre (30/9/2026) eso le diria Pilar a alguien de Nordelta. Sale de la
     `region` de su zona canonica cuando la tiene. */
  var _zc = (zone === 'pilar') ? _getPilarZonaActual() : null;
  var donde = esClub ? 'en la puerta del club'
    : (_zc && _zc.region ? 'en ' + _zc.region : 'en Pilar y Alrededores');
  var nowAR = new Date(Date.now() - 3 * 3600 * 1000);
  var dow = nowAR.getUTCDay();      // 0=Dom .. 6=Sáb
  var hour = nowAR.getUTCHours();
  /* Las fechas van escritas (13/9/2026). Hasta ese día el sábado y el domingo
     decían "los pedidos de este viernes ya cerraron" — y un domingo "este
     viernes" es el que viene, que cierra recién el jueves. El cliente leía que
     había llegado tarde a un recorrido que estaba abierto. */
  var hoyMs = Date.UTC(nowAR.getUTCFullYear(), nowAR.getUTCMonth(), nowAR.getUTCDate());
  var dm = function (ms) { var d = new Date(ms); return d.getUTCDate() + '/' + (d.getUTCMonth() + 1); };
  var proxVieMs = hoyMs + ((5 - dow + 7) % 7) * 86400000;   // si hoy es viernes, hoy
  var cierraJue = dm(proxVieMs - 86400000);
  /* Lo que entrega Maleu en Pilar tiene también el miércoles (14/9/2026). El
     miércoles no depende del cierre del jueves: se arma con lo que hay en el
     freezer, igual que un miércoles de Estancias. El cierre es solo del viernes. */
  if (zone === 'pilar' && _pilarEntregaMaleu()) {
    // El próximo viernes que todavía acepta pedidos: el de esta semana, salvo
    // que ya cerró (jueves desde las 12) o que es hoy.
    var sigVieMs = ((dow === 4 && hour >= 12) || dow === 5) ? proxVieMs + 7 * 86400000 : proxVieMs;
    var mieTras = function (ms) { return dm(ms - 2 * 86400000); };   // el miércoles de esa misma semana
    if (dow === 4 && hour < 12) {
      return { tone: 'urgente', html: '<strong>¡Estás a tiempo!</strong> Para mañana viernes ' + dm(proxVieMs) + ' cerramos los pedidos <strong>hoy a las 12 hs</strong>. También entregamos el <strong>miércoles ' + mieTras(proxVieMs + 7 * 86400000) + '</strong>.' };
    }
    if (dow === 5) {
      return { tone: 'entregando', html: '<strong>Hoy estamos entregando</strong> ' + donde + '. Volvemos el <strong>miércoles ' + mieTras(sigVieMs) + '</strong> y el <strong>viernes ' + dm(sigVieMs) + '</strong>: dejanos tu pedido y ya quedás en el recorrido.' };
    }
    if (dow === 4) {
      return { tone: 'info', html: 'Los pedidos para <strong>mañana viernes ya cerraron</strong>. Pedí para el <strong>miércoles ' + mieTras(sigVieMs) + '</strong> o el <strong>viernes ' + dm(sigVieMs) + '</strong>.' };
    }
    return { tone: 'info', html: 'Entregamos los <strong>miércoles y los viernes</strong> ' + donde + '. Para el viernes ' + dm(sigVieMs) + ', pedí hasta el <strong>jueves ' + dm(sigVieMs - 86400000) + ' a las 12 hs</strong>.' };
  }
  // Jueves antes del cierre: última chance para el viernes de mañana.
  if (dow === 4 && hour < 12) {
    return { tone: 'urgente', html: '<strong>¡Estás a tiempo!</strong> Cerramos los pedidos <strong>hoy a las 12 hs</strong> y mañana viernes ' + dm(proxVieMs) + ' salimos a repartir. Dejanos el tuyo y entrás en el recorrido.' };
  }
  // Viernes: hoy es el día. Lo invitamos al recorrido de la semana que viene.
  if (dow === 5) {
    return { tone: 'entregando', html: '<strong>Hoy estamos entregando</strong> ' + donde + '. ¿Querés vivir la experiencia Maleu? El <strong>viernes ' + dm(proxVieMs + 7 * 86400000) + '</strong> volvemos a pasar — dejanos tu pedido ahora y ya quedás en el recorrido.' };
  }
  // Jueves después de las 12: el de mañana ya cerró, entra en el siguiente.
  if (dow === 4) {
    return { tone: 'info', html: 'Los pedidos para <strong>mañana viernes ya cerraron</strong>. Dejanos el tuyo ahora y salís en el recorrido del <strong>viernes ' + dm(proxVieMs + 7 * 86400000) + '</strong>.' };
  }
  // Sábado a miércoles: el próximo viernes está abierto hasta el jueves 12 hs.
  return { tone: 'info', html: 'Entregamos los <strong>viernes</strong> ' + donde + '. Pedí hasta el <strong>jueves ' + cierraJue + ' a las 12 hs</strong> y entrás en el recorrido del <strong>viernes ' + dm(proxVieMs) + '</strong>.' };
}
/* Pinta el aviso en un contenedor. Comparten función el cartel del modal
   (Pilar) y el del hero (Clubes) para que nunca se desincronicen. */
function _renderCutoffNote(el, note, baseClass) {
  if (!el) return;
  if (note) {
    el.className = baseClass + ' ' + note.tone;
    el.innerHTML = note.html;
    el.style.display = '';
  } else {
    el.innerHTML = '';
    el.style.display = 'none';
  }
}

function welcomeShowDateStep() {
  _hideAllSteps();
  var step = $id('loc-step-date');
  step.style.display = '';
  // Etiqueta con la zona elegida
  var z = ZONAS[currentZone];
  var label = step.querySelector('#loc-date-zone-label strong');
  if (label && z) label.textContent = z.nombre;
  // Aviso del cutoff. Acá en la práctica es siempre Pilar: Clubes nunca llega
  // a este paso (ve el mismo aviso en el hero) y Estancias devuelve null.
  _renderCutoffNote($id('loc-date-note'), _cutoffNote(), 'loc-date-note');
  // Render grilla
  renderWelcomeDateGrid();
}
function renderWelcomeDateGrid() {
  var grid = $id('loc-dates-grid');
  if (!grid || !currentZone) return;
  var groups = _getNextDeliveryDatesGrouped(currentZone);
  var html = '';

  // Card "Cualquier día" (flexible) — destacada arriba, ancho completo
  html += '<button type="button" class="loc-any-btn" onclick="setDeliveryDate(\'any\',\'\')" aria-label="Cualquier día">'
        + '<span class="any-icon">🤝</span>'
        + '<span class="any-text"><strong>Cualquier día</strong><small>Sin preferencia: el primero que tengamos</small></span>'
        + '</button>';

  function cardHTML(d, isNext) {
    var classes = ['loc-date-card'];
    if (isNext) classes.push('next');
    if (d.isToday) classes.push('is-today');
    else if (d.isTomorrow) classes.push('is-tomorrow');
    var dayClass = (d.isToday || d.isTomorrow) ? 'dc-day dc-day-flag' : 'dc-day';
    return '<button type="button" class="' + classes.join(' ') + '"'
         + ' onclick="setDeliveryDate(\'' + d.iso + '\',\'' + d.dayName + '\')"'
         + ' aria-label="' + d.dayName + ' ' + d.dayNum + ' de ' + d.monthShort + '">'
         + '<span class="' + dayClass + '">' + d.dayShort + '</span>'
         + '<span class="dc-num">' + d.dayNum + '</span>'
         + '<span class="dc-mon">' + d.monthShort + '</span>'
         + '<span class="dc-time">' + d.timeRange + '</span>'
         + '</button>';
  }

  // Sección: Semana actual
  if (groups.thisWeek.length) {
    html += '<div class="loc-date-section">';
    html += '<div class="loc-date-section-title">Semana actual</div>';
    html += '<div class="loc-date-section-grid">';
    groups.thisWeek.forEach(function(d, i) { html += cardHTML(d, i === 0); });
    html += '</div></div>';
  }

  // Sección: Semana siguiente
  if (groups.nextWeek.length) {
    var firstNext = groups.thisWeek.length === 0; // si no había nada esta semana, marcar la primera
    html += '<div class="loc-date-section">';
    html += '<div class="loc-date-section-title">Semana siguiente</div>';
    html += '<div class="loc-date-section-grid">';
    groups.nextWeek.forEach(function(d, i) { html += cardHTML(d, i === 0 && firstNext); });
    html += '</div></div>';
  }

  // Sección: Para más adelante (acordeón)
  if (groups.later.length) {
    html += '<div class="loc-date-section">';
    html += '<button type="button" class="loc-later-toggle" onclick="toggleLaterSection(this)" aria-expanded="false">';
    html += '<span>Para más adelante</span><span class="chev">▾</span>';
    html += '</button>';
    html += '<div class="loc-later-content" hidden>';
    html += '<div class="loc-date-section-grid">';
    groups.later.forEach(function(d) { html += cardHTML(d, false); });
    html += '</div></div></div>';
  }

  grid.innerHTML = html;
}

function toggleLaterSection(btn) {
  if (!btn) return;
  var expanded = btn.getAttribute('aria-expanded') === 'true';
  btn.setAttribute('aria-expanded', String(!expanded));
  btn.classList.toggle('open', !expanded);
  var content = btn.nextElementSibling;
  if (content) {
    if (expanded) content.setAttribute('hidden', '');
    else content.removeAttribute('hidden');
  }
}

/* Devuelve las próximas fechas de entrega válidas para la zona dada,
   agrupadas por: thisWeek (hasta el Domingo de esta semana),
   nextWeek (Lun-Dom de la semana siguiente), later (todo lo posterior,
   hasta 5 semanas en total). */
function _getNextDeliveryDatesGrouped(zone) {
  var out = { thisWeek: [], nextWeek: [], later: [] };
  var z = ZONAS[zone]; if (!z || !z.horarios) return out;
  var validDays = Object.keys(z.horarios);
  var DAY_NAMES_LONG = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
  var DAY_NAMES_SHORT = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
  var MONTH_SHORT = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];

  // Hoy en hora Argentina (medianoche UTC del día AR)
  var nowAR = new Date(Date.now() - 3 * 3600 * 1000);
  var today = new Date(Date.UTC(nowAR.getUTCFullYear(), nowAR.getUTCMonth(), nowAR.getUTCDate()));
  var todayMs = today.getTime();
  var tomorrowMs = todayMs + 86400000;

  // Lunes de la semana actual (en AR, semana arranca Lun)
  var dow = today.getUTCDay(); // 0=Dom..6=Sáb
  var diffToMonday = (dow + 6) % 7; // si Dom=0 → 6, Lun=1 → 0
  var thisMonday = new Date(today);
  thisMonday.setUTCDate(today.getUTCDate() - diffToMonday);
  var nextMonday = new Date(thisMonday);
  nextMonday.setUTCDate(thisMonday.getUTCDate() + 7);
  var laterStart = new Date(thisMonday);
  laterStart.setUTCDate(thisMonday.getUTCDate() + 14);

  // Durante la restricción Pilar de esta semana, en thisWeek solo se
  // acepta Viernes (Marcos entrega los Vie). El resto de la semana queda
  // fuera. La semana siguiente en adelante NO se filtra.
  var pilarRestricted = (zone === 'pilar' && isPilarRestricted());
  // Barrio con vendedor: solo Vie en TODAS las semanas (los vendedores reparten
  // solamente los viernes). El miércoles es de lo que entrega Maleu, y sin
  // zona elegida tampoco se ofrece: ver _pilarEntregaMaleu.
  var pilarRedOnly = (zone === 'pilar' && !_pilarEntregaMaleu());
  var feriados = FERIADOS_BLOQUEADOS[zone] || [];
  var extras = _extrasDe(zone);
  // Cutoff del Vie de esta semana: si ya pasó, bloquear el Vie en thisWeek.
  // Aplica a Pilar y a Clubes — los dos salen en el recorrido del viernes.
  var pilarFridayBloqueadoFlag = (_zonaDependeDelCutoffViernes(zone) && _isFridayCutoffPast());

  for (var i = 0; i < 35; i++) {
    var d = new Date(today);
    d.setUTCDate(today.getUTCDate() + i);
    var dayName = DAY_NAMES_LONG[d.getUTCDay()];
    var iso = d.toISOString().slice(0,10);
    // Es entrega extra puntual de esa fecha
    var isExtra = extras.some(function(e) { return e.iso === iso; });
    // ¿Día normalmente válido O entrega extra?
    if (validDays.indexOf(dayName) === -1 && !isExtra) continue;
    // Bloqueado por feriado
    if (feriados.indexOf(iso) !== -1) continue;
    /* Si el reparto de ese dia ya salio, no se ofrece: prometer una entrega
       que no puede pasar es peor que no ofrecerla. Ver _cierreDelDiaMs. */
    var cierre = _cierreDelDiaMs(iso, zone);
    if (cierre && cierre <= Date.now()) continue;
    var inThisWeek = d.getTime() < nextMonday.getTime();
    // Filtro de restricción Pilar: solo Vie en thisWeek (las extras también pasan)
    if (pilarRestricted && inThisWeek && dayName !== 'Viernes' && !isExtra) continue;
    /* Barrio con vendedor: SUS dias, todas las semanas. Hasta el 30/9/2026 esto
       era "solo Viernes" escrito literal; ahora sale de la zona, porque a Fede
       se le prometieron viernes y sabado y los otros tres siguen en viernes. */
    if (pilarRedOnly && !isExtra &&
        _diasDeZonaRed(_getPilarZonaActual()).indexOf(dayName) === -1) continue;
    /* Y EL SABADO NO ES DE MALEU. Existe en `horarios` de la zona para que el
       calendario sepa que horario decir, pero en "Otra zona de Pilar" no
       repartimos los sabados: sin esta linea, agregarlo para Fede se lo daba
       tambien a los barrios que entregamos nosotros. */
    if (zone === 'pilar' && !pilarRedOnly && dayName === 'Sábado' && !isExtra) continue;
    // Cutoff Pilar Vie de esta semana ya vencido → no ofrecer ese Vie
    if (pilarFridayBloqueadoFlag && inThisWeek && dayName === 'Viernes' && !isExtra) continue;   /* una entrega extra no tiene el corte del jueves */
    // timeRange: usar el de extra si aplica, sino el del horario normal
    var timeRange;
    if (isExtra) {
      var ex = extras.filter(function(e) { return e.iso === iso; })[0];
      timeRange = ((ex && ex.timeRange) || '19 a 21 hs').replace(/\s*hs/g,'hs');   /* mismo formato que los otros días */
    } else {
      timeRange = _horarioDeZona(zone, dayName).replace(/\s*hs/g,'hs');
    }
    var dms = d.getTime();
    var label;
    if (dms === todayMs) label = 'HOY';
    else if (dms === tomorrowMs) label = 'MAÑANA';
    else label = DAY_NAMES_SHORT[d.getUTCDay()];
    var item = {
      iso: iso,
      dayName: dayName,
      dayShort: label,
      dayNum: d.getUTCDate(),
      monthShort: MONTH_SHORT[d.getUTCMonth()],
      timeRange: timeRange,
      isExtra: isExtra,
      isToday: dms === todayMs,
      isTomorrow: dms === tomorrowMs
    };
    if (inThisWeek) out.thisWeek.push(item);
    else if (d.getTime() < laterStart.getTime()) out.nextWeek.push(item);
    else out.later.push(item);
  }
  return out;
}

/* Devuelve el próximo objeto de fecha de entrega de un día específico
   ("Viernes", etc.) para la zona dada. Usado para el fallback de
   "Cualquier día". */
function _getNextDeliveryOf(zone, targetDayName) {
  var groups = _getNextDeliveryDatesGrouped(zone);
  var all = groups.thisWeek.concat(groups.nextWeek, groups.later);
  for (var i = 0; i < all.length; i++) if (all[i].dayName === targetDayName) return all[i];
  return all[0] || null;
}
function setDeliveryDate(iso, dayName, opts) {
  if (iso === 'any') {
    // "Cualquier día" → flexible. Para el day-picker del form usamos
    // por default el próximo Viernes (la fecha más común y disponible
    // en todas las zonas).
    selectedDateIsFlexible = true;
    var fri = _getNextDeliveryOf(currentZone, 'Viernes') || _getNextDeliveryOf(currentZone, 'Miércoles');
    if (fri) {
      selectedDeliveryDate = fri.iso;
      selectedDeliveryDayName = fri.dayName;
    } else {
      selectedDeliveryDate = null;
      selectedDeliveryDayName = '';
    }
  } else {
    selectedDateIsFlexible = false;
    selectedDeliveryDate = iso;
    selectedDeliveryDayName = dayName;
  }
  try {
    localStorage.setItem('maleu_delivery_date', JSON.stringify({
      iso: selectedDeliveryDate, dayName: selectedDeliveryDayName,
      flexible: selectedDateIsFlexible, zone: currentZone, ts: Date.now()
    }));
  } catch(e) {}
  _setOverlay(false);
  _updateDateChip();
  _ensureCartFitsDate();
  _reservasSegunFecha();
  updateStockDisplay();
  // Pre-rellenar el day-picker del form si corresponde
  _preselectDayPicker();
  // Desde el modal se sube arriba de todo. Desde el boton "Pedir para el vie
  // 18" de una card NO: el cliente esta mirando ese producto.
  if (!(opts && opts.sinScroll)) window.scrollTo(0, 0);
}
/* La fecha que quedo en memoria cuando la guardada ya no vale para esta zona o
   este barrio: sin olvidarla, el chip de arriba seguia diciendo el dia viejo
   detras del paso de fecha, y el tope de stock se calculaba con el. */
function _olvidarFecha() {
  selectedDeliveryDate = null;
  selectedDeliveryDayName = null;
  selectedDateIsFlexible = false;
  _updateDateChip();
}
function _loadSavedDate() {
  try {
    var raw = JSON.parse(localStorage.getItem('maleu_delivery_date') || 'null');
    if (!raw || !raw.iso) return false;
    if (raw.zone && raw.zone !== currentZone) return false;
    var startMs = _deliveryStartMs(raw.iso);
    if (!startMs || startMs < Date.now()) return false; // ya pasó
    // El viernes de esta semana pudo quedar bloqueado por el cutoff del jueves
    // 12hs DESPUÉS de que el cliente lo eligiera. Sin esto, un club que entró
    // el miércoles vuelve el viernes a la tarde y se le respeta la fecha vieja.
    if (_fechaBloqueadaPorCutoff(currentZone, raw.iso)) return false;
    /* Y tiene que ser un dia que esta zona y este barrio ofrecen HOY (14/9/2026).
       Con el miercoles de Pilar pasa de verdad: elige un miercoles en "Otra
       zona", cambia a un barrio con vendedor, y sin esto se le respetaba un dia
       en que ese vendedor no reparte — el chip decia "Mie 16/9" y el pedido no
       tenia con que armarse. Vale igual para un feriado que se bloquea despues.
       "Cualquier dia" no se mira: su fecha es una sugerencia, no una eleccion. */
    if (!raw.flexible) {
      var _of = _getNextDeliveryDatesGrouped(currentZone);
      var _ofrecida = _of.thisWeek.concat(_of.nextWeek, _of.later).some(function (d) { return d.iso === raw.iso; });
      if (!_ofrecida) return false;
    }
    selectedDeliveryDate = raw.iso;
    selectedDeliveryDayName = raw.dayName || '';
    selectedDateIsFlexible = !!raw.flexible;
    _updateDateChip();
    return true;
  } catch(e) { return false; }
}
function _updateDateChip() {
  var chip = $id('date-chip'); if (!chip) return;
  // En Clubes no se muestra el chip de fecha (entrega siempre Vie en cancha)
  if (currentZone === 'clubes') { chip.style.display = 'none'; return; }
  /* Sin fecha elegida el chip INVITA, no se esconde (23/9/2026). Desde que
     el dia no se pregunta al entrar, este es el unico lugar donde el cliente
     ve que todavia esta sin elegir, y por donde lo puede elegir sin bajar
     hasta el formulario. */
  if (!selectedDeliveryDate && !selectedDateIsFlexible) {
    chip.style.display = '';
    _chipIcono(chip, 'cal', 'Elegí el día');
    chip.classList.add('is-pendiente');
    return;
  }
  chip.classList.remove('is-pendiente');
  chip.style.display = '';
  if (selectedDateIsFlexible) {
    _chipIcono(chip, 'cal', 'Cualquier día');
    return;
  }
  var parts = selectedDeliveryDate.split('-');
  if (parts.length !== 3) { _chipIcono(chip, 'cal', 'Fecha'); return; }
  var DAY_NAMES_SHORT = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
  var d = new Date(Date.UTC(+parts[0], +parts[1]-1, +parts[2]));
  _chipIcono(chip, 'cal', DAY_NAMES_SHORT[d.getUTCDay()] + ' ' + (+parts[2]) + '/' + (+parts[1]));
}
/* ══ CUANDO NO ALCANZA EL STOCK, SE EXPLICA Y SE OFRECE SALIDA (28/9/2026) ══

   Tadeo, probando el flujo: puso 15 Pizza Margarita para hoy, el freezer tenia
   7, la tienda recorto a 7 y lo aviso con un toast que "duro menos de un
   segundo". Su pedido: "que el cartel dure y que el cliente tenga la opcion de
   decir: mira, a esas 15 no llegamos, te damos hasta 7, ¿queres agregar algo
   mas?".

   EL RECORTE EN SI ESTA BIEN — no se puede vender lo que no hay en el freezer.
   Lo que estaba mal era como se contaba: un aviso que se va solo en un segundo,
   sin decir QUE producto ni CUANTO quedo, sobre una decision que le cambio el
   pedido. El cliente ve 7 donde habia puesto 15 y no sabe si se equivoco el.

   Y adentro hay una venta: el que quiere 15 pizzas las quiere igual. Si para el
   viernes entran, ofrecerselo es la diferencia entre vender 7 y vender 15. Por
   eso el cartel tiene dos salidas y no un "Entendido". */
var _recortePend = null;

function _ensureCartFitsDate() {
  // Si la fecha elegida activa modo limitado, recortar carrito al stock real (la carne, con cualquier fecha)
  var limitado = isStockLimited();
  if (!limitado && !Object.keys(cart).some(_topeSiempre)) return;
  var recortes = [];
  Object.entries(cart).forEach(function(kv) {
    var id = kv[0], qty = kv[1];
    if (!limitado && !_topeSiempre(id)) return;
    var avail = _stockModoDe(id) === 'llega' ? _capLlega(id) : stockMap[id];   /* (1021) B y C: con lo que llega */
    if (avail !== undefined && qty > avail) {
      var p = PROD_MAP[id];
      recortes.push({ id: id, nombre: (p && p.nombre) || 'Ese producto', pedido: qty, queda: avail });
      if (avail === 0) delete cart[id];
      else cart[id] = avail;
      renderCardFooter(id);
    }
  });
  if (!recortes.length) return;
  updateUI();
  _avisarRecorte(recortes);
}

/* La primera fecha de entrega SIN tope: ahi entra cualquier cantidad, porque
   entra en la compra que le hacemos al proveedor. Es la misma cuenta que ya
   hacia `_fechaParaCombo` adentro, sacada afuera para que no queden dos. */
function _fechaSinTope() {
  var lista = _fechasPosteriores();
  for (var i = 0; i < lista.length; i++) if (lista[i].modo === 'ilimitado') return lista[i].f;
  return null;
}

function _avisarRecorte(recortes) {
  var f = _fechaSinTope();
  _recortePend = { recortes: recortes, f: f };

  var ov = $id('recorte-modal');
  if (!ov) {
    ov = document.createElement('div');
    ov.id = 'recorte-modal';
    ov.className = 'combo-modal-overlay';
    /* Cerrar por afuera es "me quedo con lo que hay", igual que la ×: la fecha
       del pedido no se mueve sin que el cliente lo pida. */
    ov.onclick = function (e) { if (e.target === ov) recorteNo(); };
    ov.innerHTML = '<div class="combo-modal fecha-modal" role="dialog" aria-modal="true" aria-labelledby="recorte-t">' +
      '<button class="combo-modal-close" type="button" onclick="recorteNo()" aria-label="Cerrar">×</button>' +
      '<div id="recorte-content"></div></div>';
    document.body.appendChild(ov);
  }

  var cuando = _paraCuando(selectedDeliveryDate);
  var filas = recortes.map(function (r) {
    return '<li class="recorte-fila"><span class="recorte-prod"></span>' +
           '<span class="recorte-num">' + (r.queda === 0
             ? 'no queda ninguna'
             : 'pediste ' + r.pedido + ' · te dejamos <strong>' + r.queda + '</strong>') + '</span></li>';
  }).join('');

  var titulo = recortes.length === 1
    ? 'Para ' + cuando + ' no llegamos con todo'
    : 'Para ' + cuando + ' no llegamos con algunas cosas';

  var html =
    '<div class="combo-modal-head"><div>' +
      '<div class="combo-modal-title" id="recorte-t">' + titulo + '</div>' +
      '<div class="combo-modal-desc">Te dejamos lo que tenemos en el freezer para ese día.</div>' +
    '</div></div>' +
    '<ul class="recorte-lista">' + filas + '</ul>';

  if (f) {
    var nueva = _paraCuando(f.iso);
    var aNueva = nueva === 'mañana' ? 'a mañana' : 'al ' + nueva.slice(3);
    html += '<p class="fecha-modal-txt">Si los querés todos, <strong>para ' + nueva +
              ' los tenemos completos</strong>.</p>' +
            '<button class="fecha-modal-si" type="button" onclick="recorteMover()">Pedir todo ' + aNueva + '</button>' +
            '<button class="fecha-modal-no" type="button" onclick="recorteNo()">Seguir con lo que hay para ' + cuando + '</button>' +
            /* LA TERCERA SALIDA (29/9/2026). Tadeo: "asi como me aparecio la
               opcion de pedir para el viernes, faltaria la opcion de volver al
               catalogo y completar con otras cosas".

               Las otras dos lo dejan adentro del checkout: una mueve la fecha
               y la otra se conforma con lo que hay. Faltaba la del que dice
               "ok, entendi, pero entonces dejame llenar el pedido con otra
               cosa" — que es la que mas vende de las tres. */
            '<button class="fecha-modal-no recorte-volver" type="button" onclick="recorteAlCatalogo()">Volver al cat\u00e1logo y agregar otra cosa</button>';
  } else {
    html += '<button class="fecha-modal-si" type="button" onclick="recorteNo()">Seguir comprando</button>';
  }
  html += '<p class="fecha-modal-tip">Podés seguir agregando lo que quieras: el tope es solo de lo que aparece acá arriba.</p>';

  $id('recorte-content').innerHTML = html;
  /* Los nombres van por textContent: salen del catalogo, que se carga de
     afuera. Misma regla que los chips de barrio. */
  var celdas = $id('recorte-content').querySelectorAll('.recorte-prod');
  recortes.forEach(function (r, i) { if (celdas[i]) celdas[i].textContent = r.nombre; });

  ov.style.display = 'flex';
  _fondoQuieto('recorte', true);
  var b = ov.querySelector('.fecha-modal-si');
  if (b) { try { b.focus({ preventScroll: true }); } catch (e) { b.focus(); } }
}

function _cerrarRecorte() {
  var ov = $id('recorte-modal');
  if (ov) ov.style.display = 'none';
  _fondoQuieto('recorte', false);
  var o = _recortePend;
  _recortePend = null;
  return o;
}
/* Cerrar el cartel Y el checkout, para volver al catalogo con el carrito como
   quedo. La fecha elegida NO se mueve: el cliente dijo que la queria, y lo que
   pidio fue seguir comprando para ESE dia — el catalogo ya se topea solo
   contra el stock de esa fecha. */
function recorteAlCatalogo() {
  recorteNo();
  cerrarCheckout();
  _track('recorte_al_catalogo', { zone: currentZone });
}

function recorteNo() {
  _cerrarRecorte();
  _track('recorte_stock_no', { zone: currentZone });
}
/* "Pedir todo para el viernes": se reponen las cantidades que el cliente habia
   puesto y se mueve la entrega. La venta no se pierde por un tope de hoy. */
function recorteMover() {
  var o = _cerrarRecorte();
  if (!o || !o.f) return;
  o.recortes.forEach(function (r) { cart[r.id] = r.pedido; });
  _track('recorte_stock_mover', { zone: currentZone });
  setDeliveryDate(o.f.iso, o.f.dayName, { sinScroll: true });
  updateUI();
  o.recortes.forEach(function (r) { renderCardFooter(r.id); });
  var n = _paraCuando(o.f.iso);
  toast('✓ Listo: tu entrega pasa ' + (n === 'mañana' ? 'a mañana' : 'al ' + n.slice(3)));
}
function _preselectDayPicker() {
  // Si el day-picker del form existe, marcar la fecha elegida
  if (!selectedDeliveryDate || selectedDeliveryDate === 'any') return;
  var hidden = $id('f-dia'), hiddenF = $id('f-dia-fecha');
  if (hidden) hidden.value = selectedDeliveryDayName || '';
  if (hiddenF) hiddenF.value = selectedDeliveryDate;
  if (typeof renderDayPicker === 'function') renderDayPicker();
}
/* ═══════════════════════════════════════════════════════════════════
   LOS ICONOS DE LA INTERFAZ (23/9/2026)

   Hasta hoy la tienda usaba emojis — 📍 📅 🛒 💵 🎁 — como iconografia.
   Un emoji NO es un icono: lo dibuja el sistema operativo, asi que se ve
   distinto en cada telefono (y en varios, de otro color), nunca hereda el
   color de la marca, y se lee como un mensaje de WhatsApp metido adentro de
   una tienda. Es el detalle que mas delata una pantalla armada a las
   apuradas.

   Estos son de trazo, heredan `currentColor` y se alinean con el texto que
   tienen al lado, que es lo que hace cualquier tienda hecha en serio.

   Van inline y no como archivo: son cuatro, pesan menos que la conexion que
   habria que abrir para bajarlos, y tienen que estar dibujados cuando la
   primera pantalla se pinta. */
var _ICONOS = {
  pin:  '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  cal:  '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
  bolsa:'<path d="M6 8h12l-1.1 12.2H7.1L6 8Z"/><path d="M9 8V6.2a3 3 0 0 1 6 0V8"/>',
  reloj:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 1.9"/>',
  carro:'<circle cx="9.5" cy="20" r="1.5"/><circle cx="17.5" cy="20" r="1.5"/>' +
        '<path d="M2.5 4h2.3l2.3 11.1a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.2L20.5 8H5.6"/>'
};
function _ico(nombre, clase) {
  var d = _ICONOS[nombre];
  if (!d) return '';
  return '<svg class="ico' + (clase ? ' ' + clase : '') + '" viewBox="0 0 24 24" fill="none" ' +
         'stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" ' +
         'aria-hidden="true" focusable="false">' + d + '</svg>';
}
/* EL ROTULO DEL BOTON QUE SUMA AL CARRITO (1/10/2026).
   Una sola fuente: "+ Agregar" estaba escrito en CUATRO lugares (la card del
   producto, su repintado, y las dos vistas del combo), o sea cuatro lugares
   donde el dia de mañana uno puede quedarse sin el carrito o sin el cambio de
   texto. El "+" se fue con el icono: decia dos veces lo mismo.

   Lo llevan SOLO los botones que suman al carrito. "Pedir para el vie 18"
   —que cambia la fecha de todo el pedido— y "Armar combo" —que abre el
   configurador— no lo llevan, a proposito: hacen otra cosa. */
function _rotuloAgregar() { return _ico('carro') + '<span>Agregar</span>'; }
/* Pinta un chip como icono + texto. El texto va por `textContent` y NO
   concatenado al HTML: varias de estas etiquetas son nombres de barrio que
   llegan de la planilla (`action=vendedores`), o sea de afuera del codigo. */
function _chipIcono(chip, ico, texto) {
  chip.innerHTML = _ico(ico) + '<span class="chip-txt"></span>';
  chip.querySelector('.chip-txt').textContent = texto;
}
/* Actualiza el chip de ubicacion del header con la etiqueta más específica disponible:
     Pilar + sub-barrio elegido  → 'Ayres del Pilar' (mostramos el barrio)
     Pilar sin sub-barrio        → nombre de la zona canonical (Tortugas y…)
     Home/Clubes o sin datos     → z.nombre.
   Se llama desde applyZone() y desde cada punto donde cambia el barrio. */
function _updateZoneChip() {
  var chip = $id('zone-chip'); if (!chip) return;
  /* Zona provisoria: el chip pregunta en vez de afirmar una zona que eligio
     la tienda y no el cliente. */
  if (zonaProvisoria) {
    _chipIcono(chip, 'pin', '¿Dónde entregamos?');
    chip.classList.add('is-pendiente');
    return;
  }
  chip.classList.remove('is-pendiente');
  var z = ZONAS[currentZone];
  var label = z ? z.nombre : '';
  if (currentZone === 'estancias') {
    // El barrio privado del formulario si ya lo eligió; si no, el nombre corto
    // de la zona: "Estancias del Pilar y Estancias del Río" no entra en el chip
    // de un celular.
    var bp = $id('f-barrio-privado');
    label = (bp && bp.value) || 'Estancias del Pilar y del Río';
  }
  if (currentZone === 'pilar') {
    // Si el sub-barrio del form está seleccionado, usarlo
    var sel = $id('f-pilar-barrio');
    var val = (sel && sel.value) || selectedPilarBarrio || '';
    if (val && val !== '__otro__') {
      label = val;
    } else if (selectedPilarZona || selectedPilarZonaName) {
      label = selectedPilarZonaName || selectedPilarZona;
    }
  }
  _chipIcono(chip, 'pin', label);
}
/* Los días de entrega del hero. En Pilar dependen de quién entrega: lo de
   Maleu, miércoles y viernes; un barrio con vendedor, solo viernes. Por eso se
   repinta también al cambiar de barrio (onPilarBarrioChange). */
function _pintarHeroEntregas() {
  const z = ZONAS[currentZone];
  if (!z) return;
  const schedEl = $id('hero-schedule');
  /* Con la zona provisoria no se dicen dias ni envio: serian los de una zona
     que el cliente no eligio. Lo pide el cartel de abajo (#zona-cta). */
  if (zonaProvisoria) {
    $id('hero-delivery').style.display = 'none';
    if (schedEl) schedEl.style.display = 'none';
    return;
  }
  // Hero delivery text — si hay schedule detallado, mostrar solo eso
  if (z.schedule) {
    $id('hero-delivery').style.display = 'none';
    if (schedEl) { schedEl.textContent = z.schedule; schedEl.style.display = ''; }
  } else {
    /* El hero de un barrio con vendedor dice LOS DIAS DE ESE VENDEDOR. Estaba
       escrito a mano en la zona ("viernes durante el dia"), y desde que Fede
       entrega viernes y sabado eso le mentiria a un cliente de Tigre. */
    var txt;
    if (currentZone === 'pilar' && !_pilarEntregaMaleu()) {
      txt = 'Entregas ' + _diasEnPalabras(_diasDelVendedorActual()) +
            ' durante el día · Pedidos hasta el jueves 12 hs';
    } else {
      txt = z.deliveryText;
    }
    $id('hero-delivery').textContent = txt;
    $id('hero-delivery').style.display = '';
    if (schedEl) schedEl.style.display = 'none';
  }
}
function applyZone() {
  const z = ZONAS[currentZone];
  /* (851) Otra zona, otro domicilio: la respuesta de «¿es una casa nueva?» ya no vale. */
  _conocio = { clave: '', preguntar: false, pidiendo: '' }; _conocioPintar();
  _updateZoneChip();
  _updateZonaCta();
  /* El chip de fecha tambien, y no solo cuando hay fecha: desde el 23/9/2026
     cuando NO hay dice "Elegí el día", y ese es justamente el estado con el
     que entra todo el mundo. Lo pintaban `_loadSavedDate` (solo si encontraba
     una) y `_olvidarFecha`, asi que el cliente nuevo se quedaba con el "📅
     Fecha" escrito a mano en el HTML. Lo agarro verificar-entrada.js. */
  _updateDateChip();
  _pintarHeroEntregas();
  // Aviso del cutoff en el hero: solo Clubes, que no pasa por el paso de fecha
  // del modal y por lo tanto no lo vería en ningún otro lado.
  _renderCutoffNote($id('hero-cutoff-note'),
    currentZone === 'clubes' ? _cutoffNote('clubes') : null, 'hero-cutoff-note');
  // Form fields
  $id('fields-estancias').style.display = currentZone === 'estancias' ? '' : 'none';
  $id('fields-pilar').style.display = currentZone === 'pilar' ? '' : 'none';
  $id('fields-clubes').style.display = currentZone === 'clubes' ? '' : 'none';
  // Limpiar cartel del vendedor Red (solo aplica en Pilar con barrio Marcos).
  // Si el cliente venía de Pilar y vuelve a Home/Clubes, el cartel quedaba pegado.
  var _aliasNote = $id('mp-alias-vendedor-note');
  if (_aliasNote) _aliasNote.classList.add('hidden');
  if (typeof onPagoChange === 'function') onPagoChange();
  // Si Pilar, re-render dropdown de barrios por si ya llegaron vendedores
  if (currentZone === 'pilar') renderPilarBarrios();
  // Días de entrega (calendario 14 días)
  $id('f-dia').value = '';
  if ($id('f-dia-fecha')) $id('f-dia-fecha').value = '';
  renderDayPicker();
  // Promo bar: ocultar si no hay descuentos activos (clubes, o pilar sin "Otro barrio")
  updatePromoBar();
  // Limpiar carrito al cambiar zona (productos/precios cambian)
  cart = {}; comboCart = {}; piezaCart = {};
  // Re-render catálogo y nav con productos de la zona (y "Lo que pediste la
  // última vez", que cuelga de renderCatalog)
  renderCatalog();
  renderCatNav();
  updateCatNavTop();
  /* El hero, DESPUES de renderCatalog: mira getActiveProducts() para saber si
     esta zona vende carne, y eso solo esta bien una vez que el catalogo es el
     de la zona nueva. */
  if (typeof _heroSegunZona === 'function') _heroSegunZona();
  // Botón "Ver los combos" del hero: solo si la zona tiene combos (Estancias y Pilar).
  var combosCta = $id('hero-combos-cta');
  if (combosCta) combosCta.style.display = getActiveCombos().length ? '' : 'none';
  updateUI();
  updateStockDisplay();
  /* Los datos del cliente, de nuevo. Antes `loadClientData()` corría UNA sola
     vez al arrancar el script, y ahí `currentZone` todavía puede no existir:
     el que elegía su zona en el modal recuperaba nombre y teléfono (que se
     guardan aparte del barrio) y tenía que volver a escribir barrio, sub-barrio
     y lote, teniéndolos guardados a mano. No pisa nada de lo que ya esté
     escrito, así que llamarla de más no molesta. */
  loadClientData();
}

/* HTML de UNA card de combo (reutilizable en grupos temporales y permanentes).
   - fullCard: la imagen YA es una placa diseñada (trae nombre, descripción y
     composición). Se muestra entera y NO se repite el texto en HTML; debajo
     solo el precio (tachado dinámico + final) y el botón.
   - sin fullCard: layout de texto clásico (placeholder / combos sin arte). */
/* Lista de composición de un combo (los <li>): cuántas unidades de cada cosa +
   "elegís el/los sabor(es)" en los slots con opción, o el producto en los fijos.
   Se usa igual en la card permanente (fullCard) y en la temporal (texto). */
function _comboCompListHTML(c) {
  return (c.slots || []).map(slot => {
    const opts = slotOptions(slot);
    const pick = slot.pick || 1;
    const noun = slot.unidad || slot.label.toLowerCase();
    if (opts.length <= 1) {
      const p = opts[0];
      return p ? '<li class="fixed"><strong>' + pick + '×</strong> ' + p.nombre + '</li>' : '';
    }
    return '<li><strong>' + pick + '×</strong> ' + noun +
      ' <span class="combo-choose">· elegís ' + (pick > 1 ? 'los sabores' : 'el sabor') + '</span></li>';
  }).join('');
}

/* Badge "para cuántas personas" — lo primero que mira el cliente. */
function _comboPersonasHTML(c) {
  return c.personas ? '<div class="combo-personas">Para ' + c.personas + '</div>' : '';
}

function _comboCardHTML(c) {
  const tachado = c.tachadoFijo || comboNaturalSumComp(resolveComp(c, defaultSelection(c)).comp);
  const priceHtml = '<span class="product-price">' +
    (tachado > c.precio ? '<s class="combo-price-old">' + ars(tachado) + '</s> ' : '') + ars(c.precio) + '</span>';
  const choices = comboHasChoices(c);
  // Combo terminado (evento pasó): botón bloqueado + label custom. Se sigue viendo
  // en la tienda pero sin acción posible.
  const btn = c.terminado
    ? '<button class="add-btn combo-btn-terminado" disabled aria-disabled="true">Terminado</button>'
    : (choices
      ? '<button class="add-btn" onclick="openComboConfig(\'' + c.id + '\')">Armar combo</button>'
      : '<button class="add-btn" onclick="addComboDefault(\'' + c.id + '\')">' + _rotuloAgregar() + '</button>');
  const terminadoBadge = c.terminado
    ? '<span class="combo-terminado-badge">' + (c.terminadoLabel || 'Terminado') + '</span>'
    : '';
  const cardCls = c.terminado ? ' combo-card-terminado' : '';

  if (c.fullCard) {
    // placaSola: la placa YA trae composición + precio (tachado y final). Mostramos
    // solo la imagen + botón, sin duplicar/chocar con un precio dinámico debajo.
    var foot = c.placaSola
      ? '<span class="stock-indicator" id="stock-' + c.id + '"></span>' +
        '<div class="product-footer">' + btn + '</div>'
      : _comboPersonasHTML(c) +
        '<ul class="combo-includes">' + _comboCompListHTML(c) + '</ul>' +
        '<span class="stock-indicator" id="stock-' + c.id + '"></span>' +
        '<div class="product-footer">' + priceHtml + btn + '</div>';
    return '<article class="product-card combo-card combo-card-full' + cardCls + '" data-id="' + c.id + '">' +
      terminadoBadge +
      '<img class="combo-full-img" src="' + fotoUrl(c.img) + '" alt="' + c.nombre + '" loading="lazy">' +
      '<div class="combo-full-foot">' + foot + '</div>' +
    '</article>';
  }

  return '<article class="product-card combo-card' + cardCls + '" data-id="' + c.id + '">' +
    terminadoBadge +
    '<div class="product-thumb">' +
      /* Las mismas chapitas que la card de producto, y en el MISMO
         contenedor que el flag del combo: si fueran dos capas absolutas se
         superpondrian — las dos viven en top:.5rem/left:.5rem. */
      '<div class="chapas-prod">' +
        '<span class="combo-flag">' + (c.flag || 'Combo') + '</span>' +
        (c.nuevo ? '<span class="chapa-prod chapa-nuevo">Nuevo</span>' : '') +
        (c.top   ? '<span class="chapa-prod chapa-top">Lo más pedido</span>' : '') +
      '</div>' +
      '<img class="product-thumb-img" src="' + fotoUrl(c.img) + '" alt="' + c.nombre + '" loading="lazy" width="400" height="400" style="object-position:' + (c.imgPos||'center') + '" onerror="this.style.display=\'none\'">' +
    '</div>' +
    '<div class="product-body">' +
      '<h3 class="product-name">' + c.nombre + '</h3>' +
      _comboPersonasHTML(c) +
      '<p class="product-desc">' + c.desc + '</p>' +
      '<ul class="combo-includes">' + _comboCompListHTML(c) + '</ul>' +
      (c.chips ? '<div class="product-chips">' + c.chips.map(x => '<span class="chip">' + x + '</span>').join('') + '</div>' : '') +
      '<span class="stock-indicator" id="stock-' + c.id + '"></span>' +
      '<div class="product-footer">' + priceHtml + btn + '</div>' +
    '</div>' +
  '</article>';
}

/* ── RENDER SECCIÓN COMBOS ──
   Dentro de la sección conviven CATEGORÍAS:
   - Temporales (combo.categoria definido): van PRIMERO, cada una con su
     encabezado y estilo destacado (ej. "🇦🇷 Mundial 2026").
   - Permanentes (sin categoria): van debajo.
   Para sumar otra categoría temporal (octavos, Día del Amigo, etc.) basta con
   poner `categoria` en cada combo nuevo; se agrupan solos. */
function renderCombosSectionHTML() {
  const combos = getActiveCombos();
  if (!combos.length) return '';
  const temporales = combos.filter(c => c.categoria);
  const permanentes = combos.filter(c => !c.categoria);

  // Agrupar temporales por nombre de categoría, en orden de aparición.
  const catOrder = []; const catMap = {};
  temporales.forEach(c => {
    if (!catMap[c.categoria]) { catMap[c.categoria] = []; catOrder.push(c.categoria); }
    catMap[c.categoria].push(c);
  });

  let groups = '';
  catOrder.forEach(cat => {
    groups += '<div class="combo-group combo-group-temporal">' +
      '<div class="combo-group-head">' + cat + '<span class="combo-group-tag">Por tiempo limitado</span></div>' +
      '<div class="products-grid">' + catMap[cat].map(_comboCardHTML).join('') + '</div>' +
    '</div>';
  });
  if (permanentes.length) {
    groups += '<div class="combo-group">' +
      (catOrder.length ? '<div class="combo-group-head combo-group-head-perma">Combos de siempre</div>' : '') +
      '<div class="products-grid">' + permanentes.map(_comboCardHTML).join('') + '</div>' +
    '</div>';
  }

  return '<section class="cat-section combos-section" id="combos-ancla"><div class="cat-header">' +
    '<div class="cat-title">Combos</div>' +
    '<div class="cat-nota">Propuestas ya armadas a precio cerrado · Elegí los sabores y listo</div>' +
    '<div class="combos-disclaimer">ℹ️ La oferta de combos no es acumulable a los descuentos.</div>' +
    '</div>' + groups + '</section>';
}

/* El HTML de UNA card de producto. Salio de adentro de renderCatalog el
   7/9/2026, cuando aparecio la seccion "Los mas pedidos": el mismo producto
   pasa a estar dos veces en la pagina y tener el markup escrito dos veces
   garantiza que un dia se despeguen.

   Ojo con el indicador de stock: aca es data-stock y NO id. Dos elementos
   con el mismo id hacen que getElementById pinte solo el primero, asi que
   la copia se quedaria mostrando "Sin stock" viejo — o peor, nada — sin un
   solo error en consola. Es el mismo bug que costo caro en el ERP con
   nuevoView. Los combos siguen usando id porque no se duplican. */
/* La card de un corte que se vende por peso. Tiene su propio armador porque
   cambia la mitad de abajo: donde va el precio y el boton "+ Agregar" va la
   lista de piezas, que es a la vez el precio, el stock y el selector. */
function carneCardHTML(p) {
  var libres = piezasDe(p.abbr);
  var mias = piezasEnCarrito(p.abbr);
  var agotada = _carneConocida() && carneAgotada(p);
  /* Sin piezas pero con carne en camino: se reserva por kilo (17/9/2026). */
  var aReservar = agotada && reservable(p);
  var chapas = '';
  /* Agotada, la unica chapita es "Sin stock": un "Nuevo" sobre algo que no se
     puede comprar gasta la chapita que hace que el cliente vuelva a mirar. */
  if (aReservar) chapas += '<span class="chapa-prod chapa-reserva">Para reservar</span>';
  else if (agotada) chapas += '<span class="chapa-prod chapa-agotado">Sin stock</span>';
  else if (_esNuevo(p)) chapas += '<span class="chapa-prod chapa-nuevo">Nuevo</span>';

  var cuerpo;
  if (!_carneConocida()) {
    /* Todavia no sabemos que hay. No decimos "sin stock": no saber no es lo
       mismo que no hay. (Hoy getActiveProducts ni siquiera dibuja la card en
       este estado; queda por si alguien la pide igual.) */
    cuerpo = '<p class="pz-vacio">Cargando las piezas de esta semana…</p>';
  } else if (aReservar) {
    cuerpo = _reservaCuerpoHTML(p);
  } else if (agotada) {
    /* "Reponemos todas las semanas" y no un dia: la carne se pide los martes
       y llega los jueves, pero no se repone cada corte cada semana, y
       prometer "vuelve el jueves" seria prometer por Lucas. */
    cuerpo = '<p class="pz-agotado"><strong>Sin stock por ahora.</strong> ' +
      '<span>Reponemos la carne todas las semanas.</span></p>';
  } else {
    var todas = piezasMap[p.abbr] || [];
    /* Con muchas piezas se pliega: ver LA LISTA DE PIEZAS SE DESPLIEGA. */
    var plegable = todas.length >= PZ_PLEGAR_DESDE;
    var plegada = plegable && !pzDesplegado[p.abbr];
    var filas = todas.map(function (pz, i) {
      var elegida = !!piezaCart[pz.id];
      var oculta = plegada && i >= PZ_A_LA_VISTA && !elegida;
      return '<button type="button" class="pz-fila' + (elegida ? ' elegida' : '') +
        (oculta ? ' pz-oculta' : '') + '"' +
        ' onclick="togglePieza(\'' + p.abbr + '\',\'' + pz.id + '\')"' +
        ' aria-pressed="' + (elegida ? 'true' : 'false') + '">' +
          '<span class="pz-check" aria-hidden="true"></span>' +
          '<span class="pz-kg">' + kgTexto(pz.kg) + (pz.var ? '<small class="pz-var">' + pz.var + '</small>' : '') + '</span>' +
          '<span class="pz-precio">' + ars(piezaPrecio(p, pz.kg)) + '</span>' +
        '</button>';
    }).join('');
    var cuantas = todas.length;
    /* El boton dice cuantas son y DE CUANTO A CUANTO van: con la lista
       plegada se ven las primeras seis, y el que busca una de dos kilos tiene
       que saber que existe antes de tocar. */
    var botonMas = '';
    if (plegable) {
      var kgs = todas.map(function (pz) { return pz.kg; });
      botonMas = '<button type="button" class="pz-mas" aria-expanded="' + (plegada ? 'false' : 'true') + '"' +
        ' onclick="verPiezas(\'' + p.abbr + '\', this)">' +
          '<span class="pz-mas-txt">' + (plegada ? 'Ver las ' + cuantas + ' piezas' : 'Ver menos') +
            '<span class="pz-mas-flecha" aria-hidden="true"></span></span>' +
          (plegada ? '<span class="pz-mas-rango">de ' + kgTexto(Math.min.apply(null, kgs)).replace(' kg', '') +
            ' a ' + kgTexto(Math.max.apply(null, kgs)) + '</span>' : '') +
        '</button>';
    }
    cuerpo =
      '<div class="pz-rotulo">' +
        '<span>Eleg\u00ed tu pieza</span>' +
        '<span class="pz-quedan">' + cuantas + (cuantas === 1 ? ' disponible' : ' disponibles') + '</span>' +
      '</div>' +
      '<div class="pz-lista">' + filas + '</div>' +
      botonMas +
      (mias.n
        ? '<div class="pz-resumen">Llev\u00e1s <strong>' + mias.n +
          (mias.n === 1 ? ' pieza' : ' piezas') + '</strong> \u00b7 ' + kgTexto(mias.kg) +
          ' \u00b7 ' + ars(mias.total) + '</div>'
        : '');
  }

  var gris = agotada && !aReservar;
  return '<article class="product-card carne-card' + (gris ? ' agotada' : '') + (aReservar ? ' reserva-card' : '') + '" data-id="' + p.id + '">' +
    '<div class="product-thumb">' +
      (chapas ? '<div class="chapas-prod">' + chapas + '</div>' : '') +
      '<img class="product-thumb-img" src="' + fotoUrl(p.img) + '" alt="' + p.nombre + (gris ? ' (sin stock)' : '') + '" loading="lazy" width="400" height="400" onerror="this.style.display=\'none\'">' +
    '</div>' +
    '<div class="product-body">' +
      '<h3 class="product-name">' + p.nombre + '</h3>' +
      '<p class="product-desc">' + p.desc + '</p>' +
      (p.chips ? '<div class="product-chips">' + p.chips.map(function (c) { return '<span class="chip">' + c + '</span>'; }).join('') + '</div>' : '') +
      '<div class="pz-kilo">' + ars(p.precio) + ' <span>por kilo</span></div>' +
      cuerpo +
    '</div>' +
  '</article>';
}

/* «VER MÁS» EN LA DESCRIPCIÓN (17/11/2026). La descripción va a 3 renglones (2 en «Lo más pedido» y «Lo último»), y la
   que no entraba quedaba cortada sin forma de leerla (los 4 aceites de Estilo Oliva). Se MIDE, no se cuenta: el botón
   aparece solo si el texto se corta de verdad (scrollHeight > clientHeight) con el ancho y la letra de ese momento.
   Una descripción oculta (otra sección, sin ancho) no se mide: se mide cuando se ve. Corre después de cada repintado
   (un MutationObserver sobre los contenedores de cards) y al cambiar el ancho. Al tocarlo se despliega ahí mismo. */
var _dvmPend = 0;
function descVerMas() {
  _dvmPend = 0;
  document.querySelectorAll('.product-desc').forEach(function (d) {
    if (d.classList.contains('desc-abierta')) return;
    var alto = d.clientHeight;
    if (!alto) return;   /* oculta: se mide cuando se vea */
    var corta = d.scrollHeight > alto + 1, b = d.nextElementSibling, tiene = !!(b && b.classList.contains('desc-mas'));
    if (corta && !tiene) d.insertAdjacentHTML('afterend', '<button type="button" class="desc-mas" aria-expanded="false">Ver más</button>');
    else if (!corta && tiene) b.remove();
  });
}
function _descVerMasLuego() { if (!_dvmPend) _dvmPend = requestAnimationFrame(descVerMas); }
document.addEventListener('click', function (ev) {
  var b = ev.target && ev.target.closest && ev.target.closest('.desc-mas');
  if (!b) return;
  ev.preventDefault(); ev.stopPropagation();   /* no abre nada ni suma al carrito */
  var d = b.previousElementSibling; if (!d || !d.classList.contains('product-desc')) return;
  var abrir = !d.classList.contains('desc-abierta');
  d.classList.toggle('desc-abierta', abrir);
  b.textContent = abrir ? 'Ver menos' : 'Ver más';
  b.setAttribute('aria-expanded', abrir ? 'true' : 'false');
}, true);
try {
  new MutationObserver(function (ms) {
    for (var i = 0; i < ms.length; i++) if (ms[i].addedNodes.length && !(ms[i].target.classList && ms[i].target.classList.contains('desc-mas'))) { _descVerMasLuego(); return; }
  }).observe(document.documentElement, { childList: true, subtree: true });
} catch (e) {}
window.addEventListener('resize', _descVerMasLuego);
try { document.fonts.ready.then(_descVerMasLuego); } catch (e) {}
/* Una sección que estaba oculta y se muestra (cambiar de categoría) no agrega nodos: se mide también al tocar. */
document.addEventListener('click', function () { setTimeout(_descVerMasLuego, 50); });

function productCardHTML(p) {
  if (esPorPeso(p)) return carneCardHTML(p);
  /* Las chapitas van SOBRE la foto y no en el cuerpo: es lo primero que se
     mira, y es donde las ponen Frizata, Comodos y Breaders. Abajo quedaban
     a 10,4px, que es el tamaño de la letra chica de un contrato.
     El orden importa: "Nuevo" primero, porque es la novedad la que hace que
     alguien que ya conoce el catalogo lo vuelva a mirar. */
  var chapas = '';
  if (_esNuevo(p)) chapas += '<span class="chapa-prod chapa-nuevo">Nuevo</span>';
  if (p.top)   chapas += '<span class="chapa-prod chapa-top">Lo más pedido</span>';
  /* (9/11/2026) `ancha`: la card a todo el ancho, con la foto como la de Carnes. Tadeo: «las fotos de
     chorizo y morcilla están flojas comparadas con los cortes» — en media columna la foto quedaba en 171 px. */
  return '<article class="product-card' + (p.ancha ? ' card-ancha' : '') + '" data-id="' + p.id + '">' +
    '<div class="product-thumb">' +
      (chapas ? '<div class="chapas-prod">' + chapas + '</div>' : '') +
      '<img class="product-thumb-img" src="' + fotoUrl(p.img) + '" alt="' + p.nombre + '" loading="lazy" width="400" height="400" style="object-position:' + (p.imgPos||'center') + '" onerror="this.style.display=\'none\'">' +
    '</div>' +
    '<div class="product-body">' +
      '<h3 class="product-name">' + p.nombre + '</h3>' +
      '<p class="product-desc">' + p.desc + '</p>' +
      (p.chips ? '<div class="product-chips">' + p.chips.map(c => '<span class="chip">' + c + '</span>').join('') + '</div>' : '') +
      '<span class="stock-indicator" data-stock="' + p.id + '"></span>' +
      '<div class="product-footer">' +
        _precioDeCard(p) +
        '<button class="add-btn" onclick="addToCart(\'' + p.id + '\')">' + _rotuloAgregar() + '</button>' +
      '</div>' +
    '</div>' +
  '</article>';
}

/* "Los mas pedidos" del inicio. Sale del flag top:true que Tadeo cura a mano
   en PRODUCTOS — el mismo que ya pone la estrella en la card, asi que las dos
   cosas no pueden decir distinto. No sale de las ventas reales del ERP: eso
   vive en la hoja Productos y la tienda no le pega al backend para esto. */
function renderTopProductos() {
  const cont = $id('top-productos');
  if (!cont) return;
  const tops = getActiveProducts().filter(p => p.top);
  cont.innerHTML = tops.map(productCardHTML).join('');
  const sec = $id('top-section');
  if (sec) sec.style.display = tops.length ? '' : 'none';
  // Los footers se pintan aparte: la card nace con "+ Agregar" y hay que
  // reflejar lo que ya haya en el carrito.
  tops.forEach(p => renderCardFooter(p.id));
}

/* ── RENDER CATÁLOGO ── */
function renderCatalog() {
  const cats = getCategoriasVisibles();
  const prods_all = getActiveProducts();
  $id('catalog-root').innerHTML = '<span id="productos-ancla"></span>' + cats.map(cat => {
    /* Los destacados primero y los cortes sin stock al final: el que entra a
       Carnes tiene que ver primero lo que puede comprar. El sort es estable,
       asi que adentro de cada grupo queda el orden de PRODUCTOS. */
    const prods = prods_all.filter(p => p.cat === cat.nombre)
      .sort((a,b) => ((b.top?1:0) - (a.top?1:0)) || (_carneOrden(a) - _carneOrden(b)));
    if (!prods.length) return '';
    /* El id va EN EL MARKUP y no lo asigna nadie despues: es lo que busca
       scrollToCat, y una seccion sin id es un boton que no hace nada. */
    return '<section class="cat-section" id="cat-' + slugify(cat.nombre) + '"><div class="cat-header">' +
      '<div class="cat-title">' + cat.nombre + '</div>' +
      '<div class="cat-nota">' + cat.nota + '</div>' +
      (cat.tip ? '<div class="cat-tip">' + cat.tip + '</div>' : '') +
      '</div><div class="products-grid">' +
      prods.map(productCardHTML).join('') +
      '</div></section>';
  }).join('') + renderCombosSectionHTML();  // combos al final, después de la última categoría (Tortas)
  // Los destacados se repintan aca y no en cada call site: hay CUATRO
  // lugares que llaman a renderCatalog y colgarse de uno solo es como se
  // despegan las dos listas.
  renderTopProductos();
  renderUltimoPedido();
  // El inventario de carne cambio (o llego): la sugerencia del carrito tiene
  // que ofrecer lo que hay AHORA, no lo que habia al abrirlo.
  _pintarSugerencia();
  /* El nav y los tiles se repintan aca por el mismo motivo que los
     destacados: si aparece o desaparece una categoria, los chips de arriba
     tienen que decir lo mismo que el catalogo. Colgarlo de los call sites es
     como los botones dejaron de andar el 10/9/2026 — habia cinco y dos se
     olvidaron de llamarlo. */
  renderCatNav();
  // Si hay una busqueda puesta, el catalogo recien dibujado tiene que
  // respetarla. Sin esto, cualquiera de los cuatro repintados la deshace
  // sin decir nada y aparecen productos que el cliente ya habia filtrado.
  if (_busqTexto) buscarEnCatalogo();
  /* Y los carteles de stock, por el MISMO motivo que el nav: redibujar las
     cards los borra, porque se pintan aparte.

     Colgarlo de los call sites ya fallo: de los cinco que repintan el
     catalogo, cuatro llamaban a updateStockDisplay y el de fetchPiezas no.
     Efecto medido contra maleu.com.ar el 10/9/2026: el cliente veia
     "Sin stock" durante 2 segundos y desaparecia de los 34 productos al
     llegar el inventario de carne — sin un solo error en consola. Antes de
     que Lucas cargara las primeras piezas no se notaba, porque sin piezas la
     firma no cambiaba y este repintado no ocurria nunca.

     No es doble trabajo real: los call sites que ya lo llamaban lo hacen
     sobre 34 productos y es idempotente. Se dejan igual a proposito — sacar
     una llamada de mas es mas riesgo que valor. */
  updateStockDisplay();
}

/* Adentro de Carnes: primero los cortes con piezas, despues los que se
   reservan y al final los que no hay. En el resto de las categorias es 0. */
function _carneOrden(p) {
  if (!carneAgotada(p)) return 0;
  return reservable(p) ? 1 : 2;
}

/* ── RENDER CARD FOOTER ── */
function renderCardFooter(id) {
  /* querySelectorAll y no querySelector: desde el 7/9/2026 un producto puede
     estar dos veces en la pagina (su categoria y "Los mas pedidos"), y pintar
     solo la primera deja a la otra congelada en "+ Agregar" aunque el carrito
     tenga 3 — sin ningun error en consola. */
  const cards = document.querySelectorAll('.product-card[data-id="' + id + '"]');
  if (!cards.length) return;
  cards.forEach(function(card) { _pintarFooterDeCard(card, id); });
}

function _pintarFooterDeCard(card, id) {
  const footer = card.querySelector('.product-footer');
  if (!footer) return;
  const p = PROD_MAP[id];
  if (!p) return;
  const qty = cart[id] || 0;
  // Tope dinámico según modo: real (físico), proyectado (físico+OC), o null (ilimitado).
  const cap = getStockCap(id);
  const sinStock = cap !== null && cap !== undefined && cap <= 0;
  const atLimit = cap !== null && cap !== undefined && qty >= cap;
  const otraFecha = (sinStock && qty === 0) ? _fechaConStock(id) : null;
  if (qty === 0 && otraFecha) {
    footer.innerHTML = _precioDeCard(p) +
      '<button class="add-btn add-btn-otra-fecha" onclick="pedirParaOtraFecha(\'' + p.id + '\')">' +
      'Pedir para ' + _fechaCorta(otraFecha) + '</button>';
  } else if (qty === 0) {
    footer.innerHTML = _precioDeCard(p) +
      '<button class="add-btn" onclick="addToCart(\'' + p.id + '\')"' + (sinStock ? ' disabled' : '') + '>' +
      (sinStock ? 'Sin stock' : _rotuloAgregar()) + '</button>';
  } else {
    footer.innerHTML = _precioDeCard(p) +
      '<div class="card-qty-controls">' +
        '<button class="card-qty-btn remove" onclick="cardChangeQty(\'' + p.id + '\',-1)">−</button>' +
        '<span class="card-qty-val">' + qty + '</span>' +
        '<button class="card-qty-btn" onclick="cardChangeQty(\'' + p.id + '\',+1)"' + (atLimit ? ' disabled' : '') + '>+</button>' +
      '</div>' +
      (atLimit ? '<span style="display:block;text-align:center;font-size:.75rem;color:#c0392b;margin-top:4px;font-weight:600;">Máximo disponible: ' + cap + '</span>' : '');
  }
}

/* ── SIN STOCK PARA ESA FECHA, PERO SÍ PARA OTRA (13/9/2026) ──
   Un domingo a la mañana, el cliente que elegía "hoy" veía los cuatro "Lo más
   pedido" en gris: el freezer estaba vacío y era cierto. Pero para el viernes
   se podía pedir cualquier cosa — entra en la orden de compra del jueves — y
   la tienda no lo decía: el botón gris era un callejón sin salida.

   Ahora, si hay una fecha de entrega más adelante en la que ese producto SÍ se
   puede pedir, el botón la ofrece ("Pedir para el vie 18") y al tocarlo pasa
   la entrega a esa fecha y agrega el producto. El toast dice que la fecha
   cambió: cambia para todo el pedido, y eso no puede pasar callado.

   Mover la fecha para adelante nunca achica un tope: lo que ya estaba en el
   carrito sigue entrando. La fecha sale de las MISMAS dos funciones que arman
   el calendario y el tope (`_getNextDeliveryDatesGrouped` y `getStockMode`),
   así que no puede ofrecer un día que el calendario no ofrece. */
var _fechasCache = null;
function _fechasPosteriores() {
  if (!currentZone || !selectedDeliveryDate || selectedDateIsFlexible) return [];
  var clave = currentZone + '|' + selectedDeliveryDate + '|' + (selectedPilarZona || '') + '|' +
              (selectedPilarBarrio || '') + '|' + Math.floor(Date.now() / 60000);
  if (!_fechasCache || _fechasCache.clave !== clave) {
    var g = _getNextDeliveryDatesGrouped(currentZone);
    /* (29/10/2026) Al que eligió un día CON envío no se le propone un takeaway: "Pedir para el
       mar 3" le cambiaría el envío por ir a buscarlo, sin que la pregunta lo diga. */
    var conEnvio = _horarioDeZona(currentZone, selectedDeliveryDayName) !== TAKEAWAY_HORARIO;
    var todas = g.thisWeek.concat(g.nextWeek, g.later)
      .filter(function (f) { return f.iso > selectedDeliveryDate && !(conEnvio && f.timeRange === TAKEAWAY_HORARIO); })
      .map(function (f) { return { f: f, modo: getStockMode(f.iso) }; });
    _fechasCache = { clave: clave, fechas: todas };
  }
  return _fechasCache.fechas;
}
/* ¿Hay de este producto con el tope de ese modo? Una sola regla para las dos
   que buscan fecha: la de una card y la de "Agregar lo mismo". */
function _hayEnModo(id, m, iso) {
  if (_soloStockSiempre(id)) m = 'real';   /* la carne, con cualquier fecha, es lo que hay */
  if (iso !== undefined && _stockModoDe(id, iso) === 'llega') return (_capLlega(id, iso) || 0) > 0;   /* (1021) B y C */
  if (m === 'ilimitado') return true;
  if (m === 'proyectado') return (stockProyectadoMap[id] || 0) > 0;
  return (stockMap[id] || 0) > 0;
}
function _fechaConStock(id) {
  var p = PROD_MAP[id];
  if (!p || esPorPeso(p)) return null;   // la carne va por pieza, no por fecha
  if (_soloStockSiempre(id)) return null;   /* (26/11/2026) la carne no espera otra fecha: si no hay, no hay */
  var lista = _fechasPosteriores();
  for (var i = 0; i < lista.length; i++) {
    if (_hayEnModo(id, lista[i].modo, lista[i].f.iso)) return lista[i].f;
  }
  return null;
}
/* La primera fecha en la que hay de TODOS: "Agregar lo mismo" mueve la entrega
   una sola vez, y a una fecha en la que despues falte la mitad no sirve. */
function _fechaParaLoMismo(items) {
  if (!items || !items.length) return null;
  var lista = _fechasPosteriores();
  for (var i = 0; i < lista.length; i++) {
    var m = lista[i].modo;
    if (items.every(function (x) { return _hayEnModo(x.p.id, m, lista[i].f.iso); })) return lista[i].f;
  }
  return null;
}
/* Un combo solo se ofrece para una fecha SIN tope: calcular si alcanza el
   stock real o proyectado de cada gusto de cada slot para otra fecha seria una
   segunda copia de `comboBestMax`, y es como se despegan dos cuentas. */
function _fechaParaCombo(c) {
  if (!c || c.terminado) return null;
  var lista = _fechasPosteriores();
  for (var i = 0; i < lista.length; i++) if (lista[i].modo === 'ilimitado') return lista[i].f;
  return null;
}
function armarComboOtraFecha(comboId, yaPregunto) {
  var c = COMBO_MAP[comboId];
  var f = _fechaParaCombo(c);
  if (!c || !f) { toast('⚠️ No hay stock para la fecha que elegiste', 3000); return; }
  if (!yaPregunto) {
    _preguntarOtraFecha({ nombre: c.nombre, img: c.img, f: f, id: 'combo-' + c.id,
                          seguir: function () { armarComboOtraFecha(comboId, true); } });
    return;
  }
  var antes = selectedDeliveryDate;
  setDeliveryDate(f.iso, f.dayName, { sinScroll: true });
  var partes = f.iso.split('-');
  var cuando = 'tu entrega ' + (f.isTomorrow ? 'ahora es mañana'
    : 'pasó al ' + f.dayName.toLowerCase() + ' ' + (+partes[2]) + '/' + (+partes[1]));
  if (typeof gtag === 'function') {
    gtag('event', 'fecha_por_stock', { id: 'combo-' + c.id, item_name: c.nombre, desde: antes, hasta: f.iso, zone: currentZone });
  }
  /* El aviso va DESPUES: agregar el combo pisa el toast con su "✓ agregado",
     y el cambio de fecha no puede quedar tapado. */
  if (comboHasChoices(c)) {
    openComboConfig(comboId);
    toast(cuando.charAt(0).toUpperCase() + cuando.slice(1), 4500);
  } else {
    addComboDefault(comboId);
    toast('✓ ' + c.nombre + ' agregado · ' + cuando, 4500);
  }
}
/* "el vie 18" o "mañana": entra en el botón de una card de 170px. */
function _fechaCorta(f) {
  if (f.isTomorrow) return 'mañana';
  var CORTOS = { Lunes: 'lun', Martes: 'mar', 'Miércoles': 'mié', Jueves: 'jue', Viernes: 'vie', 'Sábado': 'sáb', Domingo: 'dom' };
  return 'el ' + (CORTOS[f.dayName] || f.dayName.toLowerCase()) + ' ' + f.dayNum;
}
function pedirParaOtraFecha(id, yaPregunto) {
  var f = _fechaConStock(id);
  var p = PROD_MAP[id];
  if (!f || !p) { toast('⚠️ No hay stock para la fecha que elegiste', 3000); return; }
  if (!yaPregunto) {
    _preguntarOtraFecha({ nombre: p.nombre, img: p.img, f: f, id: p.id,
                          seguir: function () { pedirParaOtraFecha(id, true); } });
    return;
  }
  var antes = selectedDeliveryDate;
  setDeliveryDate(f.iso, f.dayName, { sinScroll: true });
  var partes = f.iso.split('-');
  var cuando = f.isTomorrow ? 'ahora es mañana'
    : 'pasó al ' + f.dayName.toLowerCase() + ' ' + (+partes[2]) + '/' + (+partes[1]);
  var entro = addToCart(id, '✓ ' + p.nombre + ' agregado · tu entrega ' + cuando);
  if (entro && typeof gtag === 'function') {
    gtag('event', 'fecha_por_stock', { id: p.id, item_name: p.nombre, desde: antes, hasta: f.iso, zone: currentZone });
  }
}

/* ── ¿PASAR TODO EL PEDIDO A OTRA FECHA? (13/9/2026) ──
   Tadeo: "elijo para hoy, pongo cosas que SI hay, y toco 'Pedir para el vie
   18' en un pack que hoy no hay: ¿como sigue? ¿separa dos ventas?". No las
   separa: un pedido tiene UNA fecha de entrega. El boton pasaba todo el
   carrito al viernes con un aviso de 4 segundos, y el que habia elegido
   "hoy" se enteraba —si se enteraba— mirando el chip de arriba.

   Se pregunta SIEMPRE antes de mover la fecha, tambien con el carrito vacio.
   Hasta la tarde del 13/9 el carrito vacio seguia de un toque ("no hay nada
   que perder") y Tadeo lo dio vuelta: el que eligio "hoy" y arranca por un
   producto que hoy no hay queda con la entrega en el viernes, y todo lo que
   sume despues —pensando que es para hoy— tambien. Lo que se pierde no es
   el carrito: es la fecha que eligio. Con el carrito vacio el texto no habla
   del carrito, habla de la entrega.

   No se parte en dos pedidos solo, a proposito: serian dos entregas, dos
   confirmaciones por WhatsApp, dos pagos y en Pilar dos envios. Al que quiere
   las dos cosas se le dice como: mandar el de hoy y armar otro.

   Cerrar sin elegir (la ×, tocar afuera, Escape) es "seguir con lo de hoy":
   nunca se mueve la fecha sin un toque que lo diga. */
var _otraFechaPend = null;
/* "viernes 18/9", armado con los componentes del ISO: new Date(iso) se lee
   UTC y en Argentina devuelve el dia anterior. */
function _diaYFecha(iso) {
  var p = String(iso || '').split('-');
  if (p.length !== 3) return '';
  var NOMBRES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
  return NOMBRES[d.getUTCDay()] + ' ' + (+p[2]) + '/' + (+p[1]);
}
/* "hoy" · "mañana" · "el martes 15/9" */
function _paraCuando(iso) {
  var ms = _isoToUTCMidnightMs(iso), hoy = _todayARMidnightMs();
  if (ms === hoy) return 'hoy';
  if (ms === hoy + 86400000) return 'mañana';
  return 'el ' + _diaYFecha(iso);
}
function _preguntarOtraFecha(o) {
  _otraFechaPend = o;
  var ov = $id('fecha-modal');
  if (!ov) {
    ov = document.createElement('div');
    ov.id = 'fecha-modal';
    ov.className = 'combo-modal-overlay';
    ov.onclick = function (e) { if (e.target === ov) otraFechaNo(); };
    ov.innerHTML = '<div class="combo-modal fecha-modal" role="dialog" aria-modal="true" aria-labelledby="fecha-modal-t">' +
      '<button class="combo-modal-close" type="button" onclick="otraFechaNo()" aria-label="Cerrar">×</button>' +
      '<div id="fecha-modal-content"></div></div>';
    document.body.appendChild(ov);
  }
  var hoy = _paraCuando(selectedDeliveryDate);
  var nueva = _paraCuando(o.f.iso);                          // "el viernes 18/9"
  var aNueva = nueva === 'mañana' ? 'a mañana' : 'al ' + nueva.slice(3);
  var lleno = cartCount() > 0;
  $id('fecha-modal-content').innerHTML =
    '<div class="combo-modal-head">' +
      (o.img ? '<img class="combo-modal-img" src="' + fotoUrl(o.img) + '" alt="">' : '') +
      '<div><div class="combo-modal-title" id="fecha-modal-t">' + o.nombre + '</div>' +
      '<div class="combo-modal-desc">Para ' + hoy + ' no hay. Lo tenemos para ' + nueva + '.</div></div>' +
    '</div>' +
    (lleno
      ? '<p class="fecha-modal-txt">Cada pedido se entrega todo junto, en un solo viaje. Si lo sumás, ' +
          '<strong>lo que ya tenés en el carrito también pasa ' + aNueva + '</strong>.</p>' +
        '<button class="fecha-modal-si" type="button" onclick="otraFechaSi()">Pasar todo ' + aNueva + '</button>' +
        '<button class="fecha-modal-no" type="button" onclick="otraFechaNo()">Seguir con mi pedido para ' + hoy + '</button>' +
        '<p class="fecha-modal-tip">¿Querés las dos cosas? Mandá primero tu pedido para ' + hoy +
          ' y después armá otro para ' + nueva + '.</p>'
      : '<p class="fecha-modal-txt">Cada pedido se entrega todo junto, en un solo viaje. Si lo pedís, ' +
          '<strong>tu entrega pasa ' + aNueva + '</strong>, y lo que sumes después también va para ese día.</p>' +
        '<button class="fecha-modal-si" type="button" onclick="otraFechaSi()">Pasar mi entrega ' + aNueva + '</button>' +
        '<button class="fecha-modal-no" type="button" onclick="otraFechaNo()">Ver lo que hay para ' + hoy + '</button>' +
        '<p class="fecha-modal-tip">¿Querés algo para ' + hoy + ' y esto para ' + nueva +
          '? Son dos pedidos: mandá primero ' + (/^el /.test(hoy) ? 'el del ' + hoy.slice(3) : 'el de ' + hoy) + '.</p>');
  ov.style.display = 'flex';
  _fondoQuieto('fecha', true);
  var si = ov.querySelector('.fecha-modal-si');
  if (si) { try { si.focus({ preventScroll: true }); } catch (e) { si.focus(); } }
}
function _cerrarOtraFecha() {
  var ov = $id('fecha-modal');
  if (ov) ov.style.display = 'none';
  _fondoQuieto('fecha', false);
  var o = _otraFechaPend;
  _otraFechaPend = null;
  return o;
}
function otraFechaSi() {
  var o = _cerrarOtraFecha();
  if (o) o.seguir();
}
function otraFechaNo() {
  var o = _cerrarOtraFecha();
  if (o && typeof gtag === 'function') {
    gtag('event', 'fecha_por_stock_no', { id: o.id, item_name: o.nombre, desde: selectedDeliveryDate, hasta: o.f.iso, zone: currentZone });
  }
}

/* ── CARRITO ── */
/* Devuelve true si el carrito cambió. `addToCart` lo necesita: hasta el
   13/9/2026 decía "✓ agregado" y le mandaba un AddToCart a Meta y a Google
   aunque el tope de stock hubiera frenado el producto. */
function modifyCart(id, delta) {
  const current = cart[id] || 0;
  if (delta > 0) {
    const cap = getStockCap(id);
    if (cap !== null && cap !== undefined && current >= cap) {
      toast(cap <= 0
        ? '⚠️ No hay stock para la fecha que elegiste'
        : '⚠️ Stock limitado — solo hay ' + cap + ' disponible' + (cap !== 1 ? 's' : ''), 3000);
      return false;
    }
  }
  const newQty = current + delta;
  if (newQty <= 0) delete cart[id];
  else cart[id] = newQty;
  updateUI();
  renderCardFooter(id);
  updateFormVisibility();
  updateShippingBar();
  return true;
}
/* Un solo lugar manda los eventos a los dos lados. Colgar Meta de cada call
   site serian 6 lugares de los que acordarse, y ya sabemos como termina eso:
   de los cinco que repintan el catalogo, uno se olvidaba del stock. */
function _track(event, params) {
  params = params || {};
  if (typeof gtag === 'function') gtag('event', event, params);
  _trackMeta(event, params);
}

/* Que hay en el carrito, en el formato que espera Meta. Se arma aca y no en
   cada llamada: `cart` es la fuente, y pasarlo por parametro seria copiarla. */
function _metaContents() {
  var out = [];
  try {
    Object.keys(cart || {}).forEach(function (id) {
      var q = Number(cart[id]) || 0;
      if (q > 0) out.push({ id: String(id), quantity: q });
    });
    /* La carne va por pieza y no entra en `cart`: su cantidad son KILOS. */
    if (typeof piezaCart === 'object' && piezaCart) {
      var porCorte = {};
      Object.keys(piezaCart).forEach(function (pid) {
        var pz = piezaCart[pid];
        if (!pz || !pz.abbr) return;
        porCorte[pz.abbr] = (porCorte[pz.abbr] || 0) + (Number(pz.kg) || 0);
      });
      Object.keys(porCorte).forEach(function (ab) {
        out.push({ id: ab, quantity: Math.round(porCorte[ab] * 1000) / 1000 });
      });
    }
  } catch (e) { /* un evento de medicion no puede voltear un pedido */ }
  return out;
}

/* Traduce los eventos de la tienda a los ESTANDAR de Meta. Los nombres
   importan: `AddToCart` lo entiende y optimiza, `add_to_cart` es un evento
   inventado que no sirve para optimizar ni para armar publico.

   `currency` va SIEMPRE junto con `value`. Sin moneda, Meta no puede calcular
   el retorno y el numero queda mudo. */
function _trackMeta(event, params) {
  if (typeof fbq !== 'function') return;
  try {
    var v = Number(params.value != null ? params.value : params.price);
    var base = {};
    if (!isNaN(v) && v > 0) { base.value = v; base.currency = 'ARS'; }

    if (event === 'add_to_cart') {
      base.content_type = 'product';
      if (params.id != null) base.content_ids = [String(params.id)];
      if (params.item_name) base.content_name = params.item_name;
      fbq('track', 'AddToCart', base);

    } else if (event === 'begin_checkout') {
      base.content_type = 'product';
      base.contents = _metaContents();
      if (params.items) base.num_items = params.items;
      _metaForzarCarga();
      fbq('track', 'InitiateCheckout', base);

    } else if (event === 'purchase') {
      base.content_type = 'product';
      base.contents = _metaContents();
      if (params.items) base.num_items = params.items;
      /* eventID = el mismo clientOrderId con el que el backend deduplica.
         Hoy no hace falta —solo manda el navegador—, pero el dia que el ERP
         mande la compra por la API de Conversiones, Meta reconoce que son el
         MISMO hecho y no cuenta la venta dos veces. Ponerlo ahora es gratis;
         ponerlo despues obliga a tocar las dos puntas a la vez. */
      var opciones = params.orderId ? { eventID: String(params.orderId) } : undefined;
      _metaForzarCarga();
      fbq('track', 'Purchase', base, opciones);

    } else if (event === 'select_zone') {
      /* El momento en que el visitante deja de mirar la portada y entra al
         catalogo. Es el publico que sirve para volver a buscarlo despues:
         miro la comida y no compro. */
      fbq('track', 'ViewContent', { content_type: 'product', content_category: params.zone || '' });
    }
  } catch (e) { /* idem: medir nunca puede romper la compra */ }
}

/* Trae `fbevents.js` YA, sin esperar al diferido.

   Sin esto, el que compra rapido se lleva el Purchase sin enviar: la tienda
   salta a WhatsApp apenas termina, y un evento encolado en `fbq.queue` con el
   script todavia en camino se va con la pagina. Es justo el evento que mas
   importa. */
function _metaForzarCarga() {
  try { if (typeof window.traerMeta === 'function') window.traerMeta(); } catch (e) {}
}
function addToCart(id, mensaje) {
  if (_sinPrecios()) return false;
  /* La zona, primero: cambia el catalogo, el envio y el 10% en efectivo, y
     applyZone() vacia el carrito. Preguntarla despues le borraria en la cara
     lo que acaba de agregar. */
  if (_pedirZonaAntes(function () {
        if (!_enLaZona(id)) { _noEstaEnEstaZona(PROD_MAP[id] && PROD_MAP[id].nombre); return; }
        addToCart(id, mensaje);
      }, 'producto')) return false;
  if (!modifyCart(id, 1)) return false;
  const p = PROD_MAP[id];
  _track('add_to_cart', { id: p.id, item_name: p.nombre, price: p.precio, zone: currentZone });
  toast(mensaje || ('✓ ' + p.nombre + ' agregado'), mensaje ? 4500 : undefined);
  const badge = $id('cart-badge');
  badge.classList.remove('bounce');
  void badge.offsetWidth;
  badge.classList.add('bounce');
  return true;
}
function changeQty(id, delta) { modifyCart(id, delta); }
function cardChangeQty(id, delta) { modifyCart(id, delta); }

/* ── COMBOS: alta de instancias configuradas ── */
/* Agrega una instancia (comboId + componentes resueltos). Devuelve true si entró. */
function addComboInstance(comboId, comp, picks) {
  if (_sinPrecios()) return false;
  const c = COMBO_MAP[comboId]; if (!c) return false;
  const sig = comboSignature(comboId, comp);
  const existing = comboCart[sig] ? comboCart[sig].qty : 0;
  const max = compMaxTotal(comp, sig);                 // máx instancias de esta config
  if (existing >= max) {
    toast('⚠️ No hay stock para sumar otro ' + c.nombre, 3000);
    return false;
  }
  if (comboCart[sig]) comboCart[sig].qty = existing + 1;
  else comboCart[sig] = { comboId, qty: 1, comp, picks: picks || [] };
  _track('add_to_cart', { id: 'combo-' + c.id, item_name: c.nombre, price: c.precio, zone: currentZone, combo: true });
  toast('✓ ' + c.nombre + ' agregado');
  const badge = $id('cart-badge');
  if (badge) { badge.classList.remove('bounce'); void badge.offsetWidth; badge.classList.add('bounce'); }
  _afterComboChange();
  return true;
}
/* Combo sin elecciones reales: arma la config por defecto y la agrega directo. */
function addComboDefault(comboId) {
  if (_pedirZonaAntes(function () {
        var cz = COMBO_MAP[comboId];
        if (!cz || !comboAvailableInZone(cz)) { _noEstaEnEstaZona('Ese combo'); return; }
        addComboDefault(comboId);
      }, 'combo')) return;
  const c = COMBO_MAP[comboId]; if (!c) return;
  if (c.terminado) { toast('⚠ Este combo ya no está disponible', 3000); return; }
  const r = resolveComp(c, defaultSelection(c));
  addComboInstance(comboId, r.comp, r.picks);
}
/* +/- y eliminar sobre una instancia puntual del carrito (por firma). */
function comboChangeQty(sig, delta) {
  const inst = comboCart[sig]; if (!inst) return;
  if (delta > 0) {
    const max = compMaxTotal(inst.comp, sig);
    if (inst.qty >= max) { toast('⚠️ No hay stock para sumar otro ' + (COMBO_MAP[inst.comboId] || {}).nombre, 3000); return; }
    inst.qty++;
  } else {
    inst.qty--;
    if (inst.qty <= 0) delete comboCart[sig];
  }
  _afterComboChange();
}
function removeComboInst(sig) { delete comboCart[sig]; _afterComboChange(); }
/* Refresca todo lo que depende del stock compartido tras tocar un combo. */
function _afterComboChange() {
  updateUI();
  getActiveProducts().forEach(p => renderCardFooter(p.id));
  getActiveCombos().forEach(c => renderComboFooter(c.id));
  updateStockBadgesCombos();
  updateFormVisibility();
  updateShippingBar();
}

/* Footer de la card de combo: combos con elecciones → "Armar combo" (abre el
   configurador). Combos sin elecciones → "+ Agregar" directo. */
function renderComboFooter(comboId) {
  const card = document.querySelector('.combo-card[data-id="' + comboId + '"]');
  if (!card) return;
  const footer = card.querySelector('.product-footer');
  if (!footer) return;
  const c = COMBO_MAP[comboId];
  if (!c) return;
  // Botón según estado (terminado / con elecciones / directo).
  let btn;
  if (c.terminado) {
    btn = '<button class="add-btn combo-btn-terminado" disabled aria-disabled="true">Terminado</button>';
  } else if (comboBestMax(c, null) <= 0 && _fechaParaCombo(c)) {
    /* Sin stock para la fecha elegida, pero se puede armar para otra (13/9/2026).
       Antes decia "Sin stock" arriba y "Armar combo" en naranja abajo, y el
       boton llevaba a un configurador donde nada se podia elegir. */
    btn = '<button class="add-btn add-btn-otra-fecha" onclick="armarComboOtraFecha(\'' + c.id + '\')">' +
      (comboHasChoices(c) ? 'Armar para ' : 'Pedir para ') + _fechaCorta(_fechaParaCombo(c)) + '</button>';
  } else if (comboHasChoices(c)) {
    btn = '<button class="add-btn" onclick="openComboConfig(\'' + c.id + '\')">Armar combo</button>';
  } else {
    // Sin elecciones: el "mejor" armado es el único posible, pero usamos
    // comboBestMax igual para que card y badge midan siempre con la misma vara.
    const max = comboBestMax(c, null);
    const sinStock = max !== Infinity && max <= 0;
    btn = '<button class="add-btn" onclick="addComboDefault(\'' + c.id + '\')"' + (sinStock ? ' disabled' : '') + '>' +
      (sinStock ? 'Sin stock' : _rotuloAgregar()) + '</button>';
  }
  // placaSola: la placa ya trae el precio → footer solo con el botón (no duplicar).
  if (c.placaSola) { footer.innerHTML = btn; return; }
  const tachado = c.tachadoFijo || comboNaturalSumComp(resolveComp(c, defaultSelection(c)).comp);
  const priceHtml = '<span class="product-price">' +
    (tachado > c.precio ? '<s class="combo-price-old">' + ars(tachado) + '</s> ' : '') +
    ars(c.precio) + '</span>';
  footer.innerHTML = priceHtml + btn;
}
/* Badge de stock de las cards de combo (mismo criterio que productos). */
function updateStockBadgesCombos() {
  const mode = (typeof getStockMode === 'function') ? getStockMode() : 'ilimitado';
  getActiveCombos().forEach(c => {
    const el = $id('stock-' + c.id);
    if (!el) return;
    const max = comboBestMax(c, null);
    if (mode === 'ilimitado' || max === Infinity) el.innerHTML = '';
    else if (max <= 0) el.innerHTML = '<span class="stock-badge stock-out">Sin stock</span>';
    else if (max <= 3) el.innerHTML = '<span class="stock-badge stock-low">' + _ultimasTexto(max) + '</span>';
    else el.innerHTML = '';
  });
}

/* ══════════════════════════════════════════════════
   CONFIGURADOR DE COMBO (modal "Armar combo")
   ══════════════════════════════════════════════════ */
let _comboConfig = null;  // { comboId, sel:[[prodId,...], ...] }
function openComboConfig(comboId) {
  if (_pedirZonaAntes(function () {
        var cz = COMBO_MAP[comboId];
        if (!cz || !comboAvailableInZone(cz)) { _noEstaEnEstaZona('Ese combo'); return; }
        openComboConfig(comboId);
      }, 'combo')) return;
  const c = COMBO_MAP[comboId]; if (!c) return;
  if (c.terminado) { toast('⚠ Este combo ya no está disponible', 3000); return; }
  _comboConfig = { comboId, sel: defaultSelectionInStock(c) };
  _ensureComboModal();
  renderComboConfig();
  const ov = $id('combo-modal');
  ov.style.display = 'flex';
  _fondoQuieto('combo', true);
}
function closeComboConfig() {
  const ov = $id('combo-modal');
  if (ov) ov.style.display = 'none';
  _fondoQuieto('combo', false);
  _comboConfig = null;
}
function _ensureComboModal() {
  if ($id('combo-modal')) return;
  const ov = document.createElement('div');
  ov.id = 'combo-modal';
  ov.className = 'combo-modal-overlay';
  ov.onclick = function(e) { if (e.target === ov) closeComboConfig(); };
  ov.innerHTML = '<div class="combo-modal" role="dialog" aria-modal="true">' +
    '<button class="combo-modal-close" onclick="closeComboConfig()" aria-label="Cerrar">×</button>' +
    '<div id="combo-modal-content"></div>' +
    '</div>';
  document.body.appendChild(ov);
}
/* Elige una opción en un slot (índice de slot, posición dentro del pick). */
function comboPick(slotIdx, pickIdx, prodId) {
  if (!_comboConfig) return;
  _comboConfig.sel[slotIdx][pickIdx] = isNaN(prodId) ? prodId : +prodId;
  renderComboConfig();
}
function renderComboConfig() {
  if (!_comboConfig) return;
  const c = COMBO_MAP[_comboConfig.comboId]; if (!c) return;
  const cont = $id('combo-modal-content'); if (!cont) return;
  const sel = _comboConfig.sel;

  const slotsHtml = (c.slots || []).map((slot, i) => {
    const opts = slotOptions(slot);
    const pick = slot.pick || 1;
    // Slot fijo (1 sola opción): se muestra como "incluido", sin selector.
    if (opts.length <= 1) {
      const p = opts[0];
      return p ? '<div class="cfg-slot cfg-slot-fixed"><div class="cfg-slot-label">' + slot.label +
        '</div><div class="cfg-fixed-item">✓ ' + (pick > 1 ? pick + '× ' : '') + _optLabel(p.nombre, slot.label) + '</div></div>' : '';
    }
    // Un bloque de opciones por cada unidad a elegir (pick).
    const pickBlocks = [];
    for (let k = 0; k < pick; k++) {
      const chosen = sel[i][k];
      const cards = opts.map(p => {
        const avail = optionAvailable(p.id);
        const out = avail !== Infinity && avail <= 0;
        const active = String(chosen) === String(p.id);
        return '<button class="cfg-opt' + (active ? ' active' : '') + (out ? ' out' : '') + '"' +
          (out ? ' disabled' : ' onclick="comboPick(' + i + ',' + k + ',\'' + p.id + '\')"') + '>' +
          '<span class="cfg-opt-name">' + _optLabel(p.nombre, slot.label) + '</span>' +
          (out ? '<span class="cfg-opt-out">Sin stock</span>' : '') +
          '</button>';
      }).join('');
      const blockHdr = pick > 1 ? '<div class="cfg-pick-idx">Elección ' + (k + 1) + '</div>' : '';
      pickBlocks.push('<div class="cfg-pickblock">' + blockHdr + '<div class="cfg-opts">' + cards + '</div></div>');
    }
    const lbl = slot.label + ' <span class="cfg-pick-n">· elegí ' + pick + '</span>';
    return '<div class="cfg-slot"><div class="cfg-slot-label">' + lbl + '</div>' + pickBlocks.join('') + '</div>';
  }).join('');

  // Resolver la selección actual para precio tachado + chequeo de stock.
  const r = resolveComp(c, sel);
  const tachado = c.tachadoFijo || comboNaturalSumComp(r.comp);
  const sig = comboSignature(c.id, r.comp);
  const existing = comboCart[sig] ? comboCart[sig].qty : 0;
  const max = compMaxTotal(r.comp, sig);
  const completo = (c.slots || []).every((slot, i) => (sel[i] || []).every(x => x != null));
  const sinStock = max !== Infinity && existing >= max;
  const canAdd = completo && !sinStock;

  cont.innerHTML =
    '<div class="combo-modal-head">' +
      (c.fullCard ? '' : '<img class="combo-modal-img" src="' + fotoUrl(c.img) + '" alt="" onerror="this.style.display=\'none\'">') +
      '<div><h3 class="combo-modal-title">' + c.nombre + '</h3>' +
      '<p class="combo-modal-desc">' + c.desc + '</p></div>' +
    '</div>' +
    '<div class="combo-modal-slots">' + slotsHtml + '</div>' +
    '<div class="combo-modal-foot">' +
      '<div class="combo-modal-price">' +
        (!c.placaSola && tachado > c.precio ? '<s class="combo-price-old">' + ars(tachado) + '</s> ' : '') +
        '<strong>' + ars(c.precio) + '</strong>' +
      '</div>' +
      '<button class="combo-modal-add" onclick="confirmComboConfig()"' + (canAdd ? '' : ' disabled') + '>' +
        (sinStock ? 'Sin stock para esta combinación' : 'Agregar al carrito') +
      '</button>' +
    '</div>';
}
function confirmComboConfig() {
  if (!_comboConfig) return;
  const c = COMBO_MAP[_comboConfig.comboId]; if (!c) return;
  const r = resolveComp(c, _comboConfig.sel);
  if (addComboInstance(c.id, r.comp, r.picks)) closeComboConfig();
}

function updateUI() {
  const count = cartCount(), subtotal = cartTotal(), discount = getTotalDiscount(), shipping = getShipping(), saldoAFavor = getSaldoAFavor(), total = subtotal - discount + shipping - saldoAFavor;
  const badge = $id('cart-badge');
  badge.textContent = count;
  badge.style.display = count > 0 ? 'flex' : 'none';

  const floatBtn = $id('float-cart-btn');
  if (floatBtn) {
    const verPedido = (count > 0 && !_formVisible);
    floatBtn.style.display = verPedido ? 'flex' : 'none';
    if (count > 0) floatBtn.innerHTML = _ico('bolsa') + '<span class="chip-txt">Ver pedido · ' + ars(total) + '</span>';
    /* "Ver pedido" va centrado abajo y el de WhatsApp a la derecha: a 390px
       quedan a 8px uno del otro, que se ve apretado y se toca peor. Con el
       pedido armado, el de WhatsApp sube. Se marca en el body —y no se le
       toca el style al boton— para que lo resuelva el CSS, que es el que sabe
       cuanto mide cada uno. */
    document.body.classList.toggle('con-ver-pedido', verPedido);
  }

  const bodyEl = $id('cart-body'), footEl = $id('cart-foot');
  if (count === 0) {
    bodyEl.innerHTML = '<div class="cart-empty-msg">' + _ico('bolsa', 'ico-grande') + 'Todavía no agregaste nada.</div>';
    footEl.style.display = 'none';
  } else {
    footEl.style.display = 'block';
    const comboLines = Object.entries(comboCart).map(([sig,inst]) => {
      const c = COMBO_MAP[inst.comboId];
      if (!c) return '';
      const comps = (inst.picks || []).map(pk =>
        '<li><span class="pk-label">' + pk.label + ':</span> ' + _optLabel(pk.nombre, pk.label) + '</li>'
      ).join('');
      const sigEsc = sig.replace(/'/g, "\\'");
      return '<div class="cart-item cart-item-combo">' +
        _miniCarrito(c) +
        '<div class="cart-item-info">' +
          '<div class="cart-item-name">' + c.nombre + '</div>' +
          '<div class="cart-item-sub">' + ars(c.precio) + ' c/u <span class="cart-sep">· <strong>' + ars(c.precio*inst.qty) + '</strong></span></div>' +
          '<ul class="cart-combo-includes">' + comps + '</ul>' +
        '</div>' +
        '<div class="qty-controls">' +
          '<button class="qty-btn" onclick="comboChangeQty(\'' + sigEsc + '\',-1)">−</button>' +
          '<span class="qty-val">' + inst.qty + '</span>' +
          '<button class="qty-btn" onclick="comboChangeQty(\'' + sigEsc + '\',+1)">+</button>' +
        '</div>' +
      '</div>';
    }).join('');
    const prodLinesHtml = Object.entries(cart).map(([id,qty]) => {
      const p = PROD_MAP[id];
      if (!p) return '';
      return '<div class="cart-item">' +
        _miniCarrito(p) +
        '<div class="cart-item-info">' +
          '<div class="cart-item-name">' + p.nombre + '</div>' +
          '<div class="cart-item-sub">' + ars(p.precio) + ' c/u <span class="cart-sep">· <strong>' + ars(p.precio*qty) + '</strong></span></div>' +
        '</div>' +
        '<div class="qty-controls">' +
          '<button class="qty-btn" onclick="changeQty(\'' + id + '\',-1)">−</button>' +
          '<span class="qty-val">' + qty + '</span>' +
          '<button class="qty-btn" onclick="changeQty(\'' + id + '\',+1)">+</button>' +
        '</div>' +
      '</div>';
    }).join('');
    var piezaLinesHtml = piezasAgrupadas().map(function (g) {
      var abbr = g.abbr, lista = g.lista, kg = g.kg, tot = g.total;
      /* La reserva se cambia de a medio kilo, como un producto con +/-, y dice
         que el precio es aproximado: la carne todavia no se peso. */
      if (g.reserva) {
        return '<div class="cart-item cart-item-carne cart-item-reserva">' +
          _miniCarrito(_corteDe(abbr)) +
          '<div class="cart-item-info">' +
            '<div class="cart-item-name">' + g.nombre + '</div>' +
            '<div class="cart-item-sub">Reserva de ' + _kgCorto(kg) + ' \u00b7 <strong>aprox. ' + ars(tot) + '</strong></div>' +
            '<div class="cart-res-nota">' + (reservaInfo ? 'Llega ' + _paraCuando(reservaLlega()) + '. ' : '') +
              'Te confirmamos el peso y el precio.</div>' +
          '</div>' +
          '<div class="qty-controls">' +
            '<button class="qty-btn" type="button" aria-label="Medio kilo menos" onclick="cambiarReserva(\'' + abbr + '\',-' + RES_PASO + ')">\u2212</button>' +
            '<span class="qty-val">' + String(kg).replace('.', ',') + '</span>' +
            '<button class="qty-btn" type="button" aria-label="Medio kilo m\u00e1s" onclick="cambiarReserva(\'' + abbr + '\',' + RES_PASO + ')">+</button>' +
          '</div>' +
        '</div>';
      }
      var filas = lista.map(function (x) {
        return '<li>' + kgTexto(x.kg) + ' \u00b7 ' + ars(x.precio) +
          '<button class="pz-quitar" type="button" aria-label="Sacar esta pieza" ' +
          'onclick="togglePieza(\'' + abbr + '\',\'' + x.pid + '\')">\u00d7</button></li>';
      }).join('');
      var una = lista.length === 1;
      return '<div class="cart-item cart-item-carne">' +
        _miniCarrito(_corteDe(abbr)) +
        '<div class="cart-item-info">' +
          '<div class="cart-item-name">' + g.nombre + '</div>' +
          '<div class="cart-item-sub">' + lista.length +
            (una ? ' pieza' : ' piezas') + ' \u00b7 ' + kgTexto(kg) +
            ' \u00b7 <strong>' + ars(tot) + '</strong></div>' +
          /* El desglose recien desde DOS piezas: con una sola repetiria el
             renglon de arriba palabra por palabra. */
          (una ? '' : '<ul class="cart-piezas">' + filas + '</ul>') +
        '</div>' +
        (una
          ? '<button class="pz-quitar pz-quitar-solo" type="button" aria-label="Sacar esta pieza" ' +
            'onclick="togglePieza(\'' + abbr + '\',\'' + lista[0].pid + '\')">\u00d7</button>'
          : '') +
      '</div>';
    }).join('');
    bodyEl.innerHTML = comboLines + prodLinesHtml + piezaLinesHtml + '<div id="cart-sug" hidden></div>';
    _pintarSugerencia();
    $id('cart-subtotal').textContent = ars(subtotal);
    /* Los kilos de carne, arriba de la plata. Solo con carne en el carrito. */
    var carneRow = $id('cart-carne-row'), carneTot = carneEnCarrito();
    if (carneRow) {
      carneRow.style.display = carneTot.cortes ? '' : 'none';
      if (carneTot.cortes) $id('cart-carne').textContent = carneTotalTexto(carneTot);
    }
    const discRow = $id('cart-discount-row');
    if (discount > 0) {
      discRow.style.display = '';
      // Label combinado: si hay cupón + auto, los junta con '+'.
      /* Solo lo que DESCONTO de verdad. Con un cupon que no se suma, el
         renglon decia "🎟️ RULETA-XXXX + 10% OFF Efectivo" y descontaba 15%:
         nombraba un descuento que dio cero. (24/9/2026) */
      var partes = [];
      if (descuentoCumple() > 0) partes.push('Tu cumpleaños ' + _cumpleTienda.pct + '%');
      else {
      if (appliedCoupon && getCouponDiscount() > 0) partes.push(appliedCoupon.codigo);
      var autoLbl = getCashDiscount() > 0 ? getDiscountLabel() : '';
      if (autoLbl) partes.push(autoLbl);
      }
      discRow.querySelector('span').textContent = partes.join(' + ') || 'Descuento';
      $id('cart-discount').textContent = '-' + ars(discount);
    }
    else { discRow.style.display = 'none'; }
    $id('cart-shipping').textContent = shipping === 0 ? 'Gratis' : ars(shipping);
    const saldoRow = $id('cart-saldo-row');
    if (saldoRow) {
      if (saldoAFavor > 0) { saldoRow.style.display = ''; $id('cart-saldo').textContent = '-' + ars(saldoAFavor); }
      else { saldoRow.style.display = 'none'; }
    }
    $id('cart-total').textContent = ars(total);
    /* Con carne reservada el total todavia no es el final: falta pesarla. */
    var totLbl = $id('cart-total').previousElementSibling;
    if (totLbl) totLbl.textContent = hayReservaEnCarrito() ? 'Total aprox.' : 'Total';

    // Incentivo. Hasta el 15/10/2026 recordaba "Pagando en efectivo tenés 10%
    // OFF"; ese descuento se saco (ver `cashDiscountActive`). Queda solo el
    // aviso de un descuento que se aplico de verdad (un cupon).
    var incentiveEl = $id('cart-incentive');
    var pSub = descontableSubtotal();
    if (incentiveEl && pSub > 0) {
      if (discount > 0) {
        // Ya tiene descuento — felicitarlo
        incentiveEl.innerHTML = '<strong>¡Descuento aplicado!</strong><br>Estás ahorrando <strong>' + ars(discount) + '</strong>';
        incentiveEl.style.display = '';
      } else {
        incentiveEl.style.display = 'none';
      }
    } else if (incentiveEl) {
      incentiveEl.style.display = 'none';
    }
  }
  // Barra de promo superior: visible normalmente (el 10% aplica a productos
  // sueltos aun con combos). Solo se oculta si el carrito es SOLO combos
  // (no hay nada descontable → el cartel mentiría).
  /* La franja tiene UNA sola funcion que decide si va: updatePromoBar(). Aca
     habia una segunda copia de la regla —solo miraba "carrito de solo
     combos"— y volvia a encender la barra dos lineas despues de que la otra la
     apagara. Es la tercera vez en el dia que aparece el mismo patron: la
     primera fue la zona provisoria, la segunda el 10% de efectivo. Se arregla
     en la raiz, no en el call site. (24/9/2026) */
  updatePromoBar();
  updateFormSummary();
  updatePagoHint();
  // Si hay cupón aplicado, refresco el card para que pase de pending → activo
  // (o viceversa) cuando el cliente agrega o saca productos del scope.
  if (appliedCoupon) _renderCouponApplied();
  // "Agregar lo mismo" dice si todavia falta algo: depende del carrito.
  _pintarUltimoPie();
  coPintarTotal();
  /* La copia del carrito, para que sobreviva a una recarga. Cuelga de aca —la
     raiz— y no de los treinta lugares que tocan `cart`, `comboCart` o
     `piezaCart`: colgarlo de los call sites es como los botones dejaron de
     andar el 10/9/2026 y como el stock se borraba solo, dos veces la misma
     leccion. Todo cambio del carrito termina repintandolo, o sea aca. */
  _cartGuardar();
}

function updateFormSummary() {
  const el = $id('form-summary'), count = cartCount();
  if (count === 0) { el.innerHTML = '<p class="summary-empty">Agregá productos para ver el resumen.</p>'; return; }
  const subtotal = cartTotal();
  const cumpleDesc = descuentoCumple();
  const cuponDesc = cumpleDesc > 0 ? 0 : getCouponDiscount();
  const autoDesc  = cumpleDesc > 0 ? 0 : getCashDiscount();
  const totalDesc = cumpleDesc > 0 ? cumpleDesc : cuponDesc + autoDesc;
  const shipping  = getShipping();
  const saldoAFavor = getSaldoAFavor();
  const total     = subtotal - totalDesc + shipping - saldoAFavor;

  // Combos primero (cada instancia configurada), luego productos sueltos.
  let html = Object.values(comboCart).map(inst => {
    const c = COMBO_MAP[inst.comboId];
    if (!c) return '';
    const picks = (inst.picks || []).map(pk => _optLabel(pk.nombre, pk.label)).join(' · ');
    return '<div class="summary-line summary-line-combo"><span>' +
      '<span class="summary-combo-name">' + c.nombre +
        (inst.qty > 1 ? ' <strong class="sum-x">×' + inst.qty + '</strong>' : '') + '</span>' +
      (picks ? '<span class="summary-combo-picks">' + picks + '</span>' : '') +
      '</span><span>' + ars(c.precio*inst.qty) + '</span></div>';
  }).join('');
  html += Object.entries(cart).map(([id,qty]) => {
    const p = PROD_MAP[id];
    if (!p) return '';
    return '<div class="summary-line"><span>' + p.nombre + ' <strong class="sum-x">×' + qty + '</strong></span><span>' + ars(p.precio*qty) + '</span></div>';
  }).join('');

  /* La carne. Faltaba: con un pedido de pura carne el resumen mostraba los
     totales sin una sola linea de que estabas llevando. Se dice el PESO,
     porque es lo que se compro: "1,240 kg" dice mas que "1 pieza". */
  html += piezasAgrupadas().map(function (g) {
    if (g.reserva) {
      /* Sin el emoji de carne: el 23/9/2026 se sacaron los emojis que hacian
         de icono en toda la tienda y este quedo. Ademas es de 4 bytes, los
         que se ven rotos en uno de cada cuatro celulares. */
      return '<div class="summary-line"><span>' + g.nombre + ' <strong>reserva de ' + _kgCorto(g.kg) + '</strong>' +
        ' <span class="summary-pz-detalle">a confirmar cuando llegue</span></span><span>aprox. ' + ars(g.total) + '</span></div>';
    }
    var detalle = g.lista.length > 1
      ? ' <span class="summary-pz-detalle">(' + g.lista.map(function (x) { return kgTexto(x.kg); }).join(' + ') + ')</span>'
      : '';
    return '<div class="summary-line"><span>' + g.nombre + ' <strong>' + kgTexto(g.kg) + '</strong>' +
      detalle + '</span><span>' + ars(g.total) + '</span></div>';
  }).join('');
  /* El mismo total de kilos que el carrito: si uno lo dice y el otro no, el
     cliente lo busca en el resumen y no lo encuentra. */
  var carneRes = carneEnCarrito();
  if (carneRes.cortes) {
    html += '<div class="summary-line summary-carne"><span>Carne en total</span><span>' + carneTotalTexto(carneRes) + '</span></div>';
  }

  // Sub Total: solo si hay descuentos (deja claro de qué monto sale el 10%/cupón).
  if (totalDesc > 0) {
    html += '<div class="summary-line subtotal-line"><span>Sub Total</span><span>' + ars(subtotal) + '</span></div>';
  }
  // (7/12/2026) Cumpleaños: en vez del cupón y del efectivo (no se suman). El cupón no se gasta.
  if (cumpleDesc > 0) {
    html += '<div class="summary-line discount-line" style="color:#2e7d32"><span>Tu cumpleaños · ' + _cumpleTienda.pct + '% OFF</span><span>-' + ars(cumpleDesc) + '</span></div>';
    if (appliedCoupon && appliedCoupon.tipo !== 'REGALO' && cuponValeEnEstaZona()) {
      html += '<div class="summary-line discount-line" style="color:#6b6b6b"><span>' + appliedCoupon.codigo + ' · tu cupón queda para otra compra</span><span>—</span></div>';
    }
  }
  // Cupón en su propia línea (verde) — separado del auto para que el cliente entienda qué le aportó.
  if (cuponDesc > 0 && appliedCoupon) {
    html += '<div class="summary-line discount-line" style="color:#2e7d32"><span>' + appliedCoupon.codigo + ' · ' + (appliedCoupon.mensaje || '') + '</span><span>-' + ars(cuponDesc) + '</span></div>';
  }
  /* El premio existe pero en este barrio no se puede usar. Decirlo es lo unico
     honesto: el cliente lo cargo desde el link y lo vio aplicado hasta que
     eligio su barrio. (24/9/2026)

     EL TEXTO SE REESCRIBIO EL 29/9/2026, la noche antes de que los tres
     vendedores empiecen a repartir su codigo. Decia "en un barrio con vendedor
     no se puede usar", que esta escrito desde adentro: el vecino de El Lucero
     no sabe que vive en "un barrio con vendedor", y suena a que le negamos
     algo. Y va a ser el renglon mas visto de esta semana, porque TODOS los
     vecinos de los tres vendedores caen aca. */
  if (appliedCoupon && !cuponValeEnEstaZona()) {
    html += '<div class="summary-line discount-line" style="color:#8a3b00"><span>' + appliedCoupon.codigo
      + ' · no aplica en tu zona de entrega</span><span>—</span></div>';
  }
  /* El premio de la ruleta (22/9/2026): no descuenta plata, se suma al pedido.
     Si tiene minimo y no llega, dice cuanto falta. */
  if (appliedCoupon && appliedCoupon.tipo === 'REGALO' && cuponValeEnEstaZona()) {
    var faltaPremio = Math.max(0, (appliedCoupon.minimo || 0) - subtotal);
    html += '<div class="summary-line discount-line" style="color:#2e7d32"><span>' + (appliedCoupon.mensaje || 'Tu premio') + ' · ' + appliedCoupon.codigo + '</span><span>' +
      (faltaPremio > 0 ? 'sumá ' + ars(faltaPremio) : 'de regalo') + '</span></div>';
  }
  // Auto-descuento (el 10% en efectivo)
  if (autoDesc > 0) {
    html += '<div class="summary-line discount-line"><span>' + getDiscountLabel() + '</span><span>-' + ars(autoDesc) + '</span></div>';
  }
  html += '<div class="summary-line shipping-line"><span>Envío</span><span>' + (shipping === 0 ? 'Gratis' : ars(shipping)) + '</span></div>';
  if (saldoAFavor > 0) {
    html += '<div class="summary-line discount-line" style="color:#2e7d32"><span>Saldo a favor</span><span>-' + ars(saldoAFavor) + '</span></div>';
  }
  var conReserva = hayReservaEnCarrito();
  html += '<div class="summary-line total-line"><span>Total' + (conReserva ? ' aprox.' : '') + '</span><span>' + ars(total) + '</span></div>';
  if (conReserva) {
    html += '<p class="summary-res-nota">La carne reservada llega ' + _paraCuando(reservaLlega()) +
      '. Cuando llegue la pesamos y te confirmamos el total.</p>';
  }
  el.innerHTML = html;
}

/* ── TOGGLE CART ── */
function toggleCart() {
  const s=$id('cart-sidebar'), o=$id('cart-overlay');
  const open = s.classList.toggle('open');
  o.classList.toggle('open', open);
  _fondoQuieto('carrito', open);
  /* Cuantas veces se VIO cada sugerencia, una por visita: sin el denominador,
     "3 la sumaron" no dice si es mucho o poco. */
  var sug = $id('cart-sug'), tipo = sug && sug.getAttribute('data-tipo');
  if (open && sug && !sug.hidden && tipo && !_sugVistas[tipo]) {
    _sugVistas[tipo] = true;
    _track('sugerencia_' + tipo + '_vista', { zone: currentZone, filas: sug.querySelectorAll('.sug-fila').length });
  }
}
function goToForm() {
  if (_pedirZonaAntes(function () { goToForm(); }, 'formulario')) return;
  toggleCart();
  _track('begin_checkout', { value: cartTotal(), zone: currentZone, items: cartCount() });
  abrirCheckout();
  /* El dia de la fecha elegida, marcado en el formulario (12/9/2026). Un
     cliente que vuelve con la fecha guardada y vigente NO pasa por el modal,
     que es el unico que la marcaba: entraba desde el carrito y el dia estaba
     vacio, con el chip de arriba diciendo la fecha. expandForm() ya lo hacia;
     este camino, que es el del carrito, no. Solo si el dia esta vacio:
     elegir otro dia en el formulario no cambia la fecha del modal, y pisarlo
     al volver del carrito le borraria lo que eligio. */
  var _fdf = $id('f-dia-fecha');
  if (!_fdf || !_fdf.value) _preselectDayPicker();
  // Delay 380ms deja terminar la animación de cierre del sidebar. Usamos scroll
  // INSTANT porque hay layout shifts en paralelo — smooth se cancelaría.
  setTimeout(function() {
    var target = $id('form-title') || $id('form-section');
    if (target) _smoothScrollToEl(target, { instant: true });
  }, 380);
}

/* ── DÍA / HORARIO ── */
function _getHorarioForFecha(zone, dayName, iso) {
  // Si la fecha es una entrega extra puntual (ej. Jue 30/4 por feriado),
  // devolver el horario de la entrega extra. Sino, el horario normal de la zona.
  var extras = _extrasDe(zone);
  var ex = extras.filter(function(e) { return e.iso === iso; })[0];
  if (ex) return ex.timeRange;
  return _horarioDeZona(zone, dayName);
}

/* EL HORARIO DE UN DIA, SEGUN QUIEN ENTREGA (22/10/2026). En Pilar la misma
   zona tiene dos franjas: lo que entrega Maleu va de 18 a 21 hs, y lo de un
   vendedor va "durante el día" (lo reparte el, en su horario). Una sola
   respuesta para el calendario, el corte del dia, el pedido y el seguimiento:
   si cada uno leyera `horarios` por su cuenta, al vendedor le saldria el
   18 a 21 de Maleu. */
var HORARIO_VENDEDOR = 'durante el día';
function _horarioDeZona(zone, dayName) {
  var z = ZONAS[zone];
  var h = (z && z.horarios && z.horarios[dayName]) || '';
  if (zone === 'pilar' && currentZone === 'pilar' && !_pilarEntregaMaleu()) return HORARIO_VENDEDOR;
  return h;
}
function onDiaChange() {
  const dia = $id('f-dia').value;
  const fecha = $id('f-dia-fecha') ? $id('f-dia-fecha').value : '';
  const hint = $id('horario-hint');
  const horario = _getHorarioForFecha(currentZone, dia, fecha);
  if (horario) {
    hint.textContent = 'Horario: ' + horario;
    hint.style.display = 'block';
  } else {
    hint.style.display = 'none';
  }
}

/* ── CALENDARIO DE 14 DÍAS ── */
const DP_DAY_NAMES = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
const DP_DAY_LABELS = ['LUN','MAR','MIÉ','JUE','VIE','SÁB','DOM'];

function _todayAR() {
  // Hora Argentina (UTC-3) — normalizado a medianoche UTC para comparar por día.
  var now = new Date();
  var ar = new Date(now.getTime() - 3 * 3600 * 1000);
  return new Date(Date.UTC(ar.getUTCFullYear(), ar.getUTCMonth(), ar.getUTCDate()));
}

function _zoneHorariosForDayPicker() {
  if (!currentZone) return {};
  var z = ZONAS[currentZone];
  if (!z) return {};
  /* Pilar: del 06/07/26 al 14/9/2026 fue solo viernes para todos. Desde el
     14/9 lo que entrega Maleu tiene miércoles y viernes; los barrios con
     vendedor, los días de SU zona (30/9/2026 — Fede entrega viernes y sábado).

     ESTE ERA UNA SEGUNDA COPIA DEL CRITERIO y el comentario decía "mismo
     criterio que el calendario del modal" mientras se escribía aparte: al
     sumar el sábado, el modal lo filtraba bien y este lo dejaba pasar para
     "Otra zona de Pilar", que es justo donde Maleu no reparte los sábados. Lo
     agarró `verificar-zonas`. Ahora los dos salen de `_diasDeZonaRed()`. */
  if (currentZone === 'pilar') {
    var out = {};
    if (_pilarEntregaMaleu()) {
      Object.keys(z.horarios || {}).forEach(function (d) {
        if (d !== 'Sábado') out[d] = z.horarios[d];
      });
    } else {
      _diasDelVendedorActual().forEach(function (d) {
        out[d] = HORARIO_VENDEDOR;
      });
    }
    return out;
  }
  return z.horarios || {};
}

function renderDayPicker() {
  var root = $id('day-picker');
  if (!root) return;
  if (!currentZone) { root.innerHTML = ''; return; }

  var horarios = _zoneHorariosForDayPicker();
  var today = _todayAR();
  var dow = today.getUTCDay(); // 0=Dom..6=Sáb
  var diffToMonday = (dow + 6) % 7;
  var monday = new Date(today);
  monday.setUTCDate(today.getUTCDate() - diffToMonday);
  var todayTs = today.getTime();
  var selectedFecha = $id('f-dia-fecha') ? $id('f-dia-fecha').value : '';

  // Cutoff del Vie de esta semana (Pilar y Clubes) — usa la misma función que
  // el modal de bienvenida para que ambos sean consistentes.
  var redCutoffFriday = null;
  if (_zonaDependeDelCutoffViernes(currentZone) && _isFridayCutoffPast()) {
    var fri = new Date(monday);
    fri.setUTCDate(monday.getUTCDate() + 4);
    redCutoffFriday = fri.getTime();
  }

  var html = '<div class="dp-dow">' + DP_DAY_LABELS.map(function(l){ return '<span>' + l + '</span>'; }).join('') + '</div>';
  html += '<div class="dp-grid">';

  var feriadosDP = FERIADOS_BLOQUEADOS[currentZone] || [];
  var extrasDP = _extrasDe(currentZone);

  for (var i = 0; i < 14; i++) {
    var d = new Date(monday);
    d.setUTCDate(monday.getUTCDate() + i);
    var dayName = DP_DAY_NAMES[d.getUTCDay()];
    var dayNum = d.getUTCDate();
    var iso = d.toISOString().slice(0, 10);
    var isPast = d.getTime() < todayTs;
    var isToday = d.getTime() === todayTs;
    var isExtraDP = extrasDP.some(function(e) { return e.iso === iso; });
    var available = (!!horarios[dayName]) || isExtraDP;
    if (feriadosDP.indexOf(iso) !== -1) available = false;
    var isRedCutoff = redCutoffFriday !== null && d.getTime() === redCutoffFriday && !isExtraDP;

    var cls = 'dp-cell';
    var disabled = false;
    if (isPast) { cls += ' past'; disabled = true; }
    else if (isRedCutoff) { cls += ' unavailable'; disabled = true; }
    else if (!available) { cls += ' unavailable'; disabled = true; }
    else { cls += ' available'; }
    if (isToday) cls += ' today';
    if (!disabled && iso === selectedFecha) cls += ' selected';
    // Si la fecha previamente elegida ya no está disponible (ej. cambió barrio), limpiarla
    if (disabled && iso === selectedFecha) {
      if ($id('f-dia')) $id('f-dia').value = '';
      if ($id('f-dia-fecha')) $id('f-dia-fecha').value = '';
      selectedFecha = '';
    }

    html += '<button type="button" class="' + cls + '"'
      + (disabled ? ' disabled aria-disabled="true" tabindex="-1"' : '')
      + ' data-fecha="' + iso + '"'
      + ' data-dia="' + dayName + '"'
      + ' aria-label="' + dayName + ' ' + dayNum + (disabled ? ' (no disponible)' : '') + '"'
      + ' onclick="selectDayPicker(this)">'
      + dayNum
      + '</button>';
  }

  html += '</div>';
  html += '<div class="dp-legend">'
    + '<span><i class="l-ok"></i>Disponible</span>'
    + '<span><i class="l-off"></i>Sin entrega</span>'
    + '</div>';
  root.innerHTML = html;
}

function selectDayPicker(el) {
  if (!el || el.disabled) return;
  var root = $id('day-picker');
  if (root) {
    var prev = root.querySelectorAll('.dp-cell.selected');
    for (var i = 0; i < prev.length; i++) prev[i].classList.remove('selected');
  }
  el.classList.add('selected');
  var dia = el.getAttribute('data-dia');
  var fecha = el.getAttribute('data-fecha');
  var hidden = $id('f-dia');
  var hiddenF = $id('f-dia-fecha');
  if (hidden) hidden.value = dia;
  if (hiddenF) hiddenF.value = fecha;
  /* Y esta es la fecha del pedido (23/9/2026). Hasta hoy elegir un dia aca no
     movia `selectedDeliveryDate`: el tope de stock seguia calculado con la
     fecha del modal, asi que se podia armar el carrito para el viernes (todo
     disponible) y pedir la entrega para hoy (freezer vacio). Ahora el dia del
     formulario es el que manda y `_ensureCartFitsDate` recorta y lo dice,
     igual que cuando se cambia desde el chip 📅. Desde que la fecha dejo de
     preguntarse al entrar, este es ADEMAS el lugar donde la mayoria la elige:
     el agujero paso de raro a estar en el camino principal. */
  setDeliveryDate(fecha, dia, { sinScroll: true });
  clearError('f-dia','err-dia');
  if (root) root.classList.remove('error');
  onDiaChange();
}

/* ── VALIDACIÓN ── */
function showError(fId, eId) { const f=$id(fId), e=$id(eId); if(f)f.classList.add('error'); if(e)e.classList.add('visible'); }
function clearError(fId, eId) { const f=$id(fId), e=$id(eId); if(f)f.classList.remove('error'); if(e)e.classList.remove('visible'); }
/* ══ EL TELEFONO ════════════════════════════════════════════════════════

   En Argentina, codigo de area + abonado son SIEMPRE 10 digitos:

       11  + 36887500  = 10     CABA y Gran Buenos Aires
       230 + 4421234   = 10     Pilar, Del Viso
       348 + 4471234   = 10     Escobar, Garin

   Eso es lo que deja validar de verdad sin una tabla de todas las areas del
   pais: se elige el area de una lista y se exige que el total sea 10. La
   validacion vieja era ">= 8 digitos", y por ahi entraron numeros con el 15
   viejo adelante que a WhatsApp no llegan.

   Lo que viaja es `f-telefono`, oculto: **54 9 + los 10 digitos**, sin
   espacios ni signos. Es el formato que necesita WATI y el unico que no se
   puede malinterpretar. */
var TEL_LARGO = 10;

function _telArea() {
  var sel = $id('f-tel-area');
  if (!sel) return '';
  if (sel.value === '__otro__') {
    var o = $id('f-tel-otro');
    return o ? String(o.value || '').replace(/\D/g, '') : '';
  }
  return sel.value;
}

/* El numero local completo, solo digitos. Se le saca el 15 y el 0 que la gente
   escribe por costumbre: son de la telefonia fija vieja y a WhatsApp no
   llegan. Que el cliente los ponga no es un error suyo — es lo que dice su
   agenda. */
function _telLocal() {
  var n = $id('f-tel-num');
  var abonado = n ? String(n.value || '').replace(/\D/g, '') : '';
  abonado = abonado.replace(/^15/, '');
  var area = _telArea().replace(/^0/, '');
  if (abonado) return area + abonado;

  /* RESPALDO: el campo de siempre. Hay tres cosas que lo escriben y ninguna
     es el cliente — `loadClientData` con el numero de una compra anterior, el
     autocompletado del navegador, y cualquier codigo que todavia no sepa de
     los dos campos nuevos. Ignorarlo seria tirar un numero bueno.

     NO DEBILITA NADA: el hidden no tiene interfaz, asi que el cliente no puede
     escribir ahi, y lo que sale de aca pasa por el mismo filtro de 10 digitos
     que todo lo demas. Un telefono corto guardado de antes se rechaza igual. */
  var h = $id('f-telefono');
  var d = h ? String(h.value || '').replace(/\D/g, '') : '';
  d = d.replace(/^54/, '').replace(/^9/, '');
  if (d.length === TEL_LARGO) return d;
  /* Un `11 15 5503 8905` guardado a la vieja: 12 digitos con el 15 en el
     medio. Se le saca y queda bien. */
  var m = /^(\d{2,4})15(\d{6,8})$/.exec(d);
  if (m && (m[1] + m[2]).length === TEL_LARGO) return m[1] + m[2];
  return '';
}

function _telArmar() {
  var local = _telLocal();
  var h = $id('f-telefono');
  /* Solo se pisa el hidden cuando el cliente escribio en los campos visibles.
     Si no, un `_telArmar()` disparado por otra cosa le borraria el numero que
     acaba de poner `loadClientData`. */
  var nEl = $id('f-tel-num');
  var escribio = !!(nEl && String(nEl.value || '').replace(/\D/g, ''));
  if (h && escribio) h.value = local.length === TEL_LARGO ? '549' + local : '';
  var hint = $id('tel-hint');
  if (hint) {
    if (!local) hint.textContent = 'Sin el 15 y sin el 0. Es para ubicarte el d\u00eda de la entrega.';
    else if (local.length === TEL_LARGO) hint.textContent = '\u2713 +54 9 ' + _telArea() + ' ' + local.slice(_telArea().length);
    else hint.textContent = 'Te faltan ' + (TEL_LARGO - local.length) + ' n\u00fameros'
       + (local.length > TEL_LARGO ? '' : '');
    if (local.length > TEL_LARGO) hint.textContent = 'Te sobran ' + (local.length - TEL_LARGO) + ' n\u00fameros';
  }
  updateWhatsappCta();
}

function _telAreaCambio() {
  var sel = $id('f-tel-area'), otro = $id('f-tel-otro'), num = $id('f-tel-num');
  var esOtro = sel && sel.value === '__otro__';
  if (otro) { otro.hidden = !esOtro; if (esOtro) { try { otro.focus(); } catch (e) {} } }
  /* El ejemplo cambia con el area, porque la cantidad de numeros cambia: con
     11 son 8 y con 230 son 7. Un placeholder fijo ensenia el largo equivocado. */
  if (num) {
    var a = _telArea();
    num.placeholder = a === '11' ? '3688 7500' : (a ? '442 1234' : 'Tu n\u00famero');
  }
  _telArmar();
}

/* Poner un numero guardado en los campos visibles. Acepta cualquier forma en
   la que haya quedado escrito antes —`5491136887500`, `11 3688-7500`,
   `1554668949`— porque en la planilla estan las tres. */
function _telPoner(valor) {
  var d = String(valor || '').replace(/\D/g, '');
  d = d.replace(/^54/, '').replace(/^9/, '');
  if (!d) return;
  var sel = $id('f-tel-area'), otro = $id('f-tel-otro'), num = $id('f-tel-num');
  if (!sel || !num) return;
  var areas = ['230', '348', '11'];   // los de 3 primero: 11 es prefijo de nada
  var area = '';
  for (var i = 0; i < areas.length; i++) {
    if (d.indexOf(areas[i]) === 0 && d.length - areas[i].length + areas[i].length === TEL_LARGO) { area = areas[i]; break; }
  }
  if (area) {
    sel.value = area;
    if (otro) otro.hidden = true;
  } else if (d.length === TEL_LARGO) {
    /* Un area que no esta en la lista: se usa "Otro" con los 2 a 4 primeros.
       Se toman 3, que es lo mas comun fuera del 11, y el cliente corrige. */
    sel.value = '__otro__';
    if (otro) { otro.hidden = false; otro.value = d.slice(0, 3); }
    area = d.slice(0, 3);
  } else {
    return;   // no se puede repartir con confianza: mejor dejarlo vacio
  }
  num.value = d.slice(area.length);
  _telAreaCambio();
}


/* ══ EL MAIL, OBLIGATORIO EN EL CHECKOUT (bloque 2, 22/10/2026) ══════════
   Hasta ese dia el mail era opcional y se pedia DESPUES de comprar, en el
   seguimiento: lo dejaba 1 de cada 7. Sin mail el cliente no tiene comprobante,
   y si cierra la pestaña no le queda nada. Backend manda el comprobante solo,
   con el detalle, a este mail. Se usa para el pedido y nada mas (Tadeo: nada de
   publicidad).

   · `_mailValido` es la regla de las DOS validaciones (_coFaltaEnPaso y
     enviarPedido) y la misma que ya usaba el seguimiento.
   · El aviso de tipeo NO frena: si el cliente insiste con lo que escribio, es
     su mail. Solo ofrece la correccion con un toque. */
var MAIL_DOMINIOS = ['gmail.com', 'hotmail.com', 'hotmail.com.ar', 'outlook.com', 'outlook.com.ar',
  'yahoo.com', 'yahoo.com.ar', 'live.com', 'live.com.ar', 'icloud.com', 'fibertel.com.ar'];
function _mailLimpio() { return String(($id('f-mail') || {}).value || '').trim(); }
function _mailValido(m) { return /^[^\s@,;<>]+@[^\s@,;<>]+\.[a-zA-Z]{2,}$/.test(String(m || '')); }
/* Distancia de edicion entre dos textos cortos (los dominios miden < 20). */
function _mailDist(a, b) {
  var d = [], i, j;
  for (i = 0; i <= a.length; i++) d[i] = [i];
  for (j = 0; j <= b.length; j++) d[0][j] = j;
  for (i = 1; i <= a.length; i++) {
    for (j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      /* Dos letras dadas vuelta (gmial) cuentan como un error, no dos. */
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}
/* El mail corregido si el dominio parece un error de tipeo de uno comun
   (gmial.com, hotmal.com, outlok.com, yaho.com, gmail.con...); si no, ''. */
function _mailSugerencia(m) {
  m = String(m || '').trim();
  var at = m.lastIndexOf('@');
  if (at < 1) return '';
  var dom = m.slice(at + 1).toLowerCase();
  if (!dom || MAIL_DOMINIOS.indexOf(dom) >= 0) return '';
  var mejor = '', dmin = 3;
  MAIL_DOMINIOS.forEach(function (d) {
    var x = _mailDist(dom, d);
    if (x < dmin) { dmin = x; mejor = d; }
  });
  /* Hasta 2 errores, y nunca para un dominio corto que podria ser otro real. */
  return mejor && dom.length >= 5 ? m.slice(0, at + 1) + mejor : '';
}
function _mailPintarSugerencia() {
  var box = $id('mail-sug'), txt = $id('mail-sug-txt');
  if (!box || !txt) return;
  var s = _mailSugerencia(_mailLimpio());
  box.hidden = !s;
  txt.textContent = s;
}
function _mailCorregir() {
  var s = _mailSugerencia(_mailLimpio());
  if (!s) return;
  var e = $id('f-mail');
  e.value = s;
  e.dispatchEvent(new Event('change', { bubbles: true }));
  _mailPintarSugerencia();
  if (_mailValido(s)) clearError('f-mail', 'err-mail');
  _track('mail_corregido', {});
}
/* 'ta***@gmail.com': lo que se le muestra al cliente de su mail. */
function _mailMascara(m) {
  m = String(m || ''); var at = m.indexOf('@');
  return at < 1 ? '' : m.slice(0, Math.min(2, at)) + '***' + m.slice(at);
}

function validateOnBlur(campo) {
  if (campo === 'mail') {
    _mailValido(_mailLimpio()) ? clearError('f-mail', 'err-mail') : showError('f-mail', 'err-mail');
    _mailPintarSugerencia();
  }
  if (campo==='nombre') { $id('f-nombre').value.trim() ? clearError('f-nombre','err-nombre') : showError('f-nombre','err-nombre'); }
  if (campo==='barrioPrivado') { $id('f-barrio-privado').value ? clearError('f-barrio-privado','err-barrio-privado') : showError('f-barrio-privado','err-barrio-privado'); }
  if (campo==='barrio') { $id('f-barrio').value ? clearError('f-barrio','err-barrio') : showError('f-barrio','err-barrio'); }
  if (campo==='lote') { $id('f-lote').value.trim() ? clearError('f-lote','err-lote') : showError('f-lote','err-lote'); }
  if (campo==='direccion') { $id('f-direccion').value.trim() ? clearError('f-direccion','err-direccion') : showError('f-direccion','err-direccion'); }
  if (campo==='lotePilar') { $id('f-lote-pilar').value.trim() ? clearError('f-lote-pilar','err-lote-pilar') : showError('f-lote-pilar','err-lote-pilar'); }
  if (campo==='club') { $id('f-club').value ? clearError('f-club','err-club') : showError('f-club','err-club'); }
  if (campo==='deporte') { $id('f-deporte').value ? clearError('f-deporte','err-deporte') : showError('f-deporte','err-deporte'); }
  if (campo==='grupo') { $id('f-grupo').value ? clearError('f-grupo','err-grupo') : showError('f-grupo','err-grupo'); }
  if (campo==='telefono') {
    /* El error se marca sobre el campo que el cliente toca, no sobre el hidden:
       un `.error` en un input oculto no se ve, y el cliente no sabria que
       corregir. */
    var _tn = $id('f-tel-num');
    if (_telLocal().length === TEL_LARGO) { clearError('f-tel-num','err-telefono'); if (_tn) _tn.classList.remove('error'); }
    else { showError('f-tel-num','err-telefono'); }
  }
  if (campo==='dia') {
    var dpRoot = $id('day-picker');
    if ($id('f-dia').value) {
      clearError('f-dia','err-dia');
      if (dpRoot) dpRoot.classList.remove('error');
    } else {
      showError('f-dia','err-dia');
      if (dpRoot) dpRoot.classList.add('error');
    }
  }
  // Refrescar el hint del botón WhatsApp: puede haber cambiado el estado
  // (ej: al completar nombre, el hint pasa a "solo falta el pago").
  updateWhatsappCta();
}
function filtrarSubBarrios(keepValue) {
  const privado = $id('f-barrio-privado').value;
  const subField = $id('field-sub-barrio');
  const subSel = $id('f-barrio');
  if (!keepValue) subSel.value = '';
  clearError('f-barrio-privado','err-barrio-privado');
  clearError('f-barrio','err-barrio');
  if (privado === 'Estancias del Pilar') {
    Array.from(subSel.options).forEach(opt => { if (!opt.value) return; opt.hidden = opt.dataset.privado !== 'Estancias del Pilar'; });
    subField.style.display = '';
  } else {
    // Estancias del Río no tiene sub-barrios: se entrega por lote.
    subField.style.display = 'none';
  }
  _updateZoneChip();
}

/* ── LOADER OVERLAY DE ENVÍO ──
   Cubre la pantalla mientras el pedido se registra. Estados:
     · default   — registrando (el POST esta en vuelo)
     · .success  — ✓, el backend CONFIRMO
     · .fallback — a los 45 s sin confirmacion: se ofrece mandarlo igual por
                   mail, con un texto que dice que no quedo registrado */
function showSendLoader() {
  _coBarraArrancar();
  var ov = $id('send-overlay');
  if (!ov) return;
  var card = ov.querySelector('.send-card');
  if (card) card.classList.remove('success', 'error', 'fallback');
  var t = $id('send-title'), s = $id('send-sub');
  if (t) t.textContent = 'Registrando tu pedido…';
  if (s) s.textContent = 'Tarda unos segundos. No cierres esta pantalla.';
  var fb = $id('send-wa-btn');
  if (fb) { fb.onclick = null; fb.textContent = 'Mandarlo por mail'; }
  var fbn = document.querySelector('.send-fallback-nota');
  if (fbn) fbn.textContent = 'Mientras tanto seguimos intentando: si se registra, te lo mostramos acá.';
  ov.classList.add('active');
  ov.setAttribute('aria-hidden', 'false');
  _fondoQuieto('envio', true);
}
function setSendLoaderSuccess() {
  _coBarraTerminar();
  var ov = $id('send-overlay');
  if (!ov) return;
  var card = ov.querySelector('.send-card');
  if (card) { card.classList.remove('fallback'); card.classList.add('success'); }
  var t = $id('send-title'), s = $id('send-sub');
  if (t) t.textContent = '¡Pedido registrado!';
  if (s) s.textContent = 'Tu pedido quedó registrado.';
}
/* A los 8 s todavia sin confirmacion: casi siempre es la señal. Decirlo evita
   que el cliente crea que se colgo y cierre la pantalla. */
function setSendLoaderLento() {
  var s = $id('send-sub');
  if (s) s.textContent = 'La conexión está lenta. Seguimos intentando…';
}
/* A los 45 s el cliente no se queda trabado: lo puede mandar por MAIL (desde
   el 22/10/2026; hasta ahi era WhatsApp). El mail sale con el pedido escrito,
   dice que NO quedo registrado y lleva los datos para cargarlo a mano. La
   tienda sigue intentando mientras tanto: si confirma antes del toque, sigue
   sola por el camino normal. Y la cola local reintenta despues igual. */
/* (17/11/2026, 751) «Reintentar» va primero: el carrito sigue intacto (se vacía recién cuando el pedido
   entra) y un toque lo vuelve a mandar con el MISMO clientOrderId, así que no puede entrar dos veces. El
   mail queda como segunda salida. */
function setSendLoaderFallback(alTocar, alReintentar) {
  var ov = $id('send-overlay');
  if (!ov) return;
  var card = ov.querySelector('.send-card');
  if (card) card.classList.add('fallback');
  var t = $id('send-title'), s = $id('send-sub');
  if (t) t.textContent = 'Todavía no se registró';
  if (s) s.textContent = alReintentar
    ? 'Tu carrito sigue acá, no se perdió nada. Probá de nuevo; si sigue sin entrar, mandalo por mail con todos tus datos.'
    : 'Podés mandarlo igual por mail: te lo dejamos escrito con todos tus datos.';
  var rb = $id('send-reintentar-btn');
  if (rb) {
    rb.hidden = !alReintentar;
    rb.disabled = false;
    rb.textContent = 'Reintentar';
    rb.onclick = alReintentar ? function () { rb.onclick = null; alReintentar(); } : null;
  }
  var fb = $id('send-wa-btn');
  if (fb) { fb.textContent = 'Mandarlo por mail'; fb.onclick = function () { fb.onclick = null; alTocar(); }; }
}
/* De vuelta a «Registrando…» después de tocar «Reintentar». */
function setSendLoaderReintentando() {
  var ov = $id('send-overlay');
  if (!ov) return;
  var card = ov.querySelector('.send-card');
  if (card) card.classList.remove('fallback');
  var t = $id('send-title'), s = $id('send-sub');
  if (t) t.textContent = 'Registrando tu pedido…';
  if (s) s.textContent = 'Probando de nuevo. No cierres esta pantalla.';
}
/* Despues de abrir el mail el cliente se queda en la tienda (el mail no se lleva
   la pagina, como hacia wa.me). Se le dice que hacer y se le da la salida. */
function setSendLoaderMailAbierto() {
  var t = $id('send-title'), s = $id('send-sub');
  if (t) t.textContent = 'Te abrimos el mail con tu pedido';
  if (s) s.textContent = 'Mandalo a ' + MAIL_PEDIDOS + '. Si no se abrió, escribinos ahí con tu nombre y lo que pediste.';
  var n = document.querySelector('.send-fallback-nota');
  if (n) n.textContent = 'Seguimos intentando registrarlo solo: si llega dos veces, lo cargamos una sola.';
  var fb = $id('send-wa-btn');
  if (fb) {
    fb.textContent = 'Volver a la tienda';
    fb.onclick = function () {
      fb.onclick = null;
      hideSendLoader();
      try { cerrarCheckout(); } catch (e) {}
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
  }
}
/* ═════ EL PEDIDO SE CIERRA EN LA TIENDA — PRENDIDO EL 29/9/2026 ═════

   Reunion de equipo del 28/9. Tadeo: "no es real y profesional que el pedido
   de un cliente lo dirija al WhatsApp... debemos tener una tienda online comun
   y corriente como cualquiera. Que el pedido termine en la tienda."

   Nacio APAGADO el 28/9 porque prenderlo solo rompia dos cosas. Las dos
   estaban resueltas y verificadas cuando se prendio:

   1. EL AVISO A NOSOTROS. El ERP no avisaba de un pedido nuevo por ningun
      lado — el aviso ERA el mensaje del cliente. Backend lo resolvio el mismo
      dia (`_avisarPedidoTienda_`), y desde el 28/9 sale por Telegram al grupo
      "Pedidos Maleu", que es donde se ve un viernes a las nueve de la noche.
   2. LA CONFIRMACION AL CLIENTE. Sin el salto a wa.me la ventana de 24 h de
      Meta no se abre y un mensaje de sesion se rechaza EN SILENCIO. Hacia
      falta un template de UTILITY aprobado: `confirmacion_pedido_tienda`, que
      Meta aprobo el 29/9 y Backend cargo en `Config_Maleu` ->
      `CONFIRMACION_WA_TEMPLATE`.

   Y EL PASO QUE NINGUN CODIGO PODIA HACER: Tadeo hizo dos pedidos de verdad
   con el flujo nuevo (29/9) y vio llegar la confirmacion a su celular, mas el
   aviso de Telegram. Recien ahi se prendio. Los dos pedidos de prueba los
   cancelo la sesion Backend.

   EL INTERRUPTOR SE FUE EL 22/10/2026. `CIERRE_EN_LA_TIENDA` quedaba en `false`
   como valor posible solo para el control de `verificar-envio.js`, y con el
   apagado el pedido se iba a wa.me. Desde el 19/10 la confirmacion por WhatsApp
   no sale (se acabo el cupo de WATI), asi que esa rama prometia algo que no
   existe. El boton final ya viene escrito asi en el index.html. */

/* La pantalla de pedido cerrado. Los renglones van por `textContent` y no
   concatenados al HTML: la direccion y el detalle salen de lo que escribio el
   cliente, que es la misma razon por la que los chips de barrio no se arman
   con innerHTML. */
function _sendDoneFila(dl, etiqueta, valor, clase) {
  if (!valor) return;
  var fila = document.createElement('div');
  var dt = document.createElement('dt'); dt.textContent = etiqueta;
  var dd = document.createElement('dd'); dd.textContent = valor;
  if (clase) dd.className = clase;
  fila.appendChild(dt); fila.appendChild(dd);
  dl.appendChild(fila);
}

function setSendLoaderDone(info) {
  _coBarraTerminar();
  var ov = $id('send-overlay');
  if (!ov) return;
  var card = ov.querySelector('.send-card');
  if (card) { card.classList.remove('fallback', 'error'); card.classList.add('success', 'done'); }

  var t = $id('send-title'), sub = $id('send-sub');
  /* El numero lo devuelve el backend en `n` y hasta hoy la tienda lo tiraba.
     Es lo que convierte "mandaste un mensaje" en "tenes un pedido". Si por lo
     que sea no vino, el pedido esta igual: no se inventa ninguno. */
  /* "Recibimos", no "confirmado" (22/10/2026). Al llegar aca el pedido esta en
     el ERP pero nadie lo reviso todavia: decir "confirmado" arriba y "en un rato
     te lo confirmamos" abajo eran dos cosas a la vez, y una era mentira. El
     titulo pasa a "confirmado" recien cuando la etapa del ERP lo dice (segPintar). */
  if (t) t.textContent = info.n ? 'Recibimos tu pedido #' + info.n : 'Recibimos tu pedido';
  /* Desde el 19/10/2026 no se promete el WhatsApp: el cupo de WATI se acabo y
     la confirmacion no salia. Lo que si existe siempre es el seguimiento. */
  if (sub) sub.textContent = info.t ? 'Guardá esta página: acá ves cómo avanza tu pedido.' : 'Tu pedido quedó registrado.';
  var _segBox = $id('seg');
  if (_segBox) _segBox.hidden = true;   /* lo prende segPintar, solo si el pedido tiene seguimiento */

  /* A PANTALLA COMPLETA. Solo en `done`: mientras el pedido se registra sigue
     siendo el cartel, que es lo correcto — ahi todavia se puede volver. */
  ov.classList.add('pantalla');
  if (t) t.classList.add('send-title-done');

  /* Los productos, uno por renglon. `info.detalle` viene como el texto del
     WhatsApp, una linea por item: "2 Pizza Margarita — $23.000". Se parte por
     ese guion largo, que es el separador que arma `prodLines`, y si alguna
     linea no lo trae se muestra entera en vez de perderse. */
  var ul = $id('send-done-items');
  if (ul) {
    ul.innerHTML = '';
    var lineas = String(info.detalle || '').split('\n').filter(function (x) { return x.trim(); });
    lineas.forEach(function (linea) {
      var li = document.createElement('li');
      var corte = linea.lastIndexOf(' \u2014 ');
      if (corte > 0) {
        var izq = document.createElement('span');
        izq.textContent = linea.slice(0, corte).trim();
        var der = document.createElement('span');
        der.className = 'sdi-precio';
        der.textContent = linea.slice(corte + 3).trim();
        li.appendChild(izq); li.appendChild(der);
      } else {
        li.textContent = linea.trim();
      }
      ul.appendChild(li);
    });
    ul.hidden = !lineas.length;
  }

  var dl = $id('send-done-datos');
  if (dl) {
    dl.innerHTML = '';
    /* El premio va PRIMERO, y no al pie: el que gano algo en la ruleta entra a
       confirmar mirando si se lo aplicaron. Se arma con textContent y no
       concatenado al HTML: el texto del premio lo escribe el backend en la hoja
       Cupones, o sea que viene de afuera del codigo. */
    if (info.premio) {
      _sendDoneFila(dl, 'Tu premio',
        info.premio.texto + (info.premio.codigo ? ' \u00b7 ' + info.premio.codigo : ''),
        'send-done-premio');
    }
    _sendDoneFila(dl, 'Entrega', info.entrega);
    _sendDoneFila(dl, 'Dirección', info.direccion);
    _sendDoneFila(dl, 'Total', info.total, 'send-done-total');
  }

  /* El alias, solo si transfiere. Va con el boton de copiar Y seleccionable:
     si `navigator.clipboard` falla el cliente se queda sin poder pagar. */
  var pago = $id('send-done-pago');
  if (pago) {
    pago.innerHTML = '';
    /* CON CARNE RESERVADA Y EN EFECTIVO no hay alias, y hasta el 29/9/2026
       este bloque entero quedaba escondido: el cliente leia "Aprox." sin que
       nadie le dijera cuando deja de serlo. */
    if (info.aprox && !(info.alias && info.alias.length)) {
      pago.hidden = false;
      var pRes = document.createElement('p');
      pRes.textContent = 'Te confirmamos el total cuando pesemos la carne' +
        (info.cuandoRes ? ' (' + info.cuandoRes + ')' : '') + '.';
      pago.appendChild(pRes);
    }
    if (info.alias && info.alias.length) {
      pago.hidden = false;
      var p0 = document.createElement('p');
      p0.textContent = info.aprox
        ? 'Te confirmamos el total cuando pesemos la carne' +
          (info.cuandoRes ? ' (' + info.cuandoRes + ')' : '') + '. Transferí recién ahí:'
        : (info.alias.length > 1 ? 'Para transferir, a cualquiera de las dos:' : 'Para transferir:');
      pago.appendChild(p0);
      info.alias.forEach(function (c) {
        var fila = document.createElement('div');
        fila.className = 'send-done-alias';
        var txt = document.createElement('span');
        txt.textContent = (c.banco ? c.banco + ': ' : '') + c.alias;
        if (c.titular) {
          var tit = document.createElement('small');
          tit.className = 'send-done-titular';
          tit.textContent = 'a nombre de ' + c.titular;
          txt.appendChild(tit);
        }
        if (c.sub) {
          var sub = document.createElement('small');
          sub.className = 'send-done-titular';
          sub.textContent = c.sub;
          txt.appendChild(sub);
        }
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = 'Copiar';
        btn.onclick = function () { _copiarAlias(c.alias, btn); };
        fila.appendChild(txt); fila.appendChild(btn);
        pago.appendChild(fila);
      });
      /* No le pedimos el comprobante: la transferencia la vemos nosotros (23/10/2026). */
      var av = document.createElement('p');
      av.className = 'send-done-aviso-pago';
      av.textContent = 'Cuando veamos tu transferencia te avisamos acá y por mail.';
      pago.appendChild(av);
    }
    /* Escondido solo si no quedo NADA adentro. Con un `else` colgado del
       alias, la nota de la reserva en efectivo se pintaba y se volvia a tapar
       dos lineas despues — el mismo modo de falla que la franja del 10% el
       23/9, que `updateUI` reencendia despues de apagarla. */
    pago.hidden = !pago.firstChild;
  }

  /* La duda va por mail desde el 22/10/2026, con el numero en el asunto: es lo
     primero que hay que saber para contestarla. */
  _pintarDudaMail(info.n);

  var btn = $id('send-done-btn');
  if (btn) {
    /* CIERRA TAMBIEN EL CHECKOUT. Hasta hoy alcanzaba con sacar el overlay
       porque el formulario era una seccion mas del catalogo; desde que es una
       vista que tapa la pantalla, cerrar solo el overlay dejaba al cliente
       mirando el formulario de un pedido que ya no existe, con el carrito
       vacio. Lo reporto Tadeo: "el boton de volver a la tienda NO me esta
       dirigiendo a la tienda de inicio".

       Y va `top: 0`: despues de comprar, la tienda arranca de arriba. Volver
       al lugar del catalogo donde estaba armando un pedido que ya mando no
       tiene sentido — ese pedido termino. */
    btn.onclick = function () {
      hideSendLoader();
      cerrarCheckout();
      _coScrollPrevio = 0;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    btn.textContent = 'Volver a la tienda';
    try { btn.focus({ preventScroll: true }); } catch (e) {}
  }
}

/* ══ EL SEGUIMIENTO DEL PEDIDO (19/10/2026) ══════════════════════════════
   El 19/10 se acabo el cupo de WATI y la confirmacion por WhatsApp dejo de
   llegar: el cliente compraba y no sabia nada mas. Tadeo pidio una pantalla
   "tipo Mercado Libre" donde vea cuando le llega y como avanza, y que pueda
   dejar un mail para los avisos.

   · La pantalla de "Pedido confirmado" ES el seguimiento: abajo del titulo
     aparece la linea de tiempo (recibido → confirmado → armado → hoy es el
     dia → entregado), que pregunta al ERP (`?action=seguimiento&t=`).
   · El codigo es el clientOrderId (co_<ms>_<azar>), que solo conoce este
     navegador. La URL pasa a ser /?seguimiento=<codigo>: refrescar deja al
     cliente en el mismo lugar, y el link es el mismo que va en los mails.
   · Se guarda en `maleu_seguimiento_v1` con el comprobante entero (productos,
     direccion, alias): si vuelve a entrar a la tienda, arriba le queda la
     franja "Tu pedido #N" para volver. Se olvida al entregarse o a los 15 dias.
   · "Atras" desde el seguimiento NO vuelve al formulario (ya no existe ese
     pedido): cierra la pantalla y deja la tienda con la franja.
   · Solo Home y Pilar: Clubes se arma distinto en el ERP y no tiene etapas. */
var SEG_KEY = 'maleu_seguimiento_v1';
var SEG_DIAS = 15;
var SEG_POLL_MS = 60000;
/* MIENTRAS EL ERP TODAVIA NO LO TIENE, cada 5 s el primer minuto (22/10/2026).
   Medido con un pedido real (#2038): la primera consulta sale antes de que la
   fila exista, contesta "no encontrado", y con 60 s de espera el cliente miraba
   "Recibimos tu pedido" SIN numero mas de un minuto. Apenas aparece, o pasado
   el primer minuto, vuelve a 60 s. Se mide con performance.now(): las redes
   congelan Date a proposito. */
var SEG_POLL_RAPIDO_MS = 5000;
var SEG_RAPIDO_VENTANA_MS = 60000;
/* 40 consultas de a 60 s, mas las 12 rapidas del primer minuto. */
var SEG_POLL_MAX = 52;
var _segT = '', _segPolls = 0, _segTimer = null, _segUlt = null, _segDesde = 0, _segEncontrado = false;
/* `pago` existe desde el 23/10/2026 (ERP @994): solo en pedidos por transferencia,
   despues de "confirmado", y se marca cuando el ERP lo da por cobrado. Sin nombre
   aca la pantalla mostraba la clave en crudo, "pago". */
var SEG_NOMBRES = { recibido: 'Recibimos tu pedido', confirmado: 'Entrega confirmada', pago: 'Recibimos tu pago', armado: 'Armado',
                    hoy: 'Hoy es el día', llegando: '🛵 Está llegando', entregado: 'Entregado' };
var SEG_DIAS_SEM = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

function _segEsCodigo(t) { return /^co_\d{10,14}_[a-z0-9]{6,40}$/.test(String(t || '')); }
function _segLeer() {
  try {
    var g = JSON.parse(localStorage.getItem(SEG_KEY) || 'null');
    if (!g || !_segEsCodigo(g.t)) return null;
    if (Date.now() - (Number(g.ts) || 0) > SEG_DIAS * 86400000) { localStorage.removeItem(SEG_KEY); return null; }
    return g;
  } catch (e) { return null; }
}
function _segGuardar(g) { try { localStorage.setItem(SEG_KEY, JSON.stringify(g)); } catch (e) {} }
function _segUrl(t) { return '/?seguimiento=' + encodeURIComponent(t); }
/* 'jueves 22/10' de 'aaaa-mm-dd'. */
function _segDia(iso) {
  var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return '';
  var d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return SEG_DIAS_SEM[d.getDay()] + ' ' + m[3] + '/' + m[2];
}
function _segHoyIso() {
  var d = new Date();
  return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
}

/* Al confirmarse un pedido: guardarlo, cambiar la URL y prender la linea de tiempo. */
function segAlConfirmar(info) {
  if (!info || !_segEsCodigo(info.t)) return;
  if (info.canal !== 'Home' && info.canal !== 'Pilar' && info.canal !== 'Red') return;
  var g = { t: info.t, ts: Date.now(), n: info.n || '', fecha: info.fecha || '', info: info, etapa: 'recibido' };
  _segGuardar(g);
  /* La entrada /checkout que puso abrirCheckout se REEMPLAZA: "atras" ya no
     tiene un formulario al que volver, y refrescar cae en el seguimiento. */
  try { history.replaceState({ seg: 1 }, '', _segUrl(info.t)); } catch (e) {}
  _coEnHistoria = false;
  segPintar(g, null);
  segPreguntar(info.t, true);
}

/* Abre la pantalla de seguimiento desde cero (recarga, link de un mail). */
function segAbrir(t) {
  var g = _segLeer();
  if (!g || g.t !== t) g = { t: t, ts: Date.now(), n: '', fecha: '', info: null, etapa: '' };
  var info = g.info || { n: g.n, entrega: g.fecha ? _segDia(g.fecha) : '', detalle: '', total: '', alias: [] };
  try { showSendLoader(); } catch (e) {}
  try { setSendLoaderDone(info); } catch (e) {}
  var sub = $id('send-sub');
  if (sub) sub.textContent = 'Guardá esta página: acá ves cómo avanza tu pedido.';
  segPintar(g, null);
  segPreguntar(t, true);
}

/* Cerrar la pantalla y quedar en la tienda, con la franja para volver. */
function segCerrar() {
  _segParar();
  try { hideSendLoader(); } catch (e) {}
  try { cerrarCheckout(true); } catch (e) {}
  try { history.replaceState({}, '', '/'); } catch (e) {}
  segFranja();
  try { window.scrollTo({ top: 0, behavior: 'auto' }); } catch (e) {}
}

function _segParar() { clearTimeout(_segTimer); _segTimer = null; }

function segPreguntar(t, primera) {
  _segT = t;
  _segParar();
  if (primera) { _segPolls = 0; _segDesde = performance.now(); _segEncontrado = false; }
  if (_segPolls++ >= SEG_POLL_MAX) return;
  /* (186) La base primero (tienda_seguimiento: solo por código); si no lo encuentra, Apps Script
     (el alta rápida contesta antes de que la fila llegue a la base). */
  _deLaBaseOApps('tienda_seguimiento', 'seguimiento', { p: { t: t } }, '&t=' + encodeURIComponent(t), function (d) { return d.ok === true && d.encontrado === true; })
    .then(function (j) {
      if (_segT !== t) return;
      if (j && j.ok) {
        _segUlt = j;
        if (j.encontrado) _segEncontrado = true;
        var g = _segLeer();
        if (g && g.t === t && j.encontrado) {
          g.etapa = j.etapa; if (j.n) g.n = j.n; if (j.fecha) g.fecha = j.fecha;
          _segGuardar(g);
        }
        segPintar(g && g.t === t ? g : { t: t, info: null }, j);
      }
      _segProgramar(t);
    })
    .catch(function () { _segProgramar(t); });
}
function _segProgramar(t) {
  var j = _segUlt;
  if (j && (j.etapa === 'entregado' || j.etapa === 'cancelado')) return;
  var ov = $id('send-overlay');
  if (!ov || !ov.classList.contains('pantalla')) return;
  var rapido = !_segEncontrado && performance.now() - _segDesde < SEG_RAPIDO_VENTANA_MS;
  _segTimer = setTimeout(function () { if (!document.hidden) segPreguntar(t, false); else _segProgramar(t); },
    rapido ? SEG_POLL_RAPIDO_MS : SEG_POLL_MS);
}
document.addEventListener('visibilitychange', function () {
  if (!document.hidden && _segT) {
    var ov = $id('send-overlay');
    if (ov && ov.classList.contains('pantalla')) segPreguntar(_segT, false);
  }
});

/* Pinta la linea de tiempo. `j` = respuesta del ERP (null = todavia no llego). */
function segPintar(g, j) {
  var box = $id('seg');
  if (!box) return;
  box.hidden = false;
  var etapas = (j && j.encontrado && j.etapas) ? j.etapas : null;
  var etapa = (j && j.encontrado) ? j.etapa : (g.etapa || 'recibido');
  var fecha = (j && j.fecha) || g.fecha || '';
  var horario = (j && j.horario) || (g.info && g.info.horario) || '';
  var n = (j && j.n) || g.n || (g.info && g.info.n) || '';

  var tit = $id('send-title');
  /* El titulo dice la etapa del ERP, y nada mas (22/10/2026). Hasta ese dia
     "confirmado" queria decir "lo registramos", y abajo la nota decia "en un
     rato te lo confirmamos": dos cosas a la vez. En "recibido" es "Recibimos tu
     pedido #N"; "confirmado" recien cuando el ERP lo confirmo. */
  if (tit && n) tit.textContent = etapa === 'recibido' || !etapa
    ? 'Recibimos tu pedido #' + n
    : 'Pedido #' + n + ' ' + ({ cancelado: 'cancelado', entregado: 'entregado' }[etapa] || 'confirmado');
  if (n) _pintarDudaMail(n);

  var llega = $id('seg-llega');
  if (llega) {
    var txt;
    if (etapa === 'cancelado') txt = 'Este pedido se canceló.';
    else if (etapa === 'entregado') txt = '¡Entregado! Que lo disfrutes.';
    /* «Llegando» (24/10/2026): el repartidor lo marca desde Ruta al salir para la casa. */
    else if (etapa === 'llegando') txt = '🛵 ¡Está llegando! En unos minutos estamos en tu casa.';
    else if (fecha && fecha === _segHoyIso()) txt = 'Llega hoy' + (horario ? ', ' + horario : '');
    else if (fecha) txt = 'Te llega el ' + _segDia(fecha) + (horario ? ', ' + horario : '');
    else txt = (g.info && g.info.entrega) ? 'Entrega: ' + g.info.entrega : 'Recibimos tu pedido';
    llega.textContent = txt;
    llega.className = 'seg-llega' + (etapa === 'cancelado' ? ' seg-cancelado' : etapa === 'entregado' ? ' seg-entregado' : '');
  }

  var ol = $id('seg-pasos');
  if (ol) {
    ol.innerHTML = '';
    ol.hidden = etapa === 'cancelado';
    /* Mientras el ERP no contesta, la lista sale de lo que sabe el navegador: con
       transferencia (hay alias en el comprobante) va tambien el paso del pago. */
    var _esTransf = !!(g.info && g.info.alias && g.info.alias.length);
    var lista = etapas || ['recibido', 'confirmado'].concat(_esTransf ? ['pago'] : [], ['armado', 'hoy', 'entregado']).map(function (k) {
      return { k: k, ok: k === 'recibido', cuando: '' };
    });
    lista.forEach(function (p) {
      var li = document.createElement('li');
      li.className = 'seg-paso' + (p.ok ? ' ok' : '') + (p.k === etapa ? ' actual' : '');
      var nom = document.createElement('span');
      nom.className = 'seg-paso-nom';
      nom.textContent = SEG_NOMBRES[p.k] || p.k;
      li.appendChild(nom);
      if (p.ok && p.cuando) {
        var c = document.createElement('span');
        c.className = 'seg-paso-cuando';
        c.textContent = p.cuando;
        li.appendChild(c);
      }
      ol.appendChild(li);
    });
  }

  /* YA COBRADA, la caja del pago deja de pedir que transfieran (23/10/2026): con
     los alias a la vista despues de cobrar, alguien transfiere dos veces. Solo
     transferencia: el efectivo se cobra en la puerta y no tiene caja. */
  var _pg = j && j.pago, _caja = $id('send-done-pago');
  if (_caja && _pg && _pg.cobrado && /transferencia/i.test(_pg.forma || '')) {
    _caja.innerHTML = '';
    var _ok = document.createElement('p');
    _ok.className = 'send-done-cobrado';
    _ok.textContent = '✓ Recibimos tu transferencia' + (_pg.cuando ? ' (' + _pg.cuando + ')' : '') + '. ¡Gracias!';
    _caja.appendChild(_ok);
    _caja.hidden = false;
  }

  var nota = $id('seg-nota');
  if (nota) {
    var NOTAS = {
      recibido: 'Te avisamos acá cuando lo confirmemos.',
      confirmado: 'Te lo llevamos el día que elegiste.',
      pago: 'Ya vimos tu transferencia. Te lo llevamos el día que elegiste.',
      armado: 'Ya está preparado y listo para salir.',
      hoy: 'Hoy te lo llevamos.',
      entregado: '', cancelado: 'Si no lo esperabas, escribinos a ' + MAIL_PEDIDOS + ' y lo vemos.'
    };
    nota.textContent = NOTAS[etapa] || '';
    nota.hidden = !nota.textContent;
  }

  /* El mail: si ya hay uno, se dice cual (enmascarado) y se ofrece cambiarlo.
     Desde el 22/10/2026 el mail se pide en el checkout, asi que el pedido nuevo
     ya lo trae (`info.mail`) y la caja de "¿Queres que te avisemos?" sale solo
     para un pedido de una pestaña vieja que no lo tenia. Lo que diga el ERP
     (`j.mail`, ya enmascarado) gana: puede haberse cambiado desde otro lado. */
  var form = $id('seg-mail'), okm = $id('seg-mail-ok');
  var terminado = etapa === 'entregado' || etapa === 'cancelado';
  if (form && okm) {
    var tiene = (j && j.mail) || _mailMascara(g && g.info && g.info.mail);
    form.hidden = terminado || !!tiene;
    okm.hidden = terminado || !tiene;
    if (tiene) {
      okm.innerHTML = '';
      okm.appendChild(document.createTextNode('Te mandamos el detalle a ' + tiene + '. '));
      var cam = document.createElement('button');
      cam.type = 'button'; cam.className = 'seg-mail-cambiar'; cam.textContent = 'Cambiar';
      cam.onclick = function () {
        okm.hidden = true; form.hidden = false;
        var lb = form.querySelector('label'); if (lb) lb.textContent = '¿A qué mail te lo mandamos?';
        var i = $id('seg-mail-in'); if (i) i.focus();
      };
      okm.appendChild(cam);
    }
  }
  var b = $id('send-done-btn');
  if (b) { b.onclick = segCerrar; b.textContent = 'Volver a la tienda'; }
}

function segMandarMail(ev) {
  if (ev) ev.preventDefault();
  var inp = $id('seg-mail-in'), msg = $id('seg-mail-msg'), btn = $id('seg-mail-btn');
  var mail = String((inp && inp.value) || '').trim();
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[a-zA-Z]{2,}$/.test(mail)) {
    if (msg) msg.textContent = 'Revisá el mail: algo como nombre@gmail.com';
    return false;
  }
  if (!_segT) return false;
  if (btn) { btn.disabled = true; btn.textContent = 'Guardando…'; }
  if (msg) msg.textContent = '';
  _tiendaEscribir('tienda_seguimiento_mail', 'seguimientoMail', { t: _segT, mail: mail })
    .then(function (j) {
      if (btn) { btn.disabled = false; btn.textContent = 'Avisarme'; }
      if (j && j.ok) {
        _track('seguimiento_mail', {});
        if (_segUlt) _segUlt.mail = j.mail;
        var g = _segLeer();
        segPintar(g && g.t === _segT ? g : { t: _segT, info: null }, _segUlt || { mail: j.mail });
        toast('Listo, te avisamos por mail', 2600);
      } else if (msg) {
        msg.textContent = (j && j.error === 'todavia no encuentro el pedido')
          ? 'Tu pedido se está guardando: probá de nuevo en un minuto.'
          : 'No se pudo guardar. Probá de nuevo en un rato.';
      }
    })
    .catch(function () {
      if (btn) { btn.disabled = false; btn.textContent = 'Avisarme'; }
      if (msg) msg.textContent = 'No se pudo guardar. Probá de nuevo en un rato.';
    });
  return false;
}

/* La franja de la tienda: "Tu pedido #N · llega el jueves" → vuelve al seguimiento. */
function segFranja() {
  var el = $id('seg-banner');
  if (!el) return;
  var g = _segLeer();
  var vivo = g && g.etapa !== 'entregado' && g.etapa !== 'cancelado' && !(g.fecha && g.fecha < _segHoyIso());
  el.hidden = !vivo;
  if (!vivo) return;
  var t = $id('seg-banner-txt');
  if (t) t.textContent = 'Tu pedido' + (g.n ? ' #' + g.n : '') +
    (g.fecha ? (g.fecha === _segHoyIso() ? ' llega hoy' : ' llega el ' + _segDia(g.fecha)) : ' está en marcha');
  el.href = _segUrl(g.t);
  el.onclick = function (e) {
    e.preventDefault();
    try { history.pushState({ seg: 1 }, '', _segUrl(g.t)); } catch (e2) {}
    segAbrir(g.t);
  };
}

/* "No quiero mas avisos" del mail: se da de baja y se muestra el seguimiento. */
function _segBaja(t) {
  _tiendaEscribir('tienda_seguimiento_mail', 'seguimientoMail', { t: t, mail: '' })
    .then(function (j) { if (j && j.ok) { toast('Listo: no te mandamos más mails de este pedido', 3500); if (_segUlt) _segUlt.mail = ''; segPreguntar(t, false); } })
    .catch(function () {});
}

/* Copiar con la red del metodo viejo, igual que el alias del formulario: si
   los dos fallan se lo decimos en vez de no hacer nada. */
function _copiarAlias(texto, btn) {
  function ok() { btn.textContent = 'Copiado'; setTimeout(function () { btn.textContent = 'Copiar'; }, 1800); }
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texto).then(ok, function () { _copiarViejo(texto, btn, ok); });
      return;
    }
  } catch (e) {}
  _copiarViejo(texto, btn, ok);
}
function _copiarViejo(texto, btn, ok) {
  try {
    var ta = document.createElement('textarea');
    ta.value = texto; ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:absolute;left:-9999px';
    document.body.appendChild(ta); ta.select();
    var hecho = document.execCommand('copy');
    document.body.removeChild(ta);
    if (hecho) { ok(); return; }
  } catch (e) {}
  btn.textContent = 'Copiá: ' + texto;
}

function hideSendLoader() {
  _coBarraParar();
  /* Devolver el overlay a modal. Si no, el proximo "Registrando tu pedido..."
     saldria a pantalla completa sobre fondo claro, que es la pantalla del
     pedido YA cerrado — diria que termino algo que recien empieza. */
  var _ovp = $id('send-overlay');
  if (_ovp) _ovp.classList.remove('pantalla');
  var _tp = $id('send-title');
  if (_tp) _tp.classList.remove('send-title-done');
  var ov = $id('send-overlay');
  if (!ov) return;
  ov.classList.remove('active');
  ov.setAttribute('aria-hidden', 'true');
  var card = ov.querySelector('.send-card');
  if (card) card.classList.remove('success', 'error', 'fallback', 'done');
  _fondoQuieto('envio', false);
}

/* ── ENVIAR PEDIDO ── */
/* ══ EL CHECKOUT EN TRES PASOS (29/9/2026) ═══════════════════════════════

   Tadeo: "la etapa de completar sus datos, despues la parte de pago, despues
   la parte de dia de entrega, y un boton de Realizar Compra".

   Se miro frizata.com, que fue la referencia que puso el: su "Terminar
   compra" abre un muro de email y contraseña, sin salida de invitado. Eso NO
   se copio, y es a proposito — el 28/9 se decidio no hacer cuentas, y meter
   un registro justo antes de pagar deshace las cuatro pantallas que se le
   sacaron a la entrada el 23/9.

   LOS TRES PASOS VIVEN EN EL DOM TODO EL TIEMPO y se tapan con [hidden]. Es
   lo que deja que `enviarPedido` lea los campos por id sin enterarse de nada,
   que lo escrito sobreviva al ir y volver, y que el calendario no se repinte.

   NO HAY UNA SEGUNDA VALIDACION. Las condiciones de _coFaltaEnPaso son las
   mismas de `enviarPedido`, que sigue siendo la ultima puerta y no se toco.
   Que esten escritas dos veces es el riesgo conocido de este repo —dos formas
   de hacer lo mismo se despegan—, asi que `verificar-checkout.js` vacia cada
   campo obligatorio de a uno y exige que LAS DOS lo frenen. */

var coPaso = 1;
var CO_ULTIMO = 3;

/* El primer campo que falta en ese paso, o null. Con `callado` no marca los
   errores: sirve para PREGUNTAR si el paso esta completo (el que vuelve y ya
   tiene sus datos) sin pintarle la pantalla de rojo a alguien que todavia no
   toco nada. */
/* ══ ¿CÓMO NOS CONOCISTE? (25/11/2026, migración 851) ═════════════════════
   Solo a una CASA NUEVA. Lo decide la base (`casa_es_nueva`): pregunta si ni el teléfono ni el domicilio compraron antes,
   y sin un teléfono de 10 dígitos contesta «no preguntar». La tienda pregunta cuando el teléfono y el domicilio están
   completos (al salir de cada campo). Si la base no contesta, NO se pregunta: no se le alarga el checkout a nadie por dudar.
   Si aparece, es obligatoria y es un toque. */
var _conocio = { clave: '', preguntar: false, pidiendo: '' };
function _conocioDomicilio() {
  if (currentZone === 'estancias') {
    var bp = ($id('f-barrio-privado') || {}).value || '';
    return { sub: bp === 'Estancias del Pilar' ? (($id('f-barrio') || {}).value || '') : bp, lote: (($id('f-lote') || {}).value || '').trim() };
  }
  if (currentZone === 'clubes') return null;
  var pb = ($id('f-pilar-barrio') || {}).value || '';
  if (pb === '__otro__') pb = (($id('f-direccion') || {}).value || '').trim();
  return { sub: pb, lote: (($id('f-lote-pilar') || {}).value || '').trim() };
}
function _conocioPintar() {
  var w = $id('f-conocio-wrap'); if (!w) return;
  w.hidden = !_conocio.preguntar;
  if (!_conocio.preguntar) clearError('f-conocio', 'err-conocio');
}
function _conocioChequear() {
  var tel = (typeof _telLocal === 'function') ? _telLocal() : '';
  var dom = _conocioDomicilio();
  if (!dom || tel.length !== TEL_LARGO || !dom.sub || !dom.lote) { if (!dom) { _conocio.preguntar = false; _conocioPintar(); } return; }
  var clave = tel + '|' + dom.sub + '|' + dom.lote;
  if (clave === _conocio.clave || clave === _conocio.pidiendo) return;
  if (typeof AbortController !== 'function' || typeof SB_URL_TIENDA === 'undefined') return;
  _conocio.pidiendo = clave;
  var ctl = new AbortController(), reloj = setTimeout(function () { ctl.abort(); }, 5000);
  fetch(SB_URL_TIENDA + '/rest/v1/rpc/casa_es_nueva', { method: 'POST', cache: 'no-store', signal: ctl.signal,
      headers: { apikey: SB_KEY_TIENDA, Authorization: 'Bearer ' + SB_KEY_TIENDA, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p: { tel: tel, sub: dom.sub, lote: dom.lote } }) })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (_conocio.pidiendo !== clave) return;   /* cambió el dato mientras se preguntaba */
      _conocio.clave = clave; _conocio.preguntar = !!(d && d.ok === true && d.preguntar === true);
      _conocioPintar();
      if (_conocio.preguntar) _track('conocio_pregunta', { zone: currentZone });
    })
    .catch(function () {})
    .then(function () { clearTimeout(reloj); if (_conocio.pidiendo === clave) _conocio.pidiendo = ''; });
}
function conocioElegir() {
  var el = document.querySelector('input[name="conocio"]:checked'), v = el ? el.value : '';
  var quien = $id('f-conocio-quien'), vend = $id('f-conocio-vend');
  if (quien) quien.hidden = v !== 'recomendacion';
  if (vend) {
    vend.hidden = v !== 'vendedor';
    if (v === 'vendedor' && !vend.options.length) {
      /* (26/11/2026, 863) TODOS los representantes activos (`vendedoresRed`, los de `tienda_vendedores`), por nombre y sin
         mirar el barrio: el que elige el cliente es el que lo CONSIGUIÓ, viva donde viva (el reparto en 3 lo arma la base).
         Si todavía no llegaron, los de `barrioToVendedor`. */
      var vistos = {}, nombres = [];
      var poner = function (n) { n = String(n || '').trim(); if (n && !/^prueba\b/i.test(n) && !vistos[n.toLowerCase()]) { vistos[n.toLowerCase()] = 1; nombres.push(n); } };
      (vendedoresRed || []).forEach(function (v) { poner((v || {}).nombre); });
      Object.keys(barrioToVendedor || {}).forEach(function (k) { poner((barrioToVendedor[k] || {}).nombre); });
      nombres.sort(function (a, b) { return a.localeCompare(b, 'es'); });
      vend.innerHTML = '';
      var op0 = document.createElement('option'); op0.value = ''; op0.textContent = '¿Cuál? (si te acordás)'; vend.appendChild(op0);
      nombres.forEach(function (n) { var o = document.createElement('option'); o.value = n; o.textContent = n; vend.appendChild(o); });
    }
  }
  clearError('f-conocio', 'err-conocio');
}
function _conocioFalta() { return !!_conocio.preguntar && !document.querySelector('input[name="conocio"]:checked'); }
function _conocioValor() {
  if (!_conocio.preguntar) return null;
  var el = document.querySelector('input[name="conocio"]:checked'); if (!el) return null;
  var d = el.value === 'recomendacion' ? (($id('f-conocio-quien') || {}).value || '') : el.value === 'vendedor' ? (($id('f-conocio-vend') || {}).value || '') : '';
  return { v: el.value, d: String(d).trim().slice(0, 80) };
}
/* Se pregunta al salir de los campos que deciden si la casa es nueva (delegado: no depende de cuándo se dibujan). */
['focusout', 'change'].forEach(function (ev) {
  document.addEventListener(ev, function (e) {
    var id = e.target && e.target.id;
    if (id && /^(f-tel-num|f-tel-area|f-tel-otro|f-lote|f-lote-pilar|f-barrio|f-barrio-privado|f-pilar-barrio|f-direccion)$/.test(id)) _conocioChequear();
    if (id && /^(f-tel-num|f-tel-area|f-tel-otro)$/.test(id)) _cumpleChequear();
  }, true);
});

function _coFaltaEnPaso(n, callado) {
  var primero = null;
  function mal(id, errId) {
    if (!callado) showError(id, errId);
    if (!primero) primero = $id(id);
  }
  function bien(id, errId) { if (!callado) clearError(id, errId); }

  if (n === 1) {
    bien('f-nombre', 'err-nombre');
    if (!($id('f-nombre').value || '').trim()) mal('f-nombre', 'err-nombre');

    if (currentZone === 'estancias') {
      bien('f-barrio-privado', 'err-barrio-privado');
      bien('f-barrio', 'err-barrio');
      bien('f-lote', 'err-lote');
      var bp = $id('f-barrio-privado').value;
      if (!bp) mal('f-barrio-privado', 'err-barrio-privado');
      /* Estancias del Rio no tiene sub barrios: se entrega por lote. Pedirle
         uno seria frenarlo por un campo que su barrio ni muestra. */
      if (bp === 'Estancias del Pilar' && !$id('f-barrio').value) mal('f-barrio', 'err-barrio');
      if (!($id('f-lote').value || '').trim()) mal('f-lote', 'err-lote');
    } else if (currentZone === 'clubes') {
      bien('f-club', 'err-club'); bien('f-deporte', 'err-deporte'); bien('f-grupo', 'err-grupo');
      if (!$id('f-club').value) mal('f-club', 'err-club');
      if (!$id('f-deporte').value) mal('f-deporte', 'err-deporte');
      if (!$id('f-grupo').value) mal('f-grupo', 'err-grupo');
    } else {
      bien('f-pilar-barrio', 'err-pilar-barrio');
      bien('f-direccion', 'err-direccion');
      bien('f-lote-pilar', 'err-lote-pilar');
      var pil = $id('f-pilar-barrio').value;
      if (!pil) mal('f-pilar-barrio', 'err-pilar-barrio');
      else if (pil === '__otro__' && !($id('f-direccion').value || '').trim()) mal('f-direccion', 'err-direccion');
      if (!($id('f-lote-pilar').value || '').trim()) mal('f-lote-pilar', 'err-lote-pilar');
    }

    bien('f-tel-num', 'err-telefono');
    if (_telLocal().length !== TEL_LARGO) mal('f-tel-num', 'err-telefono');
    bien('f-mail', 'err-mail');
    if (!_mailValido(_mailLimpio())) mal('f-mail', 'err-mail');
    bien('f-conocio', 'err-conocio');
    if (_conocioFalta()) mal('f-conocio', 'err-conocio');
    return primero;
  }

  if (n === 2) {
    var errPago = $id('err-pago');
    if (errPago && !callado) errPago.classList.remove('visible');
    if (!document.querySelector('input[name="pago"]:checked')) {
      if (errPago && !callado) errPago.classList.add('visible');
      return $id('pago-group');
    }
    return null;
  }

  if (n === 3) {
    var dp = $id('day-picker');
    if (!callado) { clearError('f-dia', 'err-dia'); if (dp) dp.classList.remove('error'); }
    if (!$id('f-dia').value) {
      if (!callado) { showError('f-dia', 'err-dia'); if (dp) dp.classList.add('error'); }
      return dp || $id('f-dia');
    }
    return null;
  }
  return null;
}

/* Llevar el foco al campo que falta, no solo la vista. Es la misma regla que
   `enviarPedido` aprendio el 11/9: sin foco, la pagina te deja al lado del
   campo y hay que tocarlo a mano, con el teclado cerrado. */
function _coEnfocar(el) {
  if (!el) return;
  try { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
  var ctl = /^(INPUT|SELECT|TEXTAREA|BUTTON)$/.test(el.tagName)
    ? el : el.querySelector('input,select,textarea,button');
  if (ctl) { try { ctl.focus({ preventScroll: true }); } catch (e) { try { ctl.focus(); } catch (e2) {} } }
}

function coPintar() {
  for (var i = 1; i <= CO_ULTIMO; i++) {
    var caja = document.querySelector('.co-paso[data-co-paso="' + i + '"]');
    if (caja) caja.hidden = (i !== coPaso);
    var punto = document.querySelector('.co-punto[data-co-punto="' + i + '"]');
    if (punto) {
      punto.classList.toggle('activo', i === coPaso);
      punto.classList.toggle('hecho', i < coPaso);
    }
  }
  var nav = $id('co-nav'), volver = $id('co-volver'), seguir = $id('co-seguir');
  if (nav) nav.hidden = false;
  coPintarTotal();
  if (volver) volver.hidden = (coPaso === 1);
  if (seguir) seguir.hidden = (coPaso === CO_ULTIMO);
  /* El boton de comprar SOLO en el ultimo paso. Dejarlo a la vista desde el
     paso 1 es no tener pasos: se toca, cae en la validacion de enviarPedido
     y vuelve a ser la pantalla larga de antes. */
  var cta = $id('whatsapp-cta-wrap');
  if (cta) cta.hidden = (coPaso !== CO_ULTIMO);
  var nota = document.querySelector('.form-note');
  if (nota) nota.hidden = (coPaso !== CO_ULTIMO);
}

/* El renglon de total de la nav. Sale de LA MISMA cuenta que el carrito y el
   WhatsApp —`subtotal - getTotalDiscount() + getShipping() - getSaldoAFavor()`,
   copiada de updateUI— y no de una propia: dos formas de sumar el mismo
   pedido se despegan, y lo que se despega aca es la plata.

   Cuelga del final de `updateUI`, que es por donde pasa TODO cambio del
   carrito, del medio de pago y del cupon (onPagoChange la llama). Colgarlo de
   los call sites es como los botones dejaron de andar el 10/9. */
function coPintarTotal() {
  var caja = $id('co-total');
  if (!caja) return;
  if (!cartCount()) { caja.hidden = true; return; }
  var t, aprox = false;
  try {
    t = Math.round(cartTotal() - getTotalDiscount() + getShipping() - getSaldoAFavor());
    aprox = hayReservaEnCarrito();
  } catch (e) { caja.hidden = true; return; }
  caja.hidden = false;
  caja.innerHTML = '';
  var izq = document.createElement('span');
  izq.textContent = aprox ? 'Total aprox.' : 'Total';
  if (aprox) {
    /* Con carne reservada la pieza se pesa al llegar, asi que este numero
       todavia no es el final. Lo dicen igual el carrito y el resumen: que un
       lugar prometa un total cerrado y otro no seria peor que no decirlo. */
    var nota = document.createElement('span');
    nota.className = 'co-total-aprox';
    nota.textContent = 'La carne se pesa al llegar';
    izq.appendChild(nota);
  }
  var der = document.createElement('b');
  der.textContent = '$' + t.toLocaleString('es-AR');
  caja.appendChild(izq); caja.appendChild(der);
}

function coIr(n, opts) {
  n = Math.max(1, Math.min(CO_ULTIMO, n));
  var cambio = (n !== coPaso);
  coPaso = n;
  coPintar();
  if (!(opts && opts.sinScroll)) {
    var t = $id('co-pasos') || $id('form-title');
    if (t) _smoothScrollToEl(t, { instant: true });
  }
  if (cambio) _track('checkout_paso', { paso: n, zone: currentZone });
}

function coSeguir() {
  var falta = _coFaltaEnPaso(coPaso);
  if (falta) { _coEnfocar(falta); return; }
  if (coPaso < CO_ULTIMO) coIr(coPaso + 1);
}

function coVolver() { if (coPaso > 1) coIr(coPaso - 1); }

/* ══ ABRIR Y CERRAR EL CHECKOUT (29/9/2026) ═════════════════════════════

   Es una vista que tapa la pantalla, no una URL aparte. Lo unico bueno que
   tenia partir la tienda en dos archivos —que el boton "atras" del telefono
   vuelva al catalogo— se consigue con history.pushState.

   El estado se marca con `{co:1}`: al cerrar se llama a history.back() solo si
   la entrada la puso este codigo. Sin esa marca, cerrar desde el boton haria
   retroceder a la pagina ANTERIOR a la tienda — el cliente se iria de Maleu
   creyendo que volvia al catalogo. */
var _coEnHistoria = false;

function abrirCheckout() {
  var sec = $id('form-section');
  if (!sec || !sec.hidden) return;
  if (_pedirZonaAntes(function () { abrirCheckout(); }, 'checkout')) return;
  /* Lo que se estaba mirando, para devolverlo al volver. El catalogo queda
     quieto atras y no se pierde el lugar. */
  _coScrollPrevio = window.pageYOffset || 0;
  sec.hidden = false;
  _fondoQuieto('checkout', true);
  coArranque();
  sec.scrollTop = 0;
  _conocioChequear();   /* (851) el que vuelve con los datos ya cargados no toca ningún campo */
  _cumpleChequear();
  /* LA URL CAMBIA A /checkout, como en cualquier tienda seria. No se recarga
     nada —la tienda sigue siendo un solo archivo—, pero Analytics lo cuenta
     como pantalla, el "atras" del telefono vuelve al catalogo, y se puede
     medir cuantos llegan aca y no compran.

     Los parametros que venian en la URL (`?cierre=1`, `?cupon=`, `?r=`) se
     conservan: son los que hacen que el link de un vendedor o una prueba
     sigan valiendo despues de entrar al checkout. */
  try {
    history.pushState({ co: 1 }, '', '/checkout' + (location.search || ''));
    _coEnHistoria = true;
  } catch (e) { _coEnHistoria = false; }
  _track('checkout_abierto', { zone: currentZone, items: cartCount(), value: cartTotal() });
  /* Analytics lo ve como una pantalla mas, que es lo que permite armar el
     embudo: ver_catalogo -> checkout_abierto -> purchase. */
  try { if (typeof gtag === 'function') gtag('event', 'page_view', { page_path: '/checkout', page_title: 'Checkout' }); } catch (e) {}
}

var _coScrollPrevio = 0;

/* `porAtras` lo pone el popstate: ahi la entrada del historial YA se fue y
   llamar a history.back() de nuevo sacaria al cliente de la tienda. */
function cerrarCheckout(porAtras) {
  var sec = $id('form-section');
  if (!sec || sec.hidden) return;
  sec.hidden = true;
  _fondoQuieto('checkout', false);
  if (!porAtras && _coEnHistoria) { _coEnHistoria = false; try { history.back(); } catch (e) {} }
  /* Si el pushState no llego a entrar (navegador viejo, o se entro por
     ?ir=checkout despues de una recarga) la URL igual tiene que volver a la
     tienda: dejarla en /checkout con el catalogo a la vista seria mentir. */
  else if (!porAtras) { try { history.replaceState({}, '', '/' + (location.search || '')); } catch (e) {} }
  if (porAtras) _coEnHistoria = false;
  /* `auto` y no `smooth`: el catalogo acaba de volver a aparecer y una
     animacion desde arriba de todo se ve como un salto. */
  try { window.scrollTo({ top: _coScrollPrevio, behavior: 'auto' }); } catch (e) { window.scrollTo(0, _coScrollPrevio); }
}

window.addEventListener('popstate', function (ev) {
  var sec = $id('form-section');
  if (sec && !sec.hidden) cerrarCheckout(true);
  /* El seguimiento (19/10/2026): "atras" desde la pantalla del pedido deja la
     tienda con la franja; "adelante" a un /?seguimiento= la vuelve a abrir. */
  var mSeg = location.search.match(/[?&]seguimiento=([^&]+)/);
  if (mSeg && _segEsCodigo(decodeURIComponent(mSeg[1]))) { segAbrir(decodeURIComponent(mSeg[1])); return; }
  var ovSeg = $id('send-overlay');
  if (_segT && ovSeg && ovSeg.classList.contains('pantalla')) segCerrar();
});

/* Al abrir el formulario. El que ya nos compro tiene sus datos cargados desde
   el 11/9, asi que no vuelve a ver esa pantalla: arranca en el pago.

   Se pregunta con la MISMA funcion que valida y en modo callado, asi que no
   puede saltear un paso que despues lo frenaria, ni le pinta de rojo un
   formulario que todavia no toco. */
function coArranque() {
  coPaso = 1;
  if (!_coFaltaEnPaso(1, true)) coPaso = 2;
  coPintar();
}

/* Volver a un paso ya cerrado tocando su punto. Hacia adelante no: saltearse
   el 1 deja el pedido sin direccion. Se engancha una sola vez. */
document.addEventListener('click', function (ev) {
  var p = ev.target && ev.target.closest && ev.target.closest('.co-punto');
  if (!p || !p.classList.contains('hecho')) return;
  coIr(+p.getAttribute('data-co-punto'));
});

/* ── LA BARRA DEL ENVIO ──
   Tadeo: "que se vaya como cargando hasta llegar a toda la barra y que salte
   un Ya esta hecho el pedido", como Mercado Pago.

   NO LLEGA AL FINAL SOLA, y es lo unico que importa de este bloque. Se acerca
   a 90 con una curva que se va frenando —rapido al principio, casi quieta
   despues de los ~8 s que tarda el POST medido— y el tramo que falta lo
   completa la confirmacion del ERP. Una barra que se llena por su cuenta y
   despues espera es la version bonita del bug que costo el pedido de $84.600
   el 10/9: decia "listo" cuando no habia llegado nada. */
var _coBarraT = null;

function _coBarraPoner(pct) {
  var fill = $id('send-barra-fill'), caja = $id('send-barra');
  if (fill) fill.style.width = pct + '%';
  if (caja) caja.setAttribute('aria-valuenow', String(Math.round(pct)));
}

function _coBarraArrancar() {
  var caja = $id('send-barra');
  if (caja) caja.hidden = false;
  _coBarraPoner(4);
  /* EL RELOJ MONOTONO, NO EL DE PARED. Date.now() contesta "que hora es", que
     no es la misma pregunta que "cuanto paso": salta si el sistema ajusta la
     hora, y las redes de este repo congelan Date a proposito para poder probar
     un domingo un martes. Con Date.now() la barra se quedaba clavada en 4%
     adentro de cualquiera de esos tests, y en produccion andaba — el peor tipo
     de bug. Lo agarro verificar-checkout.js en su primera corrida.
     performance.now() mide duracion, que es lo que hace falta aca. */
  var t0 = (window.performance && performance.now) ? performance.now() : 0;
  clearInterval(_coBarraT);
  _coBarraT = setInterval(function () {
    var ahora = (window.performance && performance.now) ? performance.now() : t0;
    var seg = (ahora - t0) / 1000;
    /* La constante sale del p50 medido: 13 s, no los ~8 con los que nacio.
       Con 3.4 la barra llegaba al 87% a los 8 s y despues se quedaba clavada
       casi diez segundos, que se siente peor que una barra lenta. Con 5.6
       llega al 90% recien pasando los 13 s, que es cuando de verdad suele
       confirmar. Sigue sin llegar al final sola: eso no cambia. */
    _coBarraPoner(Math.min(90, Math.max(4, 90 * (1 - Math.exp(-seg / 5.6)))));
  }, 400);
}

function _coBarraTerminar() { clearInterval(_coBarraT); _coBarraT = null; _coBarraPoner(100); }
function _coBarraParar() { clearInterval(_coBarraT); _coBarraT = null; _coBarraPoner(0); }

function enviarPedido() {
  if (_enviando) return;
  if (_sinPrecios()) return;
  if (!currentZone) { showZoneModal('enviar'); return; }
  /* Una zona provisoria vale para MIRAR, no para entregar: el pedido iria a la
     hoja equivocada, con el envio y el descuento de una zona que el cliente
     nunca eligio. En la practica no se llega aca —para tener algo en el
     carrito ya hubo que elegirla—, pero es la ultima puerta y las puertas se
     cierran todas. */
  if (zonaProvisoria) { showZoneModal('enviar'); return; }

  const nombre = $id('f-nombre').value.trim();
  const telefono = $id('f-telefono').value.trim();
  const dia = $id('f-dia').value;
  const z = ZONAS[currentZone];
  const fechaISOEarly = $id('f-dia-fecha') ? $id('f-dia-fecha').value : '';
  const horario = _getHorarioForFecha(currentZone, dia, fechaISOEarly);
  const pagoEl = document.querySelector('input[name="pago"]:checked');

  // Limpiar errores
  ['f-nombre','err-nombre','f-telefono','err-telefono','f-dia','err-dia'].forEach((id,i) => {
    if (i%2===0) { const el=$id(id); if(el) el.classList.remove('error'); }
    else { const el=$id(id); if(el) el.classList.remove('visible'); }
  });
  clearError('f-nombre','err-nombre');
  clearError('f-telefono','err-telefono');
  clearError('f-dia','err-dia');
  $id('err-pago').classList.remove('visible');

  if (currentZone === 'estancias') {
    clearError('f-barrio-privado','err-barrio-privado');
    clearError('f-barrio','err-barrio');
    clearError('f-lote','err-lote');
  } else if (currentZone === 'clubes') {
    clearError('f-club','err-club');
    clearError('f-deporte','err-deporte');
    clearError('f-grupo','err-grupo');
  } else {
    clearError('f-pilar-barrio','err-pilar-barrio');
    clearError('f-direccion','err-direccion');
    clearError('f-lote-pilar','err-lote-pilar');
  }

  if (cartCount() === 0) { toast('⚠️ Agregá al menos un producto'); return; }

  // Validar campos
  let primerInvalido = null;
  if (!nombre) { showError('f-nombre','err-nombre'); if(!primerInvalido) primerInvalido=$id('f-nombre'); }

  let barrioPrivado='', barrio='', lote='', direccion='', club='', deporte='', grupo='';
  if (currentZone === 'estancias') {
    barrioPrivado = $id('f-barrio-privado').value;
    barrio = barrioPrivado === 'Estancias del Pilar' ? $id('f-barrio').value : barrioPrivado;
    lote = $id('f-lote').value.trim();
    if (!barrioPrivado) { showError('f-barrio-privado','err-barrio-privado'); if(!primerInvalido) primerInvalido=$id('f-barrio-privado'); }
    if (barrioPrivado === 'Estancias del Pilar' && !barrio) { showError('f-barrio','err-barrio'); if(!primerInvalido) primerInvalido=$id('f-barrio'); }
    if (!lote) { showError('f-lote','err-lote'); if(!primerInvalido) primerInvalido=$id('f-lote'); }
  } else if (currentZone === 'clubes') {
    club = $id('f-club').value;
    deporte = $id('f-deporte').value;
    grupo = $id('f-grupo').value;
    if (!club) { showError('f-club','err-club'); if(!primerInvalido) primerInvalido=$id('f-club'); }
    if (!deporte) { showError('f-deporte','err-deporte'); if(!primerInvalido) primerInvalido=$id('f-deporte'); }
    if (!grupo) { showError('f-grupo','err-grupo'); if(!primerInvalido) primerInvalido=$id('f-grupo'); }
  } else {
    // Pilar: dropdown barrio + opción "Otro" (input libre)
    var pilarSel = $id('f-pilar-barrio').value;
    lote = $id('f-lote-pilar').value.trim();
    if (!pilarSel) {
      showError('f-pilar-barrio','err-pilar-barrio'); if(!primerInvalido) primerInvalido=$id('f-pilar-barrio');
    } else if (pilarSel === '__otro__') {
      direccion = $id('f-direccion').value.trim();
      if (!direccion) { showError('f-direccion','err-direccion'); if(!primerInvalido) primerInvalido=$id('f-direccion'); }
    } else {
      direccion = pilarSel;
    }
    if (!lote) { showError('f-lote-pilar','err-lote-pilar'); if(!primerInvalido) primerInvalido=$id('f-lote-pilar'); }
  }

  if (_telLocal().length !== TEL_LARGO) { showError('f-tel-num','err-telefono'); if(!primerInvalido) primerInvalido=$id('f-tel-num'); }
  if (!_mailValido(_mailLimpio())) { showError('f-mail','err-mail'); if(!primerInvalido) primerInvalido=$id('f-mail'); }
  if (!dia) {
    showError('f-dia','err-dia');
    var _dpRoot = $id('day-picker');
    if (_dpRoot) _dpRoot.classList.add('error');
    if(!primerInvalido) primerInvalido=_dpRoot || $id('f-dia');
  }
  if (!pagoEl) { $id('err-pago').classList.add('visible'); if(!primerInvalido) primerInvalido=$id('pago-group'); }
  if (_conocioFalta()) { showError('f-conocio', 'err-conocio'); if (!primerInvalido) primerInvalido = $id('f-conocio-wrap'); }
  if (primerInvalido) {
    /* Si el campo que falta vive en un paso que no se ve, primero hay que ir
       a ese paso: sin esto se scrollea a un display:none y el cliente ve el
       formulario quieto, sin ninguna pista de que le falta algo. Se resuelve
       aca, en el unico lugar por el que pasan todos los campos, y no en cada
       uno de los diez `primerInvalido=` de arriba. */
    var _cajaPaso = primerInvalido.closest && primerInvalido.closest('.co-paso');
    if (_cajaPaso && _cajaPaso.hidden) coIr(+_cajaPaso.getAttribute('data-co-paso'), { sinScroll: true });
    primerInvalido.scrollIntoView({behavior:'smooth',block:'center'});
    /* Y ademas el FOCO, que faltaba: sin el, la pagina te lleva hasta el campo
       que falta y ahi te suelta — hay que tocarlo a mano para poder escribir,
       con el teclado del celular todavia cerrado. Con foco se escribe derecho.
       · preventScroll para no pelearse con el scrollIntoView suave de arriba:
         el foco por si solo salta de golpe y se pierde el hacia donde vamos.
       · Un contenedor (pago-group, day-picker) no toma foco: se busca adentro
         el primer control de verdad, y si no hay ninguno no se fuerza nada. */
    var _aFocar = /^(INPUT|SELECT|TEXTAREA|BUTTON)$/.test(primerInvalido.tagName)
      ? primerInvalido
      : primerInvalido.querySelector('input,select,textarea,button');
    if (_aFocar) { try { _aFocar.focus({preventScroll:true}); } catch(e) { try { _aFocar.focus(); } catch(e2){} } }
    return;
  }

  /* Con carne reservada, la entrega es el dia que llega o despues. El chip de
     arriba ya lo cuida (_reservasSegunFecha), pero el dia del formulario se
     elige aparte. */
  if (hayReservaEnCarrito() && fechaISOEarly && !_fechaSirveReserva(fechaISOEarly)) {
    var _dpRes = $id('day-picker');
    if (_dpRes) { _dpRes.classList.add('error'); _dpRes.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    toast('⚠️ La carne reservada llega ' + _paraCuando(reservaLlega()) + ': elegí ese día o uno posterior', 5000);
    return;
  }

  // Guardar en localStorage. Por la MISMA función que el guardado incremental:
  // dos formas de guardar el mismo dato se despegan sola.
  guardarDatosCliente({ dia: dia, pago: pagoEl.value });
  guardarUltimoPedido();

  // Construir mensaje WhatsApp
  const subtotal = cartTotal(), discount = getTotalDiscount(), shipping = getShipping(), saldoAFavor = getSaldoAFavor(), total = subtotal - discount + shipping - saldoAFavor;
  // Combos: el precio cerrado se traduce en un descuento sobre el valor
  // individual de los componentes, para que el Sheet vea productos reales a
  // precio de lista y el ahorro del combo quede como descuento (total intacto).
  const comboSavingsTotal = Object.values(comboCart).reduce((s,inst) => {
    const c = COMBO_MAP[inst.comboId]; if (!c) return s;
    return s + Math.max(0, comboNaturalSumComp(inst.comp) - c.precio) * inst.qty;
  }, 0);
  const naturalSubtotal = subtotal + comboSavingsTotal;     // productos + componentes a precio lista
  const descuentoSheet  = discount + comboSavingsTotal;     // descuentos vigentes + ahorro de combos

  const comboLinesWA = Object.values(comboCart).map((inst) => {
    const c = COMBO_MAP[inst.comboId]; if (!c) return null;
    // Sin emoji: en algunos celulares el emoji llega a WhatsApp como "�" (ver
    // _WA_SIN_EMOJI, mas abajo). El nombre del combo ya lleva la identidad
    // ("Combo Argentina · 16avos") y va en negrita.
    const head = '*' + c.nombre + (inst.qty > 1 ? ' ×' + inst.qty : '') + '*  —  ' + ars(c.precio * inst.qty);
    // Agrupar componentes repetidos: 3 slots de Franui → "Franui Leche ×3".
    // Se descarta el prefijo de categoría ("Pizzas:/Postre:") — es ruido; el
    // nombre del producto ya se entiende solo.
    const counts = {};
    (inst.picks || []).forEach(pk => {
      const nom = _optLabel(pk.nombre, pk.label);
      counts[nom] = (counts[nom] || 0) + 1;
    });
    const comps = Object.entries(counts).map(([nom, n]) => {
      const totalN = n * inst.qty;
      // Cantidad como número adelante, siempre ("3 Franui Leche", "1 Pack
      // Muzarella x2"): el nº es cuántos, el resto es el nombre. Sin ambigüedad.
      return '     • ' + totalN + ' ' + nom;
    }).join('\n');
    return head + (comps ? '\n' + comps : '');
  }).filter(Boolean).join('\n\n');
  const prodLinesProductos = Object.entries(cart).map(([id,qty]) => {
    const p = PROD_MAP[id]; if (!p) return null;
    // Cantidad como número adelante, siempre ("2 Pack Muzarella x2",
    // "3 Sorrentinos Cordero"): el nº es cuántos, el resto es el nombre.
    return '  • ' + qty + ' ' + p.nombre + '  —  ' + ars(p.precio * qty);
  }).filter(Boolean).join('\n');
  // Cuando hay combo Y productos sueltos, un encabezado "Además:" deja clarísimo
  // qué entra en el combo y qué es adicional (hoy se confunden).
  const _sepAdemas = (comboLinesWA && prodLinesProductos) ? '\nAdemás:' : '';
  /* La carne va con el peso de CADA pieza, no con el total del corte: el
     cliente eligio esas piezas y tiene que poder controlarlas una por una
     cuando le llega el pedido. */
  const piezaLinesWA = (function () {
    return piezasAgrupadas().map(function (g) {
      if (g.reserva) return '  \u2022 ' + g.nombre + '  \u2014  reserva de ' + _kgCorto(g.kg) + ' \u00b7 aprox. ' + ars(g.total);
      /* El desglose solo desde DOS piezas: con una sola, "1,163 kg (1,163 kg)"
         repite el mismo numero y se lee como un error. Mismo criterio que el
         carrito. */
      var desglose = g.lista.length > 1
        ? '\n     (' + g.lista.map(function (x) { return kgTexto(x.kg); }).join(' + ') + ')'
        : '';
      /* Con la misma vineta que el resto de los productos, sin el emoji de la
         carne: ver _WA_SIN_EMOJI. */
      return '  \u2022 ' + g.nombre + '  \u2014  ' + kgTexto(g.kg) + ' \u00b7 ' + ars(g.total) + desglose;
    }).join('\n');
  })();
  const prodLines = [comboLinesWA, _sepAdemas, prodLinesProductos, piezaLinesWA].filter(Boolean).join('\n');

  let direccionStr;
  if (currentZone === 'estancias') {
    const barrioInfo = barrioPrivado === 'Estancias del Pilar' ? barrioPrivado + ' — ' + barrio : barrioPrivado;
    direccionStr = barrioInfo + ', Lote ' + lote;
  } else if (currentZone === 'clubes') {
    direccionStr = club + ' — ' + deporte + ' — ' + grupo;
  } else {
    direccionStr = direccion + ', ' + lote;
  }

  const z2 = ZONAS[currentZone];
  const fechaISO = $id('f-dia-fecha') ? $id('f-dia-fecha').value : '';
  const horarioStr = _getHorarioForFecha(currentZone, dia, fechaISO);
  // fechaFull  = "22/04/2026" → va al Sheets (col "Día de entrega")
  // diaMensaje = "Miércoles 22/04" → va al WhatsApp del cliente
  let fechaFull = '';
  let diaMensaje = dia;
  if (fechaISO) {
    const _fp = fechaISO.split('-');
    fechaFull = _fp[2] + '/' + _fp[1] + '/' + _fp[0];
    diaMensaje = dia + ' ' + _fp[2] + '/' + _fp[1];
  }
  const diaSheets = fechaFull || dia;
  const entregaStr = diaMensaje + (horarioStr && !/coordinar/i.test(horarioStr) ? (/^\d/.test(horarioStr) ? ' de ' : ', ') + horarioStr : '');
  const pagoStr = pagoEl.value === 'Efectivo' ? 'Efectivo' : 'Mercado Pago';

  // Detectar si barrio tiene vendedor asignado (Pilar + barrio match)
  let vendedorMatch = null;
  if (currentZone === 'pilar' && direccion) {
    vendedorMatch = _vendedorDeBarrio(direccion);
    /* Con carne, un barrio escrito a mano en "Otra zona" no se manda al
       vendedor aunque coincida con uno suyo: el pedido iria a la hoja Red, que
       no tiene columnas de carne, y los kilos no se guardarian. Lo entrega
       Maleu, que es lo que la pantalla le dijo al cliente ("Te lo entrega
       Maleu"). Sin carne sigue como siempre. */
    if (vendedorMatch && Object.keys(piezaCart).length && _pilarEntregaMaleu()) vendedorMatch = null;
    /* Y el cliente que trajimos nosotros no se le asigna a nadie: el pedido va
       a la hoja Pilar y lo entrega Maleu (24/9/2026). `barrioToVendedor` mira
       el barrio, que sigue siendo el de Rufo — lo que cambia es de quien es la
       venta. */
    if (vendedorMatch && _esNuestro()) vendedorMatch = null;
  }

  // Mensaje unificado: mínimo imprescindible para el cliente.
  // Los datos del cliente (nombre, tel, dirección, pago) los ve Maleu en el ERP
  // y no se repiten en el WhatsApp — SALVO cuando la web no llegó a confirmar
  // el pedido (11/9/2026): ahí el WhatsApp es la única copia y va completo.
  // El día de entrega sí va siempre: al cliente le sirve de confirmación.
  const cumpleDescW = descuentoCumple();
  const cuponDescW = cumpleDescW > 0 ? 0 : getCouponDiscount();
  const autoDescW  = cumpleDescW > 0 ? 0 : getCashDiscount();
  var msgLines = ['Hola! Quiero hacer un pedido:', '', prodLines, ''];
  if (_premioActivo()) msgLines.push('🎁 Premio de la ruleta (' + appliedCoupon.codigo + '): ' + (appliedCoupon.mensaje || ''), '');
  // Solo desglosar Subtotal cuando hay descuento, envío o saldo a favor.
  if (discount > 0 || shipping > 0 || saldoAFavor > 0) {
    msgLines.push('Subtotal: ' + ars(subtotal));
    if (cumpleDescW > 0) msgLines.push('Mi cumpleaños (' + _cumpleTienda.pct + '%): -' + ars(cumpleDescW));
    if (cuponDescW > 0 && appliedCoupon) msgLines.push('Cupón ' + appliedCoupon.codigo + ': -' + ars(cuponDescW));
    if (autoDescW > 0) msgLines.push(getDiscountLabel() + (combosInCart() ? ' (productos)' : '') + ': -' + ars(autoDescW));
    if (shipping > 0) msgLines.push('Envio: ' + ars(shipping));
    if (saldoAFavor > 0) msgLines.push('Saldo a favor: -' + ars(saldoAFavor));
  }
  var _hayRes = hayReservaEnCarrito();
  msgLines.push('*Total: ' + ars(total) + '*' + (_hayRes ? ' (aprox.)' : ''));
  /* Sin emoji (ver _WA_SIN_EMOJI) y con la voz del cliente: el mensaje lo
     manda el. */
  if (_hayRes) msgLines.push('La carne reservada me la confirman cuando llegue (' + _diaYFecha(reservaLlega()) + ').');
  // Alias de Mercado Pago cuando el cliente elige Transferencia:
  //   - Sin vendedor Red (Home / 'Otra zona' de Pilar): alias maleu (maleump).
  //   - Con vendedor Red y ALIAS cargado en Sheets: alias del vendedor.
  //   - Con vendedor Red sin alias: no ponemos alias — el vendedor lo pasa a mano.
  /* El alias va aparte y AL FINAL del mensaje: es lo que el cliente copia.
     Entre el total y el alias va el dia de entrega, que se arma mas abajo. */
  var aliasLines = [];
  if (pagoEl.value === 'Transferencia') {
    /* Las cuentas de Maleu, haya vendedor o no (30/9/2026). Van con el banco
       adelante porque el alias solo no dice a que app entrar. */
    var _alias = _aliasParaTransferir();
    aliasLines.push('');
    aliasLines.push(_hayRes ? 'Para transferir cuando me confirmen el total:'
      : _alias.length > 1 ? 'Para transferir, cualquiera de las dos:' : 'alias:');
    _alias.forEach(function (c) {
      aliasLines.push('\u2022 ' + (c.banco ? c.banco + ': ' : '') + '*' + c.alias + '*');
    });
  }

  // Registrar en Google Sheets — los combos se EXPANDEN a sus productos reales
  // y se fusionan con los productos sueltos por id (qty sumada). Así el stock se
  // descuenta bien, abastecimiento ve los productos y analytics no se rompe.
  const expanded = {};
  Object.entries(cart).forEach(([id,qty]) => { const p = PROD_MAP[id]; if (!p) return; expanded[p.id] = (expanded[p.id] || 0) + qty; });
  Object.values(comboCart).forEach((inst) => {
    inst.comp.forEach(ci => { const p = PROD_MAP[ci.id]; if (!p) return; expanded[ci.id] = (expanded[ci.id] || 0) + ci.qty * inst.qty; });
  });
  const items = Object.entries(expanded).map(([id,qty]) => {
    const p = PROD_MAP[id]; return p ? {id:p.id, nombre:p.nombre, qty, precio:p.precio} : null;
  }).filter(Boolean);
  /* La carne entra como un item mas, con la cantidad EN KILOS: es lo que
     guarda la columna de la hoja y de lo que salen el precio, el costo, el
     margen y el sugeridor de compra. Los ids de las piezas viajan aparte: con
     ellos el backend marca cada pieza Asignada a este pedido, y ARMADO y RUTA
     dicen que pieza buscar en el freezer. */
  var reservaCortes = {};
  (function () {
    var porCorte = {};
    Object.keys(piezaCart).forEach(function (pid) {
      var it = piezaCart[pid];
      /* La reserva va sola: sin piezas y con reserva:true. El ERP guarda los
         kilos como un pesaje pendiente y la marca "Reserva a confirmar"
         (contrato con Backend, 17/9/2026). */
      if (it.reserva) {
        items.push({ id: it.id, nombre: it.nombre, qty: it.kg, precio: (PROD_MAP[it.id] || {}).precio || 0,
                     unidad: 'kg', abbr: it.abbr, importe: it.precio, piezas: [], reserva: true });
        reservaCortes[it.abbr] = it.kg;
        return;
      }
      var g = porCorte[it.abbr] = porCorte[it.abbr] || { id: it.id, nombre: it.nombre, kg: 0, precio: 0, piezas: [] };
      g.kg += it.kg; g.precio += it.precio; g.piezas.push(pid);
    });
    Object.keys(porCorte).forEach(function (abbr) {
      var g = porCorte[abbr];
      var item = { id: g.id, nombre: g.nombre,
                   /* al gramo: mas precision no la da ninguna balanza, y sin
                      redondear un 1.2000000000000002 llega tal cual a la hoja */
                   qty: Math.round(g.kg * 1000) / 1000,
                   precio: (PROD_MAP[g.id] || {}).precio || 0,
                   unidad: 'kg', abbr: abbr, importe: g.precio, piezas: g.piezas };
      items.push(item);
    });
  })();
  // Trazabilidad del combo (receta + sabores elegidos) para uso futuro del backend / Panel.
  const combosPayload = Object.values(comboCart).map((inst) => {
    const c = COMBO_MAP[inst.comboId]; if (!c) return null;
    return { id:c.id, nombre:c.nombre, precio:c.precio, qty:inst.qty,
      picks: (inst.picks || []).map(pk => ({ label:pk.label, id:pk.prodId, nombre:pk.nombre })),
      items: inst.comp.map(ci => ({ id:ci.id, qty:ci.qty, precio:(PROD_MAP[ci.id]||{}).precio || 0 })) };
  }).filter(Boolean);

  let postData;
  if (currentZone === 'clubes') {
    postData = {
      canal: 'Clubes',
      fecha: new Date().toLocaleString('es-AR'),
      nombre, telefono, club, deporte, grupo,
      dia: diaSheets, horario, fechaEntrega: fechaISO, pago: pagoEl.value,
      envio: shipping, items, total,
      subtotalSinDescuento: naturalSubtotal, descuento: descuentoSheet
    };
  } else if (vendedorMatch) {
    // Pilar con barrio cubierto por vendedor → va al canal Red
    postData = {
      canal: 'Red',
      fecha: new Date().toLocaleString('es-AR'),
      vendedor: vendedorMatch.nombre,
      nombre, telefono,
      barrioPrivado: vendedorMatch.barrio,
      lote: lote,
      dia: diaSheets, horario, fechaEntrega: fechaISO, pago: pagoEl.value,
      envio: shipping, items, total
    };
  } else {
    postData = {
      canal: z.canal,
      fecha: new Date().toLocaleString('es-AR'),
      nombre, barrioPrivado,
      subBarrio: barrioPrivado === 'Estancias del Pilar' ? barrio : '',
      barrio: currentZone === 'estancias' ? barrio : direccion,
      lote, telefono, dia: diaSheets, horario, fechaEntrega: fechaISO,
      pago: pagoEl.value,
      envio: shipping, items, total,
      subtotalSinDescuento: naturalSubtotal, descuento: descuentoSheet,
      saldoAplicado: saldoAFavor  // backend lo escribe negativo en col BI/BL del pedido
    };
  }
  /* De que compra es la reserva y cuantos kilos de cada corte: con esto el ERP
     suma lo reservado sin releer los pedidos en cada consulta de la tienda. */
  if (Object.keys(reservaCortes).length && reservaInfo) {
    postData.reservaCarne = { llega: reservaInfo.llega, cortes: reservaCortes };
  }
  /* De donde salio el cliente, cuando lo trajimos nosotros. El backend ignora
     los campos que no conoce, asi que esto no rompe nada mientras no lo lea. */
  var _org = _origenNuestroTexto();
  if (_org) postData.origenDetalle = _org;
  /* El link de campaña por el que entro esta visita (ver _campaniaVigente). El
     ERP lo anota en la columna Campaña del pedido; no decide de quien es. */
  var _camp = _campaniaVigente();
  if (_camp) postData.campania = _camp;
  /* (25/11/2026, 851) ¿Cómo nos conociste?: solo si se preguntó (casa nueva). «Un vendedor» es una sugerencia: el ERP lo
     anota en `como_nos_conocio` y no toca quién lo trajo, la comisión ni el bono. */
  var _con = _conocioValor();
  if (_con) { postData.comoNosConocio = _con.v; if (_con.d) postData.comoNosConocioDetalle = _con.d; }
  /* Y si lo trajo un vendedor, su usuario. El ERP ya tenia donde anotarlo
     (`redTrajoCliente`: Vendedor / Maleu / vacio) y vacio NO es Vendedor: sin
     esto un pedido no le paga a nadie. Lo que faltaba no era el concepto,
     era que la tienda pudiera escribirlo sola. */
  var _vt = _vendedorQueTrajo();
  if (_vt) { postData.vendedorTrajo = _vt.v; postData.cuponVendedor = _vt.cupon || ''; }
  // Metadata de combos (trazabilidad). El backend ignora campos que no conoce;
  // queda listo para cuando el Panel desglose el combo desde la receta.
  if (combosPayload.length) {
    postData.combos = combosPayload;
    postData.comboDetalle = JSON.stringify(combosPayload);
    // CLAVE: con combos el descuento que mando (= ahorro del combo) es la
    // autoridad. Sin este flag el backend RECALCULA el descuento (10%/0%) y
    // pisaría el precio cerrado del combo, cobrando mal (ej. el subtotal a
    // precio de lista). El backend respeta descuento+total tal cual (línea
    // ~4182 de apps-script.gs) → total = subtotalSinDescuento - ahorro combo.
    postData.descuentoManualEsAutoridad = true;
  }
  // ID único para idempotencia: si el cliente reintenta por mala señal y el POST
  // anterior ya había llegado al server, el backend lo descarta (CacheService 6h).
  //
  // Firma del pedido = canal+telefono+items+total. Si el cliente aprieta el botón
  // 2 veces con el MISMO pedido (típico en señal mala: ve error, reintenta), el
  // clientOrderId se REUSA → backend dedupea. Fix del 21/06/26 tras duplicados
  // Vie/Sáb 19-20/06 en Estancias que hubo que borrar a mano del Sheets.
  /* El mail viaja con el pedido (bloque 2, 22/10/2026): el ERP manda el
     comprobante y los avisos de cada etapa ahi. Ya paso las dos validaciones. */
  postData.mail = _mailLimpio();
  postData.clientOrderId = _clientOrderIdForOrder(postData);
  /* El texto del pedido sin confirmar se arma recien aca, cuando ya existe el
     clientOrderId. Hasta el 22/10/2026 habia dos versiones (la normal iba a
     WhatsApp); hoy queda una sola, la del mail del salvavidas:
       · msgSinConfirmar — a los 45 s no hubo confirmacion y el cliente lo manda
         igual. Lleva los datos para cargarlo a mano y DICE que la web no lo
         confirmo: sin eso, en WhatsApp se ve igual que uno registrado, que es
         exactamente como se perdio un pedido de $84.600 el 10/9/2026.
     La primera linea ("Hola! Quiero hacer un pedido:") no se toca: si alguna
     regla de WATI la busca tal cual, cambiarla la romperia sin avisar.

     LA REFERENCIA VA SOLO EN EL SIN CONFIRMAR (12/9/2026). Del 11 al 12/9 el
     normal cerraba con "_Pedido web · G4ZDJ_", y Tadeo: "eso queda feisimo".
     Tenia razon y ademas sobraba: desde el 11/9 un mensaje normal SOLO sale con
     el pedido ya confirmado por el ERP, asi que no hay nada que cruzar. La
     referencia sirve cuando la web no llego a confirmar, para buscar en Log
     Pedidos (col H) si un reintento lo metio despues: el telefono del
     formulario viene mal tipeado seguido.

     _WA_SIN_EMOJI — el mensaje no lleva emoji de 4 bytes (📅 📍 🎁 🥩...).
     Medido en WATI el 12/9/2026: de 8 pedidos confirmados con el mismo codigo,
     2 llegaron con "� Sabado 12/09" y 6 sanos. Depende del celular del
     cliente, no del codigo (el archivo tiene el 📅 bien escrito). Los
     caracteres simples · • — × si llegan en esos mismos mensajes, asi que
     se usan esos y texto. El ⚠️ se queda: es U+26A0, un caracter simple. */
  var _refPedido = _refDePedido(postData.clientOrderId);
  var _lineaDia = 'Entrega: ' + diaMensaje + (horarioStr && !/coordinar/i.test(horarioStr) ? ' · ' + horarioStr : '');
  /* EL TEXTO DEL SIN CONFIRMAR (25/9/2026). Tadeo, viendo uno que le llego:
     "muy feo el detalle del mensaje como queda". Tenia razon, y eran dos cosas:
       · Los rotulos ("A nombre de:", "Direccion:") hacian parecer un formulario
         volcado en un chat. Los datos se leen igual sin ellos.
       · "La web no llego a confirmar este pedido" esta escrito en tercera
         persona sobre un sistema, pero el que manda el mensaje es el CLIENTE.
         Ahora lo dice como lo diria una persona.
     Lo que NO cambia: que los datos esten. Existen para que Tadeo lo pueda
     cargar a mano, que es el unico caso en que este mensaje sale. */
  var msgSinConfirmar = msgLines.concat(['',
    _lineaDia,
    nombre + ' · ' + telefono,
    direccionStr,
    'Pago: ' + (pagoEl.value === 'Efectivo' ? 'Efectivo' : 'Transferencia'),
    '',
    '⚠️ No me apareció la confirmación en la web, así que te lo mando por acá (ref. ' + _refPedido + ')'
  ], aliasLines).join('\n');
  // Cumpleaños del cliente (si lo cargó en el form) → backend lo guarda en Clientes Meta.
  var _cumple = getCumpleValue();
  if (_cumple) postData.cumple = _cumple;
  // Cupón aplicado: lo mando al backend para tracking futuro y best-effort sumo uso al cerrar.
  /* Un premio de la ruleta que no llega a su minimo NO viaja: no se usa y queda
     guardado en el celular para el proximo pedido. */
  var _cuponVa = !!(appliedCoupon && (appliedCoupon.tipo !== 'REGALO' || _premioActivo()))
    && !(cumpleDescW > 0 && appliedCoupon.tipo !== 'REGALO');   // (7/12) ganó el cumpleaños: el cupón queda para otra compra
  if (_cuponVa) {
    postData.cupon = appliedCoupon.codigo;
    postData.cuponDescuento = cuponDescW;
  }
  _track('purchase', { value: total, orderId: postData.clientOrderId, zone: currentZone, items: cartCount(), discount: discount, payment: pagoEl.value, cupon: appliedCoupon ? appliedCoupon.codigo : '', vendedor: vendedorMatch ? vendedorMatch.nombre : '' });

  /* ── EL PEDIDO SE DA POR REGISTRADO SOLO CUANDO EL BACKEND LO CONFIRMA (11/9/2026) ──
     Hasta ese dia la tienda mandaba al cliente a WhatsApp a los 3,8 s si
     `navigator.sendBeacon` devolvia true. Pero true solo quiere decir "el
     navegador lo puso en la cola", no "llego". Y como Apps Script tarda como
     minimo ~5 s en contestar, la confirmacion por fetch no llegaba NUNCA dentro
     de los 3 s: el 100% de los pedidos salia por ese camino optimista.
     Si el beacon no salia (mala señal, el navegador cerrado al saltar a
     WhatsApp), el pedido se perdia sin un error en ningun lado, mientras el
     mensaje le llegaba igual a Maleu: WhatsApp guarda y reenvia aunque no
     haya señal. Asi se perdio un pedido de $84.600 el 10/9/2026.

     Ahora: UN POST por fetch y se ESPERA el {ok:true} (~7-9 s). Recien ahi
     WhatsApp. A los 25 s sin confirmacion, el cliente lo puede mandar igual,
     pero con un mensaje que dice que la web no lo confirmo. */
  _enviando = true;
  const waBtn = document.querySelector('.whatsapp-btn');
  const waBtnOrig = waBtn ? waBtn.innerHTML : '';
  if (waBtn) { waBtn.disabled = true; waBtn.innerHTML = 'Enviando…'; waBtn.style.background = '#2e7d32'; }
  showSendLoader();

  var _terminado = false;
  var tLento = setTimeout(function () { if (!_terminado) setSendLoaderLento(); }, SEND_LENTO_MS);
  var tFallback = setTimeout(function () {
    if (_terminado) return;
    /* El vigilante viene preguntando "¿entró?" cada 2,5 s desde el segundo 4.
       Si a los 25 s todavía no dijo que sí, volver a preguntar acá solo le
       suma al cliente otros 6 s de espera para oír lo mismo. Si por algo no
       llegó a arrancar, se pregunta una vez, que es como estaba a la mañana. */
    if (_vigilado[postData.clientOrderId]) { _fallbackMail(); return; }
    _pedidoEntro(postData.clientOrderId).then(function (entro) {
      if (_terminado) return;
      if (entro) { _cerrarPedido(true); return; }
      _fallbackMail();
    });
  }, SEND_FALLBACK_MS);

  function _fallbackMail() {
    if (_terminado) return;
    clearTimeout(tFallback);
    setSendLoaderFallback(function () {
      /* Ultimo intento antes de irse: el beacon sobrevive a que la pagina
         cambie. Si llega junto con el fetch que sigue en vuelo, el backend
         descarta el repetido por clientOrderId. */
      _beaconPendientes();
      _cerrarPedido(false);
    }, function () {
      /* (17/11/2026, 751) Reintentar: el mismo pedido, ya. Si entra, `_alConfirmar` lo cierra como siempre;
         si a los SEND_REINTENTO_MS sigue sin entrar (o falla enseguida), vuelve este cartel. */
      setSendLoaderReintentando();
      if (_programado[postData.clientOrderId]) { clearTimeout(_programado[postData.clientOrderId]); delete _programado[postData.clientOrderId]; }
      _sendWithRetry(postData).catch(function (err) { if (!_terminado && _falloRapido(err)) _fallbackMail(); });
      tFallback = setTimeout(_fallbackMail, SEND_REINTENTO_MS);
    });
  }

  /* Vaciar el carrito y dejar el formulario listo para otro pedido. Sale de
     adentro de `_cerrarPedido` porque ahora hay dos finales y solo uno cierra la
     pantalla: cuando el pedido se cierra en la tienda, el overlay se queda
     hasta que el cliente toque "Listo". El carrito se limpia igual en los dos
     — el pedido ya entro al ERP. */
  function _limpiarTrasPedido(cerrarOverlay) {
    cart = {}; comboCart = {}; piezaCart = {}; updateUI();
    getActiveProducts().forEach(p => renderCardFooter(p.id));
    getActiveCombos().forEach(c => renderComboFooter(c.id));
    $id('f-dia').value = '';
    if ($id('f-dia-fecha')) $id('f-dia-fecha').value = '';
    onDiaChange();
    renderDayPicker();
    document.querySelectorAll('input[name="pago"]').forEach(r => r.checked = false);
    removeCoupon();
    if (waBtn) { waBtn.disabled = false; waBtn.innerHTML = waBtnOrig; waBtn.style.background = ''; }
    _enviando = false;
    updateFormVisibility();
    if (cerrarOverlay) { hideSendLoader(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  }

  /* Los datos que van a la pantalla de pedido cerrado. Salen de las MISMAS
     variables con las que se arma el mensaje, no de recalcular: si algun dia
     cambia como se dice la entrega o el total, cambia en los dos lados solo. */
  function _datosDelCierre(resp) {
    var detalle = String(prodLines || '')
      .split('\n')
      .map(function (l) { return l.replace(/[*_]/g, '').replace(/^[\u2022\s]+/, '').replace(/\s{2,}/g, ' ').trim(); })
      .filter(Boolean)
      .join('\n');
    var alias = pagoEl.value === 'Transferencia' ? _aliasParaTransferir() : [];
    return {
      n: (resp && resp.n) || '',
      entrega: entregaStr,
      direccion: direccionStr,
      detalle: detalle,
      /* Con carne reservada el total todavia no es el final: la pieza se pesa
         al llegar. Decirlo aca es lo mismo que ya dicen el carrito y el
         resumen — prometer un numero cerrado seria mentir. */
      total: (_hayRes ? 'Aprox. $' : '$') + Math.round(total).toLocaleString('es-AR') +
             ' \u00b7 ' + (pagoEl.value === 'Efectivo' ? 'Efectivo' : 'Transferencia'),
      aprox: !!_hayRes,
      /* CUANDO se confirma ese total. Hasta el 29/9/2026 esto lo decia el
         mensaje de WhatsApp ("me la confirman cuando llegue"); con el pedido
         cerrandose en la tienda, el que reserva carne y paga EN EFECTIVO se
         quedaba leyendo "Aprox. $28.500" sin saber cuando deja de ser aprox.
         La nota del alias solo salia por transferencia. */
      cuandoRes: _hayRes ? _diaYFecha(reservaLlega()) : '',
      /* EL PREMIO DE LA RULETA. Hasta el 29/9/2026 esto lo decia el mensaje de
         WhatsApp; con el pedido cerrandose en la tienda, ese mensaje no le llega
         a nadie y el premio se quedaba sin lugar donde decirse — ni en la
         pantalla, ni en `detalle` (un regalo no es un item del carrito), ni entre
         los seis parametros del template. El que gano su premio no lo veia
         confirmado en ninguna parte. Mismo agujero que el de la reserva de carne
         en efectivo, del mismo dia. */
      premio: _premioActivo()
        ? { codigo: appliedCoupon.codigo, texto: appliedCoupon.mensaje || '' }
        : null,
      alias: alias
    };
  }

  /* Sumarle el uso al cupon. Best-effort de los dos lados: que falle no puede
     frenar un pedido que ya entro. */
  function _marcarCuponUsado() {
    if (_cuponVa && appliedCoupon && appliedCoupon.tipo === 'REGALO') { try { localStorage.removeItem(CUPON_GUARDADO); } catch (_e) {} }
    if (_cuponVa && appliedCoupon) {
      /* (4/11/2026, Supa 451) El uso del cupón lo cuenta la BASE (`tienda_usar_cupon`): solo si hay un alta de la tienda
         de las últimas 2 h con ese cupón que todavía no lo contó, así un POST suelto ya no gasta usos. Antes iba por
         sendBeacon a Apps Script. Fetch y no sendBeacon: la base pide headers. Sin respaldo a Apps Script: si se cayera
         y fuera a los dos lados, contaría dos veces. */
      try {
        fetch(SB_URL_TIENDA + '/rest/v1/rpc/tienda_usar_cupon', { method: 'POST', keepalive: true, cache: 'no-store',
          headers: { apikey: SB_KEY_TIENDA, Authorization: 'Bearer ' + SB_KEY_TIENDA, 'Content-Type': 'application/json' },
          body: JSON.stringify({ p: { codigo: appliedCoupon.codigo } }) }).catch(function () {});
      } catch(_e) {}
    }
  }

  function _cerrarPedido(confirmado, resp) {
    if (_terminado) return;
    _terminado = true;
    clearTimeout(tLento); clearTimeout(tFallback);
    /* EL SALVAVIDAS ES POR MAIL (22/10/2026). La web no llego a confirmar: se
       abre el mail con el pedido escrito y el aviso de que no quedo registrado.
       El cliente se queda en la tienda (un mailto no se lleva la pagina), asi
       que el cartel le dice que hacer y le da la salida. La cola local sigue
       reintentando sola. */
    if (!confirmado) {
      _marcarCuponUsado();
      _abrirMail(_mailto('Pedido sin confirmar (ref. ' + _refPedido + ')', msgSinConfirmar));
      setSendLoaderMailAbierto();
      _limpiarTrasPedido(false);
      return;
    }
    if (waBtn) waBtn.innerHTML = '✓ Pedido registrado';
    /* EL PEDIDO TERMINA ACA (29/9/2026): en la tienda, en su seguimiento.
       Desde el 22/10/2026 no existe mas el salto a wa.me ni el interruptor
       CIERRE_EN_LA_TIENDA que lo prendia. */
    {
        /* SI ARMAR LA PANTALLA FALLA, EL PEDIDO SE CIERRA IGUAL.

           Lo encontro reinyectar un bug en `_datosDelCierre`: cuando esa
           funcion tira, el cliente se queda mirando "Registrando tu pedido..."
           PARA SIEMPRE, con el carrito lleno y el pedido ya entrado al ERP.
           Despues lo manda de nuevo y entra duplicado.

           Es la misma regla que el backend ya aplica en tres lugares: un
           pedido no se puede caer porque falle algo que viene despues de
           guardarlo. Acá la pantalla es lo de después. Se muestra el cierre
           simple —que es el que ya existia— y se limpia igual: el pedido
           esta, y el seguimiento le dice como avanza. */
        var _pintada = false;
        var _info = null;
        try {
          _info = _datosDelCierre(resp);
          /* El seguimiento (19/10/2026): el codigo, el canal y la fecha. */
          if (postData.canal === 'Home' || postData.canal === 'Pilar' || postData.canal === 'Red') {
            _info.t = postData.clientOrderId; _info.canal = postData.canal; _info.fecha = postData.fechaEntrega || '';
            /* La franja va en el comprobante (22/10/2026): el ERP tarda ~13 s en
               contestar el seguimiento, y mientras tanto la pantalla decia
               "Te llega el viernes 30/10" sin la hora. */
            _info.horario = /coordinar/i.test(postData.horario || '') ? '' : (postData.horario || '');
            _info.mail = postData.mail || '';
          }
          setSendLoaderDone(_info); _pintada = true;
        } catch (_ep) {}
        _marcarCuponUsado();
        _limpiarTrasPedido(false);
        /* Despues de limpiar: un error del seguimiento no puede dejar el carrito lleno. */
        if (_pintada && _info && _info.t) { try { segAlConfirmar(_info); } catch (_es) {} }
        if (!_pintada) {
          setSendLoaderSuccess();
          var _t = $id('send-sub');
          if (_t) _t.textContent = 'Tu pedido quedó registrado.';
          setTimeout(function () { hideSendLoader(); window.scrollTo({ top: 0, behavior: 'smooth' }); }, 2600);
        }
    }
  }

  /* La confirmacion puede venir del primer intento o de cualquier reintento:
     por eso se escucha por clientOrderId y no la promesa del primer POST. */
  /* `resp` trae el N de pedido que asigno el ERP (`n`). Hasta el 28/9/2026 se
     descartaba: el mensaje de WhatsApp no lo usaba. La pantalla de cierre si. */
  _alConfirmar(postData.clientOrderId, function (resp) { _cerrarPedido(true, resp); });
  /* Los reintentos siguen solos. Si se agotó el tiempo, a los 45 s decide el fallback (el vigilante puede encontrarlo
     adentro). Si la base CONTESTÓ con un error (17/11/2026, 751), nadie espera 45 s mirando un cartel: «Reintentar» ya. */
  _sendWithRetry(postData).catch(function (err) { if (!_terminado && _falloRapido(err)) _fallbackMail(); });
  /* En paralelo al POST: preguntar si entró. Gana el que conteste primero. */
  _vigilarSiEntro(postData.clientOrderId);
}

/* Referencia corta del pedido para el mensaje de WhatsApp que la web NO llego
   a confirmar (el normal no la lleva desde el 12/9/2026): 5 caracteres del
   clientOrderId (co_<epoch>_<azar>). Con ella el mensaje se cruza con Log
   Pedidos (col H) sin depender del telefono, que en el formulario viene mal
   tipeado seguido: 3 de los 21 pedidos del 31/8 al 10/9 traian un 15 donde iba
   un 11. */
function _refDePedido(coid) {
  var azar = String(coid || '').split('_').pop();
  return azar.length >= 3 ? azar.slice(0, 5).toUpperCase() : '';
}

/* Dispara solo el sendBeacon con el postData. Devuelve true si el navegador
   lo ACEPTO EN SU COLA — no quiere decir que haya llegado, y por eso nunca
   cuenta como confirmacion (asi se perdieron pedidos hasta el 11/9/2026). */
/* ══ EL CANDADO DEL ALTA FUERA DE maleu.com.ar (25/11/2026) ══════════════════
   Ese día una prueba servida en localhost creyó cortar el alta reemplazando `fetch` en la página, pero su script no se
   inyectó (le faltó Page.enable): el fetch quedó NATIVO, entraron dos pedidos reales (Home #2585 y #2586) y WATI mandó
   dos confirmaciones, una a un número inventado. La regla de este repo (cortar por CDP o servir con el backend
   falso) era de palabra: acá se hace cumplir.
   Fuera de maleu.com.ar, un alta que iría al backend REAL con el fetch/sendBeacon NATIVOS (o sea, sin que ninguna
   prueba los haya interceptado) NO sale, y se dice en la consola. Las redes de _tools no se enteran: las que sirven con
   el backend falso no van a la dirección real, y las que interceptan en la página ya no tienen el fetch nativo.
   Para un alta real a propósito desde afuera: `window.__permitirAltaReal = true`. */
var _ALTA_REAL = ['xhaxmyvhygxynwjqrarm.supabase.co', 'AKfycbxmrG5YVSshcYezk8lXFx_uxb7NFGcb9EfTXc7dsIN4rZyj73CET4mk_aKPFPDY2wNi'];
function _esNativa(f) { try { return typeof f === 'function' && /\[native code\]/.test(Function.prototype.toString.call(f)); } catch (e) { return false; } }
function _altaRealBloqueada(url, fn) {
  var h = String((typeof location !== 'undefined' && location.hostname) || '');
  if (/^(www\.)?maleu\.com\.ar$/.test(h)) return false;
  if (typeof window !== 'undefined' && window.__permitirAltaReal === true) return false;
  var u = String(url || '');
  /* 'apps' = una red de _tools probó con un canario (_tools/corte-cdp.js) que corta por CDP los POST a Apps Script.
     Abre SOLO ese camino: la base no la corta ninguna red, así que para ella el candado sigue cerrado. */
  if (typeof window !== 'undefined' && window.__permitirAltaReal === 'apps' && u.indexOf(_ALTA_REAL[1]) >= 0) return false;
  if (!_ALTA_REAL.some(function (x) { return u.indexOf(x) >= 0; })) return false;
  if (!_esNativa(fn)) return false;   /* una prueba lo interceptó: es responsabilidad de ella */
  try { console.warn('[tienda] alta REAL bloqueada fuera de maleu.com.ar (' + h + '). Para hacerla a propósito: window.__permitirAltaReal = true'); } catch (e) {}
  return true;
}

function _tryBeaconOnly(postData) {
  try {
    if (typeof navigator === 'undefined' || !navigator.sendBeacon) return false;
    if (_altaRealBloqueada(APPS_SCRIPT_URL, navigator.sendBeacon)) return false;
    var blob = new Blob([JSON.stringify(postData)], { type: 'text/plain;charset=UTF-8' });
    return navigator.sendBeacon(APPS_SCRIPT_URL, blob) === true;
  } catch (e) { return false; }
}

/* ── REINTENTOS — rehechos el 11/9/2026 ──
   El pedido sale por UN solo camino, fetch, y se espera su {ok:true}.
   1. Se guarda en localStorage ANTES de mandarlo (sobrevive a cerrar la tienda).
   2. Un solo POST en vuelo por pedido (`_enVuelo`). Antes cada reintento
      disparaba un sendBeacon MAS un fetch, y el intervalo de 30 s arrancaba
      otra cadena encima de la que ya corria: un pedido del 11/9 llego 18 veces
      a Apps Script, y cada una toma el lock de doPost que usa todo el ERP.
   3. Tope de 30 s por intento, no 12: doPost espera el lock hasta 30 s, y
      abortar antes no cancela nada en el servidor — solo fabrica un reintento.
   4. Backoff de 2 s, 4 s, 8 s, 15 s... hasta 15 min. Los primeros son cortos
      porque el cliente esta mirando la pantalla.
   5. sendBeacon queda como ULTIMO recurso, cuando la pagina se va con un
      pedido sin confirmar (pagehide / hidden). Nunca cuenta como confirmacion.
   6. El backend deduplica por clientOrderId (CacheService 6 h).
   Estructura en localStorage: { [clientOrderId]: { data, ts, tries } } */
var MALEU_RETRY_DELAYS = [2000, 4000, 8000, 15000, 30000, 60000, 120000, 300000, 900000]; // ms
var MALEU_MAX_TRIES = MALEU_RETRY_DELAYS.length + 1;  // despues espera al proximo evento
var MALEU_FETCH_TIMEOUT_MS = 30000;
/* CALIBRADOS CONTRA LA MEDICION REAL (29/9/2026), no a ojo. Backend midio
   326 pedidos de `Log Pedidos` restando los dos timestamps:

       p50 13 s · p75 21 s · p90 59 s · p95 128 s

   Con el umbral viejo de 8 s, el cartel de "la conexion esta lenta" salia en
   292 de 326 pedidos — EL 90%. No avisaba de una excepcion: avisaba de lo
   normal, y un aviso que salta 9 de cada 10 veces deja de leerse. Peor: asusta
   justo cuando el cliente acaba de apretar para pagar.

   25 s queda arriba del p75 (21 s, todavia normal) y abajo del p90. El
   fallback pasa de 25 a 45: a los 25 le estaba ofreciendo "mandalo por
   WhatsApp" a uno de cada cuatro pedidos que iban a entrar bien solos.

   SI ESTOS NUMEROS BAJAN, ESTOS DOS BAJAN CON ELLOS. La distancia entre 13 s y
   59 s huele a cola de Apps Script y no a trabajo; si Backend la achica, hay
   que volver a medir y recalibrar en vez de dejarlos holgados para siempre. */
var SEND_LENTO_MS = 25000;      // "la conexion esta lenta" — arriba del p75
var SEND_FALLBACK_MS = 45000;   // se ofrece mandarlo por mail sin confirmar
var SEND_REINTENTO_MS = 20000;  // (751) después de tocar «Reintentar», cuánto se espera antes de volver a ofrecerlo

/* (17/11/2026, 751) ¿El intento falló RÁPIDO? Rápido = la base contestó con un error, o no hay red: no tiene sentido
   que el cliente mire el cartel 45 s. Un tiempo agotado no es rápido: el pedido puede estar entrando (el vigilante
   pregunta), y para eso está el fallback de los 45 s. El corte del viernes tiene su propio aviso. */
function _falloRapido(err) {
  if (!err || err.corte) return false;
  var m = String(err.message || err);
  return !/tiempo-8s|AbortError|abort/i.test(m);
}

/* (17/11/2026, 751) CADA INTENTO FALLIDO QUEDA ANOTADO EN LA BASE: hora, ref, nombre, teléfono, canal, total, el
   carrito y el error (`tienda_alta_fallida_anotar`, anónima, nunca falla). La primera falla de un pedido le levanta
   una alerta a Backend con los datos para llamar, y si después entra, la alerta se resuelve sola. Solo desde
   maleu.com.ar (o una prueba que lo fuerza): las pruebas en localhost no ensucian la tabla. */
function _altaFallidaAnotar(data, err, intento) {
  try {
    if (!data || !data.clientOrderId || typeof _altaBaseVa !== 'function' || !_altaBaseVa()) return;
    var items = (Array.isArray(data.items) ? data.items : []).slice(0, 40).map(function (i) {
      return { id: String(i && i.id || ''), nombre: String(i && i.nombre || ''), qty: Number(i && i.qty) || 0 };
    });
    fetch(SB_URL_TIENDA + '/rest/v1/rpc/tienda_alta_fallida_anotar', { method: 'POST', keepalive: true, cache: 'no-store',
      headers: { apikey: SB_KEY_TIENDA, Authorization: 'Bearer ' + SB_KEY_TIENDA, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p: { ref: data.clientOrderId, nombre: String(data.nombre || '').slice(0, 80),
        telefono: String(data.telefono || '').slice(0, 30), canal: String(data.canal || ''), total: Math.round(Number(data.total) || 0),
        items: items, error: String((err && err.message) || err || '?').slice(0, 300), intento: Number(intento) || 0 } }) }).catch(function () {});
  } catch (e) {}
}

// ── SIGNATURE-BASED IDEMPOTENCY (21/06/26) ────────────────────────────
// Si el cliente aprieta 'Pedir por WhatsApp' 2 veces con el MISMO pedido
// (típico cuando ve un error y reintenta), reusamos el clientOrderId anterior
// para que el backend deduplique (CacheService 6h). Antes cada intento
// generaba un ID nuevo → se creaban duplicados en Sheets. Ventana: 30 min.
function _orderSignature(postData) {
  var itemsKey = ((postData && postData.items) || [])
    .slice()
    .sort(function(a,b){ return Number(a.id) - Number(b.id); })
    .map(function(it){ return it.id + 'x' + it.qty; })
    .join(',');
  return [
    postData.canal || '',
    (postData.telefono || '').toString().replace(/\D/g,''),
    postData.dia || '',
    itemsKey,
    Math.round(Number(postData.total) || 0)
  ].join('|');
}
/* 16 caracteres al azar del generador del navegador (19/10/2026). Desde el
   seguimiento este id es la llave del pedido para el cliente —quien la tiene
   ve sus etapas—, y Math.random daba 8. Sin crypto, queda Math.random. */
function _azarId() {
  var A = 'abcdefghijklmnopqrstuvwxyz0123456789', out = '';
  try {
    var b = new Uint8Array(16); crypto.getRandomValues(b);
    for (var i = 0; i < b.length; i++) out += A[b[i] % 36];
    return out;
  } catch (e) {}
  return (Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10)).slice(0, 16);
}
function _clientOrderIdForOrder(postData) {
  var sig = _orderSignature(postData);
  var map = {};
  try { map = JSON.parse(localStorage.getItem('maleu_order_sigs') || '{}'); } catch(e) {}
  var now = Date.now();
  // Limpiar entradas viejas (>30 min) para no crecer indefinidamente
  Object.keys(map).forEach(function(k) {
    if (!map[k] || now - (map[k].ts || 0) > 1800000) delete map[k];
  });
  var oid = (map[sig] && map[sig].oid) ? map[sig].oid
          : ('co_' + now + '_' + _azarId());
  map[sig] = { oid: oid, ts: now };
  try { localStorage.setItem('maleu_order_sigs', JSON.stringify(map)); } catch(e) {}
  return oid;
}

function _pendingMap() {
  try { return JSON.parse(localStorage.getItem('maleu_pending_orders') || '{}'); }
  catch(e) { return {}; }
}
function _pendingSave(map) {
  try { localStorage.setItem('maleu_pending_orders', JSON.stringify(map)); } catch(e) {}
}
function _persistPending(data) {
  var key = data.clientOrderId;
  if (!key) return;
  var map = _pendingMap();
  var prev = map[key];
  map[key] = { data: data, ts: (prev && prev.ts) || Date.now(), tries: (prev && prev.tries || 0),
               beacon: (prev && prev.beacon) || 0 };
  _pendingSave(map);
}
function _removePending(key) {
  if (!key) return;
  var map = _pendingMap();
  if (map[key]) { delete map[key]; _pendingSave(map); }
}

var _enVuelo = {};        // clientOrderId -> promesa del POST que espera respuesta
var _programado = {};     // clientOrderId -> setTimeout del proximo reintento
var _alConfirmarCbs = {}; // clientOrderId -> quienes esperan la confirmacion
var _vigilando = {};      // clientOrderId -> setTimeout de la proxima pregunta "¿entro?"
var _vigilado = {};       // clientOrderId -> el vigilante llego a arrancar

function _alConfirmar(key, cb) {
  if (!key) return;
  (_alConfirmarCbs[key] = _alConfirmarCbs[key] || []).push(cb);
}
function _confirmado(key, resp) {
  _removePending(key);
  /* Se confirmo: no queda nada que reintentar ni que preguntar. Antes el
     reintento programado seguia disparando igual y llegaba a deduplicarse
     solo — inofensivo, pero es lo que llenaba `Log Pedidos` de filas
     "repetido (dedup)" de pedidos que en realidad habian salido bien. */
  if (_programado[key]) { clearTimeout(_programado[key]); delete _programado[key]; }
  _dejarDeVigilar(key);
  var cbs = _alConfirmarCbs[key] || [];
  delete _alConfirmarCbs[key];
  cbs.forEach(function (cb) { try { cb(resp); } catch (e) {} });
}

/* Un intento. (287, 29/10/2026) Primero la base (`pedido_alta_directo`, como la ruleta): con
   ALTA_TIENDA_DIRECTO la acepta, le da el número y deja la orden para el aplicador. Con `directo:false`
   (palanca apagada, tope, un carrito que tiene que ir por Apps Script), un 404, un error o 8 s sin
   respuesta: el POST de siempre con el MISMO clientOrderId — si la base ya lo había aceptado, Apps Script
   le pide el número con ese id y le da el mismo: no queda un pedido repetido. */
/* (4/11/2026) LA BASE ES EL ÚNICO CAMINO. De 15:25 a 16:55 la base rechazó toda alta (un permiso) y la tienda caía a
   Apps Script, que estaba sin cuota: ningún pedido entró y nadie se enteró. Ahora, si la base falla, se reintenta contra
   la base; si sigue, el intento falla y el reintento de siempre (`_sendWithRetry`) vuelve a la base con backoff, y a los
   45 s el cliente ve el cartel con el pedido ya escrito. Apps Script queda solo si la palanca de la tienda está apagada a
   propósito (ALTA_TIENDA_DIRECTO = no) o fuera de maleu.com.ar (pruebas en localhost). */
/* (4/11/2026, Supa 444) POR QUÉ NO FUE A LA BASE, anotado en la base (`directa_no_anotar`: acepta anon, tiene tope y nunca
   falla). El motivo quedaba solo en el navegador del cliente. */
/* (4/11/2026, Supa 451/452) LAS ESCRITURAS DE LA TIENDA VAN A LA BASE. Desde maleu.com.ar, la RPC anónima (sin respaldo a
   Apps Script: si fuera a los dos lados podría contar dos veces); fuera de ahí (las redes en localhost), Apps Script con
   la acción de siempre, como el alta. Devuelve el JSON de la respuesta. */
function _tiendaEscribir(rpc, accion, p) {
  if (typeof _altaBaseVa === 'function' && _altaBaseVa()) {
    return fetch(SB_URL_TIENDA + '/rest/v1/rpc/' + rpc, { method: 'POST', cache: 'no-store',
      headers: { apikey: SB_KEY_TIENDA, Authorization: 'Bearer ' + SB_KEY_TIENDA, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p: p }) }).then(function (r) { return r.json(); });
  }
  return fetch(APPS_SCRIPT_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(Object.assign({ action: accion }, p)) }).then(function (r) { return r.json(); });
}
function _tiendaNoAnotar(accion, motivo, detalle) {
  try {
    fetch(SB_URL_TIENDA + '/rest/v1/rpc/directa_no_anotar', { method: 'POST', keepalive: true, cache: 'no-store',
      headers: { apikey: SB_KEY_TIENDA, Authorization: 'Bearer ' + SB_KEY_TIENDA, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p: { accion: accion, motivo: String(motivo || '?').slice(0, 80), detalle: String(detalle || '').slice(0, 200), fuente: 'tienda' } }) }).catch(function () {});
  } catch (e) {}
}
function _postPedido(data) {
  if (!_altaBaseVa()) return _postPedidoApps(data);
  var palancaApagada = function () { return /^base:palanca/.test(String(data._noDirecto || '')); };
  return _postPedidoBase(data).then(function (d) {
    if (d) return d;
    if (palancaApagada()) { _tiendaNoAnotar('altaPedido', data._noDirecto, 'palanca'); return _postPedidoApps(data); }
    return new Promise(function (ok) { setTimeout(ok, 1500); }).then(function () { return _postPedidoBase(data); }).then(function (d2) {
      if (d2) return d2;
      if (palancaApagada()) { _tiendaNoAnotar('altaPedido', data._noDirecto, 'palanca'); return _postPedidoApps(data); }
      _tiendaNoAnotar('altaPedido', data._noDirecto, 'la base fallo dos veces: no se va a Apps Script');
      throw new Error('la base no tomó el pedido (' + (data._noDirecto || '?') + ')');
    });
  });
}
/* SOLO desde maleu.com.ar: las redes sirven la tienda en localhost y varias cortan nada más los POST a
   Apps Script, así que desde ahí un alta de prueba entraría de verdad. Una prueba de este camino lo pide
   a propósito con `window.__altaBaseForzar` (y responde la base ella misma). */
function _altaBaseVa() {
  var h = String((typeof location !== 'undefined' && location.hostname) || '');
  return (typeof window !== 'undefined' && window.__altaBaseForzar === true) || h === 'maleu.com.ar' || h === 'www.maleu.com.ar';
}
/* (2/11/2026) POR QUE NO FUE A LA BASE: si el alta cae a Apps Script, el motivo viaja en `_noDirecto` y Apps Script lo
   anota en Log Tiempos (fase «apps: <motivo>»), como las directas del ERP. Se pone DESPUES de llamar a la base. */
function _postPedidoBase(data) {
  var _altaNoDirecto = function (d, m) { try { if (d && typeof d === 'object') d._noDirecto = String(m || '?').slice(0, 80); } catch (e) {} };
  if (typeof AbortController !== 'function') { _altaNoDirecto(data, 'sin-abort'); return Promise.resolve(null); }
  if (!_altaBaseVa()) return Promise.resolve(null);
  if (_altaRealBloqueada(SB_URL_TIENDA, window.fetch)) return Promise.reject(new Error('alta real bloqueada fuera de maleu.com.ar'));
  var ctl = new AbortController(), reloj = setTimeout(function () { ctl.abort(); }, 8000);
  var cuerpo = JSON.stringify({ p: data });
  return fetch(SB_URL_TIENDA + '/rest/v1/rpc/pedido_alta_directo', { method: 'POST', cache: 'no-store', signal: ctl.signal,
      headers: { apikey: SB_KEY_TIENDA, Authorization: 'Bearer ' + SB_KEY_TIENDA, 'Content-Type': 'application/json' },
      body: cuerpo })
    .then(function (r) { if (!r.ok) { _altaNoDirecto(data, 'http-' + r.status); return null; } return r.json(); })
    .then(function (d) {
      if (d && d.ok === true && d.directo === true && d.n) return d;
      /* (5/11/2026) EL VIERNES YA CERRO (barrio de representante, jueves 12:00): la base lo rechaza aunque el formulario
         haya quedado abierto desde antes. No se reintenta ni se va a Apps Script: se le dice al cliente. */
      if (d && d.corte) { var eC = new Error(String(d.err || 'Ese viernes ya cerró.')); eC.corte = true; throw eC; }
      if (d) _altaNoDirecto(data, 'base:' + (d.motivo || d.err || d.error || (d.directo === false ? 'directo-false' : 'sin-numero')));
      return null;
    })
    .catch(function (e) { if (e && e.corte) throw e; _altaNoDirecto(data, (e && e.name === 'AbortError') ? 'tiempo-8s' : 'red'); return null; })
    .finally(function () { clearTimeout(reloj); });
}
/* El POST de siempre a Apps Script, con tope de 30 s. Resuelve SOLO con {ok:true} del
   backend — un dedup tambien es ok: quiere decir que el pedido ya estaba. */
function _postPedidoApps(data) {
  var ctrl = null, tid = null;
  try { ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null; } catch (e) {}
  if (ctrl) tid = setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, MALEU_FETCH_TIMEOUT_MS);
  var opts = {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain' }, // request "simple": sin preflight CORS
    body: JSON.stringify(data)
  };
  if (ctrl) opts.signal = ctrl.signal;
  if (_altaRealBloqueada(APPS_SCRIPT_URL, window.fetch)) { if (tid) clearTimeout(tid); return Promise.reject(new Error('alta real bloqueada fuera de maleu.com.ar')); }
  return fetch(APPS_SCRIPT_URL, opts).then(function (r) {
    if (!r.ok) throw new Error('http ' + r.status);
    return r.text();
  }).then(function (txt) {
    if (tid) clearTimeout(tid);
    var resp = null;
    try { resp = JSON.parse(txt); } catch (e) {}
    if (resp && resp.ok) return resp;
    throw new Error('server-not-ok: ' + ((resp && (resp.err || resp.error)) || String(txt || '').slice(0, 80)));
  }, function (err) {
    if (tid) clearTimeout(tid);
    throw err;
  });
}

/* ¿El pedido ya entró? — se PREGUNTA, no se supone. (25/9/2026)
 *
 * El 25/9 una clienta mandó su pedido por WhatsApp con el cartel "la web no
 * llegó a confirmar este pedido" y el pedido estaba guardado: entraron los tres
 * POST —el primero y sus dos reintentos, deduplicados— y ninguna de las tres
 * respuestas le volvió al navegador. Medido sobre `Log Pedidos`: **41 de 107
 * pedidos reales (38%) tuvieron reintentos**, o sea que a 4 de cada 10 clientes
 * la confirmación no les llega.
 *
 * Por qué un GET y no arreglar el POST: todavía no se sabe por qué la respuesta
 * del POST no vuelve (la hipótesis del lock compartido se midió y se descartó).
 * Pero los GET de la tienda —catálogo, stock, precios— andan siempre. Así que
 * en lugar de esperar a entender la causa, se usa la vía que funciona.
 *
 * NUNCA rechaza y NUNCA se cuelga: si no se puede saber, devuelve false y el
 * cliente ve el fallback de siempre. El tope es corto a propósito — ya esperó
 * 25 s, y esto se suma a esa espera. */
var PEDIDO_ENTRO_TIMEOUT_MS = 6000;
/* (184) Primero la base: si dice que entró, entró (el candidato se registra con la fila escrita, o la
   base ya le dio número). Si dice que no, puede estar atrasada: se pregunta a Apps Script como siempre. */
function _pedidoEntro(coid) {
  if (!coid) return Promise.resolve(false);
  return _pedidoEntroBase(coid).then(function (si) { return si ? true : _pedidoEntroApps(coid); });
}
function _pedidoEntroBase(coid) {
  if (typeof AbortController !== 'function') return Promise.resolve(false);
  var ctl = new AbortController(), reloj = setTimeout(function () { ctl.abort(); }, 4000);
  return fetch(SB_URL_TIENDA + '/rest/v1/rpc/tienda_pedido_entro', { method: 'POST', cache: 'no-store', signal: ctl.signal,
      headers: { apikey: SB_KEY_TIENDA, Authorization: 'Bearer ' + SB_KEY_TIENDA, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p: { coid: coid } }) })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) { return !!(d && d.ok === true && d.entro === true); })
    .catch(function () { return false; })
    .finally(function () { clearTimeout(reloj); });
}
function _pedidoEntroApps(coid) {
  var ctrl = null, tid = null;
  try { ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null; } catch (e) {}
  var opts = ctrl ? { signal: ctrl.signal } : {};
  if (ctrl) tid = setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, PEDIDO_ENTRO_TIMEOUT_MS);
  return fetch(APPS_SCRIPT_URL + '?action=pedidoEntro&coid=' + encodeURIComponent(coid), opts)
    .then(function (r) { return r.text(); })
    .then(function (txt) {
      if (tid) clearTimeout(tid);
      var resp = null;
      try { resp = JSON.parse(txt); } catch (e) {}
      /* `ok:false` es "no pude consultar", no "no entró": ante la duda, false,
         que deja el camino de antes. Solo un si explicito cuenta como si. */
      return !!(resp && resp.ok === true && resp.entro === true);
    })
    .catch(function () { if (tid) clearTimeout(tid); return false; });
}

/* ── SE PREGUNTA DESDE EL SEGUNDO 4, NO A LOS 25 (25/9/2026, a la noche) ──
 *
 * A la mañana se agregó `pedidoEntro` como red de último momento: a los 25 s,
 * justo antes de mandar el mensaje feo, se preguntaba una vez si el pedido
 * había entrado. Servía, pero el cliente igual se comía los 25 segundos.
 *
 * A la noche se midió POR QUÉ la respuesta del POST no vuelve, y el resultado
 * cambia el diseño:
 *
 *   · Un POST corto vuelve SIEMPRE — 10 de 10 desde el origen real, con su
 *     redirect a googleusercontent y su CORS. No es la red ni el navegador.
 *   · Los intentos que fallan duran 24-29 s: se les agota el tope de 30 s.
 *     No se rechazan solos.
 *   · El pedido queda GUARDADO a los ~10 s (p50 sobre 113 pedidos reales).
 *     Pero `doPost` sigue trabajando después de guardarlo, y lo último que
 *     hace antes de contestar es `_confirmarPedidoWA_`: una llamada por
 *     internet a WATI. Encima Apps Script agrega ~5 s de ida y vuelta propios.
 *
 * O sea que la respuesta no se pierde: LLEGA TARDE. Y el cliente no necesita
 * esa respuesta — necesita saber que su pedido entró, que es una pregunta que
 * el backend ya sabe contestar por GET en menos de un segundo, y los GET de la
 * tienda no fallan nunca.
 *
 * Así que se deja de esperar y se pregunta. El cliente ve su ✓ cuando el
 * pedido está guardado de verdad (~10 s), mientras el backend todavía está
 * mandándole el WhatsApp de confirmación. Los reintentos siguen existiendo:
 * son los que hacen ENTRAR el pedido cuando el POST de verdad falla.
 *
 * Nunca da un falso positivo: el backend marca `coid_<id>` recién con el
 * pedido ya escrito en la hoja.
 */
var PEDIDO_ENTRO_DESDE_MS = 4000;   // antes de eso no hay nada que preguntar
var PEDIDO_ENTRO_CADA_MS = 2500;

function _dejarDeVigilar(key) {
  if (!key) return;
  if (_vigilando[key]) { clearTimeout(_vigilando[key]); delete _vigilando[key]; }
  delete _vigilado[key];
}

function _vigilarSiEntro(key) {
  if (!key || _vigilando[key]) return;
  _vigilado[key] = true;
  /* Solo se pregunta mientras haya alguien esperando la respuesta. Si el
     pedido ya se confirmó por el POST, o el cliente se fue por el fallback,
     `_alConfirmarCbs` esta vacio y el vigilante se apaga solo. */
  var esperan = function () { return !!(_alConfirmarCbs[key] && _alConfirmarCbs[key].length); };
  var preguntar = function () {
    delete _vigilando[key];
    if (!esperan()) { delete _vigilado[key]; return; }
    _pedidoEntro(key).then(function (entro) {
      if (!esperan()) { delete _vigilado[key]; return; }
      if (entro) { _confirmado(key, { ok: true, via: 'pedidoEntro' }); return; }
      _vigilando[key] = setTimeout(preguntar, PEDIDO_ENTRO_CADA_MS);
    });
  };
  _vigilando[key] = setTimeout(preguntar, PEDIDO_ENTRO_DESDE_MS);
}

function _sendWithRetry(data) {
  var key = data && data.clientOrderId;
  if (!key) return Promise.reject(new Error('pedido sin clientOrderId'));
  _persistPending(data);
  if (_enVuelo[key]) return _enVuelo[key];   // ya hay uno esperando respuesta: no se duplica
  if (_programado[key]) { clearTimeout(_programado[key]); delete _programado[key]; }
  var p = _postPedido(data).then(function (resp) {
    delete _enVuelo[key];
    _confirmado(key, resp);
    return resp;
  }, function (err) {
    delete _enVuelo[key];
    if (err && err.corte) {
      var mC = _pendingMap(); delete mC[key]; _pendingSave(mC);
      try { alert('⚠️ ' + err.message + '\n\nTu pedido NO se registró. Volvé a hacerlo eligiendo otro día.'); } catch (eA) {}
      throw err;
    }
    var map = _pendingMap();
    if (map[key]) {
      map[key].tries = (map[key].tries || 0) + 1;
      map[key].lastError = String((err && err.message) || err);
      _pendingSave(map);
      _altaFallidaAnotar(data, err, map[key].tries);
      if (map[key].tries < MALEU_MAX_TRIES) {
        var delay = MALEU_RETRY_DELAYS[Math.min(map[key].tries - 1, MALEU_RETRY_DELAYS.length - 1)];
        _programado[key] = setTimeout(function () {
          delete _programado[key];
          _sendWithRetry(data).catch(function () {});
        }, delay);
      }
      // Agotados los intentos, queda en la cola: _retryPendingOrders lo agarra
      // con el proximo evento (vuelve la señal, vuelve a la tienda, cada 30 s).
    }
    throw err;
  });
  _enVuelo[key] = p;
  return p;
}

/* ahora=true (volvio la señal / volvio a la tienda): se manda ya, aunque haya
   un reintento programado. Sin eso (el intervalo de 30 s): solo los que no
   tienen nada en marcha — antes el intervalo arrancaba una cadena nueva encima
   de la que ya estaba corriendo. */
function _retryPendingOrders(ahora) {
  var map = _pendingMap();
  var keys = Object.keys(map);
  if (keys.length === 0) return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
  // Descartar pendientes de mas de 4 horas (tests viejos, sesiones anteriores).
  var now = Date.now(), maxAge = 4*3600*1000, cambio = false, aMandar = [];
  keys.forEach(function (k) {
    var entry = map[k];
    if (!entry || !entry.data) { delete map[k]; cambio = true; return; }
    var ts = Number(entry.ts) || 0;
    if (ts > 0 && (now - ts) > maxAge) { delete map[k]; cambio = true; return; }
    if (_enVuelo[k]) return;
    if (_programado[k] && ahora !== true) return;
    entry.tries = 0; cambio = true;
    aMandar.push(entry.data);
  });
  if (cambio) _pendingSave(map);
  aMandar.forEach(function (d) { _sendWithRetry(d).catch(function () {}); });
}

/* Ultimo recurso cuando la pagina se va con un pedido sin confirmar: el beacon
   sobrevive a que se cierre o pase a segundo plano. No trae respuesta, asi que
   el pedido sigue en la cola hasta que un fetch lo confirme; el backend
   descarta el repetido por clientOrderId. */
function _beaconPendientes() {
  var map = _pendingMap(), now = Date.now(), cambio = false;
  Object.keys(map).forEach(function (k) {
    var e = map[k];
    if (!e || !e.data) return;
    if (now - (Number(e.ts) || 0) > 4*3600*1000) return;
    if (e.beacon && now - e.beacon < 20000) return;   // uno cada 20 s como mucho
    if (_tryBeaconOnly(e.data)) { e.beacon = now; cambio = true; }
  });
  if (cambio) _pendingSave(map);
}

// Reintentos oportunos: vuelve la señal, vuelve a la tienda, o cada 30 s.
if (typeof window !== 'undefined') {
  window.addEventListener('online', function () { _retryPendingOrders(true); });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') _retryPendingOrders(true);
    else _beaconPendientes();
  });
  window.addEventListener('pagehide', _beaconPendientes);
}
setInterval(function () { _retryPendingOrders(false); }, 30000);

/* ── TOAST ── */
let _tt;
function toast(msg, duration) { const el=$id('toast'); el.textContent=msg; el.classList.add('show'); clearTimeout(_tt); _tt=setTimeout(()=>el.classList.remove('show'), duration || 800); }

/* ── FORM VISIBILITY ── */
function updateFormVisibility() {
  const section = $id('form-section');
  if (!section) return;
  /* YA NO SE ABRE SOLO (29/9/2026). Hasta hoy, con algo en el carrito el
     formulario aparecia desplegado abajo del catalogo, y eso es justo lo que
     se vino a sacar: la primera pantalla es el catalogo y nada mas. Se entra
     desde el carrito o desde la barra de abajo. */
  if (cartCount() > 0) updatePagoHint();
  updateWhatsappCta();
}

/* Detecta si el form está completo y resalta el botón WhatsApp con
   hint "Último paso" + pulse + glow para que el cliente lo encuentre.
   Bug común: el cliente completa todo y deja la pantalla ahí sin tocar
   el botón final, perdiéndose el pedido. */
function updateWhatsappCta() {
  const wrap = $id('whatsapp-cta-wrap');
  if (!wrap) return;
  const hintText = wrap.querySelector('.wh-hint-text');
  const hintArrow = wrap.querySelector('.wh-arrow');
  const setState = function(cls, arrow, text) {
    wrap.classList.remove('ready', 'missing-pay');
    if (cls) wrap.classList.add(cls);
    if (hintArrow) hintArrow.textContent = arrow;
    if (hintText) hintText.textContent = text;
  };

  // Necesita carrito con items
  if (cartCount() === 0) { setState('', '', 'Último paso: tocá para enviar tu pedido'); return; }
  // Campos comunes salvo pago: nombre, teléfono, fecha de entrega
  const nombre = ($id('f-nombre') && $id('f-nombre').value || '').trim();
  const telDigits = _telLocal();
  const fechaIso = $id('f-dia-fecha') ? $id('f-dia-fecha').value : '';
  const dia = $id('f-dia') ? $id('f-dia').value : '';
  const pagoSel = document.querySelector('input[name="pago"]:checked');
  const otherCompleto = !!nombre && telDigits.length === TEL_LARGO && !!(fechaIso || dia);
  if (!otherCompleto) { setState('', '', 'Último paso: tocá para enviar tu pedido'); return; }
  // Campos específicos por zona (los revisamos aparte del pago para poder
  // detectar el caso "solo falta pago").
  let zonaCompleto = true;
  if (currentZone === 'estancias') {
    const bp = ($id('f-barrio-privado') && $id('f-barrio-privado').value || '').trim();
    const lote = ($id('f-lote') && $id('f-lote').value || '').trim();
    if (!bp || !lote) zonaCompleto = false;
    // Sub-barrio requerido si eligió Estancias del Pilar
    if (bp === 'Estancias del Pilar') {
      const sb = ($id('f-barrio') && $id('f-barrio').value || '').trim();
      if (!sb) zonaCompleto = false;
    }
  } else if (currentZone === 'pilar') {
    const pb = ($id('f-pilar-barrio') && $id('f-pilar-barrio').value || '').trim();
    const lotep = ($id('f-lote-pilar') && $id('f-lote-pilar').value || '').trim();
    if (!pb || !lotep) zonaCompleto = false;
    if (pb === '__otro__') {
      const dir = ($id('f-direccion') && $id('f-direccion').value || '').trim();
      if (!dir) zonaCompleto = false;
    }
  } else if (currentZone === 'clubes') {
    const club = ($id('f-club') && $id('f-club').value || '').trim();
    const dep = ($id('f-deporte') && $id('f-deporte').value || '').trim();
    const gr = ($id('f-grupo') && $id('f-grupo').value || '').trim();
    if (!club || !dep || !gr) zonaCompleto = false;
  }
  if (!zonaCompleto) { setState('', '', 'Último paso: tocá para enviar tu pedido'); return; }

  // Todo lo demás está OK. Si solo falta pago → hint específico ambar.
  if (!pagoSel) { setState('missing-pay', '⚠️', 'Te falta elegir el método de pago antes de pedir'); return; }

  // Todo listo — el hint clásico verde.
  setState('ready', '', 'Último paso: tocá para enviar tu pedido');
}
/* Alias de abrirCheckout: lo llaman los tests y algun camino viejo. La logica
   vive en un solo lugar. */
function expandForm() {
  abrirCheckout();
  updatePagoHint();
  // Asegurar que la fecha elegida en el modal welcome quede seleccionada
  // en el day-picker del form (por si algún re-render la limpió antes).
  _preselectDayPicker();
  setTimeout(() => document.querySelector('.form-wrap').scrollIntoView({behavior:'smooth'}), 50);
}

/* ── CAT NAV ── */
/* Las fichas de categoria del inicio: una foto por categoria, como puerta de
   entrada al catalogo (7/9/2026, pedido de Tadeo mirando bocado.com.ar).

   La foto sale del producto marcado top:true de esa categoria, y si no hay
   ninguno, del primero. Se deriva de PRODUCTOS en vez de tener su propia
   lista de imagenes: asi una categoria nueva aparece sola, y el dia que se
   renombre una foto no queda un hueco aca sin que nadie se entere. */
function renderCatTiles() {
  const cont = $id('cat-tiles');
  if (!cont) return;
  const cats = getCategoriasVisibles();
  const prods = getActiveProducts();
  let tiles = cats.map(cat => {
    const suyos = prods.filter(p => p.cat === cat.nombre);
    if (!suyos.length) return '';          // categoria sin productos en esta zona
    // cat.img gana si esta: hay categorias cuya mejor foto no es la de
    // ninguno de sus productos.
    const foto = cat.img || (suyos.find(p => p.top) || suyos[0]).img;
    const slug = slugify(cat.nombre);
    /* El contador dice lo que se puede ELEGIR: con dos cortes sin stock,
       "5 opciones" promete de mas. Solo cambia algo en Carnes — en el resto
       carneAgotada es siempre false. */
    /* (26/11/2026) Y lo que es solo stock (chorizo, morcilla: `_soloStockSiempre`) sin stock tampoco se elige: no hay
       «Pedir para otra fecha». Sin esto, con solo vacío en el freezer el tile decía «3 opciones». */
    const elegibles = suyos.filter(p => (!carneAgotada(p) || reservable(p)) && !(_soloStockSiempre(p.id) && getStockCap(p.id) === 0)).length;
    /* MIENTRAS EL INVENTARIO VIAJA, EL CONTADOR NO DICE NADA (28/9/2026).
       Sin esto, el tile de Carnes arranca diciendo "Sin stock" —porque todavia
       no hay ninguna pieza en el mapa— y se corrige recien a los 5 segundos.
       Seria peor que no mostrar la categoria: en vez de tardar, mentiria.
       Un numero inventado tampoco sirve: "5 opciones" y despues 3 es la misma
       mentira al reves. El hueco se llena solo cuando llega el inventario. */
    const cargando = suyos.some(esPorPeso) && !_carneConocida();
    const cuenta = cargando ? ''
      : elegibles ? elegibles + (elegibles === 1 ? ' opción' : ' opciones') : 'Sin stock';
    return '<button class="cat-tile" type="button" onclick="scrollToCat(\'' + slug + '\')" ' +
             'aria-label="Ver ' + cat.nombre + '">' +
             '<img class="cat-tile-img" src="' + fotoUrl(foto) + '" alt="" loading="lazy">' +
             '<span class="cat-tile-name">' + cat.nombre + '</span>' +
             '<span class="cat-tile-count">' + cuenta + '</span>' +
           '</button>';
  }).filter(Boolean);
  cont.innerHTML = tiles.join('');
  /* En la compu es una grilla, y con 4 columnas fijas las 9 categorias de
     Estancias dejaban a Tortas SOLA en una tercera fila (13/9/2026). Se elige
     el ancho que no deja una ficha huerfana: 9 va de a 3, 8 de a 4, 10 de a 5.
     Pilar (sin carne) tiene 8 y sigue de a 4. En el celular no se usa: ahi es
     una fila que se desliza. */
  var n = tiles.length;
  var cols = n <= 4 ? Math.max(n, 1) : (n % 4 === 0 ? 4 : n % 3 === 0 ? 3 : n % 5 === 0 ? 5 : 4);
  cont.style.setProperty('--cat-cols', cols);
  /* Las filas, para que el CSS sepa cuanto alto reservar. Sin esto la grilla
     llega vacia al primer pintado y al llenarse empuja media pagina: 0,38 de
     CLS a 1440px, una de cada tres cargas (28/9/2026). */
  cont.style.setProperty('--cat-filas', Math.max(1, Math.ceil(n / cols)));
  tiles = tiles.join('');
  // Sin categorias no queda el titulo "Categorias" solo, colgado de la nada.
  const sec = $id('cat-tiles-section');
  if (sec) sec.style.display = tiles ? '' : 'none';
}

function renderCatNav() {
  renderCatTiles();
  const nav = $id('cat-nav');
  if (!nav) return;
  /* La MISMA lista que el catalogo: un chip cuya seccion no existe es un
     boton muerto. */
  const cats = getCategoriasVisibles();
  nav.innerHTML =
    '<button class="cat-nav-home" type="button" aria-label="Volver al inicio" onclick="window.scrollTo({top:0,behavior:\'smooth\'})">' +
      '<img src="' + fotoUrl('logo-icono.png') + '" alt="Maleu">' +
    '</button>' +
    '<div class="cat-nav-wrap" id="cat-nav-wrap"><div class="cat-nav-inner" id="cat-nav-inner">' +
    cats.map((cat,i) => {
      const slug = slugify(cat.nombre);
      return '<button class="cat-nav-btn' + (i===0?' active':'') + '" data-slug="' + slug + '" onclick="scrollToCat(\'' + slug + '\')">' +
        cat.nombre + '</button>';
    }).join('') +
    // Chip "Combos" al final, color propio. data-slug = id de la sección para que
    // el IntersectionObserver lo resalte al scrollear hasta los combos.
    (getActiveCombos().length ? '<button class="cat-nav-btn cat-nav-combos" data-slug="combos-ancla" onclick="scrollToCombos()">Combos</button>' : '') +
    '</div></div>';
  /* Los id ya vienen en el markup de cada seccion. Aca se asignaban
     emparejando `.cat-section[i]` con `getActiveCategories()[i]`, y eso
     estaba mal de dos formas: se perdian en cualquier repintado que no
     pasara por aca, y la seccion de Combos TAMBIEN tiene `.cat-section`,
     asi que con una categoria sin productos los id salian corridos y cada
     boton llevaba a otra categoria. */
  if (_catObserver) _catObserver.disconnect();   // si no, se acumulan
  const observer = _catObserver = new IntersectionObserver(entries => {
    if (_scrollingToCat) return;
    entries.forEach(entry => { if (entry.isIntersecting) setActiveNav(entry.target.id.replace('cat-','')); });
  }, { rootMargin:'-20% 0px -70% 0px', threshold:0 });
  document.querySelectorAll('.cat-section').forEach(s => observer.observe(s));
  // Hint de scroll: si el inner ya está al final, sacar el fade
  var inner = $id('cat-nav-inner'), wrap = $id('cat-nav-wrap');
  function updateFade() {
    if (!inner || !wrap) return;
    var atEnd = (inner.scrollLeft + inner.clientWidth) >= (inner.scrollWidth - 4);
    wrap.classList.toggle('at-end', atEnd);
  }
  if (inner) {
    inner.addEventListener('scroll', updateFade);
    setTimeout(updateFade, 100);
  }
  // Pulse inicial para llamar la atención (solo una vez por sesión)
  try {
    if (!sessionStorage.getItem('maleu_cat_pulse_done')) {
      setTimeout(function() {
        document.querySelectorAll('.cat-nav-btn').forEach(function(b) { b.classList.add('cat-nav-pulse'); });
        setTimeout(function() {
          document.querySelectorAll('.cat-nav-btn').forEach(function(b) { b.classList.remove('cat-nav-pulse'); });
        }, 1400);
      }, 1200);
      sessionStorage.setItem('maleu_cat_pulse_done', '1');
    }
  } catch(e) {}
}
/* Scroll suave a un ancla. Usa scrollIntoView (imperativo, no depende del
   hash) + scroll-margin-top en CSS para compensar el header sticky. */
/* Scroll robusto a un elemento respetando el sticky-header (cat-nav + promo-bar
   ≈ 110px). Antes usábamos scrollIntoView({behavior:'smooth'}) que a veces se
   cancelaba en iOS Safari por layout shifts paralelos → el usuario terminaba
   viendo el elemento anterior (típico: combos en vez del form). Ahora:
   - Calculamos Y con getBoundingClientRect (100% determinista).
   - behavior:'smooth' cuando el navegador está calmo; 'auto' si acabamos de
     abrir/cerrar overlays (para no competir con animaciones).
   - Reintento a los 380ms por si un reflow tardío movió el layout. */
/* Alto de la barra del buscador, que desde el 1/10/2026 es su propio bloque
   pegado arriba y empuja al de categorias. Se mide siempre, este pegada o no:
   cuando se scrollea hacia un elemento de abajo, al llegar va a estar. */
function _altoBuscadorPegado() {
  var bz = $id('buscador-zona');
  if (!bz || getComputedStyle(bz).position !== 'sticky') return 0;
  return bz.offsetHeight || 0;
}
/* Una sola fuente para "cuanto tapa la barra del buscador": el CSS la lee de
   --busq-h para pegar el nav debajo, y _stickyOffsetPx la suma. Hay que
   volver a correrla cuando cambia el alto — el renglon de resultados aparece
   y desaparece con cada busqueda. */
function _actualizarAltoBuscador() {
  document.documentElement.style.setProperty('--busq-h', _altoBuscadorPegado() + 'px');
}
function _stickyOffsetPx() {
  var sh = document.querySelector('.sticky-header');
  if (!sh) return 100;
  var r = sh.getBoundingClientRect();
  /* En el celular la franja del 10% va superpuesta debajo de la barra y no
     suma a su alto (ver LA FRANJA DEL 10% SE ESCONDE AL BAJAR). Se cuenta
     siempre que exista, aunque este escondida: un scroll hacia arriba la hace
     aparecer, y sin contarla taparia el titulo de la categoria a la que se va. */
  var promo = $id('promo-bar');
  var extra = (promo && promo.offsetHeight && getComputedStyle(promo).position === 'absolute') ? promo.offsetHeight : 0;
  /* El buscador se pega ARRIBA del nav desde el 1/10/2026, asi que lo que tapa
     son los dos. Sin sumarlo, el titulo de la categoria a la que se va queda
     escondido detras del buscador. */
  return Math.max(60, _altoBuscadorPegado() + r.height + extra + 10);
}
function _smoothScrollToEl(el, opts) {
  if (!el) return false;
  var instant = !!(opts && opts.instant);
  var offset = _stickyOffsetPx();
  var doScroll = function() {
    var rect = el.getBoundingClientRect();
    var y = Math.max(0, rect.top + window.pageYOffset - offset);
    if (!instant) { window.scrollTo({ top: y, behavior: 'smooth' }); return; }
    /* OJO: behavior:'auto' NO es instantáneo. Hereda el `scroll-behavior:smooth`
       que el CSS le pone al <html>, así que lo que parecía un salto era en
       realidad una animación de miles de píxeles. En iPhone esa animación se
       corta sola (basta que el dedo roce la pantalla al soltar el botón) y el
       cliente quedaba tirado a mitad de camino, arriba de los Combos, en vez de
       llegar al formulario. Apagamos el smooth del CSS solo durante el salto. */
    var root = document.documentElement;
    var prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, y);
    root.style.scrollBehavior = prev;
  };
  doScroll();
  // Segundo intento por si un reflow tardío desplazó el layout (típico cuando
  // se acaba de expandir/colapsar una sección arriba del target).
  setTimeout(doScroll, 380);
  return true;
}
function scrollToCombos() {
  // Buscar por id; si no está, por clase (más estable ante re-render).
  const el = $id('combos-ancla') || document.querySelector('.combos-section');
  if (!_smoothScrollToEl(el)) {
    // Último recurso: si la sección no existe aún, re-render y reintentar.
    if (typeof renderCatalog === 'function') { renderCatalog(); updateStockDisplay(); }
    _smoothScrollToEl($id('combos-ancla') || document.querySelector('.combos-section'));
  }
}
function scrollToProductos() { _smoothScrollToEl($id('productos-ancla') || $id('catalogo')); }

let _scrollingToCat = false;
function scrollToCat(slug) {
  // Salir de la busqueda: la seccion a la que vamos puede estar filtrada, y
  // un boton que scrollea a algo oculto no hace nada y no avisa por que.
  if (_busqTexto) limpiarBusqueda();
  const section = $id('cat-' + slug); if (!section) return;
  _scrollingToCat = true;
  setActiveNav(slug);
  _smoothScrollToEl(section);
  setTimeout(() => { _scrollingToCat = false; }, 800);
}
function setActiveNav(slug) {
  const container = $id('cat-nav-inner');
  document.querySelectorAll('.cat-nav-btn').forEach(btn => {
    const isActive = btn.dataset.slug === slug;
    btn.classList.toggle('active', isActive);
    if (isActive && container) {
      const nR = container.getBoundingClientRect(), bR = btn.getBoundingClientRect();
      container.scrollTo({left: container.scrollLeft + (bR.left - nR.left) - (nR.width/2) + (bR.width/2), behavior:'smooth'});
    }
  });
}
function updateCatNavTop() {
  const nav = $id('cat-nav'), promo = $id('promo-bar');
  /* La barra del buscador se pega arriba de todo y el nav debajo: el CSS lee
     el alto de --busq-h. Va primero, porque el scrollMarginTop de abajo
     tambien lo necesita. */
  _actualizarAltoBuscador();
  if (nav) {
    // Header NO es sticky → cat-nav va al top:0 cuando scrolleás
    nav.style.top = '0px';
    /* Hasta el 13/9/2026 aca se le ponia `top` a la franja del 10%. No hacia
       nada (la franja no estaba posicionada) y desde que en el celular va
       `position:absolute` la habria tirado encima de las categorias. */
    const promoH = promo ? promo.offsetHeight : 0;
    document.documentElement.style.setProperty('--promo-h', promoH + 'px');
    const total = _altoBuscadorPegado() + nav.offsetHeight + promoH;
    document.querySelectorAll('.cat-section').forEach(s => { s.style.scrollMarginTop = total + 'px'; });
  }
}

/* ── LA FRANJA DEL 10% SE ESCONDE AL BAJAR (13/9/2026) ──
   En el celular la barra pegada arriba medía 166px —buscador, categorías y la
   franja—, un cuarto de la pantalla de un iPhone con la barra de Safari. La
   franja (35px) se esconde mientras el cliente BAJA y vuelve apenas SUBE, o
   cuando la barra deja de estar pegada. Lo que se dice ahí (el 10% en efectivo)
   se repite en el carrito, que es donde importa.

   No se achica la barra: se ESCONDE una pieza que va superpuesta debajo
   (styles.css, `position:absolute` desde el celular). Achicar algo pegado
   arriba mueve todo lo de abajo 35px mientras el dedo scrollea — en Chrome lo
   compensa el "scroll anchoring", en Safari no existe y la página salta. Por
   eso la barra ocupa siempre lo mismo y la franja solo se desvanece.

   Solo con un movimiento de 8px o más: el temblor del dedo no la hace
   parpadear. En la compu la clase se pone igual, pero el CSS no la usa. */
(function () {
  var ultimoY = window.pageYOffset || 0, pendiente = false, UMBRAL = 8;
  /* El boton flotante de WhatsApp se saco el 22/10/2026 (la compra ya no
     pasa por WhatsApp, y en 390px tapaba el Agregar de las cards). Con el se
     fueron su escondite al bajar y _waTapaUnControl(). */
  function mirar() {
    pendiente = false;

    var sh = document.querySelector('.sticky-header');
    /* La sombra de la barra del buscador, que solo va cuando esta pegada
       (1/10/2026). Se mira aca y no con otra escucha de scroll: ya hay una,
       pasiva y de a un cuadro. */
    var bz = $id('buscador-zona');
    var busqH = _altoBuscadorPegado();
    if (bz) bz.classList.toggle('pegado', busqH > 0 && bz.getBoundingClientRect().top <= 0.5);
    if (!sh) return;
    var y = window.pageYOffset || 0;
    /* El nav se pega DEBAJO del buscador, asi que "pegada" es su top llegando
       a busqH, no a 0. Con el 0 de antes la franja del 10% no se escondia
       nunca. */
    var pegada = y > 0 && sh.getBoundingClientRect().top <= busqH + 0.5;
    if (!pegada) { sh.classList.remove('promo-oculta'); ultimoY = y; return; }
    var d = y - ultimoY;
    if (Math.abs(d) < UMBRAL) return;          // se acumula hasta llegar al umbral
    sh.classList.toggle('promo-oculta', d > 0);
    ultimoY = y;
  }
  window.addEventListener('scroll', function () {
    if (!pendiente) { pendiente = true; requestAnimationFrame(mirar); }
  }, { passive: true });
})();

/* ── STOCK ── */
/* stockMap[id]            = stock físico (lo que hay en el depósito ahora)
   stockProyectadoMap[id]  = físico + Σ cantidad de OCs en estado "Pedido"
                             (lo que está en camino al depósito)            */
async function fetchStock() {
  /* Las piezas se piden YA, en paralelo con el stock (11/9/2026). Iban
     DESPUES: el stock tarda ~4 s, las piezas otros ~4, y la carne aparecia a
     los 10 s de abrir la tienda. Son dos endpoints distintos y ninguno
     necesita al otro. */
  const piezasListas = _refrescarPiezas();
  const llegadasListas = _llegadasDeLaBase();   /* (1021) en paralelo; si falla, queda lo que había */
  try {
    const full = await _deLaBaseOApps('tienda_stock', 'stock_full');
    PRODUCTOS.forEach(p => {
      const abbr = PROD_ABBR[p.id];
      /* Sin `f` no hay dato de stock (solo precio): no se inventa un 0. */
      if (!abbr || !full[abbr] || full[abbr].f === undefined) return;
      /* SOLO el depósito de Tadeo (25/9/2026). `f` y `p` son la suma de LOS DOS
         depósitos, y eso alcanzaba mientras el de Lucas estaba en cero — que es
         como estuvo siempre, porque el ERP no tenía forma de repartir.
         El 25/9 se repartió por primera vez y el agujero se abrió al instante:
         la tienda ofrecía 25 Empanadas de Carne a Cuchillo con 0 en el depósito
         de Tadeo; las 27 estaban en el de Lucas. Los pedidos de la tienda los
         entrega Tadeo, así que lo que está en lo de Lucas no se puede prometer.
         `f` ya viene con lo reservado descontado, así que restarle el depósito
         de Lucas da lo disponible del de Tadeo: (ustariz + moresco - reservado)
         - moresco = ustariz - reservado. `_stockLimpio` lo deja en 0 si da
         negativo, que pasa cuando hay más reservado que físico.
         Sin `pd` (backend viejo) da 0 y queda el comportamiento de antes. */
      var enLucas = (full[abbr].pd && Number(full[abbr].pd.moresco)) || 0;
      stockMap[p.id] = _stockLimpio(full[abbr].f - enLucas);
      stockProyectadoMap[p.id] = _stockLimpio(full[abbr].p - enLucas);
    });
    _aplicarPrecios(full);
    const ll = await llegadasListas;
    if (ll) {
      const lm = {};
      PRODUCTOS.forEach(p => { const a = PROD_ABBR[p.id]; if (a && ll[a] && (ll[a].c === 'B' || ll[a].c === 'C')) lm[p.id] = ll[a]; });
      llegadasMap = lm;
    }
    // Ajustar carrito si excede el tope vigente según el modo actual
    const mode = getStockMode();
    if (mode === 'real' || mode === 'proyectado' || Object.keys(cart).some(_topeSiempre)) {
      var ajustes = [];
      Object.entries(cart).forEach(([id, qty]) => {
        const cap = getStockCap(id);   /* el tope de cada producto: el de la fecha, o el real si es carne */
        if (cap !== null && cap !== undefined && qty > cap) {
          if (cap === 0) delete cart[id];
          else cart[id] = cap;
          ajustes.push({ nombre: (PROD_MAP[id] && PROD_MAP[id].nombre) || 'Un producto', queda: cap });
          renderCardFooter(id);
        }
      });
      /* Se dice QUE producto y CUANTO quedo. Decia "Tu carrito fue ajustado al
         stock disponible", con la duracion por default de 800 ms: el cliente
         veia 7 donde habia puesto 15 y no sabia si se habia equivocado el. Es
         la misma leccion del cartel de recorte del 28/9, aplicada a este
         camino — y aca queda como aviso y no como cartel, porque esto corre
         solo cada 60 s y un cartel que pide una decision saltando sin que el
         cliente toque nada es peor que el problema.
         Importa mas desde que el carrito sobrevive a una recarga: este es el
         camino por el que un carrito restaurado se topea contra el freezer. */
      if (ajustes.length) {
        updateUI();
        toast('⚠️ ' + (ajustes.length === 1
          ? (ajustes[0].queda === 0
              ? ajustes[0].nombre + ' se agotó y salió de tu carrito'
              : 'De ' + ajustes[0].nombre + ' quedan ' + ajustes[0].queda + ': ajustamos tu carrito')
          : 'Ajustamos ' + ajustes.length + ' productos de tu carrito al stock que hay'), 6000);
      }
    }
    updateStockDisplay();
  } catch (e) {
    console.warn('fetchStock:', e);
    /* Sin precios no se puede comprar: el primer intento que falla se repite
       enseguida en vez de esperar el minuto del pulso. */
    if (!_preciosListos) setTimeout(fetchStock, 5000);
  }
  await piezasListas;
}

/* ── LOS PRECIOS VIENEN DE LA PLANILLA (14/10/2026) ──
   Tadeo: «que app.js no tenga precios escritos y los tome del backend, así un
   cambio en Productos llega solo a la tienda. Mientras carga, que no muestre un
   precio viejo». `stock_full` (que ya se pedia cada 60 s) trae `pv` = col I de
   Productos por producto y `_combos` = la hoja «Precios Combos». La misma hoja con la
   que el servidor revalida el pedido: tienda y servidor no pueden discrepar.
   Hasta que llegan, `ars` muestra «$…» y no se puede agregar ni pedir. Las piezas
   del carrito guardado se recalculan: traian el precio de la visita anterior. */
var _preciosListos = false;
function _aplicarPrecios(full) {
  if (!full) return;
  var cambio = false, faltan = 0;
  PRODUCTOS.forEach(function (p) {
    /* La carne no esta en PROD_ABBR: cada corte trae su `abbr`. */
    var abbr = PROD_ABBR[p.id] || p.abbr, pv = abbr && full[abbr] ? Number(full[abbr].pv) : 0;
    /* (620, 9/11/2026) Dado de baja: lo dice la base (`b`), que se toca desde Productos en el ERP. */
    var bj = abbr && full[abbr] ? full[abbr].b : undefined;
    if (typeof bj === 'boolean' && !!p.baja !== (bj || !!p._catBaja)) { p.baja = bj || !!p._catBaja; cambio = true; }
    if (pv > 0) { if (p.precio !== pv) { p.precio = pv; cambio = true; } }
    else if (!(p.precio > 0)) faltan++;
  });
  /* (11/11/2026) La hora de cierre del día, editable desde Ajustes › Config (TIENDA_CIERRE_HOY). */
  if (typeof full._cierreHoy === 'string' && /^(\d{1,2}:\d{2}|\d{1,3})$/.test(full._cierreHoy.trim()) && full._cierreHoy.trim() !== CIERRE_HOY) {
    CIERRE_HOY = full._cierreHoy.trim(); cambio = true;
  }
  var cb = full._combos || {};
  COMBOS.forEach(function (c) {
    var pc = Number(cb[c.id]) || 0;
    if (pc > 0 && c.precio !== pc) { c.precio = pc; cambio = true; }
  });
  Object.keys(piezaCart).forEach(function (pid) {
    var it = piezaCart[pid], corte = it && _corteDe(it.abbr);
    if (corte && corte.precio > 0) {
      var np = piezaPrecio(corte, it.kg);
      if (np !== it.precio) { it.precio = np; cambio = true; }
    }
  });
  var antes = _preciosListos;
  _preciosListos = faltan === 0;
  if (cambio || antes !== _preciosListos) {
    try { renderCatalog(); } catch (e1) {}
    try { updateUI(); } catch (e2) {}
  }
}
/* La puerta: agregar o pedir sin precio es venderle a ciegas. */
function _sinPrecios() {
  if (_preciosListos) return false;
  toast('Cargando los precios… un segundo');
  return true;
}

/* Las piezas van con el mismo pulso que el stock: son el stock de la carne.
   Solo se repinta si la lista cambio de verdad: repintar el catalogo entero
   cada 60 s le mueve el nav al que esta scrolleando y redibuja 39 productos al
   pedo. Un fallo aca no frena el stock, ni al reves. */
async function _refrescarPiezas() {
  try {
    var antes = _piezasFirma();
    var llego = await fetchPiezas();
    var fuera = llego ? _piezasConciliarCarrito() : [];
    var resAvisos = llego ? _reservasConciliarCarrito() : [];
    if ((_piezasFirma() !== antes || resAvisos.length) && typeof renderCatalog === 'function') renderCatalog();
    if (fuera.length || resAvisos.length) {
      updateUI();
      updateFormVisibility();
      var avisos = [];
      if (fuera.length) avisos.push(fuera.length === 1
        ? 'La pieza de ' + kgTexto(fuera[0].kg) + ' de ' + fuera[0].nombre + ' ya se vendió y salió de tu carrito'
        : fuera.length + ' piezas de tu carrito ya se vendieron y salieron del carrito');
      toast('⚠️ ' + avisos.concat(resAvisos).join(' · '), 6000);
    }
  }
  catch (e) { console.warn('fetchPiezas:', e); }
}
/* El stock que manda el ERP, listo para usar (13/9/2026).
   El ERP puede mandar un NEGATIVO: ese domingo Empanadas Jamón y Queso vino en
   -1, y como la tienda solo trataba el 0 como agotado, la card decía
   "Últimas -1 unidades" con el botón "+ Agregar" prendido. Tocarlo decía
   "✓ agregado" sin agregar nada. Para el cliente no hay stock negativo: es 0.
   Y los kilos traen ruido de punto flotante (3.8900000000000006). */
function _stockLimpio(v) {
  var n = Number(v);
  if (!isFinite(n) || n <= 0) return 0;
  return Math.round(n * 1000) / 1000;
}
/* "Últimas 1 unidades" no se dice. */
function _ultimasTexto(n) {
  return n === 1 ? 'Última unidad' : 'Últimas ' + n + ' unidades';
}
/* Devuelve el tope a usar para un producto según el modo de stock actual.
   Si es 'ilimitado', devuelve null (sin tope). */
/* (26/11/2026) LA CARNE ES SOLO STOCK, PARA CUALQUIER FECHA. Tadeo (por el Organizador): «todo lo de Carnes —cortes y
   embutidos— es solo stock: si no hay, la tienda no lo ofrece; nunca una compra contra pedido». Los cortes ya iban por
   pieza (esPorPeso); el chorizo y la morcilla seguían el modo de la fecha y para la semana que viene salían sin tope. La
   base hace lo mismo con la palanca CATEGORIAS_SOLO_STOCK (Tortas, Tartas, Carnes): el alta los saca del freezer. */
/* (1021) Directo a la base: no hay acción de Apps Script para esto. Sin respuesta en 5 s, null (y queda lo de antes). */
function _llegadasDeLaBase() {
  if (typeof AbortController !== 'function') return Promise.resolve(null);
  const ctl = new AbortController(), reloj = setTimeout(() => ctl.abort(), 5000);
  return fetch(SB_URL_TIENDA + '/rest/v1/rpc/tienda_llegadas', { method: 'POST', cache: 'no-store', signal: ctl.signal,
      headers: { apikey: SB_KEY_TIENDA, Authorization: 'Bearer ' + SB_KEY_TIENDA, 'Content-Type': 'application/json' }, body: '{}' })
    .then(r => r.ok ? r.json() : null)
    .then(d => (d && typeof d === 'object' && !Array.isArray(d)) ? d : null)
    .catch(() => null)
    .finally(() => clearTimeout(reloj));
}
function _soloStockSiempre(id) {
  var p = PROD_MAP[id];
  return !!(p && p.cat === 'Carnes' && !esPorPeso(p));
}
/* (3/12/2026, 1021) LOS PROVEEDORES B Y C NO TIENEN «SIN TOPE». Tadeo, 3/12 (por el Organizador): A rota todas las
   semanas y se le pide lo vendido — eso es getStockMode, que no cambia —; B no se pide todas las semanas: «con 0 en los
   depósitos, la tienda dice "sin stock" hasta que haya una búsqueda fijada; desde esa fecha y hora, ofrece lo que llega».
   Modo 'llega': el tope es el freezer + lo que llega antes de que arranque la franja de esa entrega, para CUALQUIER
   fecha. C va igual (conservador: nunca se promete lo que no está). Solo en las zonas que ya tenían tope por fecha
   (Estancias y Pilar sin Red): Clubes y la Red siguen como estaban. */
function _zonaTopePorFecha() {
  return currentZone === 'estancias' || (currentZone === 'pilar' && !_pilarBarrioIsRed() && !isPilarRestricted());
}
function _capLlega(id, iso) {
  var fis = stockMap[id];
  if (fis === undefined) return undefined;
  var f = iso !== undefined ? iso : selectedDeliveryDate, hasta = Infinity;
  if (f && f !== 'any') {
    var d = _isoToUTCMidnightMs(f);
    if (d != null && d < _todayARMidnightMs()) return fis;   /* una fecha que ya pasó: lo que hay */
    var ini = _deliveryStartMs(f);
    if (ini != null) hasta = ini;
  }
  var ll = llegadasMap[id], tot = fis;
  ((ll && ll.l) || []).forEach(function (x) { if (Number(x[0]) <= hasta) tot += Number(x[1]) || 0; });
  return tot;
}
function _stockModoDe(id, iso) {
  if (_soloStockSiempre(id)) return 'real';
  if (llegadasMap[id] && _zonaTopePorFecha()) return 'llega';
  return iso !== undefined ? getStockMode(iso) : getStockMode();
}
/* Lo que tiene tope aunque la fecha sea «sin tope»: la carne y los productos B y C. */
function _topeSiempre(id) { return _soloStockSiempre(id) || _stockModoDe(id) === 'llega'; }
function getStockCap(id) {
  const m = _stockModoDe(id);
  if (m === 'ilimitado') return null;
  if (m === 'llega') return _capLlega(id);
  if (m === 'proyectado') return stockProyectadoMap[id];
  return stockMap[id];
}
function updateStockDisplay() {
  const modoGral = getStockMode();
  const showGral = modoGral !== 'ilimitado' || isStockInfoMode() || (currentZone && ZONAS[currentZone] && ZONAS[currentZone].showStock);
  PRODUCTOS.forEach(p => {
    const mode = _stockModoDe(p.id), showStock = showGral || _topeSiempre(p.id);
    /* querySelectorAll: un producto destacado esta dos veces en la pagina
       (su categoria y "Los mas pedidos") y las dos copias tienen que decir
       lo mismo del stock. */
    const els = document.querySelectorAll('[data-stock="' + p.id + '"]');
    if (!els.length) return;
    const el = { set innerHTML(v) { els.forEach(function(e) { e.innerHTML = v; }); } };
    const fis = stockMap[p.id];
    const proy = stockProyectadoMap[p.id];
    if (!showStock || fis === undefined) { el.innerHTML = ''; renderCardFooter(p.id); return; }
    if (mode === 'real') {
      if (fis === 0) el.innerHTML = '<span class="stock-badge stock-out">Sin stock</span>';
      else if (fis <= 3) el.innerHTML = '<span class="stock-badge stock-low">' + _ultimasTexto(fis) + '</span>';
      else el.innerHTML = '';
    } else if (mode === 'llega') {
      /* (1021) Igual que el proyectado: «Sin stock» o «Últimas N»; lo que llega no se muestra como tal. */
      const cap = _capLlega(p.id);
      if (cap === 0) el.innerHTML = '<span class="stock-badge stock-out">Sin stock</span>';
      else if (cap <= 3) el.innerHTML = '<span class="stock-badge stock-low">' + _ultimasTexto(cap) + '</span>';
      else el.innerHTML = '';
    } else if (mode === 'proyectado') {
      // Mismo tratamiento visual que modo real: el cliente no ve "lo que
      // viene en camino" explícito; solo ve "Sin stock" o "Últimas N" si
      // queda poco. Cuando intente superar el tope verá "Máximo disponible: N".
      if (proy === 0) el.innerHTML = '<span class="stock-badge stock-out">Sin stock</span>';
      else if (proy <= 3) el.innerHTML = '<span class="stock-badge stock-low">' + _ultimasTexto(proy) + '</span>';
      else el.innerHTML = '';
    } else {
      // Modo ilimitado: el cliente puede pedir cualquier cantidad. NO mostrar
      // info de stock físico — solo distrae. El cartel "A pedido" se mantiene
      // únicamente en Pilar/Clubes cuando stock=0 (zonas que siempre son a pedido).
      if (fis === 0 && currentZone !== 'estancias' && !(currentZone === 'pilar' && !_pilarBarrioIsRed())) {
        el.innerHTML = '<span class="stock-badge stock-order">A pedido</span>';
      } else {
        el.innerHTML = '';
      }
    }
    renderCardFooter(p.id);
  });
  // Combos: badge de stock (mismo criterio que productos) + footer.
  updateStockBadgesCombos();
  getActiveCombos().forEach(c => renderComboFooter(c.id));
  /* El tope cambio (llego el stock, o se eligio otra fecha): "Agregar lo
     mismo" puede quedar sin nada que sumar, o volver a tener. Va aca y no en
     cada call site por lo mismo que los carteles: son varios. Lo mismo la
     sugerencia del carrito: lo que ofrece de Maleu depende del tope. */
  _pintarUltimoPie();
  _pintarSugerencia();
}

/* ── GUARDAR LO QUE EL CLIENTE ESCRIBE ──
   Hasta el 11/9/2026 los datos se guardaban SOLO al mandar el pedido, así que
   el que completaba el formulario y no llegaba a mandarlo lo tenía que escribir
   todo de nuevo la próxima vez. Ahora se guarda a medida que se completa cada
   campo, y `enviarPedido` usa esta misma función con el día y el pago — tener
   dos formas de guardar el mismo dato es como se despegan.

   Va en `change` y en `focusout`, NO en cada tecla: con `input`, un teléfono a
   medio escribir pisaría el que ya estaba guardado. */
function _datosClienteDelForm(extra) {
  var v = function (id) { var e = $id(id); return e ? String(e.value || '').trim() : ''; };
  var d = { nombre: v('f-nombre'), telefono: v('f-telefono'), mail: v('f-mail'), zone: currentZone };
  if (currentZone === 'estancias') {
    d.barrioPrivado = v('f-barrio-privado');
    d.barrio = d.barrioPrivado === 'Estancias del Pilar' ? v('f-barrio') : d.barrioPrivado;
    d.lote = v('f-lote');
  } else if (currentZone === 'clubes') {
    d.club = v('f-club'); d.deporte = v('f-deporte'); d.grupo = v('f-grupo');
  } else if (currentZone === 'pilar') {
    // Mismo criterio que enviarPedido: el dropdown, salvo "Otro" que usa el
    // campo libre. Si no eligió nada todavía, no se inventa una dirección.
    var sel = v('f-pilar-barrio');
    d.direccion = sel === '__otro__' ? v('f-direccion') : sel;
    d.lote = v('f-lote-pilar');
  }
  if (extra) for (var k in extra) if (Object.prototype.hasOwnProperty.call(extra, k)) d[k] = extra[k];
  return d;
}
function guardarDatosCliente(extra) {
  /* El saludo cuelga del guardado y no de cada campo: es el mismo lugar por el
     que ya pasa todo cambio de dato del cliente. Colgarlo de los call sites es
     como los botones dejaron de andar el 10/9 — habia cinco y dos se olvidaron
     de llamarlo. */
  setTimeout(_pintarSaludo, 0);
  try {
    if (!currentZone || !ZONAS[currentZone]) return;
    var d = _datosClienteDelForm(extra);
    // Un formulario vacío no se guarda: pisaría lo que ya había con nada. Pasa
    // al cambiar de zona, que limpia los campos antes de que el cliente toque.
    if (!d.nombre && !d.telefono) return;
    localStorage.setItem('maleu_cliente_pg', JSON.stringify(d));
    localStorage.setItem('maleu_cliente_' + currentZone, JSON.stringify(d));
  } catch (e) {}
}

/* ── PRECARGAR DATOS ── */
/* NUNCA pisa un campo que ya tiene algo escrito. Eso es lo que la deja llamar
   más de una vez: en el arranque los campos están vacíos y se comporta igual
   que siempre, y al elegir la zona (donde antes no se llamaba) completa lo que
   falta sin tocar lo que el cliente acaba de tipear. */
function _ponerSiVacio(id, val) {
  if (!val) return false;
  var e = $id(id);
  if (!e || String(e.value || '').trim()) return false;
  e.value = val;
  return true;
}

/* ══ LA TIENDA DICE QUE TE RECONOCE (28/9/2026) ══

   Los datos del cliente vuelven solos desde el 11/9, pero la tienda los
   completaba EN SILENCIO: el que vuelve ve los campos llenos y no sabe si eso
   lo escribio el, si quedo de la vez pasada o si esta bien.

   Tadeo pregunto por cuentas de usuario —"no puede completar sus datos cada
   vez que entra, es un perno"— y lo que buscaba con eso ya estaba a medias:
   los datos estaban, faltaba decirlo. Decidimos no armar cuentas todavia (es
   un backend de autenticacion, y fricción justo antes de comprar), asi que
   esto es la mitad que si vale y sale gratis.

   LEE LOS CAMPOS, NO EL `localStorage`. Asi dice lo que se va a mandar de
   verdad: si el cliente corrige el lote, el saludo lo sigue. Guardar aparte
   una copia de la direccion seria una segunda version del mismo dato. */
/* ═══════════════ EL CARRUSEL DEL HERO (28/9/2026) ═══════════════

   Tadeo: "ya podes meter dos, tres fotos para que la gente ya mire". Hasta
   hoy el hero era texto sobre fondo crema; una tienda abre mostrando lo que
   vende.

   Las tres fotos son del catalogo a proposito: se bajaban igual para las
   cards, asi que la primera pantalla no pesa un byte mas. Cuando haya fotos
   de ambiente sacadas para esto, se cambian los tres `src` del index y ya.

   El giro solo se detiene apenas el cliente toca un punto o desliza: si
   eligio una foto, moversela sola es pelearle. */
var heroI = 0;
var heroTimer = null;
var HERO_MS = 5200;

/* Solo las que van en ESTA zona. `hidden` lo pone _heroSegunZona(). */
function heroFotos() {
  return [].slice.call(document.querySelectorAll('#hero-fotos .hero-foto')).filter(function (f) { return !f.hidden; });
}

/* LA PRIMERA PANTALLA NO MUESTRA LO QUE ESA ZONA NO VENDE (28/9/2026)

   Lo encontro el simulador: un cliente de El Lucero —barrio de vendedor, que
   va a la hoja Red y no lleva carne— entraba y lo primero que veia era una
   foto de carne a la parrilla a toda pantalla. Abajo no hay categoria Carnes
   ni un solo corte.

   Se cuelga de applyZone(), que es por donde pasan TODAS las puertas: la zona
   guardada, el modal y el cambio de barrio. Colgarlo de los call sites es
   como se rompieron los botones el 10/9 y el 10% el 23/9.

   Si quedara una sola foto no seria un carrusel: en ese caso se muestra igual
   la que se saltearia, porque una primera pantalla vacia es peor que una foto
   de algo que no vendemos ahi. Hoy no puede pasar (son tres y solo una es de
   carne), pero el dia que sean dos el codigo no miente. */
function _heroSegunZona() {
  var todas = [].slice.call(document.querySelectorAll('#hero-fotos .hero-foto'));
  if (!todas.length) return;

  var vendeCarne = true;
  try {
    vendeCarne = getActiveProducts().some(function (p) { return esPorPeso(p); });
  } catch (e) { /* si todavia no hay catalogo, no se esconde nada */ }

  var sobran = todas.filter(function (f) { return f.dataset.cat === 'carne' && !vendeCarne; });
  if (sobran.length >= todas.length) sobran = [];

  todas.forEach(function (f) { f.hidden = sobran.indexOf(f) >= 0; });

  /* Si la activa quedo escondida, se pasa a la primera que si va — si no, el
     hero se queda en negro. */
  var visibles = heroFotos();
  if (!visibles.length) return;
  if (!visibles.some(function (f) { return f.classList.contains('is-activa'); })) {
    todas.forEach(function (f) { f.classList.remove('is-activa'); });
    visibles[0].classList.add('is-activa');
  }
  heroI = Math.max(0, visibles.findIndex(function (f) { return f.classList.contains('is-activa'); }));
  _heroPuntos();
}

function heroIr(i, porElCliente) {
  var fotos = heroFotos();
  if (!fotos.length) return;
  heroI = ((i % fotos.length) + fotos.length) % fotos.length;
  fotos.forEach(function (f, n) { f.classList.toggle('is-activa', n === heroI); });
  var puntos = [].slice.call(document.querySelectorAll('#hero-puntos .hero-punto'));
  puntos.forEach(function (b, n) { b.setAttribute('aria-selected', n === heroI ? 'true' : 'false'); });
  if (porElCliente) heroParar();
}

/* Los puntos se redibujan cada vez que cambia CUANTAS fotos hay: al arrancar
   y al cambiar de zona. Con uno solo no se dibuja ninguno — un punto suelto no
   dice nada y ademas invitaria a tocar algo que no hace nada. */
function _heroPuntos() {
  var caja = $id('hero-puntos');
  if (!caja) return;
  var fotos = heroFotos();
  caja.innerHTML = '';
  if (fotos.length < 2) return;
  fotos.forEach(function (f, n) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'hero-punto';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', f.classList.contains('is-activa') ? 'true' : 'false');
    b.setAttribute('aria-label', 'Foto ' + (n + 1) + ' de ' + fotos.length);
    b.addEventListener('click', function () { heroIr(n, true); });
    caja.appendChild(b);
  });
}

function heroParar() {
  if (heroTimer) { clearInterval(heroTimer); heroTimer = null; }
}

function _heroArrancar() {
  var cont = $id('hero-carrusel');
  var fotos = heroFotos();
  if (!cont || fotos.length < 2) return;

  /* Los puntos se dibujan desde el JS y no en el HTML: si manana son dos
     fotos o cuatro, la cantidad sale sola de las fotos que haya. Es lo mismo
     que aprendio la ruleta cuando paso de 5 premios a 6. */
  _heroPuntos();

  /* Deslizar con el dedo. Solo cuenta si el movimiento es mas horizontal que
     vertical: si no, el que scrollea la pagina con el dedo encima de la foto
     cambia de slide sin querer. */
  var x0 = null, y0 = null;
  cont.addEventListener('touchstart', function (e) {
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
  }, { passive: true });
  cont.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    var dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) heroIr(heroI + (dx < 0 ? 1 : -1), true);
    x0 = null; y0 = null;
  }, { passive: true });

  var quieto = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (quieto) return;
  heroTimer = setInterval(function () {
    /* Con la pestania de fondo no se gasta nada, y sobre todo no se acumulan
       vueltas para cuando el cliente vuelva. */
    if (document.hidden) return;
    heroIr(heroI + 1);
  }, HERO_MS);
}

function _pintarSaludo() {
  var box = $id('form-saludo');
  if (!box) return;
  var nombre = (($id('f-nombre') || {}).value || '').trim();
  if (!nombre) { box.hidden = true; box.textContent = ''; return; }

  /* Solo el primer nombre: "Hola, Maria Jose Fernandez" suena a carta del
     banco. */
  var pila = nombre.split(/[ ,]+/)[0];
  var partes = [];
  if (currentZone === 'estancias') {
    var bp = (($id('f-barrio-privado') || {}).value || '').trim();
    var ba = (($id('f-barrio') || {}).value || '').trim();
    if (ba) partes.push(ba); else if (bp) partes.push(bp);
  } else if (currentZone === 'pilar') {
    var pb = (($id('f-pilar-barrio') || {}).value || '').trim();
    if (pb === '__otro__') pb = (($id('f-direccion') || {}).value || '').trim();
    if (pb) partes.push(pb);
  }
  var lote = (($id('f-lote') || {}).value || '').trim();
  if (lote) partes.push('Lote ' + lote);

  box.hidden = false;
  box.textContent = partes.length
    ? 'Hola, ' + pila + '. Te lo llevamos a ' + partes.join(', ') + '.'
    : 'Hola, ' + pila + '.';
}

function loadClientData() {
  try {
    // Datos específicos de la zona actual (prioridad) o legacy global
    var saved = JSON.parse(localStorage.getItem('maleu_cliente_' + currentZone) || 'null');
    var global = JSON.parse(localStorage.getItem('maleu_cliente_pg') || 'null');
    if (!saved && global && global.zone === currentZone) saved = global;
    if (!saved) {
      // Al menos cargar nombre y teléfono del global si existe
      if (global) {
        _ponerSiVacio('f-nombre', global.nombre);
        _ponerSiVacio('f-telefono', global.telefono);
        _ponerSiVacio('f-mail', global.mail);
        if (!$id('f-tel-num').value) _telPoner(global.telefono);
      }
      return;
    }
    _ponerSiVacio('f-nombre', saved.nombre);
    _ponerSiVacio('f-telefono', saved.telefono);
    /* El mail vuelve igual que el nombre (22/10/2026). Si la copia de esta zona
       es de antes del mail, se toma el de la global. */
    _ponerSiVacio('f-mail', saved.mail || (global && global.mail));
    if (!$id('f-tel-num').value) _telPoner(saved.telefono);
    setTimeout(_pintarSaludo, 0);   // despues de que se completen los de abajo
    if (currentZone === 'estancias') {
      if (_ponerSiVacio('f-barrio-privado', saved.barrioPrivado)) filtrarSubBarrios(true);
      _ponerSiVacio('f-barrio', saved.barrio);
      _ponerSiVacio('f-lote', saved.lote);
    }
    if (currentZone === 'pilar') {
      if (saved.direccion && !$id('f-pilar-barrio').value) {
        var sel = $id('f-pilar-barrio');
        // Buscar si el barrio guardado está en el dropdown
        var found = false;
        if (sel) {
          for (var i = 0; i < sel.options.length; i++) {
            if (sel.options[i].value === saved.direccion) { sel.value = saved.direccion; found = true; break; }
          }
        }
        if (!found && sel) {
          sel.value = '__otro__';
          $id('f-direccion').value = saved.direccion;
        }
        onPilarBarrioChange();
      }
      _ponerSiVacio('f-lote-pilar', saved.lote);
    }
    if (currentZone === 'clubes') {
      _ponerSiVacio('f-club', saved.club);
      _ponerSiVacio('f-deporte', saved.deporte);
      _ponerSiVacio('f-grupo', saved.grupo);
    }
    // Día y método de pago NO se precargan — el cliente los elige cada vez
  } catch(e) {}
}
/* ── LO QUE PEDISTE LA ÚLTIMA VEZ (13/9/2026) ──
   Existia desde antes del 25/8/2026 como "Tu último pedido": una lista de
   nombres con UN boton, "Agregar todo de nuevo", metida arriba del catalogo y
   solo si la zona coincidia exacto.

   Medido el 13/9/2026 sobre los 994 pedidos de Home y Pilar, comparando cada
   pedido con el anterior del mismo cliente (sin la carne, que va por pieza):
   solo el 13,5% repite los mismos productos, pero el 65% repite al menos uno.
   Y de los 67 pedidos de la tienda desde el 31/8, 38 son de gente que ya habia
   comprado. O sea: "agregar todo" le sirve a pocos; tener a mano lo que ya
   pidio, cada cosa con su boton, le sirve a la mayoria de los que vuelven.

   Por eso son las cards de siempre (productCardHTML), igual que "Los mas
   pedidos": el stock, el tope, "Pedir para el vie 18" y el +/- salen de las
   mismas funciones que en el catalogo, y renderCardFooter ya pinta un producto
   que esta mas de una vez en la pagina. "Agregar lo mismo" queda para el que
   repite todo, y solo con dos productos o mas.

   Vive en el navegador y no en el ERP, a proposito: un endpoint que devuelva
   los pedidos de un telefono seria una puerta a los pedidos de cualquiera. La
   contracara es que en otro celular no aparece. */
var ULTIMO_KEY = 'maleu_ultimo_pedido_v2';
var ULTIMO_A_LA_VISTA = 4;

function _ultimoGuardado() {
  try {
    var v2 = JSON.parse(localStorage.getItem(ULTIMO_KEY) || 'null');
    if (v2 && Array.isArray(v2.items)) return v2;
    /* El formato de antes del 13/9/2026: una lista de {id, qty}, sin fecha ni
       carne. Los que ya pidieron lo tienen guardado asi, y tiene que servirles
       desde la primera visita. */
    var viejo = JSON.parse(localStorage.getItem('maleu_ultimo_pedido_pg') || 'null');
    if (Array.isArray(viejo) && viejo.length) return { t: 0, items: viejo, carne: [] };
  } catch (e) {}
  return null;
}

/* Se llama al validar el formulario, igual que guardarDatosCliente: lo que el
   cliente quiso pedir, aunque el ERP tarde en confirmarlo. Un pedido de solo
   combos NO pisa el anterior: los combos no se muestran aca (tienen su propio
   armado de gustos) y quedaria la seccion vacia. */
function guardarUltimoPedido() {
  try {
    var items = Object.keys(cart).map(function (id) {
      return { id: isNaN(id) ? id : +id, qty: Number(cart[id]) || 0 };
    }).filter(function (x) { return x.qty > 0; });
    var carne = [];
    Object.keys(piezaCart || {}).forEach(function (pid) {
      var pz = piezaCart[pid];
      var p = pz && PRODUCTOS.find(function (x) { return x.abbr === pz.abbr; });
      if (p && carne.indexOf(p.id) === -1) carne.push(p.id);
    });
    if (!items.length && !carne.length) return;
    localStorage.setItem(ULTIMO_KEY, JSON.stringify({ t: Date.now(), zona: currentZone, items: items, carne: carne }));
  } catch (e) {}
}

/* Lo guardado que se puede mostrar HOY: solo lo que la zona vende
   (getActiveProducts, la misma lista que el catalogo), de mayor a menor
   cantidad. Ya no se exige que la zona sea la misma: un producto que la zona
   no vende directamente no aparece. */
function _ultimoItems() {
  var g = _ultimoGuardado(); if (!g) return null;
  var activos = {};
  getActiveProducts().forEach(function (p) { activos[p.id] = p; });
  var items = g.items.map(function (x, i) { return { p: activos[x.id], qty: Number(x.qty) || 0, i: i }; })
    .filter(function (x) { return x.p && !esPorPeso(x.p) && x.qty > 0; })
    .sort(function (a, b) { return (b.qty - a.qty) || (a.i - b.i); });
  /* LA CARNE SALE DE `PRODUCTOS`, NO DE `activos`. Resolverla contra
     `getActiveProducts()` le sacaba los cortes que hoy no estan a la vista —un
     corte sin piezas no se dibuja si hay piezas de otro— y entonces el cliente
     que llevo Vacio y Entraña leia "Tambien llevaste carne: Vacio". Lo que
     llevo la vez pasada es su historia y no cambia con el freezer de hoy.
     Lo que SI se respeta es la zona: en un barrio con vendedor la carne no se
     vende (la hoja `Red` no tiene columnas de kilos), asi que nombrarla seria
     ofrecer algo que ahi no existe. */
  var carne = (g.carne || []).map(function (id) { return PROD_MAP[id]; })
    .filter(function (p) {
      return p && esPorPeso(p) && _zonaPermite(p.zonas) && !_productoBloqueadoPorBarrio(p);
    });
  return { t: g.t || 0, items: items, carne: carne };
}

function _ultimoFecha(t) {
  var d = new Date(t - 3 * 3600 * 1000);   // hora argentina
  return d.getUTCDate() + '/' + (d.getUTCMonth() + 1);
}

function renderUltimoPedido() {
  var sec = $id('ultimo-section'), cont = $id('ultimo-productos');
  if (!sec || !cont) return;
  var u = _ultimoItems();
  if (!u || (!u.items.length && !u.carne.length)) {
    sec.hidden = true; cont.innerHTML = ''; $id('ultimo-pie').innerHTML = '';
    return;
  }
  var vista = u.items.slice(0, ULTIMO_A_LA_VISTA);
  cont.innerHTML = vista.map(function (x) { return productCardHTML(x.p); }).join('');
  cont.hidden = !vista.length;
  $id('ultimo-sub').textContent = u.t
    ? 'Tu pedido del ' + _ultimoFecha(u.t) + ' · tocá lo que quieras repetir'
    : 'Tocá lo que quieras repetir';
  sec.hidden = false;
  // Los footers se pintan aparte, igual que en "Los mas pedidos".
  vista.forEach(function (x) { renderCardFooter(x.p.id); });
  _pintarUltimoPie(u);
}

/* Cuanto de cada producto se puede sumar hoy: lo que pidio, topeado por el
   stock de la fecha elegida. Es la misma cuenta que modifyCart (getStockCap es
   el total permitido, no lo que falta). */
function _ultimoQuiero(x) {
  var cap = getStockCap(x.p.id);
  return (cap === null || cap === undefined) ? x.qty : Math.max(0, Math.min(x.qty, cap));
}

function _pintarUltimoPie(u) {
  var pie = $id('ultimo-pie'), sec = $id('ultimo-section');
  if (!pie || !sec || sec.hidden) return;
  u = u || _ultimoItems();
  if (!u) { pie.innerHTML = ''; return; }
  var html = '';
  if (u.items.length >= 2) {
    /* El boton dice lo que VA a quedar en el carrito: sin lo que no hay para
       esta fecha y topeado por el stock. Contar los seis del pedido guardado
       con uno agotado adentro prometeria algo que el toque no hace. */
    var falta = 0, sinStock = 0, valor = 0, disp = 0;
    u.items.forEach(function (x) {
      var q = _ultimoQuiero(x);
      if (q <= 0) { sinStock++; return; }
      disp++;
      if ((cart[x.p.id] || 0) < q) falta++;
      valor += x.p.precio * q;
    });
    if (falta) {
      html += '<button type="button" class="ultimo-todo" onclick="agregarLoMismo()">' +
        'Agregar lo mismo · ' + disp + (disp === 1 ? ' producto' : ' productos') + ' · ' + ars(valor) + '</button>';
    } else if (sinStock === u.items.length) {
      /* Nada de ese pedido hay para la fecha elegida (un domingo con el
         freezer vacio). Un boton gris ahi es un callejon sin salida — lo mismo
         que se arreglo en las cards con "Pedir para el vie 18" —, asi que si
         hay una fecha en la que hay de todo, se ofrece esa. */
      var fl = _fechaParaLoMismo(u.items);
      html += fl
        ? '<button type="button" class="ultimo-todo" onclick="agregarLoMismoOtraFecha()">' +
            'Agregar lo mismo para ' + _fechaCorta(fl) + ' · ' + u.items.length + ' productos</button>'
        : '<button type="button" class="ultimo-todo" disabled>Para esta fecha no hay stock de ese pedido</button>';
    } else {
      html += '<button type="button" class="ultimo-todo" disabled>✓ Ya está en tu carrito</button>';
    }
  }
  /* Los que no entran en las cuatro cards se nombran: "Agregar lo mismo" los
     suma igual, y sumar algo que no se ve seria una sorpresa en el carrito. */
  var ocultos = u.items.slice(ULTIMO_A_LA_VISTA);
  if (ocultos.length) {
    html += '<p class="ultimo-mas">Y también: ' + ocultos.map(function (x) {
      return x.p.nombre + ' ×' + x.qty;
    }).join(' · ') + '</p>';
  }
  /* La carne no se repite: cada pieza es unica y la de la vez pasada ya no
     existe. Se dice que la llevo y se lleva a elegir la de hoy. */
  if (u.carne.length) {
    var nombres = u.carne.map(function (p) { return p.nombre; });
    var lista = nombres.length > 1 ? nombres.slice(0, -1).join(', ') + ' y ' + nombres[nombres.length - 1] : nombres[0];
    html += '<p class="ultimo-carne">También llevaste carne: ' + lista + '.</p>';
    /* El boton, SOLO si la categoria Carnes esta a la vista. Sin eso lleva a una
       seccion que no existe y no pasa nada — "un boton que no hace nada es peor
       que no tener boton: el cliente concluye que la tienda esta rota", que es
       lo que dice el comentario de `getCategoriasVisibles` y por lo que esa
       funcion existe. Decirle QUE llevo es cierto igual; ofrecerle ir solo
       tiene sentido si hay adonde. */
    /* (26/11/2026) Un CORTE a la vista, no la categoría: desde el 8/11 en Carnes también están el chorizo y la morcilla
       (por paquete, con «Sin stock» si no hay), así que la categoría existe aunque no se pueda elegir ninguna pieza, y
       el botón llevaba a «elegir las piezas de hoy» donde no había ninguna. */
    var hayCarneHoy = getActiveProducts().some(function (p) { return esPorPeso(p); });
    if (hayCarneHoy) {
      html += '<button type="button" class="ultimo-carne-btn" onclick="scrollToCat(\'' + slugify('Carnes') + '\')">' +
        'Elegir las piezas de hoy</button>';
    }
  }
  pie.innerHTML = html;
}

/* Pasa la entrega a la primera fecha en la que hay de todo y suma lo mismo. Por
   la MISMA pregunta que "Pedir para el vie 18": nunca se mueve la fecha sin un
   toque que lo diga. */
function agregarLoMismoOtraFecha(yaPregunto) {
  var u = _ultimoItems();
  var f = u && _fechaParaLoMismo(u.items);
  if (!f) { toast('⚠️ No hay stock para la fecha que elegiste', 3000); return; }
  if (!yaPregunto) {
    _preguntarOtraFecha({ nombre: 'Lo que pediste la última vez', img: u.items[0].p.img, f: f, id: 'repetir',
                          seguir: function () { agregarLoMismoOtraFecha(true); } });
    return;
  }
  var antes = selectedDeliveryDate;
  setDeliveryDate(f.iso, f.dayName, { sinScroll: true });
  var partes = f.iso.split('-');
  var cuando = f.isTomorrow ? 'ahora es mañana'
    : 'pasó al ' + f.dayName.toLowerCase() + ' ' + (+partes[2]) + '/' + (+partes[1]);
  if (typeof gtag === 'function') {
    gtag('event', 'fecha_por_stock', { id: 'repetir', item_name: 'Lo que pediste la última vez', desde: antes, hasta: f.iso, zone: currentZone });
  }
  agregarLoMismo(' · tu entrega ' + cuando);
}

function agregarLoMismo(sufijo) {
  sufijo = typeof sufijo === 'string' ? sufijo : '';
  /* En la practica no se da —el que tiene un pedido guardado tiene zona—,
     pero es una puerta al carrito y las puertas se cierran todas. */
  if (_pedirZonaAntes(function () { agregarLoMismo(sufijo); }, 'repetir')) return;
  var u = _ultimoItems(); if (!u || !u.items.length) return;
  var sumados = 0, sinStock = 0, recortados = 0, valor = 0;
  u.items.forEach(function (x) {
    var q = _ultimoQuiero(x);
    if (q <= 0) { sinStock++; return; }
    if (q < x.qty) recortados++;
    var actual = cart[x.p.id] || 0;
    /* Hasta lo que pidio, no ENCIMA de lo que ya hay: si ya sumo una
       margarita tocando su card, "lo mismo" son dos y no tres. Asi el boton
       se puede tocar dos veces sin duplicar el pedido. */
    if (actual >= q) return;
    cart[x.p.id] = q;
    sumados++;
    valor += x.p.precio * (q - actual);
    renderCardFooter(x.p.id);
    _track('add_to_cart', { id: x.p.id, item_name: x.p.nombre, price: x.p.precio * (q - actual), zone: currentZone });
  });
  if (sumados) {
    updateUI();
    updateFormVisibility();
    updateShippingBar();
    _track('repetir_pedido', { items: sumados, value: valor, zone: currentZone });
    var badge = $id('cart-badge');
    if (badge) { badge.classList.remove('bounce'); void badge.offsetWidth; badge.classList.add('bounce'); }
  }
  var msg;
  if (sumados) {
    msg = '✓ Sumamos ' + sumados + (sumados === 1 ? ' producto' : ' productos') + ' de tu último pedido';
    if (sinStock) msg += ' · ' + sinStock + ' no hay para esta fecha';
    else if (recortados) msg += ' · algunos, hasta el stock que hay';
    msg += sufijo;
  } else if (sinStock === u.items.length) {
    msg = '⚠️ Para esta fecha no hay stock de ese pedido';
  } else {
    msg = '✓ Ya está todo en tu carrito';
  }
  toast(msg, 4500);
}

/* ── INIT ── */
renderCatalog();   // repinta tambien el nav y los tiles
_catTiendaPedir();   /* (703) el catálogo de la base; si cambió, repinta */
/* EL QUE RECARGA ESTANDO EN /checkout vuelve por 404.html, que lo manda a
   `/?ir=checkout`. Se retoma ahi mismo en vez de dejarlo en el catalogo
   preguntandose que paso con su pedido — el carrito y sus datos siguen
   guardados, asi que no perdio nada.

   Va en un setTimeout porque el checkout necesita la zona ya aplicada, y eso
   pasa unas lineas mas abajo en este mismo bloque de arranque. */
try {
  if (/[?&]ir=checkout/.test(location.search) && cartCount() > 0) {
    setTimeout(function () { abrirCheckout(); }, 0);
  }
} catch (e) {}
/* EL SEGUIMIENTO (19/10/2026): /?seguimiento=<codigo> abre el pedido (al
   refrescar, o desde el link de un mail); &baja=1 es el "no quiero mas
   avisos" del mail. Sin eso, la franja si hay un pedido en marcha. */
try {
  var _mSeg = location.search.match(/[?&]seguimiento=([^&]+)/);
  var _tSeg = _mSeg ? decodeURIComponent(_mSeg[1]) : '';
  if (_segEsCodigo(_tSeg)) {
    setTimeout(function () {
      segAbrir(_tSeg);
      if (/[?&]baja=1/.test(location.search)) {
        try { history.replaceState({ seg: 1 }, '', _segUrl(_tSeg)); } catch (e2) {}
        _segBaja(_tSeg);
      }
    }, 0);
  } else segFranja();
} catch (e) {}
updateCatNavTop();
window.addEventListener('resize', updateCatNavTop);

// Zona guardada
let savedZone = localStorage.getItem('maleu_zone');
if (savedZone === 'capital') { savedZone = 'pilar'; localStorage.setItem('maleu_zone', 'pilar'); }
/* Migración 10/08/2026: Los Alcanfores y Estancias del Río salieron de la zona
   Estancias y pasaron a "Otra zona de Pilar". Los clientes recurrentes tienen
   maleu_zone='estancias' cacheado en el navegador; sin esto entrarían a una
   zona donde su barrio ya no está en el dropdown y quedarían trabados. Los
   movemos solos a Pilar con la zona y el barrio ya elegidos. La fecha guardada
   se descarta sola: _loadSavedDate() ignora las fechas de otra zona. */
if (savedZone === 'estancias') {
  try {
    var _cliMig = JSON.parse(localStorage.getItem('maleu_cliente_estancias') || 'null')
               || JSON.parse(localStorage.getItem('maleu_cliente_pg') || 'null');
    var _bpMig = _cliMig && _cliMig.barrioPrivado;
    if (_bpMig && BARRIOS_EX_HOME.indexOf(_bpMig) !== -1) {
      savedZone = 'pilar';
      localStorage.setItem('maleu_zone', 'pilar');
      localStorage.setItem('maleu_pilar_zona', JSON.stringify({ val: '__otro__', nombre: 'Otra zona de Pilar', ts: Date.now() }));
      localStorage.setItem('maleu_pilar_barrio', JSON.stringify({ val: _bpMig, nombre: _bpMig, ts: Date.now() }));
    }
  } catch(e) {}
}
/* Migración 14/9/2026, la de arriba al revés para Estancias del Río: volvió a
   la zona Estancias. El que lo tenía elegido en Pilar entraría a una zona donde
   su barrio ya no está en la lista. Se lo pasa a Estancias con el barrio y el
   lote que ya había escrito, así no tiene que cargar nada de nuevo. */
if (savedZone === 'pilar') {
  try {
    var _pbRio = JSON.parse(localStorage.getItem('maleu_pilar_barrio') || 'null');
    if (_pbRio && _pbRio.val === 'Estancias del Río') {
      var _cliPil = JSON.parse(localStorage.getItem('maleu_cliente_pilar') || 'null') || {};
      var _cliEst = JSON.parse(localStorage.getItem('maleu_cliente_estancias') || 'null') || {};
      _cliEst.nombre = _cliEst.nombre || _cliPil.nombre || '';
      _cliEst.telefono = _cliEst.telefono || _cliPil.telefono || '';
      _cliEst.barrioPrivado = 'Estancias del Río';
      _cliEst.barrio = 'Estancias del Río';
      _cliEst.lote = _cliPil.lote || _cliEst.lote || '';
      _cliEst.zone = 'estancias';
      localStorage.setItem('maleu_cliente_estancias', JSON.stringify(_cliEst));
      localStorage.removeItem('maleu_pilar_barrio');
      localStorage.removeItem('maleu_pilar_zona');
      localStorage.setItem('maleu_zone', 'estancias');
      savedZone = 'estancias';
    }
  } catch(e) {}
}
if (savedZone && ZONAS[savedZone]) {
  // Cliente recurrente: tiene zona. NO mostrar paso 1 (zona).
  currentZone = savedZone;
  applyZone();
  if (savedZone === 'clubes') {
    // Clubes: nunca se pregunta fecha (Vie en cancha). Setear default.
    if (!_loadSavedDate()) _setClubesDefaultDate();
    _setOverlay(false);
  } else if (savedZone === 'pilar') {
    // Pilar: cargar zona + barrio guardados si existen. Si falta alguno,
    // arrancar por el paso más cercano.
    var tieneZona = _loadSavedPilarZona();
    /* El desplegable del formulario se arma con la zona: applyZone() lo dibujo
       cuando la zona todavia no estaba cargada ("Elegí tu zona primero"), asi
       que el barrio guardado no tenia opcion donde caer y el que volvia
       encontraba el formulario sin su barrio (visto el 14/9/2026). */
    if (tieneZona) renderPilarBarrios();
    var tieneBarrio = _loadSavedPilarBarrio();
    if (!tieneZona) {
      welcomeShowBarrioStep();       // Paso 2: elegir zona
      _setOverlay(true);
    } else if (!tieneBarrio) {
      welcomeShowSubBarrioStep();    // Paso 3: elegir sub-barrio (zona ya elegida)
      _setOverlay(true);
    } else {
      _loadSavedDate();              // Zona + barrio OK → adentro
      _setOverlay(false);
    }
  } else {
    // Con fecha vigente se respeta; sin ella, entra sin fecha y la elige en
    // el formulario. En ningun caso se le abre el modal (23/9/2026).
    _loadSavedDate();
    _setOverlay(false);
  }
} else {
  /* Cliente nuevo: no se le pregunta NADA. Entra al catalogo con la zona
     provisoria y el cartel "¿A donde te lo llevamos?" arriba; la zona se le
     pregunta en el primer "+ Agregar" (_pedirZonaAntes). */
  currentZone = ZONA_PROVISORIA;
  zonaProvisoria = true;
  applyZone();
  _setOverlay(false);
}

loadClientData();
/* El carrito de la visita anterior, DESPUES de todo el bloque de zona: la
   restauracion pregunta si cada cosa se sigue vendiendo en esta zona, y en
   Pilar eso depende de la zona y el barrio que se acaban de cargar. */
_cartRestaurar();
_heroArrancar();
$id('cart-badge').style.display = 'none';
fetchStock();
fetchVendedores();
_retryPendingOrders();
initCumpleBlock();
// Listener delegado: cualquier cambio en el form recalcula el CTA del botón WA
// y guarda los datos, para que el que completa y se va no los pierda.
(function(){
  var formSec = $id('form-section');
  if (!formSec) return;
  ['input','change'].forEach(function(ev){
    formSec.addEventListener(ev, updateWhatsappCta);
  });
  /* `change` y `focusout`, no `input`: guardar en cada tecla dejaría un
     teléfono a medio escribir encima del que ya estaba. `focusout` porque
     burbujea (blur no), y cubre al que escribe y toca otra cosa sin que el
     campo dispare `change`. */
  ['change','focusout'].forEach(function(ev){
    formSec.addEventListener(ev, function(){ guardarDatosCliente(); });
  });
})();
let _stockTimer = setInterval(fetchStock, 60000);
document.addEventListener('visibilitychange', () => {
  if(document.hidden){clearInterval(_stockTimer);_stockTimer=null;}
  else{fetchStock();_stockTimer=setInterval(fetchStock,60000);}
});

// Float cart visibility
const _formObs = new IntersectionObserver(([entry]) => { _formVisible = entry.isIntersecting; updateUI(); }, {threshold:0.3});
_formObs.observe(document.querySelector('.form-section'));

/* ══════════════════════════════════════════════════
   CUMPLEAÑOS DEL CLIENTE
   Bloque en el form (arriba del botón WhatsApp). Se guarda en
   localStorage al completar y viaja en el payload del pedido
   (postData.cumple) → el backend lo escribe en "Clientes Meta"
   atado al teléfono normalizado (filtro 🎂 Cumple del Panel).
   Formato guardado: "DD/MM/AAAA". (CUMPLE_MESES se define arriba con las constantes.)
   ══════════════════════════════════════════════════ */
function getCumpleValue() {
  try { return localStorage.getItem('maleu_cumple') || ''; } catch(e) { return ''; }
}

function initCumpleBlock() {
  var selDia = $id('f-cumple-dia'), selMes = $id('f-cumple-mes'), selAnio = $id('f-cumple-anio');
  if (!selDia || !selMes || !selAnio) return;

  // Poblar días 1–31
  for (var d = 1; d <= 31; d++) {
    var o = document.createElement('option'); o.value = String(d); o.textContent = String(d); selDia.appendChild(o);
  }
  // Poblar meses
  for (var m = 0; m < 12; m++) {
    var om = document.createElement('option'); om.value = String(m + 1); om.textContent = CUMPLE_MESES[m]; selMes.appendChild(om);
  }
  // Poblar años 2012 → 1956 (más jóvenes primero)
  for (var y = 2012; y >= 1956; y--) {
    var oy = document.createElement('option'); oy.value = String(y); oy.textContent = String(y); selAnio.appendChild(oy);
  }

  [selDia, selMes, selAnio].forEach(function(s) { s.addEventListener('change', cumpleOnChange); });

  // Si ya lo completó en una visita anterior → no volver a mostrar NADA (ni el "¡Listo!").
  // El estado "¡Listo!" solo se ve en el momento en que lo carga (cumpleOnChange).
  var saved = getCumpleValue();
  if (saved) {
    var block = $id('cumple-block');
    if (block) block.style.display = 'none';
  } else {
    _cumpleShowAsk();
  }
}

function cumpleOnChange() {
  var dia = $id('f-cumple-dia').value, mes = $id('f-cumple-mes').value, anio = $id('f-cumple-anio').value;
  if (!dia || !mes || !anio) return; // todavía incompleto
  var dd = ('0' + dia).slice(-2), mm = ('0' + mes).slice(-2);
  var valor = dd + '/' + mm + '/' + anio;
  try { localStorage.setItem('maleu_cumple', valor); } catch(e) {}
  // Si ya conocemos el teléfono del cliente (recurrente), lo guardamos al toque.
  _cumpleSaveBackend(valor);
  _cumpleShowDone(valor);
  try { toast('🎂 ¡Gracias! Guardamos tu cumple'); } catch(e) {}
}

function _cumpleShowDone(valor) {
  var ask = $id('cumple-ask'), done = $id('cumple-done'), fechaEl = $id('cumple-done-fecha');
  if (fechaEl) {
    var p = valor.split('/');
    fechaEl.textContent = (p.length === 3) ? (parseInt(p[0],10) + ' de ' + (CUMPLE_MESES[parseInt(p[1],10)-1] || '')) : valor;
  }
  if (ask) ask.style.display = 'none';
  if (done) done.style.display = '';
}

function _cumpleShowAsk() {
  var ask = $id('cumple-ask'), done = $id('cumple-done');
  if (ask) ask.style.display = '';
  if (done) done.style.display = 'none';
}

// Permite corregir un cumple ya cargado.
function cumpleEditar() { _cumpleShowAsk(); }

// Guarda el cumple en el backend si ya tenemos un teléfono (cliente recurrente o
// número ya tipeado en el form). Fire-and-forget, no bloquea nada. El pedido igual
// lleva postData.cumple como vía principal.
function _cumpleSaveBackend(valor) {
  var tel = '';
  var telEl = $id('f-telefono');
  if (telEl && telEl.value) tel = telEl.value;
  if (!tel) {
    try {
      var saved = JSON.parse(localStorage.getItem('maleu_cliente_pg') || 'null');
      if (saved && saved.telefono) tel = saved.telefono;
    } catch(e) {}
  }
  if (!tel || tel.replace(/\D/g, '').length < 8) return; // sin teléfono → se guarda al hacer el pedido
  var porApps = function (motivo) {
    try { _tiendaNoAnotar('guardarCumpleCliente', motivo || '?', ''); } catch (eA) {}
    try {
      fetch(APPS_SCRIPT_URL, {
        method: 'POST', mode: 'cors', keepalive: true,
        headers: { 'Content-Type': 'text/plain' }, // evita preflight CORS (igual que el pedido)
        body: JSON.stringify({ action: 'guardarCumpleCliente', tel: tel, cumple: valor })
      }).catch(function(){});
    } catch(e) {}
  };
  /* (313, corte parte 4 — 2/11/2026) Primero la base (`tienda_cumple`, con CUMPLE_DIRECTO): la ficha queda con el cumple
     al toque y la planilla la escribe el aplicador. Con `directo:false` (palanca apagada, formato raro, tope de 30 en
     10 min), un error o 8 s sin respuesta: Apps Script con el mismo pedido, como siempre. Solo desde maleu.com.ar
     (`_altaBaseVa`, el mismo guardia que el alta): una tienda servida en otro lado no escribe en la base. */
  if (typeof AbortController !== 'function' || typeof _altaBaseVa !== 'function' || !_altaBaseVa()) { porApps('fuera de maleu.com.ar'); return; }
  var ctl = new AbortController(), reloj = setTimeout(function () { ctl.abort(); }, 8000);
  fetch(SB_URL_TIENDA + '/rest/v1/rpc/tienda_cumple', { method: 'POST', keepalive: true, cache: 'no-store', signal: ctl.signal,
      headers: { apikey: SB_KEY_TIENDA, Authorization: 'Bearer ' + SB_KEY_TIENDA, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p: { tel: tel, cumple: valor } }) })
    .then(function (r) { return r.ok ? r.json() : { _http: r.status }; })
    .then(function (d) { if (!(d && d.ok === true && d.directo !== false)) porApps(d && d._http ? 'http-' + d._http : 'base:' + ((d && (d.motivo || d.err)) || 'directo-false')); })
    .catch(function (e) { porApps((e && e.name === 'AbortError') ? 'tiempo-8s' : 'red'); })
    .finally(function () { clearTimeout(reloj); });
}

/* ══════════════════════════════════════════════════
   FEATURES FRIZATA-INSPIRED
   ══════════════════════════════════════════════════ */

/* ── BARRA ENVÍO GRATIS ── */
const FREE_SHIPPING_MIN = 25000; // envío gratis desde $25.000 (solo aplica para zona pilar)
/* Cutoff de pedidos para vendedores Red: jueves 12:00 AR, entrega el viernes.
   Devuelve el chip para incluir en el ticker o '' si no aplica.

   Hasta el 13/9/2026 el sabado y el domingo decia "Tiempo agotado esta
   semana": el mismo error que tenia _cutoffNote hasta ese dia. Un domingo el
   viernes que viene esta abierto hasta el jueves, y el cliente leia que habia
   llegado tarde. Ahora dice las fechas, con la misma cuenta que _cutoffNote. */
function _pilarRedCutoffChip() {
  if (currentZone !== 'pilar' || !_pilarBarrioIsRed()) return '';
  return _cutoffChipTexto();
}
function _cutoffChipTexto() {
  var nowAR = new Date(Date.now() - 3 * 3600 * 1000);
  var dow = nowAR.getUTCDay();      // 0=Dom .. 6=Sáb
  var hour = nowAR.getUTCHours();
  var hoyMs = Date.UTC(nowAR.getUTCFullYear(), nowAR.getUTCMonth(), nowAR.getUTCDate());
  var dm = function (ms) { var d = new Date(ms); return d.getUTCDate() + '/' + (d.getUTCMonth() + 1); };
  var proxVieMs = hoyMs + ((5 - dow + 7) % 7) * 86400000;   // si hoy es viernes, hoy
  var sigVieMs = proxVieMs + 7 * 86400000;
  if (dow === 4 && hour < 12) return 'Último día: pedí hasta hoy a las 12 hs · Entrega mañana viernes ' + dm(proxVieMs);
  if (dow === 5) return 'Hoy estamos entregando · El próximo viernes es el ' + dm(sigVieMs) + ', pedí hasta el jueves ' + dm(sigVieMs - 86400000) + ' a las 12 hs';
  if (dow === 4) return 'Los pedidos para mañana ya cerraron · Pedí ahora para el viernes ' + dm(sigVieMs);
  return 'Pedí hasta el jueves ' + dm(proxVieMs - 86400000) + ' a las 12 hs · Entrega el viernes ' + dm(proxVieMs);
}

/* DIAS SIN FRANJA (24/9/2026)

   Tadeo, la manana de la ruleta de Los Robles: "sacá el cartel negro del 10%
   OFF por hoy nomas; mañana si querés que aparezca está ok". El motivo es que
   hoy el descuento que se comunica es el premio de la ruleta, y dos descuentos
   anunciados a la vez se pisan: el que gana 15% no tiene que estar leyendo
   arriba que hay un 10%.

   VA POR FECHA Y NO POR UN INTERRUPTOR A MANO, a proposito. Un cartel que se
   apaga "por hoy" y depende de que alguien se acuerde de prenderlo se queda
   apagado: nadie extraña lo que no ve. Asi vuelve solo el 25 a las 00:00 de
   Argentina, sin que nadie publique nada.

   Para apagarla otro dia, se agrega la fecha a la lista. Para dejarla apagada
   un fin de semana largo, se agregan los tres dias.

   El 10% SIGUE EXISTIENDO hoy: lo que se apaga es el cartel de arriba, no el
   descuento. El que paga en efectivo lo recibe igual. */
function _hoyAR() {
  /* AR es UTC-3 todo el ano (no hay horario de verano desde 2009), asi que
     restar 3 horas y leer en UTC da el dia calendario de aca. Es el mismo
     truco que usa _cutoffChipTexto(), y no `toLocaleDateString`, que en un
     celular con la zona horaria mal puesta devolveria otro dia. */
  var d = new Date(Date.now() - 3 * 3600 * 1000);
  var m = d.getUTCMonth() + 1, x = d.getUTCDate();
  return d.getUTCFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (x < 10 ? '0' : '') + x;
}
function _anunciar10Hoy() {
  /* ¿HOY SE ANUNCIA EL 10% DE EFECTIVO? (24/9/2026)

     Tadeo, la manana de la ruleta: "la idea es no mostrar ese 10% por el tema
     del sorteo de la tarde, para que ningun cliente sospeche de que ya habia un
     10% off en efectivo". O sea que lo que molesta no es el cartel de arriba:
     es que alguien que gana el 15% pueda pensar que el premio en realidad le da
     cinco puntos mas que lo que ya tenia cualquiera.

     Por eso esto NO es "esconder la franja": es una sola respuesta que miran
     los TRES carteles que hablan del 10% —la franja, el cartel del formulario
     y el incentivo del carrito—. Colgarlo de cada uno por separado es como se
     rompio tres veces el 23/9: uno se olvida y sigue hablando.

     OJO CON LO QUE ESTO NO HACE: el descuento SIGUE APLICANDOSE. Lo que se
     apaga es el anuncio, no la plata. El que elige efectivo lo ve igual en el
     total, y tiene que verlo — cobrarle 10% de mas sin decirle nada seria otra
     cosa, y no es lo que se pidio.

     LA LISTA VA ADENTRO DE LA FUNCION, y no en una `var` de arriba.

     La primera version la puso en `var DIAS_SIN_FRANJA` justo encima de
     `updatePromoBar()`, en la linea 6536. Pero a `updatePromoBar()` la llama el
     arranque —`applyZone()`, `updateUI()`— y ese arranque corre ANTES de que se
     ejecute la linea 6536: la `var` esta declarada (hoisting) pero vale
     `undefined`, asi que `undefined.indexOf(...)` tiraba TypeError, la funcion
     moria ahi, y LA FRANJA NO SE DIBUJABA NUNCA — ningun dia, no solo hoy.

     Una declaracion `function` se iza entera, con su cuerpo, asi que esto anda
     desde cualquier lado y no depende de donde quede el bloque el dia que
     alguien mueva codigo. Lo encontro `verificar-franja.js` en la primera
     corrida, por su chequeo de control: "la franja existe (sin esto lo de abajo
     no mide nada)". (24/9/2026) */
  var DIAS_SIN_ANUNCIO_10 = ['2026-09-24'];
  return DIAS_SIN_ANUNCIO_10.indexOf(_hoyAR()) < 0;
}
function updatePromoBar() {
  var bar = $id('promo-bar');
  if (!bar) return;
  if (!_anunciar10Hoy()) { bar.style.display = 'none'; return; }
  // Carrito solo-combos: los descuentos no aplican → ocultarlos.
  var soloCombos = combosInCart() && descontableSubtotal() === 0;
  // Construir el ticker mezclando descuentos (si aplican) + cutoff Red (si aplica).
  var chips = [];
  /* Ya se escondia con un carrito de solo combos, por la misma razon: el cartel
     no puede hablar de un descuento que este carrito no va a recibir. Con el
     premio de la ruleta puesto pasa lo mismo. */
  if (discountsActive() && !soloCombos && !(appliedCoupon && cartCount() > 0 && ahorroPorEfectivo() === 0)) {
    /* Hasta el 11/9/2026 iban tambien "🔥 10% OFF superando $100.000" y "No son
       acumulables · Máximo 10% OFF por pedido", que aclaraba que los dos no se
       sumaban. Con un solo descuento, esa aclaracion no tiene de que hablar. */
    /* Sin emoji y sin adorno: el CSS la pone en mayusculas, que es como
       lo escribe una tienda — no como lo escribiria un chat. */
    /* El 10% del efectivo se saco el 15/10/2026: `discountsActive()` da false
       y esta rama no corre. Si vuelve un descuento automatico, su chip va aca. */
  }
  // Chip de cutoff Red (aplica en Pilar Red haya descuentos o no).
  var cutoffChip = _pilarRedCutoffChip();
  if (cutoffChip) chips.push(cutoffChip);

  if (chips.length === 0) { bar.style.display = 'none'; return; }

  var msgEl = bar.querySelector('.promo-msg');
  if (msgEl) {
    // Duplicar la secuencia para el efecto marquee continuo
    var seq = chips.concat(chips).join(' &nbsp;·&nbsp; ') + ' &nbsp;·&nbsp;';
    msgEl.innerHTML = seq;
  }
  bar.style.display = '';
}
// Cutoff cambia a las 12:00 del jueves — refrescamos la barra promo cada minuto
// para que el mensaje pase de "abierto" a "cerrado" sin necesidad de recargar.
setInterval(function() {
  try { if (typeof updatePromoBar === 'function') updatePromoBar(); } catch(e) {}
}, 60000);
function updatePagoHint() {
  var hint = $id('pago-hint');
  if (!hint) return;
  var sel = document.querySelector('input[name="pago"]:checked');
  var isCash = sel && sel.value === 'Efectivo';
  // El 10% aplica a productos y carne, no a los combos: "hay algo que
  // descontar" se mide sobre descontableSubtotal. Si el carrito es solo combos
  // (pSub=0), no mostrar el cartel. Hasta el 11/9/2026 se escondia tambien
  // arriba de $100.000, porque ahi ya tenia el 10% por monto: ese se fue, y
  // el efectivo vuelve a ser la unica forma de tenerlo.
  var pSub = descontableSubtotal();
  /* `ahorroPorEfectivo()` y no `cashDiscountActive()`: con el premio de la
     ruleta puesto, el efectivo no agrega nada y prometerle un 10% que no va a
     ver es lo peor que puede hacer esta pantalla justo antes de que elija.
     (24/9/2026) */
  hint.style.display = (_anunciar10Hoy() && ahorroPorEfectivo() > 0 && !isCash && pSub > 0) ? '' : 'none';
  /* Con carne reservada no se transfiere todavia: el total cambia al pesarla. */
  var aliasHint = document.querySelector('#mp-alias .mp-alias-hint');
  if (aliasHint) {
    if (!aliasHint.getAttribute('data-texto')) aliasHint.setAttribute('data-texto', aliasHint.textContent);
    aliasHint.textContent = hayReservaEnCarrito()
      ? 'Mandá el pedido con el botón verde. Como llevás carne reservada, transferí cuando te confirmemos el total.'
      : aliasHint.getAttribute('data-texto');
  }
}
function updateShippingBar() {
  const bar = $id('shipping-bar');
  // En Pilar nunca mostrar la barra de envío gratis (el usuario lo pidió así)
  if (currentZone === 'pilar') { bar.classList.add('hidden'); return; }
  // En el resto: mostrar solo si la zona cobra envío AHORA
  if (!currentZone || getShipping() === 0) { bar.classList.add('hidden'); return; }
  const subtotal = cartTotal();
  if (cartCount() === 0) { bar.classList.add('hidden'); return; }
  bar.classList.remove('hidden');
  const fill = $id('shipping-bar-fill');
  const text = $id('shipping-bar-text');
  if (subtotal >= FREE_SHIPPING_MIN) {
    bar.classList.add('free');
    text.textContent = '¡Envío gratis! Tu pedido supera ' + ars(FREE_SHIPPING_MIN);
    fill.style.width = '100%';
    // Override shipping to 0
  } else {
    bar.classList.remove('free');
    const falta = FREE_SHIPPING_MIN - subtotal;
    text.textContent = 'Sumá ' + ars(falta) + ' más para envío gratis';
    fill.style.width = Math.min(100, (subtotal / FREE_SHIPPING_MIN) * 100) + '%';
  }
}
// getShipping ya maneja FREE_SHIPPING_MIN internamente

/* ── MERCADO PAGO ALIAS ── */
/* Las cuentas de Maleu para transferir. El cliente elige la que le quede
   comoda: son las mismas dos que el ERP tiene dadas de alta.
   Una sola lista: la usan el formulario y el mensaje de WhatsApp. */
/* Con el TITULAR desde el 23/10/2026 (decision de Tadeo): el que transfiere ve
   a nombre de quien sale, y eso da confianza. maleubru esta a nombre de Lucas,
   socio de Maleu. */
/* (17/11/2026) El RESPALDO: lo que se muestra si la base no contesta y no hay copia. La de verdad viene de la base
   (`_cuentasBase`, ver `_aliasParaTransferir`). Hasta hoy eran maleump (MP, Tadeo) y maleubru (Brubank, Lucas). */
/* (20/11/2026) El alias cambió a «maleu26» (Tadeo). Este respaldo se cambia a mano: no puede leer la base, es justo para
   cuando la base no contesta. Lo de siempre viene de `tienda_cuentas`. */
const ALIAS_MALEU = [
  { banco: 'Galicia', alias: 'maleu26', titular: 'Tadeo Alberto Ustariz' }
];

/* ¿A QUE ALIAS TRANSFIERE EL CLIENTE? (30/9/2026)

   Siempre a los de Maleu. Tadeo: "los ingresos en transferencia pasan por
   maleump o maleubru".

   Hasta hoy, en un barrio con vendedor la tienda mostraba el alias PERSONAL del
   vendedor, que llega en la col `Alias` de la hoja Vendedores. O sea que esa
   plata entraba a la cuenta de otra persona y despues habia que reconciliarla.
   El efectivo NO cambia: ese se lo sigue pagando al vendedor en la mano.

   Es UNA pregunta y estaba contestada en TRES lugares —el cartel del formulario,
   la pantalla de cierre y el mensaje de WhatsApp del fallback—, que es como se
   despegan las cosas en este repo. Ahora los tres preguntan aca. Si algun dia se
   quiere volver al alias del vendedor para alguna zona, es esta funcion y nada
   mas.

   `vendedorMatch.alias` se sigue recibiendo de la planilla y no se toca: el ERP
   lo usa para liquidar. Lo unico que cambio es que no se le muestra al cliente. */
/* (17/11/2026, migración 741) LA CUENTA PARA CLIENTES SALE DE LA BASE. Desde hoy todos los clientes pagan a la cuenta
   compartida de Galicia (su alias sale de la base); MP y Brubank siguen existiendo en el ERP para lo que entre igual, pero no se
   le muestran al cliente. La base dice cuál es (`tienda_cuentas`: alias, banco y titular de la cuenta marcada «Para
   clientes»). La copia de la última visita (`maleu_cuentas_cli`) y, sin ninguna, ALIAS_MALEU de respaldo. */
var _cuentasBase = null;
try { var _cbL = JSON.parse(localStorage.getItem('maleu_cuentas_cli') || 'null'); if (_cuentasValidas(_cbL)) _cuentasBase = _cbL; } catch (e) {}
function _cuentasValidas(l) { return Array.isArray(l) && l.length > 0 && l.every(function (c) { return c && typeof c.alias === 'string' && c.alias.trim(); }); }
(function _cuentasPedir() {
  if (typeof AbortController !== 'function') return;
  var ctl = new AbortController(), reloj = setTimeout(function () { ctl.abort(); }, 8000);
  fetch(SB_URL_TIENDA + '/rest/v1/rpc/tienda_cuentas', { method: 'POST', cache: 'no-store', signal: ctl.signal,
      headers: { apikey: SB_KEY_TIENDA, Authorization: 'Bearer ' + SB_KEY_TIENDA, 'Content-Type': 'application/json' }, body: '{}' })
    .then(function (r) { if (!r.ok) throw new Error('la base contesto ' + r.status); return r.json(); })
    .then(function (l) {
      if (!_cuentasValidas(l)) return;
      _cuentasBase = l.map(function (c) { return { banco: String(c.banco || ''), alias: String(c.alias).trim(), titular: String(c.titular || '') }; });
      try { localStorage.setItem('maleu_cuentas_cli', JSON.stringify(_cuentasBase)); } catch (e) {}
      try { if (!$id('mp-alias').classList.contains('hidden')) _pintarAliasMaleu(); } catch (e2) {}
    })
    .catch(function () {})
    .then(function () { clearTimeout(reloj); });
})();
function _aliasParaTransferir() {
  return (_cuentasBase || ALIAS_MALEU).map(function (c) { return { banco: c.banco, alias: c.alias, titular: c.titular, sub: 'Cuenta de Maleu' }; });
}
function _barrioPilarTieneVendedor() {
  if (currentZone !== 'pilar') return null;
  var sel = $id('f-pilar-barrio');
  if (!sel) return null;
  var val = sel.value;
  if (!val || val === '__otro__') return null;
  return barrioToVendedor[_dirNorm(val)] || null;
}
function onPagoChange() {
  const sel = document.querySelector('input[name="pago"]:checked');
  const alias = $id('mp-alias');
  const aliasNote = $id('mp-alias-vendedor-note');
  const esTransfer = sel && sel.value === 'Transferencia';
  /* Las cuentas de Maleu SIEMPRE, haya vendedor o no (30/9/2026). Hasta hoy, en
     un barrio con vendedor este bloque se escondia y en su lugar salia el cartel
     con el alias personal del vendedor. */
  if (esTransfer) { _pintarAliasMaleu(); alias.classList.remove('hidden'); }
  else { alias.classList.add('hidden'); }
  /* El cartel con el alias personal del vendedor no va mas: queda escondido
     siempre. El elemento sobrevive porque `applyZone()` tambien lo esconde al
     cambiar de zona, y borrarlo del HTML es otro cambio. */
  if (aliasNote) aliasNote.classList.add('hidden');
  // Hint de descuento: mostrar solo cuando NO eligió efectivo
  updatePagoHint();
  updateUI();
  updateFormSummary();
}
/* Las filas de alias se dibujan desde ALIAS_MALEU y no estan escritas en el
   HTML: si maniana se suma o se cambia una cuenta, se toca un solo lugar y el
   WhatsApp dice lo mismo que la pantalla. */
function _pintarAliasMaleu() {
  var cont = $id('mp-alias-lista');
  if (!cont) return;
  /* Por `_aliasParaTransferir()` y no por ALIAS_MALEU directo: esta caja es el
     CUARTO lugar que contesta "¿a que alias transfiere el cliente?", y se quedo
     afuera de la unificacion del 30/9/2026 a la mañana. Lo delato el control del
     test: con el bug reinyectado —devolver el alias del vendedor— las otras tres
     pantallas cambiaban y esta no, asi que el chequeo daba verde. */
  /* (17/11/2026) El título según cuántas cuentas haya: con Galicia sola decía «Transferí a cualquiera de las dos». */
  var _lst = _aliasParaTransferir(), _tit = document.querySelector('#mp-alias .mp-alias-titulo');
  if (_tit) _tit.textContent = _lst.length > 1 ? 'Transferí a cualquiera de las dos:' : 'Transferí a nuestra cuenta:';
  cont.innerHTML = _lst.map(function (c) {
    return '<div class="mp-alias-row">' +
      '<span><span class="mp-alias-banco">' + c.banco + '</span> <strong>' + c.alias + '</strong>' +
        (c.titular ? '<span class="mp-alias-titular">a nombre de ' + c.titular + '</span>' : '') +
        (c.sub ? '<span class="mp-alias-titular">' + c.sub + '</span>' : '') + '</span>' +
      '<button type="button" class="mp-copy-btn" onclick="copyAlias(\'' + c.alias + '\')">Copiar</button>' +
    '</div>';
  }).join('');
}
/* Copiar un alias sin quedarse callado si el navegador no deja (13/9/2026).
   `navigator.clipboard` no existe o rechaza en varios navegadores embebidos —
   el de Instagram y el de Facebook, que es justo donde cae un cliente que viene
   de la pauta— y el botón no hacía nada: ni copiaba ni avisaba. El alias es lo
   que el cliente necesita para pagar. Primero el portapapeles moderno, después
   el método viejo, y si ninguno anda se lo decimos con el alias escrito. */
function _copiarTexto(texto, alCopiar) {
  var fallo = function () {
    var ok = false;
    try {
      var ta = document.createElement('textarea');
      ta.value = texto;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '0'; ta.style.left = '0'; ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus(); ta.select(); ta.setSelectionRange(0, texto.length);
      ok = document.execCommand('copy');
      document.body.removeChild(ta);
    } catch (e) { ok = false; }
    if (ok) alCopiar();
    else toast('No pudimos copiarlo: el alias es ' + texto + ' — mantené apretado para copiarlo', 6000);
  };
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texto).then(alCopiar, fallo);
      return;
    }
  } catch (e) { /* abajo */ }
  fallo();
}
function copyAlias(a) {
  /* El fallback tambien por la funcion: es el quinto lugar y si se queda
     leyendo ALIAS_MALEU directo, el dia que la funcion cambie este copia
     otra cosa que la que dice la pantalla. */
  var alias = a || (_aliasParaTransferir()[0] || {}).alias || '';
  _copiarTexto(alias, function () { toast('✓ Alias copiado: ' + alias, 2000); });
}
/* `copyVendedorAlias` se BORRO el 30/9/2026, junto con el cartel que la
   llamaba: copiar el alias de un vendedor es justo lo que ese cambio vino a
   sacar. Esta en el historial de git si alguna vez hace falta.

   Se borro en vez de dejarla comentada, y no es una cuestion de prolijidad:
   comentar un bloque de codigo con barra-asterisco desincroniza al analizador de
   `verificar-llamadas.js`, y a partir de ahi los strings dejan de reconocerse
   como strings. Sintoma medido ese dia: dos "llamadas a algo que no existe"
   —`_wireCtaRefresh()` y `not()`, este ultimo de un `:not()` adentro de un
   selector— sobre codigo que nadie habia tocado. */

updateShippingBar();

// Listener global: cualquier input/change dentro del form refresca el hint
// del botón WhatsApp. Antes solo se disparaba en blur de inputs y cambio de
// pago — al elegir día/barrio/sub-barrio/etc. el hint quedaba desactualizado
// y el usuario no veía el aviso 'Te falta elegir el método de pago'.
(function _wireCtaRefresh() {
  var form = document.querySelector('.form-wrap');
  if (form) {
    form.addEventListener('input',  function() { updateWhatsappCta(); });
    form.addEventListener('change', function() { updateWhatsappCta(); });
  }
  // Day-picker: los "botones día" viven fuera del <form>. Delegación en el root.
  var dp = document.getElementById('day-picker');
  if (dp) dp.addEventListener('click', function() { setTimeout(updateWhatsappCta, 30); });
})();

/* ── MENU DE SECCIONES ─────────────────────────────────────────────────────
   Abre y cierra el panel del celular. En escritorio el menu va inline y este
   boton no se dibuja, asi que esta funcion no corre nunca ahi.

   Usa el atributo `hidden` y no style.display: es lo que el resto de la
   tienda ya hace, y asi un [hidden] en el CSS no puede pelearse con un
   display inline puesto por JS. */
function toggleMenu() {
  var panel = $id('menu-panel'), overlay = $id('menu-overlay'), btn = $id('menu-btn');
  if (!panel) return;
  var abriendo = panel.hidden;
  panel.hidden = !abriendo;
  if (overlay) overlay.hidden = !abriendo;
  if (btn) {
    btn.setAttribute('aria-expanded', abriendo ? 'true' : 'false');
    btn.setAttribute('aria-label', abriendo ? 'Cerrar el menú' : 'Abrir el menú');
    btn.classList.toggle('is-open', abriendo);
  }
  // Con el panel abierto, el fondo no scrollea. Ojo: esto ANTES era
  // body.style.overflow, que es justamente lo que iOS ignora — el comentario
  // decia que arreglaba el scroll de atras y no lo arreglaba.
  _fondoQuieto('menu', abriendo);
}

// Escape cierra el menu. Un panel que solo se cierra tocando exactamente el
// boton es una trampa en un celular.
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    var fm = $id('fecha-modal');
    if (fm && fm.style.display === 'flex') { otraFechaNo(); return; }
    var panel = $id('menu-panel');
    if (panel && !panel.hidden) toggleMenu();
  }
});


/* ══════════════════════════════════════════════════════════════════
   BUSCADOR DEL CATALOGO                                    (8/9/2026)
   ══════════════════════════════════════════════════════════════════
   Filtra ocultando cards, nunca re-renderizando: asi el estado del
   carrito de cada card (el "- 2 +") no se toca. Ver parche_buscador.py
   en el scratchpad para el por que de cada decision. */

var _busqTexto = '';
/* Donde venia mirando antes de empezar a buscar, para devolverlo ahi cuando
   limpie. Ver _busqAcomodarScroll. */
var _busqScrollPrevio = null;

/* Minusculas y sin tildes, en las dos puntas: asi "pina" encuentra "Piña"
   y "jamon" encuentra "Jamón". */
function _busqNorm(s) {
  return String(s == null ? '' : s).toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function _busqEsc(s) {
  return String(s).replace(/[&<>"]/g, function(c) {
    return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c];
  });
}

/* ── QUE ES BUSCAR UN PRODUCTO ──────────────────────────────────────
   Cada card guarda DOS textos, y no uno:

     fuerte = nombre + categoria      → lo que el cliente esta nombrando
     debil  = descripcion + porciones + chips

   Lo pidio Tadeo el 10/9/2026: buscaba "cebolla" y le salia "Sorrentinos
   Cordero al Malbec", porque su descripcion dice "cordero, zanahoria, apio,
   cebolla y especias". "Deberian aparecer los productos cuando el usuario
   tipea algo relacionado al producto, no a la descripcion."

   Los CHIPS van del lado debil aunque parezcan etiquetas: son de
   presentacion, no de producto —"Para 2-3 personas", "600g · 16 unidades",
   "Lista para cortar y servir"—. Ese ultimo era el que metia las TRES tortas
   en una busqueda de "cor", por la palabra "cortar".

   Medido sobre el catalogo real: "cebolla" pasa de 4 a 3, "cor" de 8 a 1,
   y "pollo" y "queso" no se mueven. */
function _busqTextosDeCard(card) {
  if (card.dataset.busqF !== undefined) {
    return { fuerte: card.dataset.busqF, debil: card.dataset.busqD };
  }
  var p = PROD_MAP[card.dataset.id] || COMBO_MAP[card.dataset.id];
  var fuerte, debil;
  if (p) {
    fuerte = _busqNorm([p.nombre, p.cat || ''].join(' '));
    debil = _busqNorm([p.desc || '', p.personas || ''].concat(p.chips || []).join(' '));
  } else {
    /* Por si algun dia hay una card sin mapa: se comporta como antes, todo
       junto, que es preferible a no encontrarla nunca. */
    fuerte = _busqNorm(card.innerText || '');
    debil = '';
  }
  card.dataset.busqF = fuerte;
  card.dataset.busqD = debil;
  return { fuerte: fuerte, debil: debil };
}

function _busqEntra(texto, palabras) {
  for (var i = 0; i < palabras.length; i++) {
    if (texto.indexOf(palabras[i]) === -1) return false;
  }
  return true;
}

/* ── DONDE QUEDA EL SCROLL AL BUSCAR ────────────────────────────────
   Al filtrar, la busqueda esconde "Los mas pedidos", las categorias, el
   ultimo pedido y todas las cards que no matchean. El documento se achica de
   golpe —de ~11.000px a ~3.000— y el navegador CLAMPEA el scroll al nuevo
   final: el cliente escribe una palabra y aterriza abajo de todo, mirando el
   pie de pagina, sin ver un solo resultado.

   Lo reporto Tadeo el 10/9/2026 desde su iPhone: "busco una palabra y me
   scrollea hacia el final. deberia arrancar de arriba hacia abajo".

   La regla es esa: los resultados arrancan ARRIBA. Y solo SUBE — si ya
   estabas mirando el buscador, no te mueve nada; empujar para abajo a alguien
   que ya esta arriba seria cambiar un problema por otro. */
function _busqTopeDeResultados() {
  var cat = $id('catalogo') || $id('catalog-root');
  if (!cat) return 0;
  /* _stickyOffsetPx() ya contempla la barra pegada arriba (buscador + info +
     categorias), asi que el primer resultado queda justo debajo y no tapado.
     Es la MISMA cuenta que usan los botones de categoria: dos formas de
     decidir "donde arranca el catalogo" se despegarian sin que nadie se
     entere. */
  return Math.max(0, cat.getBoundingClientRect().top + window.pageYOffset - _stickyOffsetPx());
}

/* El CSS le pone `scroll-behavior:smooth` al <html>, asi que un scrollTo
   pelado sale ANIMADO. En el celular esa animacion se corta sola apenas el
   dedo roza la pantalla y el cliente queda tirado a mitad de camino — ya paso
   con el salto al formulario. Acá ademas seria mareante: esto no es un viaje,
   es una correccion de posicion, y ocurre con cada tecla. */
function _busqSaltoSeco(y) {
  var root = document.documentElement;
  var prev = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  window.scrollTo(0, y);
  root.style.scrollBehavior = prev;
}

function _busqAcomodarScroll(hayBusqueda, habiaAntes) {
  if (hayBusqueda) {
    /* La primera tecla: me guardo donde venia mirando. Las siguientes no lo
       pisan — si no, cada tecla guardaria el tope y al limpiar no volveria a
       ningun lado. */
    if (!habiaAntes) _busqScrollPrevio = window.pageYOffset;
    var tope = _busqTopeDeResultados();
    if (window.pageYOffset > tope + 2) _busqSaltoSeco(tope);
    return;
  }
  /* Se limpio. Al reaparecer las secciones de arriba el catalogo se corre
     ~1.700px hacia abajo, asi que quedarse quieto significa aterrizar en
     cualquier otro lado. Lo devolvemos donde estaba. Vive aca y no en
     limpiarBusqueda() para que valga tambien cuando borra las letras a mano,
     que es como se limpia la mitad de las veces. */
  if (habiaAntes && _busqScrollPrevio !== null) {
    _busqSaltoSeco(_busqScrollPrevio);
    _busqScrollPrevio = null;
  }
}

function buscarEnCatalogo() {
  var inp = $id('buscador-input');
  if (!inp) return;
  var crudo = String(inp.value || '').trim();
  var q = _busqNorm(crudo).trim();
  var habia = !!_busqTexto;
  _busqTexto = q;

  var x = $id('buscador-x');
  if (x) x.hidden = !crudo;
  document.body.classList.toggle('busqueda-activa', !!q);

  /* Varias palabras tienen que estar TODAS: "pizza jamon" achica la lista,
     no la ensancha. */
  var palabras = q ? q.split(/\s+/) : [];

  var cards = document.querySelectorAll('#catalog-root .product-card[data-id]');

  /* Primero por el NOMBRE. Si no hay ni uno, recien ahi entra la descripcion:
     asi "cebolla" trae los tres que se llaman cebolla, pero "zanahoria" o
     "apio" —que no son el nombre de nada— igual encuentran el sorrentino de
     cordero en vez de dejarte en "no encontramos nada" sobre un producto que
     existe. El cliente se entera de cual de las dos cosas paso. */
  var porDescripcion = false;
  if (palabras.length) {
    var hayPorNombre = false;
    Array.prototype.forEach.call(cards, function(card) {
      if (_busqEntra(_busqTextosDeCard(card).fuerte, palabras)) hayPorNombre = true;
    });
    porDescripcion = !hayPorNombre;
  }

  var visibles = 0;
  Array.prototype.forEach.call(cards, function(card) {
    var t = _busqTextosDeCard(card);
    var entra = _busqEntra(porDescripcion ? (t.fuerte + ' ' + t.debil) : t.fuerte, palabras);
    card.classList.toggle('busq-oculto', !entra);
    if (entra) visibles++;
  });

  /* Una categoria sin ninguna card visible no tiene por que dejar su titulo
     colgado arriba de un hueco. Los combo-group son hijos de la seccion de
     combos, asi que al quedar los dos vacios se ocultan los dos. */
  var secciones = document.querySelectorAll('#catalog-root .cat-section, #catalog-root .combo-group');
  Array.prototype.forEach.call(secciones, function(sec) {
    var quedan = sec.querySelectorAll('.product-card[data-id]:not(.busq-oculto)').length;
    sec.classList.toggle('busq-oculto', palabras.length > 0 && quedan === 0);
  });

  _busqPintarInfo(visibles, crudo, porDescripcion);
  /* El renglon de resultados crece y se va, o sea que la barra del buscador
     cambia de alto: hay que decirle al nav donde pegarse de nuevo. */
  _actualizarAltoBuscador();

  /* Al final de todo: la info de arriba cambia el alto de la barra pegada, y
     el tope se calcula con ese alto ya puesto. */
  _busqAcomodarScroll(!!q, habia);
}

/* El renglon que va debajo del buscador.

   Tuvo chips con los nombres de cada resultado, y Tadeo los dio de baja el
   mismo 10/9/2026: "abortalo, que solo aparezca 3 de 36 productos coinciden
   con tu busqueda, continua bajando para pedir". Los resultados ya quedan
   justo debajo de la barra —de eso se ocupa _busqAcomodarScroll—, asi que
   nombrarlos arriba era decir dos veces lo mismo.

   Lo que si hacia falta era la segunda linea: el numero solo no dice que hay
   que hacer con el. */
function _busqPintarInfo(visibles, crudo, porDescripcion) {
  var info = $id('buscador-info');
  if (!info) return;
  if (!_busqTexto) { info.hidden = true; info.innerHTML = ''; return; }
  info.hidden = false;
  if (visibles === 0) {
    info.className = 'buscador-info vacio';
    info.innerHTML =
      '<span>No encontramos nada con <b>' + _busqEsc(crudo) + '</b></span>' +
      '<button type="button" class="buscador-limpiar" onclick="limpiarBusqueda()">Ver todo</button>';
    return;
  }
  info.className = 'buscador-info';
  var sust = visibles === 1 ? ' producto ' : ' productos ';
  var verbo = visibles === 1 ? 'coincide' : 'coinciden';
  /* Si ningun producto SE LLAMA asi, se dice. Sin eso, "cebolla" y
     "zanahoria" devuelven renglones que se leen igual y significan cosas
     distintas. */
  var cuenta = porDescripcion
    ? '<b>' + visibles + '</b>' + sust + verbo + ' por su descripción'
    : '<b>' + visibles + '</b>' + sust + verbo + ' con tu búsqueda';
  /* NO se dice "de 34": Tadeo lo saco el 10/9/2026 — el total del catalogo
     no es lo que vino a buscar, y obliga a restar de cabeza para saber cuantos
     quedaron afuera.

     Y recien ahi entro "con tu busqueda", que hace unas horas habia que sacar
     porque partia el renglon en dos. El texto es MAS largo que el de antes (37
     caracteres contra 27), pero mas corto que el que no entraba — los dos
     juntos eran 43. Medido a 390px: un renglon, 47px, el mismo alto de siempre.

     Si se toca el texto, se vuelve a medir: dos renglones suben la barra
     pegada 15px, y el tope del scroll se calcula con ese alto. */
  info.innerHTML =
    '<div class="busq-texto">' +
      '<span class="busq-cuenta' + (porDescripcion ? ' busq-porque' : '') + '">' + cuenta + '</span>' +
      '<span class="busq-guia">Seguí bajando para pedirlos ↓</span>' +
    '</div>' +
    '<button type="button" class="buscador-limpiar" onclick="limpiarBusqueda()">Limpiar</button>';
}

function limpiarBusqueda() {
  var inp = $id('buscador-input');
  if (inp) inp.value = '';
  buscarEnCatalogo();
}

/* ── EL PREMIO DE LA RULETA (22/9/2026) ──────────────────────────────────────
   maleu.com.ar/ruleta da un codigo RUL-XXXX y manda aca con ?cupon=RUL-XXXX.
   Es un cupon REGALO ("3 empanadas de regalo"): no descuenta plata, se suma al
   pedido, sirve UNA vez y es para el primer pedido. Se guarda en el celular
   hasta que se use o venza: el que escaneo el QR en la puerta del colegio y
   pide a la noche lo tiene cargado igual. Viaja en el pedido (`postData.cupon`)
   y el backend lo marca usado al guardar el pedido. */
var CUPON_GUARDADO = 'maleu_cupon_premio';
function _premioActivo() {
  return !!(appliedCoupon && appliedCoupon.tipo === 'REGALO' && cuponValeEnEstaZona()
            && cartTotal() >= (appliedCoupon.minimo || 0));
}
(function () {
  var q = '';
  try { q = (new URLSearchParams(location.search).get('cupon') || '').trim().toUpperCase(); } catch (e) {}
  if (q) {
    try { localStorage.setItem(CUPON_GUARDADO, q); } catch (e) {}
    try { var u = new URL(location.href); u.searchParams.delete('cupon'); history.replaceState(history.state, '', u.pathname + u.search + u.hash); } catch (e) {}
  }
  var cod = q;
  if (!cod) { try { cod = localStorage.getItem(CUPON_GUARDADO) || ''; } catch (e) {} }
  /* `RUL-` y `RULETA-`. Los primeros (22/9/2026) eran REGALO; desde el
     24/9/2026 Backend emite `RULETA-XXXX` tipo PCT. El link solo aceptaba los
     viejos, asi que un premio de la ruleta nueva entraba a la tienda y NO SE
     APLICABA: ni el descuento, ni la marca de "lo trajimos nosotros". Se
     encontro el dia anterior a Los Robles, leyendo el pedido de Backend.

     El filtro no es decoracion: lo que llega por la URL se manda al backend a
     validar. Pero desde el 28/9/2026 es POR FORMA y no por prefijo, y el
     cambio no es cosmetico:

     · un prefijo no defiende de nada — el que quiera probar codigos manda
       RUL-AAAA, RUL-AAAB. El que decide si un cupon vale es el backend;
     · y dejaba afuera TODO lo demas EN SILENCIO. Un cliente real entro con
       `?cupon=EMPA20`, pago $18.000 sin su descuento y sin un cartel que le
       dijera por que (24/9/2026). Lo mismo le pasaria a MARCOS10, que es la
       base entera de la politica nueva de los vendedores. */
  if (!/^[A-Z0-9][A-Z0-9-]{2,23}$/.test(cod)) return;
  /* (185) La base primero; si no lo da por válido, Apps Script. */
  _deLaBaseOApps('tienda_validar_cupon', 'validarCupon', { p: { codigo: cod } }, '&codigo=' + encodeURIComponent(cod), function (d) { return d.ok === true; })
    .then(function (d) {
      if (!d || !d.ok) {
        try { localStorage.removeItem(CUPON_GUARDADO); } catch (e) {}
        if (q && d && d.error) toast(d.error, 3500);
        return;
      }
      if (appliedCoupon && appliedCoupon.tipo !== 'REGALO') return;   // no pisa otro cupon
      /* QUIEN TRAJO A ESTE CLIENTE. Se decide con lo que dice el backend, no
         al leer la URL: un codigo tipeado a mano no le puede sacar un cliente
         a un vendedor. (24/9/2026, ampliado el 28/9)

         `d.vendedor` viaja SOLO cuando el backend lo valido contra la hoja
         `Vendedores` —un usuario mal tipeado o dado de baja no lo trae—, asi
         que si esta, es confiable y no hace falta revalidarlo.

         OJO CON EL `else`, que es la trampa de este bloque: un cupon de
         vendedor que no llego a validar TAMBIEN viene sin el campo, y ahi
         marcar "lo trajo Maleu" seria justo el bug que este codigo vino a
         evitar — le sacaria el cliente al vendedor por un error de planilla.
         Por eso la rama de "es nuestro" la dispara que el codigo sea DE LA
         RULETA, no la ausencia de `vendedor`. Lo levanto Backend al publicar
         el contrato (@726). */
      if (d.vendedor) {
        _guardarVendedorQueTrajo(d.vendedor, d.codigo);
      } else if (/^RUL(?:ETA)?-/.test(String(d.codigo || cod))) {
        var _eraNuestro = _esNuestro();
        _guardarOrigenNuestro({ o: 'ruleta', d: '', r: '', cupon: d.codigo, t: Date.now() });
        if (!_eraNuestro) _repintarPorOrigen();
      }
      /* Un cupon de campania (EMPA20) no cae en ninguna de las dos: descuenta
         y no toca de quien es el cliente. Le habla a gente que YA nos conoce,
         y adentro de esa base estan los clientes de los vendedores. */
      appliedCoupon = { codigo: d.codigo, tipo: d.tipo, valor: d.valor, scope: d.scope, mensaje: d.mensaje, stack: !!d.stack, minimo: Number(d.minimo) || 0 };
      try { updateUI(); } catch (e) {}
      if (q) toast('🎁 Tu premio quedó cargado: ' + (d.mensaje || d.codigo), 3500);
    })
    .catch(function () {});
})();

/* ══ «QUIERO CAMBIAR ALGO»: EL CARRITO DEL LINK DE REPETIR PEDIDO (25/11/2026) ══════════════
   El CRM le manda a la clienta `maleu.com.ar/?carrito=PMa:2,ECaC:1&zona=estancias` (lo arma `crm_repetir_armar` con lo
   que se puede pedir de su último pedido). La tienda carga ese carrito con el precio y el stock de HOY (modifyCart topea
   por stock y lo dice) y le deja cambiar lo que quiera. No lleva datos de la persona: se puede reenviar sin exponer a
   nadie. Con zona=estancias y la zona todavía sin elegir, la elige; con pilar, la pregunta (hay que saber el barrio). Los
   parámetros se borran de la URL para que recargar no lo vuelva a sumar. */
function _idDeAbbr(abbr) {
  var a = String(abbr || '');
  var ids = Object.keys(PROD_MAP || {});
  for (var i = 0; i < ids.length; i++) {
    var p = PROD_MAP[ids[i]];
    if (p && (p.abbr === a || PROD_ABBR[p.id] === a)) return p.id;
  }
  return null;
}
(function () {
  var q = '', z = '';
  try { var sp = new URLSearchParams(location.search); q = (sp.get('carrito') || '').trim(); z = (sp.get('zona') || '').trim().toLowerCase(); } catch (e) {}
  if (!q) return;
  try { var u = new URL(location.href); u.searchParams.delete('carrito'); u.searchParams.delete('zona'); history.replaceState(history.state, '', u.pathname + u.search + u.hash); } catch (e) {}
  var pares = q.split(',').map(function (x) { var m = String(x).trim().match(/^([A-Za-z0-9]{1,12}):(\d{1,3})$/); return m ? { abbr: m[1], q: Math.min(+m[2], 50) } : null; })
    .filter(Boolean).slice(0, 20);
  if (!pares.length) return;
  var intentos = 0;
  (function esperar() {
    if ((typeof _sinPrecios === 'function' && _sinPrecios()) || !Object.keys(PROD_MAP || {}).length) { if (++intentos < 60) setTimeout(esperar, 500); return; }
    var cargar = function () {
      var puestos = 0, faltan = [];
      pares.forEach(function (x) {
        var id = _idDeAbbr(x.abbr);
        if (id == null || (typeof _enLaZona === 'function' && !_enLaZona(id))) { faltan.push(x.abbr); return; }
        for (var i = 0; i < x.q; i++) { if (!modifyCart(id, 1)) break; puestos++; }
      });
      try { updateUI(); } catch (e) {}
      toast(puestos ? '✓ Te cargamos tu pedido anterior. Cambiá lo que quieras.' : 'No pudimos cargar tu pedido anterior: elegí de nuevo', 5000);
      _track('carrito_link', { items: puestos, faltan: faltan.length, zone: currentZone });
    };
    if (z === 'estancias' && zonaProvisoria) { try { setZone('estancias'); } catch (e) {} }
    if (_pedirZonaAntes(cargar, 'carrito')) return;
    cargar();
  })();
})();
