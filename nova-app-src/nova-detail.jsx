/* ===========================================================
   NOVA — Pantalla de Detalle de una acción
   =========================================================== */

function fmtMoney(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function Pct({ value, withSign = true }) {
  const up = value >= 0;
  return <span style={{ color: up ? UP : DOWN }}>{up && withSign ? '+' : ''}{value.toFixed(2)}%</span>;
}

// Iconos de líneas para métricas y UI
function Icon({ name, size = 20, color = '#7E8B99', stroke = 1.7 }) {
  const p = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: color, strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></>,
    briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><path d="M3 12h18" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    plus: <><circle cx="12" cy="12" r="9" /><path d="M12 8v8M8 12h8" /></>,
    chevron: <path d="m9 6 6 6-6 6" />,
    bars: <><path d="M4 20V10M10 20V4M16 20v-7M20 20v-4" /></>,
    chart: <><path d="M3 3v18h18" /><path d="m7 14 3-4 3 3 5-7" /></>,
    dollar: <><circle cx="12" cy="12" r="9" /><path d="M12 7v10M9.5 9a2 2 0 0 1 2-1.5h1.5a1.8 1.8 0 0 1 .2 3.6l-2.4.8a1.8 1.8 0 0 0 .2 3.6H14a2 2 0 0 0 2-1.5" /></>,
    pie: <><path d="M12 3a9 9 0 1 0 9 9h-9V3z" /><path d="M14 3.2A9 9 0 0 1 20.8 10H14V3.2z" /></>,
    beta: <path d="M7 21V6a3 3 0 0 1 3-3 3.2 3.2 0 0 1 .6 6.3 3.5 3.5 0 0 1-.3 6.9H8" />,
    pulse: <path d="M2 12h4l2.5-7 4 14 2.5-7H22" />,
    star: <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 17l-5.2 2.6 1-5.8L3.5 9.7l5.9-.9L12 3.5z" />,
    bell: <><path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6" /><path d="M10.5 20a1.8 1.8 0 0 0 3 0" /></>,
    trash: <><path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M7 7l1 13h8l1-13" /></>,
    arrowUpRight: <path d="M7 17 17 7M9 7h8v8" />,
    x: <path d="M6 6l12 12M18 6 6 18" />,
    sliders: <><path d="M4 8h10M18 8h2M4 16h2M10 16h10" /><circle cx="16" cy="8" r="2.2" /><circle cx="8" cy="16" r="2.2" /></>,
  };
  return <svg {...p}>{paths[name]}</svg>;
}

const card = {
  background: 'linear-gradient(180deg, #0D131B 0%, #0A0F16 100%)',
  border: '1px solid #18222E',
  borderRadius: 18,
};

// Imagen abstracta como placeholder de noticia
function NewsThumb({ kind }) {
  const grads = {
    grad1: 'radial-gradient(120% 100% at 20% 20%, #1b3a4d 0%, #0a1822 70%), linear-gradient(135deg,#0e2a3a,#08151d)',
    grad2: 'radial-gradient(120% 100% at 80% 10%, #2a2150 0%, #0d1322 70%), linear-gradient(135deg,#1a1840,#0a0f1c)',
    grad3: 'radial-gradient(120% 100% at 30% 80%, #3a2a18 0%, #1a1208 70%), linear-gradient(135deg,#2a1d10,#140d06)',
  };
  return (
    <div style={{
      width: 92, height: 92, borderRadius: 12, flexShrink: 0, background: grads[kind] || grads.grad1,
      border: '1px solid #1c2632', position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'repeating-linear-gradient(115deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 7px)',
      }} />
    </div>
  );
}

function RangeTabs({ value, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      {window.NOVA.RANGE_LABELS.map(r => {
        const active = r === value;
        return (
          <button key={r} onClick={() => onChange(r)} style={{
            padding: '8px 18px', borderRadius: 10, cursor: 'pointer',
            fontFamily: "'Space Grotesk', sans-serif", fontSize: 15, fontWeight: 600,
            background: active ? 'rgba(54,209,232,0.12)' : 'transparent',
            border: `1px solid ${active ? 'rgba(54,209,232,0.5)' : '#1d2733'}`,
            color: active ? ACCENT : '#8593A0', transition: 'all .15s',
          }}>{r}</button>
        );
      })}
    </div>
  );
}

function MetricRow({ icon, label, value, last }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 14, padding: '15px 0',
      borderBottom: last ? 'none' : '1px solid #161F2A',
    }}>
      <div style={{
        width: 34, height: 34, borderRadius: 9, background: '#111923',
        border: '1px solid #1c2733', display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}><Icon name={icon} size={18} color={ACCENT} /></div>
      <span style={{ color: '#9AA7B4', fontSize: 16, flex: 1 }}>{label}</span>
      <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 16, color: '#EAF0F5' }}>{value}</span>
    </div>
  );
}

function StatCol({ label, value, color }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <span style={{ color: '#6B7A89', fontSize: 14 }}>{label}</span>
      <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 21, color: color || '#EAF0F5' }}>{value}</span>
    </div>
  );
}

function DetailScreen({ ticker, range, setRange, onAdd, owned, onOpen }) {
  const s = window.NOVA.STOCKS[ticker];
  const seriesAll = useMemo(() => window.NOVA.buildSeries(s), [ticker]);
  const series = seriesAll[range];
  const color = s.change >= 0 ? UP : DOWN;   // color de cifras
  const chartColor = ACCENT;                 // la línea del gráfico usa el cian de marca
  const news = window.NOVA.newsFor(ticker);

  // posición del marcador de rango del día
  const rangeMin = s.low, rangeMax = s.high;
  const rangePos = ((s.price - rangeMin) / (rangeMax - rangeMin)) * 100;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Encabezado */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 22, flexWrap: 'wrap' }}>
        <Glyph stock={s} size={84} />
        <div style={{ flex: 1, minWidth: 340 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 40, fontWeight: 600, margin: 0, color: '#fff', letterSpacing: '-0.5px', whiteSpace: 'nowrap' }}>{s.name}</h1>
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 16, fontWeight: 600, color: ACCENT, padding: '5px 12px', border: '1px solid rgba(54,209,232,0.4)', borderRadius: 8, background: 'rgba(54,209,232,0.06)' }}>{s.ticker}</span>
          </div>
          <div style={{ marginTop: 8, color: '#7E8B99', fontSize: 16, display: 'flex', gap: 10, alignItems: 'center', whiteSpace: 'nowrap' }}>
            <span>{s.exchange}</span><span style={{ color: '#3a4654' }}>•</span>
            <span>{s.sector}</span><span style={{ color: '#3a4654' }}>•</span>
            <span>{s.country}</span>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 46, fontWeight: 600, color: '#fff', lineHeight: 1, letterSpacing: '-1px' }}>{fmtMoney(s.price)}</div>
          <div style={{ marginTop: 8, fontFamily: "'Space Grotesk', sans-serif", fontSize: 21, fontWeight: 600, color }}>
            {s.change >= 0 ? '+' : ''}{s.change.toFixed(2)} ({s.change >= 0 ? '+' : ''}{s.changePct.toFixed(2)}%) {s.change >= 0 ? '▲' : '▼'}
          </div>
          <div style={{ marginTop: 6, color: '#6B7A89', fontSize: 14 }}>{s.closeNote.replace('EDT', '')}<span style={{ color: ACCENT }}>EDT</span></div>
        </div>
        <button onClick={() => onAdd(ticker)} style={{
          alignSelf: 'center', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer',
          padding: '18px 30px', borderRadius: 16, border: 'none',
          fontFamily: "'Space Grotesk', sans-serif", fontSize: 19, fontWeight: 600, color: owned ? ACCENT : '#04141A',
          background: owned ? 'rgba(54,209,232,0.10)' : 'linear-gradient(180deg, #4FE0F0 0%, #1FB6D4 100%)',
          boxShadow: owned ? 'none' : '0 8px 30px rgba(54,209,232,0.35), inset 0 1px 0 rgba(255,255,255,0.4)',
          ...(owned ? { border: '1px solid rgba(54,209,232,0.45)' } : {}),
        }}>
          <Icon name={owned ? 'briefcase' : 'plus'} size={24} color={owned ? ACCENT : '#04141A'} stroke={2} />
          {owned ? 'En tu portafolio' : 'Añadir al portafolio'}
        </button>
      </div>

      {/* Cuerpo: gráfico + métricas */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 20, alignItems: 'start' }}>
        {/* Gráfico */}
        <div style={{ ...card, padding: '22px 26px' }}>
          <RangeTabs value={range} onChange={setRange} />
          <div style={{ marginTop: 14 }}>
            <PriceChart series={series} prevClose={s.prevClose} color={chartColor} axis={window.NOVA.TIME_AXIS} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16, marginTop: 18, paddingTop: 20, borderTop: '1px solid #161F2A' }}>
            <StatCol label="Apertura" value={s.open.toFixed(2)} />
            <StatCol label="Máximo" value={s.high.toFixed(2)} color={UP} />
            <StatCol label="Mínimo" value={s.low.toFixed(2)} color={DOWN} />
            <StatCol label="Cierre anterior" value={s.prevClose.toFixed(2)} />
            <div>
              <span style={{ color: '#6B7A89', fontSize: 14 }}>Rango del día</span>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 18, color: '#EAF0F5', margin: '6px 0 10px' }}>{s.low.toFixed(2)} – {s.high.toFixed(2)}</div>
              <div style={{ position: 'relative', height: 5, borderRadius: 3, background: 'linear-gradient(90deg,#1FB6D4,#34E29B)' }}>
                <div style={{ position: 'absolute', top: '50%', left: `${rangePos}%`, transform: 'translate(-50%,-50%)', width: 14, height: 14, borderRadius: '50%', background: '#fff', boxShadow: '0 0 0 3px #0A0F16' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Métricas clave */}
        <div style={{ ...card, padding: '22px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 21, fontWeight: 600, margin: 0, color: '#fff' }}>Métricas clave</h3>
            <Icon name="pulse" size={22} color={DOWN} />
          </div>
          <div style={{ marginTop: 8 }}>
            <MetricRow icon="bars" label="Capitalización" value={s.marketCap} />
            <MetricRow icon="chart" label="Volumen" value={s.volume} />
            <MetricRow icon="dollar" label="Dividendos" value={`${s.dividend} (${s.divYield})`} />
            <MetricRow icon="pie" label="P/E" value={s.pe} />
            <MetricRow icon="beta" label="Beta" value={s.beta} last />
          </div>
          <button style={{ width: '100%', marginTop: 14, padding: '13px', borderRadius: 11, background: 'transparent', border: '1px solid #1d2733', color: ACCENT, fontFamily: "'Space Grotesk', sans-serif", fontSize: 16, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            Ver más detalles <Icon name="chevron" size={16} color={ACCENT} />
          </button>
        </div>
      </div>

      {/* Noticias */}
      <div style={{ ...card, padding: '22px 26px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 4, height: 22, borderRadius: 2, background: ACCENT }} />
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 21, fontWeight: 600, margin: 0, color: '#fff' }}>Noticias recientes</h3>
          </div>
          <button style={{ background: 'none', border: 'none', color: ACCENT, fontFamily: "'Space Grotesk', sans-serif", fontSize: 16, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
            Ver todas las noticias <Icon name="chevron" size={15} color={ACCENT} />
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 18 }}>
          {news.map((n, i) => (
            <div key={i} style={{ display: 'flex', gap: 14, padding: 14, borderRadius: 14, border: '1px solid #161F2A', background: '#0A0F16', cursor: 'pointer' }}>
              <NewsThumb kind={n.img} />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#6B7A89' }}>
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: n.tag, display: 'inline-block' }} />
                  {n.date} • <span style={{ color: ACCENT }}>{n.source}</span>
                </div>
                <div style={{ marginTop: 7, fontWeight: 600, fontSize: 15, color: '#E4EAF0', lineHeight: 1.35 }}>{n.title}</div>
                <div style={{ marginTop: 6, fontSize: 13.5, color: '#6B7A89', lineHeight: 1.4 }}>{n.body}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { DetailScreen, Icon, fmtMoney, Pct, card, RangeTabs });
