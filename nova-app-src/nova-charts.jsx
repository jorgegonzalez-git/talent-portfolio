/* ===========================================================
   NOVA — Gráficos y glifos (SVG)
   =========================================================== */
const { useMemo, useState, useRef, useEffect } = React;

const ACCENT = '#36D1E8';
const UP = '#34E29B';
const DOWN = '#FF4D6D';

// --- helpers de path suavizado ---
function smoothPath(pts, w, h, pad) {
  const min = Math.min(...pts), max = Math.max(...pts);
  const range = max - min || 1;
  const innerW = w - pad.l - pad.r;
  const innerH = h - pad.t - pad.b;
  const X = i => pad.l + (i / (pts.length - 1)) * innerW;
  const Y = v => pad.t + innerH - ((v - min) / range) * innerH;
  const coords = pts.map((v, i) => [X(i), Y(v)]);
  let d = `M ${coords[0][0]} ${coords[0][1]}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const [x0, y0] = coords[i];
    const [x1, y1] = coords[i + 1];
    const cx = (x0 + x1) / 2;
    d += ` C ${cx} ${y0}, ${cx} ${y1}, ${x1} ${y1}`;
  }
  return { d, X, Y, min, max, coords };
}

// --- Gráfico principal intradía ---
function PriceChart({ series, prevClose, color, axis }) {
  const w = 1000, h = 440;
  const pad = { l: 16, r: 78, t: 20, b: 44 };
  const uid = useMemo(() => 'c' + Math.random().toString(36).slice(2, 8), []);
  const { d, X, Y, min, max, coords } = useMemo(
    () => smoothPath(series, w, h, pad), [series]);

  const last = coords[coords.length - 1];
  const areaD = `${d} L ${last[0]} ${h - pad.b} L ${coords[0][0]} ${h - pad.b} Z`;

  // ticks de precio (eje derecho)
  const ticks = 5;
  const priceTicks = Array.from({ length: ticks }, (_, i) => {
    const v = min + ((max - min) / (ticks - 1)) * i;
    return { v, y: Y(v) };
  });
  const prevY = prevClose >= min && prevClose <= max ? Y(prevClose) : null;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" style={{ display: 'block' }}
      preserveAspectRatio="none">
      <defs>
        <linearGradient id={`fill-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="55%" stopColor={color} stopOpacity="0.07" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
        <filter id={`glow-${uid}`} x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* grid horizontal */}
      {priceTicks.map((t, i) => (
        <line key={i} x1={pad.l} x2={w - pad.r} y1={t.y} y2={t.y}
          stroke="#1A2230" strokeWidth="1" />
      ))}
      {/* etiquetas de precio */}
      {priceTicks.map((t, i) => (
        <text key={i} x={w - pad.r + 12} y={t.y + 4} fill="#6B7A89"
          fontSize="15" fontFamily="'Space Grotesk', sans-serif">
          {t.v.toFixed(2)}
        </text>
      ))}
      {/* eje de tiempo */}
      {axis.map((lbl, i) => (
        <text key={i} x={pad.l + (i / (axis.length - 1)) * (w - pad.l - pad.r)}
          y={h - 14} fill="#6B7A89" fontSize="15" textAnchor={i === 0 ? 'start' : i === axis.length - 1 ? 'end' : 'middle'}
          fontFamily="'Manrope', sans-serif">{lbl}</text>
      ))}

      {/* línea de cierre previo */}
      {prevY != null && (
        <line x1={pad.l} x2={w - pad.r} y1={prevY} y2={prevY}
          stroke="#46566A" strokeWidth="1.5" strokeDasharray="5 6" />
      )}

      <path d={areaD} fill={`url(#fill-${uid})`} />
      <path d={d} fill="none" stroke={color} strokeWidth="2.6"
        strokeLinecap="round" filter={`url(#glow-${uid})`} />

      {/* marcador del último precio */}
      <line x1={last[0]} x2={w - pad.r} y1={last[1]} y2={last[1]}
        stroke={color} strokeWidth="1" strokeDasharray="3 4" opacity="0.5" />
      <circle cx={last[0]} cy={last[1]} r="9" fill={color} opacity="0.18" />
      <circle cx={last[0]} cy={last[1]} r="4.5" fill={color} />
      <g>
        <rect x={w - pad.r + 4} y={last[1] - 15} width={pad.r - 8} height="30" rx="6"
          fill={color} />
        <text x={w - pad.r / 2} y={last[1] + 5} fill="#04121A" fontSize="15"
          fontWeight="700" textAnchor="middle" fontFamily="'Space Grotesk', sans-serif">
          {series[series.length - 1].toFixed(2)}
        </text>
      </g>
    </svg>
  );
}

// --- Sparkline para listas ---
function Sparkline({ pts, up, width = 120, height = 40 }) {
  const pad = { l: 2, r: 2, t: 4, b: 4 };
  const uid = useMemo(() => 's' + Math.random().toString(36).slice(2, 8), []);
  const { d, coords } = useMemo(() => smoothPath(pts, width, height, pad), [pts, width, height]);
  const color = up ? UP : DOWN;
  const last = coords[coords.length - 1];
  const areaD = `${d} L ${last[0]} ${height - pad.b} L ${coords[0][0]} ${height - pad.b} Z`;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} style={{ display: 'block' }}>
      <defs>
        <linearGradient id={`sf-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.22" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaD} fill={`url(#sf-${uid})`} />
      <path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <circle cx={last[0]} cy={last[1]} r="2.6" fill={color} />
    </svg>
  );
}

// --- Donut de distribución del portafolio ---
function DonutChart({ slices, size = 220, stroke = 30 }) {
  const r = (size - stroke) / 2;
  const cx = size / 2, cy = size / 2;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  const total = slices.reduce((a, s) => a + s.value, 0);
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#141C26" strokeWidth={stroke} />
      {slices.map((s, i) => {
        const frac = s.value / total;
        const len = frac * circ;
        const el = (
          <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={s.color}
            strokeWidth={stroke} strokeDasharray={`${len} ${circ - len}`}
            strokeDashoffset={-offset} strokeLinecap="butt"
            transform={`rotate(-90 ${cx} ${cy})`} />
        );
        offset += len;
        return el;
      })}
    </svg>
  );
}

// --- Glifos / monogramas de empresa ---
function Glyph({ stock, size = 56 }) {
  const s = typeof stock === 'string' ? window.NOVA.STOCKS[stock] : stock;
  const fs = size * 0.42;
  const inner = (() => {
    switch (s.glyph) {
      case 'apple':
        return (
          <svg viewBox="0 0 24 24" width={size * 0.46} height={size * 0.46} fill="#fff">
            <path d="M17.05 12.04c-.03-2.8 2.29-4.14 2.39-4.21-1.3-1.9-3.33-2.16-4.05-2.19-1.72-.17-3.36 1.01-4.23 1.01-.87 0-2.22-.99-3.65-.96-1.88.03-3.61 1.09-4.58 2.77-1.95 3.39-.5 8.41 1.4 11.16.93 1.35 2.03 2.86 3.48 2.8 1.4-.06 1.93-.9 3.62-.9 1.69 0 2.17.9 3.65.87 1.51-.03 2.46-1.37 3.38-2.72 1.07-1.56 1.51-3.07 1.53-3.15-.03-.01-2.94-1.13-2.97-4.49zM14.28 4.01c.77-.93 1.29-2.23 1.15-3.52-1.11.04-2.45.74-3.24 1.67-.71.82-1.33 2.14-1.16 3.4 1.24.1 2.5-.63 3.25-1.55z" />
          </svg>
        );
      case 'meta':
        return <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: fs, color: s.brand }}>∞</span>;
      case 'amd':
        return <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: size * 0.26, color: s.brand, letterSpacing: '-1px' }}>AMD</span>;
      default:
        return <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: fs, color: s.brand, textTransform: 'uppercase' }}>{s.glyph}</span>;
    }
  })();
  return (
    <div style={{
      width: size, height: size, borderRadius: size * 0.32, flexShrink: 0,
      background: 'radial-gradient(120% 120% at 30% 20%, #1c2530 0%, #0c1118 100%)',
      border: '1px solid #222d3a', display: 'flex', alignItems: 'center',
      justifyContent: 'center', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04)',
    }}>{inner}</div>
  );
}

Object.assign(window, { PriceChart, Sparkline, DonutChart, Glyph, ACCENT, UP, DOWN });
