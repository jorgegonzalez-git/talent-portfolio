/* ===========================================================
   NOVA — App shell, navegación y estado
   =========================================================== */
const { useState: useS } = React;

function Logo({ onClick }) {
  return (
    <div onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: 2, cursor: 'pointer', userSelect: 'none' }}>
      <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 30, letterSpacing: '1px', color: ACCENT, textShadow: '0 0 22px rgba(54,209,232,0.5)' }}>NOVA</span>
    </div>
  );
}

function TopBar({ onSearch, nav, setNav, onHome }) {
  const items = [
    { id: 'portfolio', label: 'Portafolio', icon: 'briefcase' },
    { id: 'watchlist', label: 'Seguimiento', icon: 'star' },
  ];
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 28, padding: '0 0 4px' }}>
      <Logo onClick={onHome} />
      <button onClick={onSearch} style={{
        flex: 1, maxWidth: 720, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 14,
        padding: '15px 22px', borderRadius: 14, cursor: 'text', textAlign: 'left',
        background: '#0A0F16', border: '1px solid #18222E', color: '#5d6b79',
        fontSize: 17, fontFamily: "'Manrope', sans-serif",
      }}>
        <Icon name="search" size={21} color="#5d6b79" />
        Buscar empresa o ticker (ej. AAPL, Tesla, NVIDIA)
        <span style={{ marginLeft: 'auto', fontSize: 13, color: '#46566A', border: '1px solid #1d2733', borderRadius: 6, padding: '3px 8px', fontFamily: "'Space Grotesk', sans-serif" }}>⌘K</span>
      </button>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {items.map(it => {
          const active = nav === it.id;
          return (
            <button key={it.id} onClick={() => setNav(it.id)} style={{
              display: 'flex', alignItems: 'center', gap: 9, padding: '11px 18px', borderRadius: 12, cursor: 'pointer',
              background: active ? 'rgba(54,209,232,0.10)' : 'transparent',
              border: `1px solid ${active ? 'rgba(54,209,232,0.35)' : 'transparent'}`,
              color: active ? ACCENT : '#9AA7B4', fontFamily: "'Space Grotesk', sans-serif", fontSize: 16, fontWeight: 600,
            }}>
              <Icon name={it.icon} size={19} color={active ? ACCENT : '#9AA7B4'} /> {it.label}
            </button>
          );
        })}
        <div style={{ position: 'relative', marginLeft: 6 }}>
          <div style={{ width: 46, height: 46, borderRadius: '50%', background: 'radial-gradient(120% 120% at 30% 20%, #1c2530, #0c1118)', border: '1px solid #222d3a', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <Icon name="user" size={22} color="#9AA7B4" />
          </div>
          <span style={{ position: 'absolute', top: 2, right: 2, width: 11, height: 11, borderRadius: '50%', background: DOWN, border: '2px solid #070A0F' }} />
        </div>
      </div>
    </div>
  );
}

function Toast({ msg }) {
  if (!msg) return null;
  return (
    <div style={{ position: 'fixed', bottom: 32, left: '50%', transform: 'translateX(-50%)', zIndex: 60, display: 'flex', alignItems: 'center', gap: 12, padding: '15px 24px', borderRadius: 14, background: 'linear-gradient(180deg,#0E1620,#0A0F16)', border: '1px solid rgba(54,209,232,0.4)', boxShadow: '0 14px 40px rgba(0,0,0,0.5)', animation: 'novaToast .3s ease' }}>
      <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(52,226,155,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="arrowUpRight" size={16} color={UP} stroke={2.4} />
      </div>
      <span style={{ color: '#EAF0F5', fontSize: 16, fontFamily: "'Manrope', sans-serif" }}>{msg}</span>
    </div>
  );
}

function App() {
  const [nav, setNav] = useS('portfolio');           // portfolio | watchlist | detail
  const [ticker, setTicker] = useS('AAPL');
  const [range, setRange] = useS('1D');
  const [searchOpen, setSearchOpen] = useS(false);
  const [owned, setOwned] = useS(() => window.NOVA.HOLDINGS.map(h => h.ticker));
  const [watch, setWatch] = useS(() => [...window.NOVA.WATCHLIST]);
  const [toast, setToast] = useS('');

  const showToast = (m) => { setToast(m); clearTimeout(window.__nt); window.__nt = setTimeout(() => setToast(''), 2600); };

  const openStock = (t) => { setTicker(t); setNav('detail'); setSearchOpen(false); window.scrollTo({ top: 0 }); };
  const addToPortfolio = (t) => {
    if (owned.includes(t)) { showToast(`${t} ya está en tu portafolio`); return; }
    setOwned([...owned, t]); showToast(`${t} añadido a tu portafolio`);
  };
  const toggleWatch = (t) => {
    setWatch(w => w.includes(t) ? w.filter(x => x !== t) : [...w, t]);
  };

  useEffect(() => {
    const h = e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearchOpen(true); } };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  return (
    <div style={{ maxWidth: 1480, margin: '0 auto', padding: '26px 32px 60px', display: 'flex', flexDirection: 'column', gap: 26 }}>
      <TopBar onSearch={() => setSearchOpen(true)} nav={nav === 'detail' ? '' : nav} setNav={setNav} onHome={() => setNav('portfolio')} />

      {nav === 'detail' && (
        <DetailScreen ticker={ticker} range={range} setRange={setRange} onAdd={addToPortfolio} owned={owned.includes(ticker)} onOpen={openStock} />
      )}
      {nav === 'portfolio' && <PortfolioScreen onOpen={openStock} />}
      {nav === 'watchlist' && (
        <WatchlistScreen list={watch} onOpen={openStock} onRemove={toggleWatch} onAddClick={() => setSearchOpen(true)} />
      )}

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} onOpen={openStock} watchlist={watch} onToggleWatch={toggleWatch} />
      <Toast msg={toast} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
