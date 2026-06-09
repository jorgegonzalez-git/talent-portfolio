/* ===========================================================
   NOVA — Portafolio, Watchlist y Búsqueda
   =========================================================== */

function computeHoldings(holdings) {
  return holdings.map(h => {
    const s = window.NOVA.STOCKS[h.ticker];
    const value = h.shares * s.price;
    const cost = h.shares * h.avgCost;
    const gain = value - cost;
    const gainPct = (gain / cost) * 100;
    const dayChange = h.shares * s.change;
    return { ...h, s, value, cost, gain, gainPct, dayChange };
  });
}

const SECTOR_COLORS = {
  'Tecnología': '#36D1E8', 'Semiconductores': '#34E29B', 'Automotriz': '#FF4D6D',
  'Consumo': '#FF9900', 'Finanzas': '#5B8DEF', 'Entretenimiento': '#B57BFF',
};

// ---------- Fila de lista reutilizable ----------
function StockRow({ ticker, onOpen, right, spark = true, action }) {
  const s = window.NOVA.STOCKS[ticker];
  const up = s.change >= 0;
  const pts = useMemo(() => window.NOVA.genSpark(ticker.charCodeAt(0) + ticker.charCodeAt(1), up), [ticker]);
  return (
    <div onClick={() => onOpen && onOpen(ticker)} className="nv-row" style={{
      display: 'grid', gridTemplateColumns: '2.4fr 1fr 1.1fr 1.3fr auto',
      alignItems: 'center', gap: 16, padding: '16px 18px', borderRadius: 14, cursor: 'pointer',
      border: '1px solid transparent',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <Glyph stock={s} size={46} />
        <div>
          <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 17, color: '#EAF0F5' }}>{s.ticker}</div>
          <div style={{ fontSize: 14, color: '#6B7A89', maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.name}</div>
        </div>
      </div>
      {spark ? <Sparkline pts={pts} up={up} /> : <div />}
      <div style={{ textAlign: 'right', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 17, color: '#EAF0F5' }}>{fmtMoney(s.price)}</div>
      <div style={{ textAlign: 'right' }}>
        <span style={{
          fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 15,
          color: up ? UP : DOWN, background: up ? 'rgba(52,226,155,0.10)' : 'rgba(255,77,109,0.10)',
          padding: '5px 10px', borderRadius: 8,
        }}>{up ? '+' : ''}{s.changePct.toFixed(2)}%</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', minWidth: 40 }}>{right || action}</div>
    </div>
  );
}

// ---------- PORTAFOLIO ----------
function PortfolioScreen({ onOpen }) {
  const rows = useMemo(() => computeHoldings(window.NOVA.HOLDINGS), []);
  const totalValue = rows.reduce((a, r) => a + r.value, 0);
  const totalCost = rows.reduce((a, r) => a + r.cost, 0);
  const totalGain = totalValue - totalCost;
  const totalGainPct = (totalGain / totalCost) * 100;
  const dayChange = rows.reduce((a, r) => a + r.dayChange, 0);
  const dayPct = (dayChange / (totalValue - dayChange)) * 100;

  // distribución por sector
  const bySector = {};
  rows.forEach(r => { bySector[r.s.sector] = (bySector[r.s.sector] || 0) + r.value; });
  const slices = Object.entries(bySector)
    .map(([k, v]) => ({ label: k, value: v, color: SECTOR_COLORS[k] || '#8593A0' }))
    .sort((a, b) => b.value - a.value);

  const up = totalGain >= 0, dayUp = dayChange >= 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 34, fontWeight: 600, margin: 0, color: '#fff' }}>Mi Portafolio</h1>
          <div style={{ color: '#6B7A89', fontSize: 16, marginTop: 4 }}>{rows.length} posiciones • Actualizado 17 de mayo, 4:00 PM EDT</div>
        </div>
      </div>

      {/* Resumen */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 16 }}>
        <div style={{ ...card, padding: 24, background: 'linear-gradient(135deg, rgba(54,209,232,0.10), rgba(13,19,27,0.4) 55%)', border: '1px solid rgba(54,209,232,0.25)' }}>
          <span style={{ color: '#9AA7B4', fontSize: 15 }}>Valor total</span>
          <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 42, fontWeight: 600, color: '#fff', marginTop: 8, letterSpacing: '-1px' }}>{fmtMoney(totalValue)}</div>
          <div style={{ marginTop: 6, fontSize: 16, color: dayUp ? UP : DOWN, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600 }}>
            {dayUp ? '▲' : '▼'} {fmtMoney(Math.abs(dayChange))} ({dayUp ? '+' : '-'}{Math.abs(dayPct).toFixed(2)}%) hoy
          </div>
        </div>
        <SummaryCard label="Costo invertido" value={fmtMoney(totalCost)} sub="Base de costo total" />
        <SummaryCard label="Ganancia total" value={`${up ? '+' : ''}${fmtMoney(totalGain)}`} sub={`${up ? '+' : ''}${totalGainPct.toFixed(2)}% de retorno`} color={up ? UP : DOWN} />
        <SummaryCard label="Mejor posición" value={bestMover(rows).s.ticker} sub={`${bestMover(rows).gainPct >= 0 ? '+' : ''}${bestMover(rows).gainPct.toFixed(1)}% de ganancia`} color={UP} />
      </div>

      {/* Distribución + holdings */}
      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 20, alignItems: 'start' }}>
        <div style={{ ...card, padding: 24 }}>
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 19, fontWeight: 600, margin: '0 0 18px', color: '#fff' }}>Distribución por sector</h3>
          <div style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
            <DonutChart slices={slices} size={200} stroke={26} />
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', textAlign: 'center' }}>
              <div style={{ fontSize: 13, color: '#6B7A89' }}>Sectores</div>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 28, fontWeight: 600, color: '#fff' }}>{slices.length}</div>
            </div>
          </div>
          <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
            {slices.map((sl, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 15 }}>
                <span style={{ width: 11, height: 11, borderRadius: 3, background: sl.color }} />
                <span style={{ color: '#C2CCD6', flex: 1 }}>{sl.label}</span>
                <span style={{ color: '#7E8B99', fontFamily: "'Space Grotesk', sans-serif" }}>{((sl.value / totalValue) * 100).toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ ...card, padding: '10px 14px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2.2fr 1fr 1.2fr 1.2fr 1.2fr', gap: 16, padding: '14px 18px', color: '#6B7A89', fontSize: 13.5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #161F2A' }}>
            <span>Activo</span><span style={{ textAlign: 'right' }}>Acciones</span><span style={{ textAlign: 'right' }}>Precio</span><span style={{ textAlign: 'right' }}>Valor</span><span style={{ textAlign: 'right' }}>Ganancia/Pérdida</span>
          </div>
          {rows.map((r, i) => {
            const up = r.gain >= 0;
            return (
              <div key={i} onClick={() => onOpen(r.ticker)} className="nv-row" style={{ display: 'grid', gridTemplateColumns: '2.2fr 1fr 1.2fr 1.2fr 1.2fr', gap: 16, padding: '14px 18px', alignItems: 'center', cursor: 'pointer', borderRadius: 12, border: '1px solid transparent' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
                  <Glyph stock={r.s} size={42} />
                  <div>
                    <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 16, color: '#EAF0F5' }}>{r.s.ticker}</div>
                    <div style={{ fontSize: 13.5, color: '#6B7A89' }}>{r.s.sector}</div>
                  </div>
                </div>
                <div style={{ textAlign: 'right', fontFamily: "'Space Grotesk', sans-serif", fontSize: 16, color: '#C2CCD6' }}>{r.shares}</div>
                <div style={{ textAlign: 'right', fontFamily: "'Space Grotesk', sans-serif", fontSize: 16, color: '#C2CCD6' }}>{fmtMoney(r.s.price)}</div>
                <div style={{ textAlign: 'right', fontFamily: "'Space Grotesk', sans-serif", fontSize: 16, fontWeight: 600, color: '#EAF0F5' }}>{fmtMoney(r.value)}</div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 16, fontWeight: 600, color: up ? UP : DOWN }}>{up ? '+' : ''}{fmtMoney(r.gain)}</div>
                  <div style={{ fontSize: 13.5, color: up ? UP : DOWN, opacity: 0.85 }}>{up ? '+' : ''}{r.gainPct.toFixed(2)}%</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function bestMover(rows) {
  return [...rows].sort((a, b) => b.gainPct - a.gainPct)[0];
}

function SummaryCard({ label, value, sub, color }) {
  return (
    <div style={{ ...card, padding: 24, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <span style={{ color: '#9AA7B4', fontSize: 15 }}>{label}</span>
      <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 28, fontWeight: 600, color: color || '#fff', marginTop: 8 }}>{value}</div>
      <div style={{ marginTop: 5, fontSize: 14, color: color || '#6B7A89' }}>{sub}</div>
    </div>
  );
}

// ---------- WATCHLIST ----------
function WatchlistScreen({ list, onOpen, onRemove, onAddClick }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 34, fontWeight: 600, margin: 0, color: '#fff' }}>Lista de seguimiento</h1>
          <div style={{ color: '#6B7A89', fontSize: 16, marginTop: 4 }}>{list.length} acciones en seguimiento</div>
        </div>
        <button onClick={onAddClick} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 20px', borderRadius: 12, background: 'rgba(54,209,232,0.10)', border: '1px solid rgba(54,209,232,0.4)', color: ACCENT, fontFamily: "'Space Grotesk', sans-serif", fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>
          <Icon name="plus" size={18} color={ACCENT} /> Añadir acción
        </button>
      </div>

      <div style={{ ...card, padding: '10px 14px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2.4fr 1fr 1.1fr 1.3fr auto', gap: 16, padding: '14px 18px', color: '#6B7A89', fontSize: 13.5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #161F2A' }}>
          <span>Activo</span><span style={{ textAlign: 'center' }}>Tendencia</span><span style={{ textAlign: 'right' }}>Precio</span><span style={{ textAlign: 'right' }}>Variación</span><span></span>
        </div>
        {list.map(t => (
          <StockRow key={t} ticker={t} onOpen={onOpen}
            action={
              <button onClick={(e) => { e.stopPropagation(); onRemove(t); }} title="Quitar" style={{ width: 36, height: 36, borderRadius: 9, background: 'transparent', border: '1px solid #1d2733', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }} className="nv-trash">
                <Icon name="trash" size={17} color="#6B7A89" />
              </button>
            } />
        ))}
        {list.length === 0 && (
          <div style={{ padding: '50px', textAlign: 'center', color: '#6B7A89' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}><Icon name="star" size={36} color="#2a3744" /></div>
            Tu lista está vacía. Añade acciones para seguir su evolución.
          </div>
        )}
      </div>
    </div>
  );
}

// ---------- BÚSQUEDA (overlay) ----------
function SearchOverlay({ open, onClose, onOpen, watchlist, onToggleWatch }) {
  const [q, setQ] = useState('');
  const inputRef = useRef(null);
  useEffect(() => { if (open && inputRef.current) inputRef.current.focus(); }, [open]);
  useEffect(() => {
    const h = e => { if (e.key === 'Escape') onClose(); };
    if (open) window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [open]);

  if (!open) return null;
  const all = window.NOVA.list();
  const ql = q.trim().toLowerCase();
  const results = ql ? all.filter(s => s.ticker.toLowerCase().includes(ql) || s.name.toLowerCase().includes(ql) || s.sector.toLowerCase().includes(ql)) : [];
  const trending = ['NVDA', 'AAPL', 'TSLA', 'AMD', 'MSFT'];

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(4,7,11,0.72)', backdropFilter: 'blur(6px)', zIndex: 50, display: 'flex', justifyContent: 'center', paddingTop: 90 }}>
      <div onClick={e => e.stopPropagation()} style={{ width: 'min(760px, 92vw)', height: 'fit-content', maxHeight: '80vh', ...card, borderRadius: 20, overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: '0 30px 80px rgba(0,0,0,0.6)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '20px 24px', borderBottom: '1px solid #18222E' }}>
          <Icon name="search" size={22} color={ACCENT} />
          <input ref={inputRef} value={q} onChange={e => setQ(e.target.value)} placeholder="Buscar empresa o ticker (ej. AAPL, Tesla, NVIDIA)" style={{ flex: 1, background: 'none', border: 'none', outline: 'none', color: '#fff', fontSize: 19, fontFamily: "'Manrope', sans-serif" }} />
          <button onClick={onClose} style={{ width: 34, height: 34, borderRadius: 8, background: '#111923', border: '1px solid #1d2733', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Icon name="x" size={16} color="#7E8B99" /></button>
        </div>
        <div style={{ overflowY: 'auto', padding: '8px 12px 16px' }}>
          {!ql && (
            <>
              <div style={{ padding: '14px 14px 8px', color: '#6B7A89', fontSize: 13.5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', display: 'flex', alignItems: 'center', gap: 7 }}>
                <Icon name="pulse" size={15} color={DOWN} /> Tendencia hoy
              </div>
              {trending.map(t => <SearchResult key={t} ticker={t} onOpen={onOpen} watchlist={watchlist} onToggleWatch={onToggleWatch} />)}
            </>
          )}
          {ql && results.length === 0 && (
            <div style={{ padding: '40px', textAlign: 'center', color: '#6B7A89' }}>Sin resultados para "{q}"</div>
          )}
          {ql && results.map(s => <SearchResult key={s.ticker} ticker={s.ticker} onOpen={onOpen} watchlist={watchlist} onToggleWatch={onToggleWatch} />)}
        </div>
      </div>
    </div>
  );
}

function SearchResult({ ticker, onOpen, watchlist, onToggleWatch }) {
  const s = window.NOVA.STOCKS[ticker];
  const up = s.change >= 0;
  const watched = watchlist.includes(ticker);
  return (
    <div onClick={() => onOpen(ticker)} className="nv-row" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '13px 14px', borderRadius: 12, cursor: 'pointer', border: '1px solid transparent' }}>
      <Glyph stock={s} size={42} />
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 16, color: '#EAF0F5' }}>{s.ticker} <span style={{ color: '#6B7A89', fontWeight: 400, fontSize: 14 }}>· {s.exchange}</span></div>
        <div style={{ fontSize: 14, color: '#6B7A89' }}>{s.name}</div>
      </div>
      <div style={{ textAlign: 'right' }}>
        <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 16, color: '#EAF0F5' }}>{fmtMoney(s.price)}</div>
        <div style={{ fontSize: 14, color: up ? UP : DOWN }}>{up ? '+' : ''}{s.changePct.toFixed(2)}%</div>
      </div>
      <button onClick={e => { e.stopPropagation(); onToggleWatch(ticker); }} title={watched ? 'Quitar de seguimiento' : 'Seguir'} style={{ width: 38, height: 38, borderRadius: 9, background: watched ? 'rgba(54,209,232,0.10)' : 'transparent', border: `1px solid ${watched ? 'rgba(54,209,232,0.4)' : '#1d2733'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
        <Icon name="star" size={18} color={watched ? ACCENT : '#6B7A89'} />
      </button>
    </div>
  );
}

Object.assign(window, { PortfolioScreen, WatchlistScreen, SearchOverlay, StockRow });
