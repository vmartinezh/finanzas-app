// Catálogo de descuentos por día de las tarjetas más usadas en Chile.
//
// Se revisa a mano cada semana contra la página de beneficios de cada banco
// (el link de cada descuento es su ficha oficial) y se publica con un commit.
// Al revisar: actualiza REVISADO, borra lo vencido y agrega lo nuevo.
//
// dias: 1 = lunes … 7 = domingo. Vacío = todos los días.
// descuento: texto tal como lo anuncia el banco ("40%", "$100 por litro", "2x1").
// tope: descuento máximo en pesos, si el banco lo informa.
// hasta: último día de vigencia ('YYYY-MM-DD'); null si el banco no la publica.
import { normalizar } from './util.js';
// El mismo reconocimiento de bancos que usa el servidor con los avisos de compra.
import { bancoPorNombre } from '../supabase/functions/recibir-compra/bancos.js';
import { claveExacta } from './comercios.js';

export const REVISADO = '2026-12-07';

export const TARJETAS = [
  { id: 'santander', nombre: 'Santander', detalle: 'Tarjetas de crédito y débito Santander' },
  { id: 'banco-de-chile', nombre: 'Banco de Chile', detalle: 'También Banco Edwards' },
  { id: 'bci', nombre: 'Bci', detalle: 'Tarjetas de crédito y débito Bci' },
  { id: 'cmr', nombre: 'CMR Falabella', detalle: 'Banco Falabella' },
  { id: 'bancoestado', nombre: 'BancoEstado', detalle: 'Incluye CuentaRUT' },
  { id: 'scotiabank', nombre: 'Scotiabank', detalle: 'Tarjetas Scotiabank' },
  { id: 'cencosud', nombre: 'Tarjeta Cencosud', detalle: 'Cencosud Scotiabank' },
  { id: 'ripley', nombre: 'Banco Ripley', detalle: 'Tarjetas Ripley' },
  { id: 'itau', nombre: 'Itaú', detalle: 'Tarjetas de crédito Itaú' },
  { id: 'lider-bci', nombre: 'Lider Bci', detalle: 'Tarjeta Lider Bci' },
];

export const RUBROS = {
  'comida-rapida': '🍔', cafe: '☕', restaurante: '🍽️', delivery: '🛵',
  farmacia: '💊', cine: '🎬', bencina: '⛽', super: '🛒', mascotas: '🐾',
};

const SANTANDER = 'https://banco.santander.cl/beneficios/promociones/';
const CHILE = 'https://sitiospublicos.bancochile.cl/personas/beneficios/detalle/';
const BCI = 'https://www.bci.cl/beneficios/beneficios-bci/detalle/';
const CMR = 'https://www.bancofalabella.cl/descuentos/detalle/';
const ESTADO = 'https://www.bancoestado.cl/content/bancoestado-public/cl/es/home/home/todosuma---bancoestado-personas/todos-beneficios/';
const SCOTIA = 'https://www.scotiarewards.cl/scclubfront/categoria/mundos/descuentos';
const CENCOSUD = 'https://www.tarjetacencosud.cl/publico/beneficios/landing/';
const RIPLEY = 'https://www.bancoripley.cl/beneficios-y-promociones';
const ITAU = 'https://itaubeneficios.cl/';
const LIDER = 'https://www.liderbci.cl/descuentos';

export const BENEFICIOS = [
  // ── Santander ──
  { tarjeta: 'santander', comercio: 'Burger King', rubro: 'comida-rapida', descuento: '40%', dias: [4], tope: 15000, hasta: '2026-12-31', nota: 'En locales y AutoKing, en mesón (no aplica en tótem).', fuente: SANTANDER + 'burger-king-3' },
  { tarjeta: 'santander', comercio: 'Just Burger', rubro: 'comida-rapida', descuento: '40%', dias: [3], hasta: '2026-12-31', nota: 'Solo crédito Santander. En local y justburger.cl.', fuente: SANTANDER + 'just-burger-3' },
  { tarjeta: 'santander', comercio: 'Petrizzio', rubro: 'restaurante', descuento: '25%', dias: [1, 2, 3, 6, 7], hasta: '2026-12-31', nota: 'Compras online.', fuente: SANTANDER + 'petrizzio' },
  { tarjeta: 'santander', comercio: 'Farmacias Knop', rubro: 'farmacia', descuento: '25%', dias: [2, 4], hasta: '2026-12-31', nota: 'En productos PharmaKnop y Knop Laboratorios.', fuente: SANTANDER + 'farmacias-knop-2' },
  { tarjeta: 'santander', comercio: 'PedidosYa Market', rubro: 'delivery', descuento: '40%', dias: [2], tope: 10000, hasta: '2026-12-31', fuente: SANTANDER + 'pedidosya-market' },
  { tarjeta: 'santander', comercio: 'SuperZoo', rubro: 'mascotas', descuento: '20%', dias: [1], hasta: '2026-12-31', nota: 'Compras online.', fuente: SANTANDER + 'superzoo-2' },

  // ── Banco de Chile ──
  { tarjeta: 'banco-de-chile', comercio: 'Domino’s Pizza', rubro: 'comida-rapida', descuento: '40%', dias: [2], hasta: '2026-12-31', fuente: CHILE + 'dominos-pizza' },
  { tarjeta: 'banco-de-chile', comercio: 'Mamut', rubro: 'restaurante', descuento: 'hasta 40%', dias: [2], hasta: '2026-12-31', fuente: CHILE + 'mamut' },
  { tarjeta: 'banco-de-chile', comercio: 'Santa Brasa', rubro: 'restaurante', descuento: '40%', dias: [2], hasta: '2026-12-31', nota: 'Solo presencial, en los locales de Alonso de Córdova y Concón.', fuente: CHILE + 'santa-brasa-visa' },
  { tarjeta: 'banco-de-chile', comercio: 'Doggis', rubro: 'comida-rapida', descuento: '40%', dias: [3], hasta: '2026-12-31', fuente: CHILE + 'doggis' },
  { tarjeta: 'banco-de-chile', comercio: 'Juan Maestro', rubro: 'comida-rapida', descuento: '40%', dias: [3], hasta: '2026-12-31', fuente: CHILE + 'juan-maestro' },
  { tarjeta: 'banco-de-chile', comercio: 'Tommy Beans', rubro: 'comida-rapida', descuento: '40%', dias: [3], hasta: '2026-12-31', fuente: CHILE + 'tommy-beans' },
  { tarjeta: 'banco-de-chile', comercio: 'KFC', rubro: 'comida-rapida', descuento: '30%', dias: [4], hasta: '2026-12-31', fuente: CHILE + 'kfc' },
  { tarjeta: 'banco-de-chile', comercio: 'Wendy’s', rubro: 'comida-rapida', descuento: '30%', dias: [1], hasta: '2026-12-31', fuente: CHILE + 'wendy-dto' },
  { tarjeta: 'banco-de-chile', comercio: 'China Wok', rubro: 'comida-rapida', descuento: '30%', dias: [5], hasta: '2026-12-31', fuente: CHILE + 'china-wok' },
  { tarjeta: 'banco-de-chile', comercio: 'Dunkin’', rubro: 'cafe', descuento: '30%', dias: [1, 3], hasta: '2026-12-31', fuente: CHILE + 'dunkin-dto' },
  { tarjeta: 'banco-de-chile', comercio: 'Starbucks', rubro: 'cafe', descuento: '30%', dias: [5], hasta: '2026-12-31', fuente: CHILE + 'starbucks' },
  { tarjeta: 'banco-de-chile', comercio: 'Petrizzio', rubro: 'restaurante', descuento: '30%', dias: [4, 5], hasta: '2027-06-30', fuente: CHILE + 'petrizzio' },
  { tarjeta: 'banco-de-chile', comercio: 'Farmacias Cruz Verde', rubro: 'farmacia', descuento: 'hasta 40%', dias: [1], hasta: '2027-02-15', fuente: CHILE + 'farmacias-cruz-verde' },
  { tarjeta: 'banco-de-chile', comercio: 'Farmacias Knop', rubro: 'farmacia', descuento: 'hasta 20%', dias: [], hasta: '2027-08-31', fuente: CHILE + 'farmacias-knop' },
  { tarjeta: 'banco-de-chile', comercio: 'Cinépolis', rubro: 'cine', descuento: 'hasta 45%', dias: [], hasta: '2026-12-31', nota: 'En entradas, canjeando Dólares-Premio en duty.travel.cl. También 4x3 en entradas 2D y Premium.', fuente: CHILE + 'cinepolis' },
  { tarjeta: 'banco-de-chile', comercio: 'PedidosYa Market', rubro: 'delivery', descuento: '30%', dias: [], tope: 5000, hasta: '2026-12-31', nota: 'Descuento adicional, online, con el código que indica el banco.', fuente: CHILE + 'pedidosya' },

  // ── Bci ──
  { tarjeta: 'bci', comercio: 'Starbucks', rubro: 'cafe', descuento: '30%', dias: [1], hasta: '2026-12-31', fuente: BCI + 'tu-cafe-favorito-y-el-momento-perfecto-para-recargar-tu-dia.-8nywci7' },
  { tarjeta: 'bci', comercio: 'KFC', rubro: 'comida-rapida', descuento: '30%', dias: [1], hasta: '2026-12-31', nota: 'En el combo Chicken Share Mixto.', fuente: BCI + 'todos-los-lunes-en-combo-chicken-share-alitas-us5tjzf' },
  { tarjeta: 'bci', comercio: 'McDonald’s', rubro: 'comida-rapida', descuento: '40%', dias: [2], hasta: '2026-12-31', nota: 'Pidiendo en la app de McDonald’s, en compras sobre $12.000.', fuente: BCI + 'todos-los-martes-en-tu-app-de-mcdonalds-nf4vg4m' },
  { tarjeta: 'bci', comercio: 'Juan Valdez', rubro: 'cafe', descuento: '40%', dias: [3], hasta: '2026-12-31', nota: 'Solo con crédito, en bebidas preparadas en barra.', fuente: BCI + '40-por-ciento-de-descuento-en-bebidas-preparadas-en-barra-5h1tty' },
  { tarjeta: 'bci', comercio: 'China Wok', rubro: 'comida-rapida', descuento: '30%', dias: [3], hasta: '2026-12-31', nota: 'En el combo Wok 1 pollo teriyaki.', fuente: BCI + 'todos-los-miercoles-en-combo-wok-1-pollo-tereyaki-kr43pym' },
  { tarjeta: 'bci', comercio: 'Wendy’s', rubro: 'comida-rapida', descuento: '30%', dias: [3], hasta: '2026-12-31', nota: 'En el combo Baconator doble.', fuente: BCI + 'todos-los-miercoles-en-combo-boconator-doble-zqw9icg' },
  { tarjeta: 'bci', comercio: 'Salcobrand', rubro: 'farmacia', descuento: '20%', dias: [], hasta: '2026-12-31', nota: 'En el primer artículo del programa Mi Salcobrand, en locales y en salcobrand.cl.', fuente: BCI + 'bienestar-y-cuidado-personal-para-ti-y-tu-familia.-todo-lo-que-necesitas-en-un-lugar.-sard7kh' },
  { tarjeta: 'bci', comercio: 'PedidosYa Market', rubro: 'delivery', descuento: '30%', dias: [], tope: 8000, hasta: '2026-12-31', nota: 'Solo con crédito. Dos compras al mes.', fuente: BCI + 'tu-pedido-en-tu-casa-ya-no-tienes-que-ir-al-supermercado-con-pedidosya-hjjwl2' },
  { tarjeta: 'bci', comercio: 'Cinépolis', rubro: 'cine', descuento: '50%', dias: [4, 5, 6, 7], hasta: '2026-12-31', nota: 'En entradas 2D de sala tradicional, con crédito o débito.', fuente: BCI + 'descuento-2d-yvhmcy' },
  { tarjeta: 'bci', comercio: 'Mamut', rubro: 'restaurante', descuento: '40%', dias: [5], tope: 30000, hasta: '2026-12-31', nota: 'Solo presencial y con crédito.', fuente: BCI + 'viernes-presencial-v5scbgu' },

  // ── CMR Falabella ──
  // Todos aplican solo con CMR Mastercard, CMR Elite, CMR Premium y débito Banco Falabella.
  { tarjeta: 'cmr', comercio: 'McDonald’s', rubro: 'comida-rapida', descuento: '40%', dias: [1], hasta: '2026-12-31', nota: 'En el combo del mes, en mesón y AutoMac. Solo CMR Mastercard, Elite, Premium y débito Banco Falabella.', fuente: CMR + 'mccombodelmes' },
  { tarjeta: 'cmr', comercio: 'Doggis', rubro: 'comida-rapida', descuento: '40%', dias: [1], hasta: '2026-12-31', nota: 'Solo CMR Mastercard, Elite, Premium y débito Banco Falabella.', fuente: CMR + 'doggis' },
  { tarjeta: 'cmr', comercio: 'Dunkin’', rubro: 'cafe', descuento: '40%', dias: [2], hasta: '2026-12-31', nota: 'Solo CMR Mastercard, Elite, Premium y débito Banco Falabella.', fuente: CMR + 'dunkin' },
  { tarjeta: 'cmr', comercio: 'Papa John’s', rubro: 'comida-rapida', descuento: '40%', dias: [2], hasta: '2026-12-31', nota: 'Compras online, sin tope. Solo CMR Mastercard, Elite, Premium y débito Banco Falabella.', fuente: CMR + 'papa-johns' },
  { tarjeta: 'cmr', comercio: 'Domino’s Pizza', rubro: 'comida-rapida', descuento: '40%', dias: [3], hasta: '2026-12-31', nota: 'Solo CMR Mastercard, Elite, Premium y débito Banco Falabella.', fuente: CMR + 'dominos-pizza' },
  { tarjeta: 'cmr', comercio: 'Juan Valdez', rubro: 'cafe', descuento: '40%', dias: [5], hasta: '2026-12-31', nota: 'Presencial, en bebidas preparadas en barra. Solo CMR Mastercard, Elite, Premium y débito Banco Falabella.', fuente: CMR + 'juan-valdez' },

  // ── BancoEstado ──
  { tarjeta: 'bancoestado', comercio: 'Doggis', rubro: 'comida-rapida', descuento: '30%', dias: [2], tope: 16000, hasta: '2026-12-31', fuente: ESTADO + 'doggis---beneficios-bancoestado.html' },
  { tarjeta: 'bancoestado', comercio: 'Juan Maestro', rubro: 'comida-rapida', descuento: '30%', dias: [2], tope: 16000, hasta: '2026-12-31', fuente: ESTADO + 'juan-maestro---beneficios-bancoestado.html' },
  { tarjeta: 'bancoestado', comercio: 'Burger King', rubro: 'comida-rapida', descuento: '40%', dias: [7], tope: 10000, hasta: '2026-12-27', nota: 'Solo los domingos del 6 al 27 de diciembre, en locales y AutoKing.', fuente: 'https://www.bancoestado.cl/content/bancoestado-public/cl/es/home/home/todosuma---bancoestado-personas/bieneeeneficios-que-te-vienen-bien---bancoestado-personas/burger-king-bieneeeneficios-que-te-vienen-bien---bancoestado-personas.html' },
  { tarjeta: 'bancoestado', comercio: 'Papa John’s', rubro: 'comida-rapida', descuento: '25%', dias: [7], hasta: '2026-12-27', nota: 'Solo con crédito Mastercard BancoEstado.', fuente: ESTADO + 'papa-john-s---beneficios-bancoestado.html' },
  { tarjeta: 'bancoestado', comercio: 'Farmacias Knop', rubro: 'farmacia', descuento: '20%', dias: [2], tope: 20000, hasta: '2026-12-29', nota: 'Pagando con RutPay.', fuente: 'https://www.bancoestado.cl/content/bancoestado-public/cl/es/home/home/todosuma---bancoestado-personas/bieneeeneficios-que-te-vienen-bien---bancoestado-personas/farmacias-knop-bieneeeneficios-que-te-vienen-bien---bancoestado-personas.html' },
  { tarjeta: 'bancoestado', comercio: 'Farmacias Cruz Verde', rubro: 'farmacia', descuento: '40%', dias: [3], tope: 25000, hasta: '2026-12-30', nota: 'Pagando con RutPay.', fuente: 'https://www.bancoestado.cl/content/bancoestado-public/cl/es/home/home/todosuma---bancoestado-personas/bieneeeneficios-que-te-vienen-bien---bancoestado-personas/farmacias-cruz-verde-bieneeeneficios-que-te-vienen-bien---bancoestado-personas.html' },
  { tarjeta: 'bancoestado', comercio: 'Unimarc', rubro: 'super', descuento: '30%', dias: [2, 3, 4], tope: 10000, hasta: '2026-12-24', nota: 'Solo el 22, 23 y 24 de diciembre.', fuente: 'https://www.bancoestado.cl/content/bancoestado-public/cl/es/home/home/todosuma---bancoestado-personas/bieneeeneficios-que-te-vienen-bien---bancoestado-personas/Unimarc---bancoestado--bieeeneficios-que-te-vienen-bien.html' },
  { tarjeta: 'bancoestado', comercio: 'PedidosYa', rubro: 'delivery', descuento: '30%', dias: [], tope: 5000, hasta: '2026-12-31', nota: 'En la app. Dos usos al mes.', fuente: ESTADO + 'pedidosya.html' },

  // ── Scotiabank ──
  { tarjeta: 'scotiabank', comercio: 'Copec', rubro: 'bencina', descuento: 'hasta $100 por litro', dias: [3], hasta: '2026-12-31', nota: 'Pagando con la App Copec. En diciembre vale también con débito.', fuente: 'https://www.scotiarewards.cl/scclubfront/categoria/mundos/descuentos?beneficio=APPCOPECAON25' },
  { tarjeta: 'scotiabank', comercio: 'Shell', rubro: 'bencina', descuento: 'hasta $200 por litro', dias: [4], hasta: '2026-12-31', nota: 'Pagando por la app. En diciembre vale también con débito.', fuente: 'https://www.scotiarewards.cl/scclubfront/categoria/mundos/descuentos?beneficio=APPSHELLAON26' },
  { tarjeta: 'scotiabank', comercio: 'PedidosYa', rubro: 'delivery', descuento: '30%', dias: [], tope: 4000, hasta: '2026-12-31', nota: 'Solo con crédito, enrolando la tarjeta en la app de PedidosYa.', fuente: 'https://www.scotiarewards.cl/scclubfront/categoria/mundos/descuentos?beneficio=PEDIDOSYA30' },
  { tarjeta: 'scotiabank', comercio: 'Farmacias Cruz Verde', rubro: 'farmacia', descuento: '25%', dias: [4], hasta: '2026-12-31', nota: 'En medicamentos y vitaminas, siendo socio del Club Cruz Verde.', fuente: 'https://www.scotiarewards.cl/scclubfront/categoria/mundos/descuentos?beneficio=CRUZVERDEAON25' },

  // ── Tarjeta Cencosud Scotiabank ──
  { tarjeta: 'cencosud', comercio: 'Burger King', rubro: 'comida-rapida', descuento: '40%', dias: [1], tope: 15000, hasta: '2026-12-31', nota: 'Presencial, en mesón y AutoKing, en compras sobre $3.000.', fuente: CENCOSUD + 'burger-king' },
  { tarjeta: 'cencosud', comercio: 'Copec', rubro: 'bencina', descuento: '$100 por litro', dias: [1], tope: 10000, hasta: '2026-12-31', nota: 'Pagando en la App Copec. Tope de $10.000 al mes.', fuente: CENCOSUD + 'copec' },
  { tarjeta: 'cencosud', comercio: 'McDonald’s', rubro: 'comida-rapida', descuento: '40%', dias: [3], hasta: '2026-12-31', nota: 'En la app de McDonald’s, solo con Mastercard.', fuente: CENCOSUD + 'mcdonalds' },
  { tarjeta: 'cencosud', comercio: 'Papa John’s', rubro: 'comida-rapida', descuento: '25%', dias: [7], tope: 15000, hasta: '2026-12-31', nota: 'Compras online, en la web y app de Papa John’s.', fuente: CENCOSUD + 'papa-johns' },
  { tarjeta: 'cencosud', comercio: 'Farmacias Cruz Verde', rubro: 'farmacia', descuento: '25%', dias: [4], hasta: '2026-12-31', nota: 'En medicamentos y vitaminas, siendo socio del club.', fuente: CENCOSUD + 'cruz-verde' },
  { tarjeta: 'cencosud', comercio: 'Cineplanet', rubro: 'cine', descuento: '50%', dias: [], hasta: '2026-12-31', nota: 'En entradas 2D de sala convencional, solo con Mastercard.', fuente: CENCOSUD + 'cineplanet' },

  // ── Banco Ripley ──
  { tarjeta: 'ripley', comercio: 'Burger King', rubro: 'comida-rapida', descuento: '40%', dias: [2], tope: 15000, hasta: '2026-12-31', nota: 'En compras sobre $3.500, en locales (no aplica en tótem ni delivery).', fuente: RIPLEY },
  { tarjeta: 'ripley', comercio: 'Just Burger', rubro: 'comida-rapida', descuento: '40%', dias: [1], tope: 20000, hasta: '2026-12-31', nota: 'En locales y en justburger.cl.', fuente: RIPLEY },
  { tarjeta: 'ripley', comercio: 'Aramco', rubro: 'bencina', descuento: '$100 por litro', dias: [3], hasta: '2026-12-31', nota: 'Hasta $150 para clientes Gold. Tope de $8.000 al mes.', fuente: RIPLEY },
  { tarjeta: 'ripley', comercio: 'Mamut', rubro: 'restaurante', descuento: '40%', dias: [4], tope: 15000, hasta: '2026-12-31', nota: 'Solo en locales.', fuente: RIPLEY },
  { tarjeta: 'ripley', comercio: 'Papa John’s', rubro: 'comida-rapida', descuento: '40%', dias: [4], hasta: '2026-12-31', fuente: RIPLEY },
  { tarjeta: 'ripley', comercio: 'Cinépolis', rubro: 'cine', descuento: '2x1', dias: [5], hasta: '2026-12-31', nota: 'En entradas, hasta agotar 2.000 canjes. No aplica en festivos.', fuente: RIPLEY },
  { tarjeta: 'ripley', comercio: 'SuperZoo', rubro: 'mascotas', descuento: '20%', dias: [6], hasta: '2026-12-31', nota: 'Solo en la primera compra web.', fuente: RIPLEY },
  { tarjeta: 'ripley', comercio: 'Farmacias Ahumada', rubro: 'farmacia', descuento: '40%', dias: [], tope: 15000, hasta: '2026-12-31', nota: 'Un uso por semana, máximo 4 al mes. Hasta agotar 10.000 cupones.', fuente: RIPLEY },
  { tarjeta: 'ripley', comercio: 'Castaño', rubro: 'cafe', descuento: '30%', dias: [], tope: 10000, hasta: '2026-12-31', nota: 'Solo en locales.', fuente: RIPLEY },
  { tarjeta: 'ripley', comercio: 'PedidosYa', rubro: 'delivery', descuento: '30%', dias: [], tope: 4000, hasta: '2026-12-31', nota: 'En restaurantes, con el código ripleydic26. Una compra al mes.', fuente: RIPLEY },
  { tarjeta: 'ripley', comercio: 'Unimarc', rubro: 'super', descuento: '6%', dias: [1], tope: 80000, hasta: '2026-12-31', nota: '15% con Mastercard Black.', fuente: RIPLEY },

  // ── Itaú ──
  { tarjeta: 'itau', comercio: 'Burger King', rubro: 'comida-rapida', descuento: '40%', dias: [6], tope: 20000, hasta: '2026-12-31', nota: 'Solo crédito Legend, Mastercard Black y Visa Signature.', fuente: ITAU + 'restaurantes/burger-king-2/' },
  { tarjeta: 'itau', comercio: 'Farmacias Ahumada', rubro: 'farmacia', descuento: '40%', dias: [4], tope: 10000, hasta: '2026-12-25', nota: 'En productos seleccionados de Dermocosmética y Belleza, con crédito Itaú.', fuente: ITAU + 'belleza-y-salud/farmacias-ahumada-2/' },

  // ── Lider Bci ──
  { tarjeta: 'lider-bci', comercio: 'KFC', rubro: 'comida-rapida', descuento: '30%', dias: [1], hasta: '2026-12-31', nota: 'En el combo Chicken Share Mixto.', fuente: LIDER + '/kfc' },
  { tarjeta: 'lider-bci', comercio: 'Starbucks', rubro: 'cafe', descuento: '30%', dias: [1], hasta: '2026-12-31', nota: 'En bebidas preparadas en barra, solo en locales.', fuente: LIDER + '/starbucks' },
  { tarjeta: 'lider-bci', comercio: 'Papa John’s', rubro: 'comida-rapida', descuento: '30%', dias: [1, 5], tope: 15000, hasta: '2026-12-31', nota: 'En compras sobre $15.000.', fuente: LIDER + '/papa-johns' },
  { tarjeta: 'lider-bci', comercio: 'McDonald’s', rubro: 'comida-rapida', descuento: '40%', dias: [2], hasta: '2026-12-31', nota: 'En compras sobre $12.000, sin tope.', fuente: LIDER + '/mcdonalds' },
  { tarjeta: 'lider-bci', comercio: 'Burger King', rubro: 'comida-rapida', descuento: '40%', dias: [3], tope: 7000, hasta: '2026-12-31', nota: 'Solo en locales, en compras sobre $3.000.', fuente: LIDER + '/burger-king' },
  { tarjeta: 'lider-bci', comercio: 'China Wok', rubro: 'comida-rapida', descuento: '30%', dias: [3], hasta: '2026-12-31', nota: 'En el combo Wok Pollo Teriyaki, solo presencial.', fuente: LIDER + '/china-wok' },
  { tarjeta: 'lider-bci', comercio: 'Wendy’s', rubro: 'comida-rapida', descuento: '30%', dias: [3], hasta: '2026-12-31', nota: 'Solo presencial.', fuente: LIDER + '/wendys' },
  { tarjeta: 'lider-bci', comercio: 'Just Burger', rubro: 'comida-rapida', descuento: '40%', dias: [4], tope: 10000, hasta: '2026-12-31', fuente: LIDER + '/just-burger' },
  { tarjeta: 'lider-bci', comercio: 'Cinépolis', rubro: 'cine', descuento: '50%', dias: [4, 5, 6, 7], hasta: '2026-12-31', nota: 'En entradas 2D, 2 cupones al mes.', fuente: LIDER + '/cinepolis' },
  { tarjeta: 'lider-bci', comercio: 'Salcobrand', rubro: 'farmacia', descuento: '20%', dias: [], hasta: '2026-12-31', nota: 'En la primera unidad de productos Mi Salcobrand, con la app de Salcobrand.', fuente: LIDER + '/salcobrand' },
  { tarjeta: 'lider-bci', comercio: 'Copec', rubro: 'bencina', descuento: '$100 por litro', dias: [2], hasta: '2026-12-31', nota: 'Solo con crédito, pagando con la App Copec.', fuente: LIDER + '/copec' },
];

export const DIAS = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];

// Día de la semana de una fecha 'YYYY-MM-DD': 1 = lunes … 7 = domingo.
export function diaSemana(fechaISO) {
  const [a, m, d] = fechaISO.split('-').map(Number);
  return new Date(a, m - 1, d).getDay() || 7;
}

// Para ordenar: el primer porcentaje del texto ("hasta 40%" → 40). Los que no
// son porcentaje ("$100 por litro", "2x1") quedan al final.
const valor = b => Number(/(\d+)%/.exec(b.descuento)?.[1] ?? 0);

// Una tarjeta del perfil es 'banco', 'banco:tipo' ('cmr:elite', ver
// js/tarjetas.js) y, si la persona los puso, con los últimos 4 dígitos
// ('cmr:elite#1234'): así se distinguen dos tarjetas iguales.
export const separarTarjeta = id => {
  const [resto, terminacion = null] = String(id).split('#');
  const [banco, tipo = null] = resto.split(':');
  return { banco, tipo, terminacion };
};

export const armarTarjeta = ({ banco, tipo = null, terminacion = null }) =>
  banco + (tipo ? `:${tipo}` : '') + (/^\d{4}$/.test(terminacion ?? '') ? `#${terminacion}` : '');

// Agrega una tarjeta a la lista del perfil. Si había una del mismo banco con
// menos datos (sin tipo, como las de antes de que existieran los tipos, o del
// mismo tipo sin los 4 dígitos), la completa en su lugar en vez de repetirla.
export function agregarTarjeta(lista, id) {
  if (lista.includes(id)) return lista;
  const nueva = separarTarjeta(id);
  const completa = t => {
    const vieja = separarTarjeta(t);
    return vieja.banco === nueva.banco && !vieja.terminacion && t !== id
      && (!vieja.tipo || (vieja.tipo === nueva.tipo && nueva.terminacion));
  };
  const i = lista.findIndex(completa);
  if (i >= 0) return lista.map((t, j) => (j === i ? id : t));
  return [...lista, id];
}

// Cambiar el tipo o los dígitos de una tarjeta: queda en su mismo lugar. Si
// la nueva ya estaba en la lista, queda una sola.
export function reemplazarTarjeta(lista, vieja, nueva) {
  if (vieja === nueva) return lista;
  if (lista.includes(nueva)) return lista.filter(t => t !== vieja);
  return lista.map(t => (t === vieja ? nueva : t));
}

// Para unir una deuda anotada con una de tus tarjetas: primero por los 4
// dígitos que aparezcan en su nombre; si no, por el banco, solo si tienes una
// sola tarjeta de ese banco (con dos, no adivina). null si no hay calce.
export function sugerirTarjeta(deuda, mias) {
  const texto = normalizar(`${deuda.nombre ?? ''} ${deuda.acreedor ?? ''}`);
  const porDigitos = mias.filter(t => {
    const { terminacion } = separarTarjeta(t);
    return terminacion && new RegExp(`(?<!\\d)${terminacion}(?!\\d)`).test(texto);
  });
  if (porDigitos.length === 1) return porDigitos[0];
  const banco = bancoPorNombre(texto);
  const delBanco = banco ? mias.filter(t => separarTarjeta(t).banco === banco) : [];
  return delBanco.length === 1 ? delBanco[0] : null;
}

// Los descuentos de tus tarjetas que sirven en una fecha: primero los que
// son solo de ese día (los que hay que aprovechar), después los de todos los
// días; dentro de cada grupo, los más altos primero.
export function beneficiosDelDia(tarjetas, fechaISO) {
  const dia = diaSemana(fechaISO);
  return vigentes(tarjetas, fechaISO)
    .filter(b => !b.dias.length || b.dias.includes(dia))
    .sort((a, b) => (!a.dias.length - !b.dias.length) || valor(b) - valor(a) || a.comercio.localeCompare(b.comercio, 'es'));
}

// Los descuentos de tus tarjetas (sus bancos) que no han vencido en esa fecha.
function vigentes(tarjetas, fechaISO) {
  const mias = new Set(tarjetas.map(t => separarTarjeta(t).banco));
  return BENEFICIOS.filter(b => mias.has(b.tarjeta) && (!b.hasta || b.hasta >= fechaISO));
}

// La clave de comercio de cada descuento, calculada una vez.
const CLAVE_DESCUENTO = new Map(BENEFICIOS.map(b => [b, claveExacta(b.comercio)]));

// Los descuentos de tus tarjetas en un comercio (patrones: sus claves, ver
// js/comercios.js) que siguen vigentes, cualquier día. Calza si el nombre del
// descuento es una de las formas de escribir el comercio o está dentro de una
// ("santa brasa" en "santa brasa la dehesa"); "PedidosYa Market" no calza con
// cualquier pedido de PedidosYa.
export function descuentosEn(patrones, tarjetas, fechaISO) {
  const calza = clave => !!clave && patrones.some(p => p === clave || (' ' + p + ' ').includes(' ' + clave + ' '));
  return vigentes(tarjetas, fechaISO)
    .filter(b => calza(CLAVE_DESCUENTO.get(b)))
    .sort((a, b) => valor(b) - valor(a));
}

// Texto corto para los días: "jueves", "lunes y viernes", "todos los días".
export function textoDias(dias) {
  if (!dias.length) return 'todos los días';
  const nombres = dias.map(d => DIAS[d - 1]);
  return nombres.length === 1 ? nombres[0] : nombres.slice(0, -1).join(', ') + ' y ' + nombres.at(-1);
}

// El catálogo se revisa cada semana: pasadas dos sin revisión, se avisa.
export function catalogoAntiguo(hoy) {
  const dias = (new Date(hoy) - new Date(REVISADO)) / 864e5;
  return dias > 14;
}
