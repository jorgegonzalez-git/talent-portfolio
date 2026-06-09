# NOVA — Prototipo de portafolio bursátil

Prototipo interactivo (HTML + React vía Babel in-browser) de una app de gestión de
acciones de bolsa. Cuatro pantallas conectadas: Portafolio, Detalle, Watchlist y Búsqueda.

## Cómo correrlo
No requiere build. Sirve la carpeta con cualquier servidor estático y abre `NOVA Portafolio.html`:

```bash
npx serve .
# o
python3 -m http.server 8000
```

Luego abre `http://localhost:8000/NOVA%20Portafolio.html`.

> Nota: ábrelo a través de un servidor (no con `file://`) porque los `.jsx` se cargan
> como scripts externos y el navegador bloquea esas peticiones en `file://`.

## Estructura de archivos
- `NOVA Portafolio.html` — documento principal. Carga React 18.3.1, ReactDOM y Babel
  standalone, y luego los scripts del proyecto en orden. Contiene todo el CSS global.
- `nova-data.js` — datos mock: catálogo de empresas (`STOCKS`), holdings, watchlist,
  noticias y generadores deterministas de series de precio / sparklines. Expone `window.NOVA`.
- `nova-charts.jsx` — componentes SVG: `PriceChart` (gráfico intradía con glow),
  `Sparkline`, `DonutChart`, `Glyph` (monograma de empresa). Define `ACCENT/UP/DOWN`.
- `nova-detail.jsx` — pantalla de Detalle de una acción + `Icon`, helpers (`fmtMoney`),
  estilo de tarjeta (`card`) y `RangeTabs`.
- `nova-screens.jsx` — `PortfolioScreen`, `WatchlistScreen`, `SearchOverlay` y `StockRow`.
- `nova-app.jsx` — shell, `TopBar`, navegación, estado global y montaje del `App`.

## Notas de arquitectura
- Cada `<script type="text/babel">` se transpila en su propio scope. Por eso los
  componentes se comparten exportándolos a `window` con `Object.assign(window, {...})`
  al final de cada archivo. Si agregas componentes nuevos, recuerda exportarlos.
- El estado vive en `App` (nova-app.jsx): pantalla activa, ticker seleccionado, rango
  del gráfico, holdings (`owned`), watchlist (`watch`) y toasts.
- Las series de precio son deterministas (seed por ticker) para que no cambien en cada render.

## Sistema de diseño
- Fondo `#070A0F`, tarjetas `#0D131B`→`#0A0F16` con borde `#18222E`.
- Acento cian `#36D1E8`. Ganancia `#34E29B`, pérdida `#FF4D6D`.
- Tipografías: **Space Grotesk** (títulos y cifras) + **Manrope** (texto/UI).

## Ideas de siguientes pasos
- Flujo de compra/venta con cantidad y confirmación de orden.
- Conectar datos reales (API de cotizaciones) reemplazando `nova-data.js`.
- Migrar a un proyecto con build (Vite + React) si se va a producción.
