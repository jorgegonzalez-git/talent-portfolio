/* ===========================================================
   NOVA — Datos mock para el prototipo
   =========================================================== */

// Generador determinista de ruido (para que las series no cambien en cada render)
function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Genera una serie intradía con tendencia + ruido, anclada a open/close
function genSeries(seed, open, close, n, vol) {
  const rnd = mulberry32(seed);
  const pts = [];
  const drift = (close - open) / (n - 1);
  let price = open;
  let lo = open, hi = open;
  for (let i = 0; i < n; i++) {
    // ruido browniano suave
    const noise = (rnd() - 0.5) * vol;
    price += drift + noise;
    // tirón suave hacia la trayectoria objetivo
    const target = open + drift * i;
    price += (target - price) * 0.18;
    pts.push(price);
    if (price < lo) lo = price;
    if (price > hi) hi = price;
  }
  // forzar el último valor al cierre exacto
  pts[n - 1] = close;
  return pts;
}

// Genera una sparkline corta (para listas) de tendencia dada
function genSpark(seed, up, n = 28) {
  const rnd = mulberry32(seed);
  const pts = [];
  let p = 50;
  const drift = up ? 0.9 : -0.9;
  for (let i = 0; i < n; i++) {
    p += drift + (rnd() - 0.5) * 6;
    pts.push(p);
  }
  return pts;
}

const RANGE_LABELS = ['1H', '4H', '1D', '1S'];

// Catálogo de empresas
const STOCKS = {
  AAPL: {
    ticker: 'AAPL', name: 'Apple Inc.', exchange: 'NASDAQ', sector: 'Tecnología',
    country: 'EE. UU.', brand: '#E8E8ED', glyph: 'apple',
    price: 196.45, change: 2.40, changePct: 1.24,
    open: 194.13, high: 196.92, low: 193.62, prevClose: 194.05,
    marketCap: '$3.02 T', volume: '58.74 M', dividend: '$0.96', divYield: '0.49%',
    pe: '28.65', beta: '1.23',
    closeNote: 'Cierre del mercado: 17 de mayo, 4:00 PM EDT',
  },
  NVDA: {
    ticker: 'NVDA', name: 'NVIDIA Corp.', exchange: 'NASDAQ', sector: 'Semiconductores',
    country: 'EE. UU.', brand: '#76B900', glyph: 'n',
    price: 1124.82, change: 41.30, changePct: 3.81,
    open: 1086.50, high: 1131.40, low: 1082.10, prevClose: 1083.52,
    marketCap: '$2.77 T', volume: '312.5 M', dividend: '$0.04', divYield: '0.02%',
    pe: '68.40', beta: '1.68',
    closeNote: 'Cierre del mercado: 17 de mayo, 4:00 PM EDT',
  },
  TSLA: {
    ticker: 'TSLA', name: 'Tesla, Inc.', exchange: 'NASDAQ', sector: 'Automotriz',
    country: 'EE. UU.', brand: '#E82127', glyph: 't',
    price: 177.58, change: -3.92, changePct: -2.16,
    open: 181.90, high: 182.75, low: 176.40, prevClose: 181.50,
    marketCap: '$566.1 B', volume: '94.2 M', dividend: '—', divYield: '—',
    pe: '44.12', beta: '2.31',
    closeNote: 'Cierre del mercado: 17 de mayo, 4:00 PM EDT',
  },
  MSFT: {
    ticker: 'MSFT', name: 'Microsoft Corp.', exchange: 'NASDAQ', sector: 'Tecnología',
    country: 'EE. UU.', brand: '#4DA5E8', glyph: 'm',
    price: 420.21, change: 5.18, changePct: 1.25,
    open: 415.30, high: 421.85, low: 414.20, prevClose: 415.03,
    marketCap: '$3.12 T', volume: '21.4 M', dividend: '$3.00', divYield: '0.71%',
    pe: '36.90', beta: '0.91',
    closeNote: 'Cierre del mercado: 17 de mayo, 4:00 PM EDT',
  },
  AMZN: {
    ticker: 'AMZN', name: 'Amazon.com, Inc.', exchange: 'NASDAQ', sector: 'Consumo',
    country: 'EE. UU.', brand: '#FF9900', glyph: 'a',
    price: 183.13, change: 1.05, changePct: 0.58,
    open: 182.40, high: 184.10, low: 181.60, prevClose: 182.08,
    marketCap: '$1.90 T', volume: '38.7 M', dividend: '—', divYield: '—',
    pe: '51.30', beta: '1.14',
    closeNote: 'Cierre del mercado: 17 de mayo, 4:00 PM EDT',
  },
  GOOGL: {
    ticker: 'GOOGL', name: 'Alphabet Inc.', exchange: 'NASDAQ', sector: 'Tecnología',
    country: 'EE. UU.', brand: '#5B8DEF', glyph: 'g',
    price: 176.33, change: 2.71, changePct: 1.56,
    open: 173.80, high: 177.20, low: 173.40, prevClose: 173.62,
    marketCap: '$2.18 T', volume: '26.1 M', dividend: '$0.80', divYield: '0.45%',
    pe: '27.10', beta: '1.05',
    closeNote: 'Cierre del mercado: 17 de mayo, 4:00 PM EDT',
  },
  META: {
    ticker: 'META', name: 'Meta Platforms', exchange: 'NASDAQ', sector: 'Tecnología',
    country: 'EE. UU.', brand: '#5B8DEF', glyph: 'meta',
    price: 471.91, change: -2.34, changePct: -0.49,
    open: 474.50, high: 476.30, low: 469.80, prevClose: 474.25,
    marketCap: '$1.20 T', volume: '14.9 M', dividend: '$2.00', divYield: '0.42%',
    pe: '25.80', beta: '1.21',
    closeNote: 'Cierre del mercado: 17 de mayo, 4:00 PM EDT',
  },
  AMD: {
    ticker: 'AMD', name: 'Advanced Micro Devices', exchange: 'NASDAQ', sector: 'Semiconductores',
    country: 'EE. UU.', brand: '#ED1C24', glyph: 'amd',
    price: 162.04, change: 4.88, changePct: 3.11,
    open: 157.60, high: 163.20, low: 157.10, prevClose: 157.16,
    marketCap: '$262.0 B', volume: '48.3 M', dividend: '—', divYield: '—',
    pe: '212.4', beta: '1.74',
    closeNote: 'Cierre del mercado: 17 de mayo, 4:00 PM EDT',
  },
  NFLX: {
    ticker: 'NFLX', name: 'Netflix, Inc.', exchange: 'NASDAQ', sector: 'Entretenimiento',
    country: 'EE. UU.', brand: '#E50914', glyph: 'n',
    price: 627.40, change: 7.92, changePct: 1.28,
    open: 620.10, high: 629.80, low: 618.50, prevClose: 619.48,
    marketCap: '$270.5 B', volume: '3.8 M', dividend: '—', divYield: '—',
    pe: '46.20', beta: '1.28',
    closeNote: 'Cierre del mercado: 17 de mayo, 4:00 PM EDT',
  },
  JPM: {
    ticker: 'JPM', name: 'JPMorgan Chase', exchange: 'NYSE', sector: 'Finanzas',
    country: 'EE. UU.', brand: '#5B7FB0', glyph: 'j',
    price: 198.47, change: 0.86, changePct: 0.44,
    open: 197.80, high: 199.10, low: 197.20, prevClose: 197.61,
    marketCap: '$570.3 B', volume: '8.1 M', dividend: '$4.60', divYield: '2.32%',
    pe: '12.10', beta: '1.09',
    closeNote: 'Cierre del mercado: 17 de mayo, 4:00 PM EDT',
  },
  KO: {
    ticker: 'KO', name: 'Coca-Cola Co.', exchange: 'NYSE', sector: 'Consumo',
    country: 'EE. UU.', brand: '#E61A27', glyph: 'k',
    price: 63.18, change: 0.21, changePct: 0.33,
    open: 62.95, high: 63.40, low: 62.80, prevClose: 62.97,
    marketCap: '$272.1 B', volume: '12.6 M', dividend: '$1.94', divYield: '3.07%',
    pe: '25.40', beta: '0.58',
    closeNote: 'Cierre del mercado: 17 de mayo, 4:00 PM EDT',
  },
  DIS: {
    ticker: 'DIS', name: 'Walt Disney Co.', exchange: 'NYSE', sector: 'Entretenimiento',
    country: 'EE. UU.', brand: '#4B6CB7', glyph: 'd',
    price: 104.62, change: -1.18, changePct: -1.12,
    open: 105.90, high: 106.20, low: 104.10, prevClose: 105.80,
    marketCap: '$190.8 B', volume: '9.7 M', dividend: '$0.45', divYield: '0.43%',
    pe: '38.70', beta: '1.36',
    closeNote: 'Cierre del mercado: 17 de mayo, 4:00 PM EDT',
  },
};

// Ejes de tiempo del gráfico (1D)
const TIME_AXIS = ['10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'];

// Construye las series por rango para cada acción
function buildSeries(s) {
  const seed = s.ticker.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const span = s.high - s.low || s.price * 0.02;
  return {
    '1H': genSeries(seed + 1, s.price - span * 0.25, s.price, 40, span * 0.06),
    '4H': genSeries(seed + 2, s.open + (s.price - s.open) * 0.4, s.price, 60, span * 0.09),
    '1D': genSeries(seed + 3, s.open, s.price, 90, span * 0.11),
    '1S': genSeries(seed + 4, s.prevClose * 0.97, s.price, 80, span * 0.16),
  };
}

// Holdings del portafolio: ticker, acciones, costo promedio
const HOLDINGS = [
  { ticker: 'AAPL', shares: 42, avgCost: 168.20 },
  { ticker: 'NVDA', shares: 18, avgCost: 712.40 },
  { ticker: 'MSFT', shares: 25, avgCost: 388.10 },
  { ticker: 'AMZN', shares: 60, avgCost: 152.75 },
  { ticker: 'GOOGL', shares: 48, avgCost: 141.60 },
  { ticker: 'TSLA', shares: 30, avgCost: 205.30 },
];

// Watchlist
const WATCHLIST = ['META', 'AMD', 'NFLX', 'JPM', 'KO', 'DIS'];

// Noticias por ticker
const NEWS = {
  AAPL: [
    { date: '17 de mayo, 2024', source: 'Reuters', tag: '#FF4D6D',
      title: 'Apple presenta nuevas funciones de IA en iOS 18 durante la WWDC 2024',
      body: 'Apple anunció una serie de nuevas funciones impulsadas por inteligencia…', img: 'grad1' },
    { date: '16 de mayo, 2024', source: 'Bloomberg', tag: '#36D1E8',
      title: 'Apple M4: todo lo que sabemos sobre el próximo chip de próxima generación',
      body: 'Se esperan importantes mejoras de rendimiento y eficiencia con el chip M4…', img: 'grad2' },
    { date: '15 de mayo, 2024', source: 'CNBC', tag: '#FF9900',
      title: 'Las acciones de Apple alcanzan máximos históricos gracias a la fuerte demanda de servicios',
      body: 'Los servicios y la lealtad del ecosistema impulsan el crecimiento récord…', img: 'grad3' },
  ],
};

// Noticia genérica para tickers sin entrada propia
function newsFor(ticker) {
  if (NEWS[ticker]) return NEWS[ticker];
  const s = STOCKS[ticker];
  return [
    { date: '17 de mayo, 2024', source: 'Reuters', tag: '#FF4D6D',
      title: `${s.name} supera las expectativas de Wall Street en su último reporte trimestral`,
      body: 'Los resultados muestran un crecimiento sólido impulsado por la demanda…', img: 'grad1' },
    { date: '16 de mayo, 2024', source: 'Bloomberg', tag: '#36D1E8',
      title: `Analistas elevan el precio objetivo de ${s.ticker} tras nuevos anuncios`,
      body: 'Varias firmas de inversión actualizan sus perspectivas para la compañía…', img: 'grad2' },
    { date: '15 de mayo, 2024', source: 'CNBC', tag: '#FF9900',
      title: `${s.name} anuncia planes de expansión y nuevas líneas de negocio`,
      body: 'La estrategia busca diversificar ingresos y capturar nuevos mercados…', img: 'grad3' },
  ];
}

window.NOVA = {
  STOCKS, HOLDINGS, WATCHLIST, NEWS, newsFor,
  buildSeries, genSpark, TIME_AXIS, RANGE_LABELS,
  list: () => Object.values(STOCKS),
};
