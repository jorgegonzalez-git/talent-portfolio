const stocks = {
  AAPL: {
    name: "Apple Inc.",
    ticker: "AAPL",
    sector: "NASDAQ · Tecnologia",
    price: 196.45,
    change: 1.24,
    performance: {
      "1H": 0.42,
      "4H": 0.91,
      "1D": 1.24,
      "1S": 3.86
    },
    metrics: [
      ["Capitalizacion", "$2.98 T", "+0.8%"],
      ["Volumen", "58.4 M", "alto"],
      ["Dividendos", "0.51%", "trimestral"],
      ["P/E", "30.6", "premium"],
      ["Beta", "1.13", "moderado"],
      ["EPS", "$6.43", "+7.1%"]
    ],
    chart: {
      "1H": [192.8, 193.2, 193.0, 193.8, 194.1, 194.0, 194.7, 195.1, 194.9, 195.8, 196.45],
      "4H": [190.4, 191.6, 191.1, 192.9, 193.6, 192.8, 194.4, 195.2, 194.8, 196.0, 196.45],
      "1D": [188.7, 189.4, 190.1, 189.8, 191.2, 192.5, 192.1, 193.9, 195.0, 194.6, 196.45],
      "1S": [181.3, 183.8, 182.4, 186.9, 188.2, 187.5, 190.7, 193.1, 191.8, 194.2, 196.45]
    },
    news: [
      ["Apple acelera su apuesta por servicios con nuevos ingresos recurrentes", "Analistas elevan expectativas despues de resultados solidos en margen y retencion.", "Mercados", "Hace 24 min"],
      ["La demanda de iPhone mantiene presion positiva en proveedores clave", "La cadena de suministro reporta ordenes estables para el siguiente trimestre.", "Tecnologia", "Hace 1 h"],
      ["Wall Street revisa objetivos para Apple antes de la proxima conferencia", "El mercado sigue atento a IA, recompras y crecimiento internacional.", "Analisis", "Hace 3 h"]
    ]
  },
  TSLA: {
    name: "Tesla Inc.",
    ticker: "TSLA",
    sector: "NASDAQ · Automotriz",
    price: 342.18,
    change: -0.86,
    performance: {
      "1H": -0.18,
      "4H": 0.27,
      "1D": -0.86,
      "1S": 4.2
    },
    metrics: [
      ["Capitalizacion", "$1.09 T", "-0.6%"],
      ["Volumen", "97.2 M", "alto"],
      ["Dividendos", "0.00%", "sin pago"],
      ["P/E", "92.4", "crecimiento"],
      ["Beta", "2.05", "volatil"],
      ["Margen", "7.8%", "-1.1%"]
    ],
    chart: {
      "1H": [346, 345.2, 344.7, 345.1, 343.8, 344.0, 342.9, 343.4, 342.1, 342.8, 342.18],
      "4H": [338, 340, 339, 343, 344, 342, 345, 346, 343, 344, 342.18],
      "1D": [350, 348, 347, 344, 346, 343, 341, 342, 340, 343, 342.18],
      "1S": [320, 326, 331, 329, 337, 340, 345, 352, 348, 344, 342.18]
    },
    news: [
      ["Tesla ajusta produccion mientras el mercado mide demanda global", "Inversionistas observan margenes y entregas del trimestre.", "Autos", "Hace 18 min"],
      ["Competencia en vehiculos electricos aumenta presion en precios", "Nuevos modelos asiaticos intensifican la pelea por participacion.", "Industria", "Hace 2 h"],
      ["Analistas debaten valor de software y robotaxi en la tesis de Tesla", "La volatilidad continua elevada en los ultimos reportes.", "Analisis", "Hace 4 h"]
    ]
  },
  MSFT: {
    name: "Microsoft Corp.",
    ticker: "MSFT",
    sector: "NASDAQ · Software",
    price: 478.09,
    change: 0.73,
    performance: {
      "1H": 0.22,
      "4H": 0.61,
      "1D": 0.73,
      "1S": 2.44
    },
    metrics: [
      ["Capitalizacion", "$3.55 T", "+1.0%"],
      ["Volumen", "22.8 M", "normal"],
      ["Dividendos", "0.68%", "trimestral"],
      ["P/E", "36.9", "premium"],
      ["Beta", "0.91", "defensivo"],
      ["Cloud", "+21%", "Azure"]
    ],
    chart: {
      "1H": [474.2, 474.7, 474.3, 475.8, 476.1, 475.9, 476.8, 477.1, 477.8, 477.3, 478.09],
      "4H": [468, 470, 471, 473, 472, 474, 475, 476, 477, 476.2, 478.09],
      "1D": [464, 466, 468, 467, 469, 471, 472.5, 474, 475.6, 476.8, 478.09],
      "1S": [452, 456, 458, 461, 465, 466, 469, 471, 474, 476, 478.09]
    },
    news: [
      ["Microsoft extiende ventaja en nube con demanda de IA empresarial", "Azure conserva crecimiento robusto entre grandes cuentas.", "Cloud", "Hace 37 min"],
      ["Clientes corporativos aumentan gasto en herramientas de productividad", "La integracion de IA impulsa paquetes premium.", "Software", "Hace 2 h"],
      ["El mercado premia visibilidad de ingresos recurrentes en Microsoft", "La compania mantiene perfil defensivo dentro de mega caps.", "Analisis", "Hace 5 h"]
    ]
  },
  NVDA: {
    name: "NVIDIA Corp.",
    ticker: "NVDA",
    sector: "NASDAQ · Semiconductores",
    price: 141.72,
    change: 2.18,
    performance: {
      "1H": 0.77,
      "4H": 1.82,
      "1D": 2.18,
      "1S": 5.94
    },
    metrics: [
      ["Capitalizacion", "$3.48 T", "+2.3%"],
      ["Volumen", "211.3 M", "muy alto"],
      ["Dividendos", "0.03%", "bajo"],
      ["P/E", "48.1", "crecimiento"],
      ["Beta", "1.74", "alto"],
      ["Margen", "55.6%", "+4.4%"]
    ],
    chart: {
      "1H": [137.9, 138.4, 138.2, 139.6, 140.1, 139.8, 140.9, 141.2, 140.8, 141.4, 141.72],
      "4H": [134.6, 135.8, 136.7, 138.1, 137.9, 139.4, 140.2, 139.8, 141.0, 141.4, 141.72],
      "1D": [132.4, 133.9, 135.1, 134.7, 137.3, 138.8, 137.6, 139.9, 140.8, 141.1, 141.72],
      "1S": [126.2, 128.5, 130.9, 131.4, 134.6, 136.2, 135.4, 138.8, 140.6, 139.9, 141.72]
    },
    news: [
      ["NVIDIA lidera repunte en semiconductores ligados a IA", "La demanda de aceleradores mantiene optimismo en el sector.", "Chips", "Hace 12 min"],
      ["Centros de datos siguen marcando el ritmo para fabricantes de GPUs", "El gasto de hyperscalers continua siendo el principal catalizador.", "IA", "Hace 1 h"],
      ["Analistas elevan estimaciones de margen para NVIDIA", "La mezcla de producto sostiene precios arriba de promedios historicos.", "Analisis", "Hace 2 h"]
    ]
  }
};

const state = {
  ticker: "AAPL",
  range: "1H",
  portfolio: JSON.parse(localStorage.getItem("nova-portfolio") || "[]")
};

const els = {
  searchForm: document.querySelector("#ticker-search"),
  searchInput: document.querySelector("#search-input"),
  suggestions: document.querySelector("#suggestions"),
  title: document.querySelector("#stock-title"),
  ticker: document.querySelector("#stock-ticker"),
  price: document.querySelector("#stock-price"),
  change: document.querySelector("#stock-change"),
  metrics: document.querySelector("#metrics-grid"),
  news: document.querySelector("#news-grid"),
  watchlist: document.querySelector("#watchlist"),
  addPortfolio: document.querySelector("#add-portfolio"),
  portfolioCount: document.querySelector("#portfolio-count"),
  portfolioModal: document.querySelector("#portfolio-modal"),
  openPortfolio: document.querySelector("#open-portfolio"),
  closePortfolio: document.querySelector("#close-portfolio"),
  portfolioList: document.querySelector("#portfolio-list"),
  rangeLabel: document.querySelector("#range-label"),
  rangePerformance: document.querySelector("#range-performance"),
  refreshNews: document.querySelector("#refresh-news"),
  canvas: document.querySelector("#price-chart")
};

function formatPrice(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(value);
}

function signedPercent(value) {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}

function currentStock() {
  return stocks[state.ticker];
}

function renderStock() {
  const stock = currentStock();
  document.title = `NOVA Markets | ${stock.ticker}`;
  document.querySelector(".stock-hero .eyebrow").textContent = stock.sector;
  els.title.textContent = stock.name;
  els.ticker.textContent = stock.ticker;
  els.price.textContent = formatPrice(stock.price);
  els.change.textContent = `${signedPercent(stock.change)} hoy`;
  els.change.className = `change ${stock.change >= 0 ? "positive" : "negative"}`;
  renderMetrics(stock);
  renderNews(stock);
  renderWatchlist();
  renderPortfolioState();
  drawChart();
}

function renderMetrics(stock) {
  els.metrics.innerHTML = stock.metrics.map(([label, value, note]) => `
    <article class="metric-card">
      <div>
        <span>${label}</span>
        <strong>${value}</strong>
      </div>
      <small>${note}</small>
    </article>
  `).join("");
}

function renderNews(stock) {
  const gradients = [
    "radial-gradient(circle at 28% 35%, rgba(62,232,255,.75), transparent 28%), linear-gradient(135deg, #15243e, #07111d)",
    "radial-gradient(circle at 70% 20%, rgba(57,255,157,.55), transparent 30%), linear-gradient(135deg, #102234, #070b15)",
    "radial-gradient(circle at 50% 50%, rgba(218,92,255,.5), transparent 30%), linear-gradient(135deg, #10182c, #050710)"
  ];

  els.news.innerHTML = stock.news.map(([title, summary, source, time], index) => `
    <article class="news-card">
      <div class="news-thumb" style="--thumb-pattern: ${gradients[index % gradients.length]}"></div>
      <div class="news-body">
        <h3>${title}</h3>
        <p>${summary}</p>
        <div class="news-meta">
          <span>${source}</span>
          <span>${time}</span>
        </div>
      </div>
    </article>
  `).join("");
}

function renderWatchlist() {
  els.watchlist.innerHTML = Object.values(stocks).map((stock) => `
    <button class="watch-row" type="button" data-ticker="${stock.ticker}" aria-label="Ver ${stock.name}">
      <span class="watch-symbol">${stock.ticker}</span>
      <span class="watch-name">${stock.name}</span>
      <span class="watch-price">
        <span>${formatPrice(stock.price)}</span>
        <small class="${stock.change >= 0 ? "positive" : "negative"}">${signedPercent(stock.change)}</small>
      </span>
    </button>
  `).join("");
}

function renderPortfolioState() {
  const isAdded = state.portfolio.includes(state.ticker);
  els.addPortfolio.classList.toggle("is-added", isAdded);
  els.addPortfolio.textContent = isAdded ? "En portafolio" : "Añadir al portafolio";
  els.portfolioCount.textContent = state.portfolio.length;
}

function renderPortfolioList() {
  if (state.portfolio.length === 0) {
    els.portfolioList.innerHTML = `<p class="empty-state">Todavia no hay empresas guardadas.</p>`;
    return;
  }

  els.portfolioList.innerHTML = state.portfolio.map((ticker) => {
    const stock = stocks[ticker];
    return `
      <article class="portfolio-item">
        <div>
          <strong>${stock.ticker}</strong>
          <p>${stock.name}</p>
        </div>
        <button class="remove-button" type="button" data-remove="${stock.ticker}">Quitar</button>
      </article>
    `;
  }).join("");
}

function savePortfolio() {
  localStorage.setItem("nova-portfolio", JSON.stringify(state.portfolio));
}

function setTicker(ticker) {
  if (!stocks[ticker]) return;
  state.ticker = ticker;
  state.range = "1H";
  document.querySelectorAll(".range-button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.range === state.range);
  });
  els.searchInput.value = "";
  els.suggestions.classList.remove("is-open");
  renderStock();
}

function setRange(range) {
  state.range = range;
  document.querySelectorAll(".range-button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.range === range);
  });
  drawChart();
}

function drawChart() {
  const stock = currentStock();
  const values = stock.chart[state.range];
  const canvas = els.canvas;
  const context = canvas.getContext("2d");
  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;

  canvas.width = Math.floor(rect.width * ratio);
  canvas.height = Math.floor(rect.height * ratio);
  context.scale(ratio, ratio);

  const width = rect.width;
  const height = rect.height;
  const padding = { top: 48, right: 34, bottom: 44, left: 56 };
  const min = Math.min(...values) * 0.996;
  const max = Math.max(...values) * 1.004;
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;

  context.clearRect(0, 0, width, height);

  context.strokeStyle = "rgba(116, 240, 255, 0.12)";
  context.lineWidth = 1;
  for (let i = 0; i <= 4; i += 1) {
    const y = padding.top + (plotHeight / 4) * i;
    context.beginPath();
    context.moveTo(padding.left, y);
    context.lineTo(width - padding.right, y);
    context.stroke();
  }

  const points = values.map((value, index) => {
    const x = padding.left + (plotWidth / (values.length - 1)) * index;
    const y = padding.top + plotHeight - ((value - min) / (max - min)) * plotHeight;
    return { x, y, value };
  });

  const gradient = context.createLinearGradient(0, padding.top, 0, height - padding.bottom);
  gradient.addColorStop(0, "rgba(62, 232, 255, 0.34)");
  gradient.addColorStop(1, "rgba(57, 255, 157, 0)");

  context.beginPath();
  points.forEach((point, index) => {
    if (index === 0) context.moveTo(point.x, point.y);
    else context.lineTo(point.x, point.y);
  });
  context.lineTo(width - padding.right, height - padding.bottom);
  context.lineTo(padding.left, height - padding.bottom);
  context.closePath();
  context.fillStyle = gradient;
  context.fill();

  context.shadowColor = "rgba(62, 232, 255, 0.7)";
  context.shadowBlur = 18;
  context.strokeStyle = "#3ee8ff";
  context.lineWidth = 3;
  context.beginPath();
  points.forEach((point, index) => {
    if (index === 0) context.moveTo(point.x, point.y);
    else context.lineTo(point.x, point.y);
  });
  context.stroke();
  context.shadowBlur = 0;

  const last = points[points.length - 1];
  context.fillStyle = "#39ff9d";
  context.beginPath();
  context.arc(last.x, last.y, 5, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "rgba(238, 249, 255, 0.7)";
  context.font = "12px Inter, system-ui, sans-serif";
  context.fillText(formatPrice(max), 12, padding.top + 4);
  context.fillText(formatPrice(min), 12, height - padding.bottom);

  els.rangeLabel.textContent = state.range;
  els.rangePerformance.textContent = signedPercent(stock.performance[state.range]);
  els.rangePerformance.className = stock.performance[state.range] >= 0 ? "positive" : "negative";
}

function renderSuggestions(query) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    els.suggestions.classList.remove("is-open");
    return;
  }

  const matches = Object.values(stocks).filter((stock) => {
    return stock.ticker.toLowerCase().includes(normalized) || stock.name.toLowerCase().includes(normalized);
  });

  els.suggestions.innerHTML = matches.map((stock) => `
    <button class="suggestion" type="button" data-ticker="${stock.ticker}">
      <span>${stock.name}</span>
      <strong>${stock.ticker}</strong>
    </button>
  `).join("");
  els.suggestions.classList.toggle("is-open", matches.length > 0);
}

document.querySelectorAll(".range-button").forEach((button) => {
  button.addEventListener("click", () => setRange(button.dataset.range));
});

els.searchInput.addEventListener("input", (event) => renderSuggestions(event.target.value));

els.searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = els.searchInput.value.trim().toUpperCase();
  const match = Object.values(stocks).find((stock) => {
    return stock.ticker === query || stock.name.toUpperCase().includes(query);
  });
  if (match) setTicker(match.ticker);
});

els.suggestions.addEventListener("click", (event) => {
  const button = event.target.closest("[data-ticker]");
  if (button) setTicker(button.dataset.ticker);
});

els.watchlist.addEventListener("click", (event) => {
  const button = event.target.closest("[data-ticker]");
  if (button) setTicker(button.dataset.ticker);
});

els.addPortfolio.addEventListener("click", () => {
  if (state.portfolio.includes(state.ticker)) {
    state.portfolio = state.portfolio.filter((ticker) => ticker !== state.ticker);
  } else {
    state.portfolio = [...state.portfolio, state.ticker];
  }
  savePortfolio();
  renderPortfolioState();
  renderPortfolioList();
});

els.openPortfolio.addEventListener("click", () => {
  renderPortfolioList();
  els.portfolioModal.showModal();
});

els.closePortfolio.addEventListener("click", () => els.portfolioModal.close());

els.portfolioList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  state.portfolio = state.portfolio.filter((ticker) => ticker !== button.dataset.remove);
  savePortfolio();
  renderPortfolioState();
  renderPortfolioList();
});

els.refreshNews.addEventListener("click", () => {
  const stock = currentStock();
  stock.news = [...stock.news.slice(1), stock.news[0]];
  renderNews(stock);
});

window.addEventListener("resize", () => {
  window.requestAnimationFrame(drawChart);
});

renderStock();
