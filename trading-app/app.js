/* ===== TRADING APP — app.js ===== */

// ─── MARKET DATA ────────────────────────────────────────────────────────────
const MARKET_DATA = {
  AAPL:  { name: 'Apple Inc.',        price: 182.63, change: 1.24,   changePct: 0.68,  volume: '58.2M', cap: '$2.81T', type: 'stocks', open: 181.39, high: 183.12, low: 180.95, pe: 28.4 },
  TSLA:  { name: 'Tesla Inc.',        price: 248.50, change: -5.30,  changePct: -2.09, volume: '112.4M',cap: '$791B',  type: 'stocks', open: 253.80, high: 255.10, low: 246.20, pe: 62.1 },
  MSFT:  { name: 'Microsoft Corp.',   price: 415.20, change: 3.80,   changePct: 0.92,  volume: '22.1M', cap: '$3.09T', type: 'stocks', open: 411.40, high: 416.50, low: 410.80, pe: 35.2 },
  GOOGL: { name: 'Alphabet Inc.',     price: 175.84, change: 2.14,   changePct: 1.23,  volume: '24.8M', cap: '$2.19T', type: 'stocks', open: 173.70, high: 176.20, low: 173.10, pe: 24.8 },
  AMZN:  { name: 'Amazon.com Inc.',   price: 198.12, change: -1.88,  changePct: -0.94, volume: '35.6M', cap: '$2.08T', type: 'stocks', open: 200.00, high: 200.50, low: 197.30, pe: 44.7 },
  NVDA:  { name: 'NVIDIA Corp.',      price: 875.40, change: 22.60,  changePct: 2.65,  volume: '48.9M', cap: '$2.16T', type: 'stocks', open: 852.80, high: 878.90, low: 850.20, pe: 68.3 },
  META:  { name: 'Meta Platforms',    price: 524.30, change: 8.70,   changePct: 1.69,  volume: '18.3M', cap: '$1.33T', type: 'stocks', open: 515.60, high: 526.10, low: 514.80, pe: 26.1 },
  BTC:   { name: 'Bitcoin',           price: 67420,  change: 1240,   changePct: 1.87,  volume: '$28.4B',cap: '$1.33T', type: 'crypto', open: 66180, high: 68100, low: 65900, pe: 'N/A' },
  ETH:   { name: 'Ethereum',          price: 3580,   change: -45,    changePct: -1.24, volume: '$14.2B',cap: '$430B',  type: 'crypto', open: 3625, high: 3650, low: 3540, pe: 'N/A' },
  SOL:   { name: 'Solana',            price: 182.40, change: 6.80,   changePct: 3.87,  volume: '$4.1B', cap: '$82B',   type: 'crypto', open: 175.60, high: 184.20, low: 174.80, pe: 'N/A' },
  SPY:   { name: 'SPDR S&P 500 ETF',  price: 524.80, change: 2.10,   changePct: 0.40,  volume: '68.4M', cap: '$490B',  type: 'etf',    open: 522.70, high: 525.40, low: 522.10, pe: 22.1 },
  QQQ:   { name: 'Invesco QQQ Trust', price: 448.60, change: 3.40,   changePct: 0.76,  volume: '42.1M', cap: '$220B',  type: 'etf',    open: 445.20, high: 449.30, low: 444.80, pe: 30.4 },
  AMD:   { name: 'Advanced Micro Dev',price: 168.90, change: -2.40,  changePct: -1.40, volume: '44.2M', cap: '$273B',  type: 'stocks', open: 171.30, high: 172.10, low: 167.80, pe: 42.6 },
  NFLX:  { name: 'Netflix Inc.',      price: 698.40, change: 12.30,  changePct: 1.79,  volume: '8.4M',  cap: '$299B',  type: 'stocks', open: 686.10, high: 700.20, low: 685.40, pe: 48.2 },
  DIS:   { name: 'Walt Disney Co.',   price: 112.50, change: -0.80,  changePct: -0.71, volume: '12.6M', cap: '$205B',  type: 'stocks', open: 113.30, high: 113.80, low: 111.90, pe: 35.8 },
};

// ─── APP STATE ───────────────────────────────────────────────────────────────
const state = {
  balance: 50000,
  currentPage: 'dashboard',
  orderSide: 'buy',
  modalSide: 'buy',
  chartSymbol: 'AAPL',
  chartTimeframe: '1D',
  watchlist: ['AAPL', 'TSLA', 'NVDA', 'BTC', 'ETH'],
  selectedWatchlistSymbol: null,
  marketFilter: 'all',
  orderFilter: 'all',
  moverTab: 'gainers',
  priceChart: null,
  allocationChart: null,
  liveData: JSON.parse(JSON.stringify(MARKET_DATA)),
  portfolio: {
    AAPL:  { shares: 20, avgCost: 170.50 },
    TSLA:  { shares: 5,  avgCost: 220.00 },
    NVDA:  { shares: 3,  avgCost: 750.00 },
    MSFT:  { shares: 8,  avgCost: 390.00 },
    META:  { shares: 6,  avgCost: 480.00 },
    BTC:   { shares: 0.15, avgCost: 55000 },
    ETH:   { shares: 2,  avgCost: 3200 },
  },
  orders: [
    { id: 1, date: '2026-02-18 09:32', symbol: 'AAPL',  type: 'Market', side: 'buy',  qty: 5,  price: 181.20, total: 906.00,   status: 'filled' },
    { id: 2, date: '2026-02-18 10:15', symbol: 'NVDA',  type: 'Limit',  side: 'buy',  qty: 2,  price: 870.00, total: 1740.00,  status: 'filled' },
    { id: 3, date: '2026-02-18 11:02', symbol: 'TSLA',  type: 'Market', side: 'sell', qty: 3,  price: 252.10, total: 756.30,   status: 'filled' },
    { id: 4, date: '2026-02-17 14:20', symbol: 'META',  type: 'Limit',  side: 'buy',  qty: 4,  price: 510.00, total: 2040.00,  status: 'filled' },
    { id: 5, date: '2026-02-17 15:45', symbol: 'BTC',   type: 'Market', side: 'buy',  qty: 0.05, price: 66200, total: 3310.00, status: 'filled' },
    { id: 6, date: '2026-02-16 09:10', symbol: 'AMZN',  type: 'Stop',   side: 'sell', qty: 2,  price: 195.00, total: 390.00,   status: 'cancelled' },
    { id: 7, date: '2026-02-16 13:30', symbol: 'GOOGL', type: 'Limit',  side: 'buy',  qty: 10, price: 172.00, total: 1720.00,  status: 'pending' },
  ],
};

// ─── UTILITIES ───────────────────────────────────────────────────────────────
const fmt = {
  currency: (n, decimals = 2) => {
    if (Math.abs(n) >= 1e12) return '$' + (n / 1e12).toFixed(2) + 'T';
    if (Math.abs(n) >= 1e9)  return '$' + (n / 1e9).toFixed(2) + 'B';
    if (Math.abs(n) >= 1e6)  return '$' + (n / 1e6).toFixed(2) + 'M';
    return '$' + n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  },
  pct: (n) => (n >= 0 ? '+' : '') + n.toFixed(2) + '%',
  num: (n) => n.toLocaleString('en-US'),
  sign: (n) => (n >= 0 ? '+' : '') + fmt.currency(n),
};

function showToast(msg, type = 'info') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = `toast show ${type}`;
  setTimeout(() => { toast.className = 'toast'; }, 3500);
}

function getPrice(symbol) {
  return state.liveData[symbol]?.price ?? 0;
}

// ─── CHART DATA GENERATION ───────────────────────────────────────────────────
function generateChartData(symbol, timeframe) {
  const base = state.liveData[symbol]?.price ?? 100;
  const configs = {
    '1D': { points: 78, interval: 5, volatility: 0.003 },
    '1W': { points: 35, interval: 1,  volatility: 0.008 },
    '1M': { points: 30, interval: 1,  volatility: 0.015 },
    '3M': { points: 90, interval: 1,  volatility: 0.012 },
    '1Y': { points: 52, interval: 7,  volatility: 0.02  },
  };
  const cfg = configs[timeframe] || configs['1D'];
  const labels = [];
  const prices = [];
  let price = base * (0.85 + Math.random() * 0.1);

  const now = new Date();
  for (let i = cfg.points; i >= 0; i--) {
    const d = new Date(now);
    if (timeframe === '1D') {
      d.setMinutes(d.getMinutes() - i * cfg.interval);
      labels.push(d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
    } else {
      d.setDate(d.getDate() - i * cfg.interval);
      labels.push(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
    }
    price += price * (Math.random() - 0.48) * cfg.volatility;
    price = Math.max(price, base * 0.5);
    prices.push(+price.toFixed(2));
  }
  // Ensure last price matches current
  prices[prices.length - 1] = base;
  return { labels, prices };
}

// ─── PRICE CHART ─────────────────────────────────────────────────────────────
function renderPriceChart(symbol, timeframe) {
  const { labels, prices } = generateChartData(symbol, timeframe);
  const isUp = prices[prices.length - 1] >= prices[0];
  const color = isUp ? '#3fb950' : '#f85149';
  const ctx = document.getElementById('priceChart').getContext('2d');

  if (state.priceChart) state.priceChart.destroy();

  state.priceChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        data: prices,
        borderColor: color,
        borderWidth: 2,
        pointRadius: 0,
        pointHoverRadius: 4,
        fill: true,
        backgroundColor: (ctx) => {
          const gradient = ctx.chart.ctx.createLinearGradient(0, 0, 0, 300);
          gradient.addColorStop(0, isUp ? 'rgba(63,185,80,0.2)' : 'rgba(248,81,73,0.2)');
          gradient.addColorStop(1, 'rgba(0,0,0,0)');
          return gradient;
        },
        tension: 0.3,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1c2128',
          borderColor: '#30363d',
          borderWidth: 1,
          titleColor: '#8b949e',
          bodyColor: '#e6edf3',
          callbacks: {
            label: (ctx) => ' ' + fmt.currency(ctx.parsed.y),
          }
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(48,54,61,0.5)', drawBorder: false },
          ticks: { color: '#8b949e', maxTicksLimit: 8, font: { size: 11 } },
        },
        y: {
          position: 'right',
          grid: { color: 'rgba(48,54,61,0.5)', drawBorder: false },
          ticks: { color: '#8b949e', font: { size: 11 }, callback: (v) => fmt.currency(v, 0) },
        }
      }
    }
  });
}

// ─── ALLOCATION CHART ─────────────────────────────────────────────────────────
function renderAllocationChart() {
  const ctx = document.getElementById('allocationChart').getContext('2d');
  const holdings = Object.entries(state.portfolio);
  const labels = [];
  const values = [];
  const colors = ['#388bfd','#3fb950','#f85149','#d29922','#bc8cff','#58a6ff','#56d364'];

  holdings.forEach(([sym, pos]) => {
    const val = pos.shares * getPrice(sym);
    labels.push(sym);
    values.push(+val.toFixed(2));
  });

  if (state.allocationChart) state.allocationChart.destroy();

  state.allocationChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data: values,
        backgroundColor: colors,
        borderColor: '#1c2128',
        borderWidth: 3,
        hoverOffset: 8,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1c2128',
          borderColor: '#30363d',
          borderWidth: 1,
          callbacks: {
            label: (ctx) => ` ${ctx.label}: ${fmt.currency(ctx.parsed)}`,
          }
        }
      },
      cutout: '65%',
    }
  });

  // Legend
  const legend = document.getElementById('allocationLegend');
  const total = values.reduce((a, b) => a + b, 0);
  legend.innerHTML = labels.map((lbl, i) => `
    <div class="legend-item">
      <span class="legend-label">
        <span class="legend-dot" style="background:${colors[i]}"></span>${lbl}
      </span>
      <span class="legend-value">${((values[i] / total) * 100).toFixed(1)}%</span>
    </div>
  `).join('');
}

// ─── MARKET MOVERS ────────────────────────────────────────────────────────────
function renderMovers(tab) {
  const list = document.getElementById('moversList');
  const sorted = Object.entries(state.liveData)
    .sort((a, b) => tab === 'gainers'
      ? b[1].changePct - a[1].changePct
      : a[1].changePct - b[1].changePct)
    .slice(0, 6);

  list.innerHTML = sorted.map(([sym, d]) => `
    <div class="mover-item" onclick="selectSymbol('${sym}')">
      <div>
        <div class="mover-symbol">${sym}</div>
        <div class="mover-name">${d.name}</div>
      </div>
      <div style="text-align:right">
        <div class="mover-price">${fmt.currency(d.price)}</div>
        <span class="mover-change ${d.changePct >= 0 ? 'positive' : 'negative'}">
          ${fmt.pct(d.changePct)}
        </span>
      </div>
    </div>
  `).join('');
}

// ─── RECENT TRADES ────────────────────────────────────────────────────────────
function renderRecentTrades() {
  const list = document.getElementById('recentTrades');
  const recent = [...state.orders].filter(o => o.status === 'filled').slice(0, 6);
  list.innerHTML = recent.map(o => `
    <div class="trade-item">
      <span class="trade-side ${o.side}">${o.side}</span>
      <div>
        <div class="trade-symbol">${o.symbol}</div>
        <div class="trade-details">${o.qty} shares @ ${fmt.currency(o.price)}</div>
      </div>
      <div style="text-align:right">
        <div class="trade-total">${fmt.currency(o.total)}</div>
        <div class="trade-time">${o.date.split(' ')[1]}</div>
      </div>
    </div>
  `).join('');
}

// ─── MARKETS TABLE ────────────────────────────────────────────────────────────
function renderMarketsTable(filter = 'all') {
  const tbody = document.getElementById('marketsTableBody');
  const entries = Object.entries(state.liveData)
    .filter(([, d]) => filter === 'all' || d.type === filter);

  tbody.innerHTML = entries.map(([sym, d]) => `
    <tr onclick="selectSymbol('${sym}')">
      <td>
        <div class="symbol-cell">
          <span class="symbol-name">${sym}</span>
          <span class="symbol-full">${d.type.toUpperCase()}</span>
        </div>
      </td>
      <td>${d.name}</td>
      <td>${fmt.currency(d.price)}</td>
      <td class="${d.change >= 0 ? 'change-positive' : 'change-negative'}">
        ${d.change >= 0 ? '+' : ''}${fmt.currency(Math.abs(d.change))}
      </td>
      <td class="${d.changePct >= 0 ? 'change-positive' : 'change-negative'}">
        ${fmt.pct(d.changePct)}
      </td>
      <td>${d.volume}</td>
      <td>${d.cap}</td>
      <td>
        <button class="btn btn-buy btn-sm" onclick="event.stopPropagation(); openQuickTrade('${sym}','buy')">Buy</button>
        <button class="btn btn-sell btn-sm" style="margin-left:4px" onclick="event.stopPropagation(); openQuickTrade('${sym}','sell')">Sell</button>
      </td>
    </tr>
  `).join('');
}

// ─── HOLDINGS TABLE ───────────────────────────────────────────────────────────
function renderHoldingsTable() {
  const tbody = document.getElementById('holdingsTableBody');
  tbody.innerHTML = Object.entries(state.portfolio).map(([sym, pos]) => {
    const price = getPrice(sym);
    const value = pos.shares * price;
    const cost = pos.shares * pos.avgCost;
    const pnl = value - cost;
    const pnlPct = ((pnl / cost) * 100);
    return `
      <tr onclick="selectSymbol('${sym}')">
        <td><strong>${sym}</strong></td>
        <td>${pos.shares}</td>
        <td>${fmt.currency(pos.avgCost)}</td>
        <td>${fmt.currency(price)}</td>
        <td>${fmt.currency(value)}</td>
        <td class="${pnl >= 0 ? 'change-positive' : 'change-negative'}">${fmt.sign(pnl)}</td>
        <td class="${pnlPct >= 0 ? 'change-positive' : 'change-negative'}">${fmt.pct(pnlPct)}</td>
        <td>
          <button class="btn btn-sell btn-sm" onclick="event.stopPropagation(); openQuickTrade('${sym}','sell')">Sell</button>
        </td>
      </tr>
    `;
  }).join('');
}

// ─── ORDERS TABLE ─────────────────────────────────────────────────────────────
function renderOrdersTable(filter = 'all') {
  const tbody = document.getElementById('ordersTableBody');
  const filtered = state.orders.filter(o => filter === 'all' || o.status === filter);
  tbody.innerHTML = filtered.map(o => `
    <tr>
      <td>${o.date}</td>
      <td><strong>${o.symbol}</strong></td>
      <td>${o.type}</td>
      <td><span class="trade-side ${o.side}">${o.side}</span></td>
      <td>${o.qty}</td>
      <td>${fmt.currency(o.price)}</td>
      <td>${fmt.currency(o.total)}</td>
      <td><span class="badge badge-${o.status}">${o.status}</span></td>
    </tr>
  `).join('');
}

// ─── WATCHLIST ────────────────────────────────────────────────────────────────
function renderWatchlist() {
  const container = document.getElementById('watchlistItems');
  container.innerHTML = state.watchlist.map(sym => {
    const d = state.liveData[sym];
    if (!d) return '';
    return `
      <div class="watchlist-item ${state.selectedWatchlistSymbol === sym ? 'active' : ''}"
           onclick="selectWatchlistSymbol('${sym}')">
        <div class="watchlist-item-left">
          <span class="watchlist-item-symbol">${sym}</span>
          <span class="watchlist-item-name">${d.name}</span>
        </div>
        <div class="watchlist-item-right">
          <span class="watchlist-item-price">${fmt.currency(d.price)}</span>
          <span class="${d.changePct >= 0 ? 'change-positive' : 'change-negative'}" style="font-size:0.8rem">
            ${fmt.pct(d.changePct)}
          </span>
        </div>
        <button class="watchlist-remove" onclick="event.stopPropagation(); removeFromWatchlist('${sym}')">✕</button>
      </div>
    `;
  }).join('');
}

function selectWatchlistSymbol(sym) {
  state.selectedWatchlistSymbol = sym;
  renderWatchlist();
  renderWatchlistDetail(sym);
}

function renderWatchlistDetail(sym) {
  const d = state.liveData[sym];
  if (!d) return;
  const title = document.getElementById('watchlistDetailTitle');
  const content = document.getElementById('watchlistDetailContent');
  title.textContent = `${sym} — ${d.name}`;
  content.innerHTML = `
    <div class="detail-header">
      <div>
        <div class="detail-price">${fmt.currency(d.price)}</div>
        <div class="detail-change ${d.changePct >= 0 ? 'change-positive' : 'change-negative'}">
          ${d.change >= 0 ? '+' : ''}${fmt.currency(Math.abs(d.change))} (${fmt.pct(d.changePct)}) today
        </div>
      </div>
      <div style="display:flex;gap:8px">
        <button class="btn btn-buy" onclick="openQuickTrade('${sym}','buy')">Buy</button>
        <button class="btn btn-sell" onclick="openQuickTrade('${sym}','sell')">Sell</button>
      </div>
    </div>
    <div class="detail-stats">
      <div class="detail-stat">
        <div class="detail-stat-label">Open</div>
        <div class="detail-stat-value">${fmt.currency(d.open)}</div>
      </div>
      <div class="detail-stat">
        <div class="detail-stat-label">High</div>
        <div class="detail-stat-value">${fmt.currency(d.high)}</div>
      </div>
      <div class="detail-stat">
        <div class="detail-stat-label">Low</div>
        <div class="detail-stat-value">${fmt.currency(d.low)}</div>
      </div>
      <div class="detail-stat">
        <div class="detail-stat-label">Volume</div>
        <div class="detail-stat-value">${d.volume}</div>
      </div>
      <div class="detail-stat">
        <div class="detail-stat-label">Market Cap</div>
        <div class="detail-stat-value">${d.cap}</div>
      </div>
      <div class="detail-stat">
        <div class="detail-stat-label">P/E Ratio</div>
        <div class="detail-stat-value">${d.pe}</div>
      </div>
    </div>
  `;
}

function removeFromWatchlist(sym) {
  state.watchlist = state.watchlist.filter(s => s !== sym);
  if (state.selectedWatchlistSymbol === sym) {
    state.selectedWatchlistSymbol = null;
    document.getElementById('watchlistDetailTitle').textContent = 'Select a symbol';
    document.getElementById('watchlistDetailContent').innerHTML = '<div class="empty-state">Click a symbol to view details</div>';
  }
  renderWatchlist();
  showToast(`${sym} removed from watchlist`, 'info');
}

// ─── PORTFOLIO STATS ──────────────────────────────────────────────────────────
function calcPortfolioValue() {
  return Object.entries(state.portfolio).reduce((sum, [sym, pos]) => {
    return sum + pos.shares * getPrice(sym);
  }, 0);
}

function calcPortfolioCost() {
  return Object.entries(state.portfolio).reduce((sum, [sym, pos]) => {
    return sum + pos.shares * pos.avgCost;
  }, 0);
}

function updateDashboardStats() {
  const portfolioVal = calcPortfolioValue();
  const totalVal = portfolioVal + state.balance;
  const cost = calcPortfolioCost();
  const pnl = portfolioVal - cost;
  const pnlPct = (pnl / cost) * 100;

  document.getElementById('totalPortfolio').textContent = fmt.currency(totalVal);
  document.getElementById('portfolioChange').textContent = `${fmt.sign(pnl)} (${fmt.pct(pnlPct)})`;
  document.getElementById('portfolioChange').className = `stat-change ${pnl >= 0 ? 'positive' : 'negative'}`;
  document.getElementById('openPositions').textContent = Object.keys(state.portfolio).length;
  document.getElementById('balanceDisplay').textContent = fmt.currency(state.balance);
  document.getElementById('availableCash').textContent = fmt.currency(state.balance);
}

// ─── ORDER EXECUTION ──────────────────────────────────────────────────────────
function executeOrder(symbol, side, qty, orderType, limitPrice) {
  symbol = symbol.toUpperCase().trim();
  const d = state.liveData[symbol];
  if (!d) { showToast(`Symbol "${symbol}" not found`, 'error'); return false; }
  if (qty <= 0) { showToast('Quantity must be greater than 0', 'error'); return false; }

  const price = orderType === 'limit' && limitPrice ? parseFloat(limitPrice) : d.price;
  const total = price * qty;

  if (side === 'buy') {
    if (total > state.balance) { showToast('Insufficient funds', 'error'); return false; }
    state.balance -= total;
    if (state.portfolio[symbol]) {
      const existing = state.portfolio[symbol];
      const newShares = existing.shares + qty;
      existing.avgCost = ((existing.shares * existing.avgCost) + (qty * price)) / newShares;
      existing.shares = newShares;
    } else {
      state.portfolio[symbol] = { shares: qty, avgCost: price };
    }
  } else {
    const pos = state.portfolio[symbol];
    if (!pos || pos.shares < qty) { showToast('Insufficient shares to sell', 'error'); return false; }
    state.balance += total;
    pos.shares -= qty;
    if (pos.shares <= 0) delete state.portfolio[symbol];
  }

  const order = {
    id: state.orders.length + 1,
    date: new Date().toLocaleString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
    symbol, type: orderType.charAt(0).toUpperCase() + orderType.slice(1),
    side, qty, price, total, status: 'filled',
  };
  state.orders.unshift(order);

  showToast(`✅ ${side.toUpperCase()} ${qty} ${symbol} @ ${fmt.currency(price)} — Total: ${fmt.currency(total)}`, 'success');
  updateDashboardStats();
  renderRecentTrades();
  if (state.currentPage === 'portfolio') { renderHoldingsTable(); renderAllocationChart(); }
  if (state.currentPage === 'orders') renderOrdersTable(state.orderFilter);
  return true;
}

// ─── QUICK TRADE MODAL ────────────────────────────────────────────────────────
function openQuickTrade(symbol, side) {
  state.modalSide = side;
  document.getElementById('modalSymbol').value = symbol;
  document.getElementById('modalQty').value = 1;
  updateModalSummary();
  document.querySelectorAll('#tradeModal .order-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.mtype === side);
  });
  document.getElementById('tradeModal').classList.add('visible');
}

function updateModalSummary() {
  const sym = document.getElementById('modalSymbol').value.toUpperCase().trim();
  const qty = parseFloat(document.getElementById('modalQty').value) || 0;
  const d = state.liveData[sym];
  document.getElementById('modalSummarySymbol').textContent = sym || '—';
  document.getElementById('modalSummaryPrice').textContent = d ? fmt.currency(d.price) : '—';
  document.getElementById('modalSummaryTotal').textContent = d ? fmt.currency(d.price * qty) : '—';
  const btn = document.getElementById('modalSubmit');
  btn.textContent = `${state.modalSide.charAt(0).toUpperCase() + state.modalSide.slice(1)} ${sym || ''}`;
  btn.className = `btn btn-${state.modalSide === 'buy' ? 'buy' : 'sell'} btn-full`;
}

// ─── SYMBOL SELECTION ─────────────────────────────────────────────────────────
function selectSymbol(sym) {
  state.chartSymbol = sym;
  document.getElementById('chartSymbol').value = sym;
  updateChartPriceInfo(sym);
  renderPriceChart(sym, state.chartTimeframe);
  navigateTo('dashboard');
  document.getElementById('orderSymbol').value = sym;
  updateOrderTotal();
}

function updateChartPriceInfo(sym) {
  const d = state.liveData[sym];
  if (!d) return;
  document.getElementById('chartCurrentPrice').textContent = fmt.currency(d.price);
  const chgEl = document.getElementById('chartPriceChange');
  chgEl.textContent = `${d.change >= 0 ? '+' : ''}${fmt.currency(Math.abs(d.change))} (${fmt.pct(d.changePct)})`;
  chgEl.className = `price-change ${d.changePct >= 0 ? 'positive' : 'negative'}`;
}

// ─── ORDER FORM ───────────────────────────────────────────────────────────────
function updateOrderTotal() {
  const sym = document.getElementById('orderSymbol').value.toUpperCase().trim();
  const qty = parseFloat(document.getElementById('orderQty').value) || 0;
  const d = state.liveData[sym];
  const price = d ? d.price : 0;
  document.getElementById('orderTotal').textContent = fmt.currency(price * qty);
  const btn = document.getElementById('submitOrder');
  btn.textContent = `${state.orderSide === 'buy' ? 'Buy' : 'Sell'} ${sym || ''}`;
  btn.className = `btn btn-${state.orderSide === 'buy' ? 'buy' : 'sell'} btn-full`;
}

// ─── SEARCH ───────────────────────────────────────────────────────────────────
function renderSearchResults(query) {
  const results = document.getElementById('searchResults');
  if (!query) { results.classList.remove('visible'); return; }
  const matches = Object.entries(state.liveData)
    .filter(([sym, d]) =>
      sym.includes(query.toUpperCase()) ||
      d.name.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 6);

  if (!matches.length) { results.classList.remove('visible'); return; }
  results.innerHTML = matches.map(([sym, d]) => `
    <div class="search-result-item" onclick="selectSymbol('${sym}'); document.getElementById('searchInput').value=''; document.getElementById('searchResults').classList.remove('visible')">
      <div>
        <span class="search-result-symbol">${sym}</span>
        <span class="search-result-name"> — ${d.name}</span>
      </div>
      <span class="search-result-price ${d.changePct >= 0 ? 'change-positive' : 'change-negative'}">
        ${fmt.currency(d.price)}
      </span>
    </div>
  `).join('');
  results.classList.add('visible');
}

// ─── NAVIGATION ───────────────────────────────────────────────────────────────
function navigateTo(page) {
  state.currentPage = page;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById(`page-${page}`).classList.add('active');
  document.querySelector(`[data-page="${page}"]`).classList.add('active');
  document.getElementById('pageTitle').textContent = page.charAt(0).toUpperCase() + page.slice(1);

  if (page === 'portfolio') { renderHoldingsTable(); renderAllocationChart(); }
  if (page === 'orders') renderOrdersTable(state.orderFilter);
  if (page === 'markets') renderMarketsTable(state.marketFilter);
  if (page === 'watchlist') renderWatchlist();
}

// ─── LIVE PRICE SIMULATION ────────────────────────────────────────────────────
function simulatePrices() {
  Object.entries(state.liveData).forEach(([sym, d]) => {
    const volatility = d.type === 'crypto' ? 0.003 : 0.001;
    const delta = d.price * (Math.random() - 0.499) * volatility;
    d.price = Math.max(d.price + delta, 0.01);
    d.price = +d.price.toFixed(d.price > 100 ? 2 : 4);
    d.change = +(d.price - MARKET_DATA[sym].price + MARKET_DATA[sym].change).toFixed(2);
    d.changePct = +((d.change / MARKET_DATA[sym].price) * 100).toFixed(2);
  });

  // Update chart price info
  updateChartPriceInfo(state.chartSymbol);
  updateDashboardStats();

  // Flash price updates in visible tables
  if (state.currentPage === 'markets') renderMarketsTable(state.marketFilter);
  if (state.currentPage === 'watchlist') renderWatchlist();
  if (state.currentPage === 'portfolio') renderHoldingsTable();
  if (state.currentPage === 'dashboard') renderMovers(state.moverTab);
}

// ─── TICKER TAPE ─────────────────────────────────────────────────────────────
function buildTickerTape() {
  const syms = ['AAPL','TSLA','MSFT','NVDA','META','GOOGL','AMZN','BTC','ETH','SOL','SPY','QQQ'];
  const tape = document.createElement('div');
  tape.className = 'ticker-tape';
  const inner = document.createElement('div');
  inner.className = 'ticker-inner';
  inner.id = 'tickerInner';

  const buildItems = () => syms.map(sym => {
    const d = state.liveData[sym];
    return `<span class="ticker-item">
      <span class="ticker-sym">${sym}</span>
      <span class="ticker-price">${fmt.currency(d.price)}</span>
      <span class="ticker-chg ${d.changePct >= 0 ? 'up' : 'down'}">${fmt.pct(d.changePct)}</span>
    </span>`;
  }).join('');

  inner.innerHTML = buildItems() + buildItems(); // duplicate for seamless loop
  tape.appendChild(inner);
  document.querySelector('.main-content').insertBefore(tape, document.querySelector('.topbar').nextSibling);

  setInterval(() => {
    inner.innerHTML = buildItems() + buildItems();
  }, 3000);
}

// ─── INIT ─────────────────────────────────────────────────────────────────────
function init() {
  // Navigation
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(item.dataset.page);
    });
  });

  // Chart symbol selector
  document.getElementById('chartSymbol').addEventListener('change', (e) => {
    state.chartSymbol = e.target.value;
    updateChartPriceInfo(state.chartSymbol);
    renderPriceChart(state.chartSymbol, state.chartTimeframe);
    document.getElementById('orderSymbol').value = state.chartSymbol;
    updateOrderTotal();
  });

  // Timeframe buttons
  document.querySelectorAll('.tf-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tf-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.chartTimeframe = btn.dataset.tf;
      renderPriceChart(state.chartSymbol, state.chartTimeframe);
    });
  });

  // Order side tabs
  document.querySelectorAll('.order-tab[data-type]').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.order-tab[data-type]').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      state.orderSide = tab.dataset.type;
      updateOrderTotal();
    });
  });

  // Order type change
  document.getElementById('orderType').addEventListener('change', (e) => {
    const show = ['limit', 'stop-limit'].includes(e.target.value);
    document.getElementById('limitPriceGroup').style.display = show ? 'block' : 'none';
  });

  // Order form inputs
  document.getElementById('orderSymbol').addEventListener('input', updateOrderTotal);
  document.getElementById('orderQty').addEventListener('input', updateOrderTotal);

  // Submit order
  document.getElementById('submitOrder').addEventListener('click', () => {
    const sym = document.getElementById('orderSymbol').value;
    const qty = parseFloat(document.getElementById('orderQty').value);
    const type = document.getElementById('orderType').value;
    const limit = document.getElementById('limitPrice').value;
    executeOrder(sym, state.orderSide, qty, type, limit);
  });

  // Market movers tabs
  document.querySelectorAll('.tab-btn[data-mover]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn[data-mover]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.moverTab = btn.dataset.mover;
      renderMovers(state.moverTab);
    });
  });

  // Markets filter
  document.querySelectorAll('.filter-btn[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn[data-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.marketFilter = btn.dataset.filter;
      renderMarketsTable(state.marketFilter);
    });
  });

  // Orders filter
  document.querySelectorAll('.filter-btn[data-ofilter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn[data-ofilter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.orderFilter = btn.dataset.ofilter;
      renderOrdersTable(state.orderFilter);
    });
  });

  // Trade modal
  document.getElementById('tradeBtn').addEventListener('click', () => {
    openQuickTrade('AAPL', 'buy');
  });
  document.getElementById('modalClose').addEventListener('click', () => {
    document.getElementById('tradeModal').classList.remove('visible');
  });
  document.getElementById('tradeModal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('tradeModal'))
      document.getElementById('tradeModal').classList.remove('visible');
  });

  // Modal tabs
  document.querySelectorAll('.order-tab[data-mtype]').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.order-tab[data-mtype]').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      state.modalSide = tab.dataset.mtype;
      updateModalSummary();
    });
  });

  document.getElementById('modalSymbol').addEventListener('input', updateModalSummary);
  document.getElementById('modalQty').addEventListener('input', updateModalSummary);

  document.getElementById('modalSubmit').addEventListener('click', () => {
    const sym = document.getElementById('modalSymbol').value;
    const qty = parseFloat(document.getElementById('modalQty').value);
    const type = document.getElementById('modalOrderType').value;
    if (executeOrder(sym, state.modalSide, qty, type, null)) {
      document.getElementById('tradeModal').classList.remove('visible');
    }
  });

  // Search
  document.getElementById('searchInput').addEventListener('input', (e) => {
    renderSearchResults(e.target.value);
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-box'))
      document.getElementById('searchResults').classList.remove('visible');
  });

  // Watchlist add
  document.getElementById('addToWatchlist').addEventListener('click', () => {
    const sym = document.getElementById('watchlistInput').value.toUpperCase().trim();
    if (!sym) return;
    if (!state.liveData[sym]) { showToast(`Symbol "${sym}" not found`, 'error'); return; }
    if (state.watchlist.includes(sym)) { showToast(`${sym} already in watchlist`, 'info'); return; }
    state.watchlist.push(sym);
    document.getElementById('watchlistInput').value = '';
    renderWatchlist();
    showToast(`${sym} added to watchlist`, 'success');
  });

  document.getElementById('watchlistInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') document.getElementById('addToWatchlist').click();
  });

  // Sidebar toggle
  document.getElementById('sidebarToggle').addEventListener('click', () => {
    const sidebar = document.getElementById('sidebar');
    const main = document.getElementById('mainContent');
    if (sidebar.style.width === '60px') {
      sidebar.style.width = 'var(--sidebar-width)';
      main.style.marginLeft = 'var(--sidebar-width)';
    } else {
      sidebar.style.width = '60px';
      main.style.marginLeft = '60px';
    }
  });

  // Initial renders
  updateDashboardStats();
  renderPriceChart(state.chartSymbol, state.chartTimeframe);
  renderMovers(state.moverTab);
  renderRecentTrades();
  renderMarketsTable();
  buildTickerTape();
  updateOrderTotal();

  // Live price simulation
  setInterval(simulatePrices, 2000);
}

document.addEventListener('DOMContentLoaded', init);
