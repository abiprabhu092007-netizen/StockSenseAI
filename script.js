const STOCKS = {
  TCS: {
    name: 'TCS',
    currentPrice: 3825.4,
    predictedPrice: 3984.8,
    trend: 'Uptrend',
    risk: 'Low Risk',
    riskScore: 32,
    sentiment: {
      positive: 68,
      neutral: 22,
      negative: 10,
    },
    signal: 'BUY',
    confidence: 82,
    historical: [3240, 3325, 3380, 3460, 3512, 3605, 3728, 3825],
    prediction: [3825, 3870, 3910, 3965, 3985],
    volatility: 'Normal Market Movement',
  },
  Infosys: {
    name: 'Infosys',
    currentPrice: 1682.6,
    predictedPrice: 1758.1,
    trend: 'Uptrend',
    risk: 'Medium Risk',
    riskScore: 48,
    sentiment: {
      positive: 59,
      neutral: 28,
      negative: 13,
    },
    signal: 'BUY',
    confidence: 76,
    historical: [1495, 1532, 1568, 1604, 1618, 1650, 1676, 1682],
    prediction: [1682, 1705, 1728, 1744, 1758],
    volatility: 'High Volatility',
  },
  Reliance: {
    name: 'Reliance',
    currentPrice: 2869.85,
    predictedPrice: 2788.2,
    trend: 'Downtrend',
    risk: 'High Risk',
    riskScore: 68,
    sentiment: {
      positive: 42,
      neutral: 31,
      negative: 27,
    },
    signal: 'SELL',
    confidence: 71,
    historical: [3055, 3018, 2988, 2946, 2915, 2894, 2880, 2869],
    prediction: [2869, 2848, 2826, 2804, 2788],
    volatility: 'Unusual Price Movement',
  },
  'HDFC Bank': {
    name: 'HDFC Bank',
    currentPrice: 1726.9,
    predictedPrice: 1712.3,
    trend: 'Stable',
    risk: 'Low Risk',
    riskScore: 35,
    sentiment: {
      positive: 53,
      neutral: 38,
      negative: 9,
    },
    signal: 'HOLD',
    confidence: 69,
    historical: [1668, 1674, 1692, 1705, 1718, 1712, 1721, 1726],
    prediction: [1726, 1721, 1718, 1715, 1712],
    volatility: 'Normal Market Movement',
  },
  Apple: {
    name: 'Apple',
    currentPrice: 228.5,
    predictedPrice: 239.3,
    trend: 'Uptrend',
    risk: 'Medium Risk',
    riskScore: 54,
    sentiment: {
      positive: 61,
      neutral: 25,
      negative: 14,
    },
    signal: 'BUY',
    confidence: 80,
    historical: [201.2, 205.8, 212.6, 215.4, 219.7, 223.4, 226.8, 228.5],
    prediction: [228.5, 231.5, 234.8, 237.2, 239.3],
    volatility: 'Sudden Price Increase',
  },
  Microsoft: {
    name: 'Microsoft',
    currentPrice: 416.8,
    predictedPrice: 403.9,
    trend: 'Downtrend',
    risk: 'Medium Risk',
    riskScore: 58,
    sentiment: {
      positive: 48,
      neutral: 30,
      negative: 22,
    },
    signal: 'HOLD',
    confidence: 66,
    historical: [445, 440, 435, 430, 423, 420, 419, 416],
    prediction: [416.8, 415.2, 411.5, 407.8, 403.9],
    volatility: 'Sudden Price Drop',
  },
};

const MARKET_PREVIEW = [
  { symbol: 'TCS', change: 2.48, price: 3825.4, trend: 'Uptrend' },
  { symbol: 'Infosys', change: 1.64, price: 1682.6, trend: 'Uptrend' },
  { symbol: 'Reliance', change: -1.29, price: 2869.85, trend: 'Downtrend' },
  { symbol: 'HDFC Bank', change: 0.78, price: 1726.9, trend: 'Uptrend' },
  { symbol: 'Apple', change: 2.96, price: 228.5, trend: 'Uptrend' },
  { symbol: 'Microsoft', change: -1.08, price: 416.8, trend: 'Downtrend' },
];

const STORAGE_KEYS = {
  users: 'stocksenseUsers',
  currentUser: 'stocksenseCurrentUser',
  watchlist: 'stocksenseWatchlist',
};

let soundEnabled = false;
let stockAlertTarget = null;
let stockAlertInterval = null;
let historicalChart = null;
let futureChart = null;

const marketCardsContainer = document.getElementById('marketCards');
const stockSelect = document.getElementById('stockSelect');
const watchlistStockSelect = document.getElementById('watchlistStockSelect');
const compareStockOne = document.getElementById('compareStockOne');
const compareStockTwo = document.getElementById('compareStockTwo');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const navLoginBtn = document.getElementById('navLoginBtn');
const heroLoginBtn = document.getElementById('heroLoginBtn');
const getStartedBtn = document.getElementById('getStartedBtn');
const authSection = document.getElementById('authSection');
const dashboardSection = document.getElementById('dashboardSection');
const welcomeUser = document.getElementById('welcomeUser');
const logoutBtn = document.getElementById('logoutBtn');

function renderMarketCards() {
  marketCardsContainer.innerHTML = MARKET_PREVIEW.map((stock) => {
    const isUp = stock.change >= 0;
    const trendClass = isUp ? 'trend-up' : 'trend-down';
    const sign = isUp ? '+' : '';

    return `
      <article class="stock-card">
        <div class="stock-heading">
          <span class="stock-name">${stock.symbol}</span>
          <span class="trend-tag ${trendClass}">${stock.trend}</span>
        </div>
        <div class="stock-price">₹${stock.price.toLocaleString()}</div>
        <div class="stock-change ${isUp ? 'positive' : 'negative'}">${sign}${stock.change.toFixed(2)}%</div>
      </article>
    `;
  }).join('');
}

function showSection(section) {
  if (section === 'auth') {
    authSection.classList.remove('hidden');
    dashboardSection.classList.add('hidden');
  } else if (section === 'dashboard') {
    authSection.classList.add('hidden');
    dashboardSection.classList.remove('hidden');
  }
}

function populateStockSelect() {
  const options = Object.keys(STOCKS)
    .map((symbol) => `<option value="${symbol}">${symbol}</option>`)
    .join('');

  stockSelect.innerHTML = options;
  watchlistStockSelect.innerHTML = options;
  compareStockOne.innerHTML = options;
  compareStockTwo.innerHTML = options;

  compareStockOne.value = 'TCS';
  compareStockTwo.value = 'Infosys';
  stockSelect.value = 'TCS';
  watchlistStockSelect.value = 'TCS';
}

function getCurrentUser() {
  const stored = localStorage.getItem(STORAGE_KEYS.currentUser);
  return stored ? JSON.parse(stored) : null;
}

function setCurrentUser(user) {
  localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(user));
}

function getUsers() {
  const stored = localStorage.getItem(STORAGE_KEYS.users);
  return stored ? JSON.parse(stored) : [];
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
}

function registerUser(name, email, password) {
  const users = getUsers();
  const exists = users.some((user) => user.email.toLowerCase() === email.toLowerCase());

  if (exists) {
    return { success: false, message: 'User already registered. Please login.' };
  }

  users.push({ name, email: email.toLowerCase(), password });
  saveUsers(users);
  return { success: true, message: 'Registration successful. You can now login.' };
}

function loginUser(email, password) {
  const users = getUsers();
  const user = users.find((item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password);

  if (!user) {
    return { success: false, message: 'Invalid email or password.' };
  }

  setCurrentUser({ name: user.name, email: user.email });
  return { success: true, message: 'Login successful.' };
}

function handleRegister(event) {
  event.preventDefault();

  const name = document.getElementById('registerName').value.trim();
  const email = document.getElementById('registerEmail').value.trim();
  const password = document.getElementById('registerPassword').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  const message = document.getElementById('registerMessage');

  if (!name || !email || !password || !confirmPassword) {
    message.textContent = 'All fields are required.';
    message.style.color = '#ffb2c0';
    return;
  }

  if (password !== confirmPassword) {
    message.textContent = 'Passwords do not match.';
    message.style.color = '#ffb2c0';
    return;
  }

  const result = registerUser(name, email, password);
  message.textContent = result.message;
  message.style.color = result.success ? '#7ef0d7' : '#ffb2c0';

  if (result.success) {
    registerForm.reset();
    switchAuthTab('login');
  }
}

function handleLogin(event) {
  event.preventDefault();

  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const message = document.getElementById('loginMessage');

  if (!email || !password) {
    message.textContent = 'Email and password are required.';
    message.style.color = '#ffb2c0';
    return;
  }

  const result = loginUser(email, password);
  message.textContent = result.message;
  message.style.color = result.success ? '#7ef0d7' : '#ffb2c0';

  if (result.success) {
    loginForm.reset();
    showDashboard();
  }
}

function switchAuthTab(type) {
  const tabs = document.querySelectorAll('.auth-tab');
  const forms = document.querySelectorAll('.auth-form');

  tabs.forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.authTarget === type);
  });

  forms.forEach((form) => {
    form.classList.toggle('active', form.id === `${type}Form`);
  });
}

function showDashboard() {
  const user = getCurrentUser();
  if (!user) return;

  welcomeUser.textContent = `Welcome, ${user.name}`;
  showSection('dashboard');
  renderWatchlist();
  analyzeStock();
}

function logout() {
  localStorage.removeItem(STORAGE_KEYS.currentUser);
  showSection('auth');
  document.getElementById('loginForm').reset();
  document.getElementById('registerForm').reset();
  clearAlert();
}

function getStockKeyFromValue(value) {
  return Object.keys(STOCKS).find((key) => key === value) || 'TCS';
}

function updateAnalysisFields(stockKey) {
  const stock = STOCKS[stockKey];

  document.getElementById('currentPriceValue').textContent = `₹${stock.currentPrice.toLocaleString()}`;
  document.getElementById('predictedPriceValue').textContent = `₹${stock.predictedPrice.toLocaleString()}`;
  document.getElementById('percentageChangeValue').textContent = `${(((stock.predictedPrice - stock.currentPrice) / stock.currentPrice) * 100).toFixed(2)}%`;

  document.getElementById('uptrendValue').textContent = `${Math.round(stock.sentiment.positive)}%`;
  document.getElementById('downtrendValue').textContent = `${Math.round(stock.sentiment.negative)}%`;
  document.getElementById('stableValue').textContent = `${Math.round(stock.sentiment.neutral)}%`;

  document.getElementById('lowRiskValue').textContent = `${Math.max(0, 100 - stock.riskScore)}%`;
  document.getElementById('mediumRiskValue').textContent = `${Math.min(100, Math.max(0, stock.riskScore - 20))}%`;
  document.getElementById('highRiskValue').textContent = `${Math.min(100, Math.max(0, stock.riskScore))}%`;
  document.getElementById('riskScoreValue').textContent = `${stock.riskScore}/100`;

  document.getElementById('positiveValue').textContent = `${stock.sentiment.positive}%`;
  document.getElementById('neutralValue').textContent = `${stock.sentiment.neutral}%`;
  document.getElementById('negativeValue').textContent = `${stock.sentiment.negative}%`;

  document.getElementById('signalValue').textContent = stock.signal;
  document.getElementById('confidenceValue').textContent = `${stock.confidence}%`;

  updateCharts(stock);
}

function updateCharts(stock) {
  const historicalData = stock.historical;
  const predictionData = stock.prediction;

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        ticks: { color: '#d5e6f6' },
        grid: { color: 'rgba(255,255,255,0.08)' },
      },
      x: {
        ticks: { color: '#d5e6f6' },
        grid: { display: false },
      },
    },
  };

  if (historicalChart) {
    historicalChart.destroy();
  }

  if (futureChart) {
    futureChart.destroy();
  }

  historicalChart = new Chart(document.getElementById('historicalChart'), {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
      datasets: [{
        label: stock.name,
        data: historicalData,
        borderColor: '#4cc9f0',
        backgroundColor: 'rgba(76, 201, 240, 0.15)',
        borderWidth: 3,
        pointRadius: 0,
        fill: true,
      }],
    },
    options: commonOptions,
  });

  futureChart = new Chart(document.getElementById('futureChart'), {
    type: 'line',
    data: {
      labels: ['Now', 'Week 1', 'Week 2', 'Week 3', 'Target'],
      datasets: [{
        label: 'Prediction',
        data: predictionData,
        borderColor: '#7b61ff',
        backgroundColor: 'rgba(123, 97, 255, 0.15)',
        borderWidth: 3,
        pointRadius: 0,
        fill: true,
      }],
    },
    options: commonOptions,
  });
}

function analyzeStock() {
  const stockKey = stockSelect.value;
  const stock = STOCKS[stockKey];

  updateAnalysisFields(stockKey);
  updateAlertStatus(stock);
  renderAnomalyList(stock.volatility);
}

function renderAnomalyList(volatility) {
  const list = document.getElementById('anomalyList');
  const anomalies = [
    'Normal Market Movement',
    'High Volatility',
    'Unusual Price Movement',
    'Sudden Price Increase',
    'Sudden Price Drop',
  ];

  const activeIndex = anomalies.findIndex((item) => item === volatility);
  list.innerHTML = anomalies.map((item, index) => {
    const activeText = index === activeIndex ? '● Active' : '○ Watch';
    return `<li>${item} — ${activeText}</li>`;
  }).join('');
}

function renderWatchlist() {
  const list = document.getElementById('watchlistList');
  const watchlist = JSON.parse(localStorage.getItem(STORAGE_KEYS.watchlist) || '[]');

  if (!watchlist.length) {
    list.innerHTML = '<li>No stocks added yet.</li>';
    return;
  }

  list.innerHTML = watchlist.map((stockName) => `<li>${stockName}</li>`).join('');
}

function addToWatchlist() {
  const stockName = watchlistStockSelect.value;
  const watchlist = JSON.parse(localStorage.getItem(STORAGE_KEYS.watchlist) || '[]');

  if (!watchlist.includes(stockName)) {
    watchlist.push(stockName);
    localStorage.setItem(STORAGE_KEYS.watchlist, JSON.stringify(watchlist));
  }

  renderWatchlist();
}

function removeFromWatchlist() {
  const stockName = watchlistStockSelect.value;
  const watchlist = JSON.parse(localStorage.getItem(STORAGE_KEYS.watchlist) || '[]');
  const updated = watchlist.filter((item) => item !== stockName);
  localStorage.setItem(STORAGE_KEYS.watchlist, JSON.stringify(updated));
  renderWatchlist();
}

function handleCompare() {
  const first = compareStockOne.value;
  const second = compareStockTwo.value;
  const firstStock = STOCKS[first];
  const secondStock = STOCKS[second];
  const results = document.getElementById('comparisonResults');

  const rows = [
    ['Current Price', `₹${firstStock.currentPrice.toLocaleString()} vs ₹${secondStock.currentPrice.toLocaleString()}`],
    ['Predicted Price', `₹${firstStock.predictedPrice.toLocaleString()} vs ₹${secondStock.predictedPrice.toLocaleString()}`],
    ['Trend', `${firstStock.trend} vs ${secondStock.trend}`],
    ['Risk', `${firstStock.risk} vs ${secondStock.risk}`],
  ];

  results.innerHTML = rows.map(([label, value]) => `
    <div class="comparison-row">
      <span>${label}</span>
      <span class="range-value">${value}</span>
    </div>
  `).join('');
}

function playAlertTone() {
  if (!soundEnabled) return;

  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  const audioCtx = new AudioCtx();
  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  oscillator.type = 'sawtooth';
  oscillator.frequency.value = 720;
  gainNode.gain.value = 0.05;

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  oscillator.start();
  oscillator.stop(audioCtx.currentTime + 0.2);
}

function showAlertPopup() {
  const popup = document.getElementById('alertPopup');
  popup.classList.remove('hidden');
  popup.classList.add('visible');

  setTimeout(() => {
    popup.classList.remove('visible');
    setTimeout(() => popup.classList.add('hidden'), 300);
  }, 2400);
}

function clearAlert() {
  stockAlertTarget = null;
  document.getElementById('alertStatus').textContent = 'No active alert.';
  if (stockAlertInterval) {
    clearInterval(stockAlertInterval);
    stockAlertInterval = null;
  }
}

function setPriceAlert() {
  const selectedStock = stockSelect.value;
  const targetPrice = Number(document.getElementById('targetPriceInput').value);
  const alertStatus = document.getElementById('alertStatus');

  if (!targetPrice || targetPrice <= 0) {
    alertStatus.textContent = 'Please enter a valid target price.';
    alertStatus.style.color = '#ffb2c0';
    return;
  }

  stockAlertTarget = { stock: selectedStock, target: targetPrice };
  alertStatus.textContent = `Alert set for ${selectedStock} at ₹${targetPrice.toLocaleString()}.`;
  alertStatus.style.color = '#7ef0d7';

  if (stockAlertInterval) {
    clearInterval(stockAlertInterval);
  }

  stockAlertInterval = setInterval(() => {
    const currentPrice = STOCKS[selectedStock].currentPrice;
    if (currentPrice >= targetPrice) {
      alertStatus.textContent = `Alert triggered for ${selectedStock} at ₹${targetPrice.toLocaleString()}.`;
      alertStatus.style.color = '#ffb2c0';
      showAlertPopup();
      playAlertTone();
      clearInterval(stockAlertInterval);
      stockAlertInterval = null;
    }
  }, 1200);
}

function updateAlertStatus(stock) {
  if (!stockAlertTarget) return;

  const status = document.getElementById('alertStatus');
  if (stockAlertTarget.stock === stock.name) {
    status.textContent = `Monitoring ${stock.name} for target ₹${stockAlertTarget.target.toLocaleString()}.`;
    status.style.color = '#7ef0d7';
  }
}

function enableSound() {
  soundEnabled = true;
  document.getElementById('alertStatus').textContent = 'Sound enabled. Alerts will play after trigger.';
  document.getElementById('alertStatus').style.color = '#7ef0d7';
  playAlertTone();
}

function disableSound() {
  soundEnabled = false;
  document.getElementById('alertStatus').textContent = 'Sound disabled.';
  document.getElementById('alertStatus').style.color = '#ffb2c0';
}

function togglePassword(button) {
  const targetId = button.dataset.passwordTarget;
  const input = document.getElementById(targetId);

  if (!input) return;

  const isPassword = input.type === 'password';
  input.type = isPassword ? 'text' : 'password';
  button.textContent = isPassword ? 'Hide' : 'Show';
}

function initAuthTabs() {
  document.querySelectorAll('.auth-tab').forEach((tab) => {
    tab.addEventListener('click', () => switchAuthTab(tab.dataset.authTarget));
  });

  document.querySelectorAll('.toggle-password').forEach((button) => {
    button.addEventListener('click', () => togglePassword(button));
  });
}

function initEvents() {
  registerForm.addEventListener('submit', handleRegister);
  loginForm.addEventListener('submit', handleLogin);
  navLoginBtn.addEventListener('click', () => {
    showSection('auth');
    switchAuthTab('login');
    window.scrollTo({ top: document.getElementById('authSection').offsetTop - 60, behavior: 'smooth' });
  });
  heroLoginBtn.addEventListener('click', () => {
    showSection('auth');
    switchAuthTab('login');
    window.scrollTo({ top: document.getElementById('authSection').offsetTop - 60, behavior: 'smooth' });
  });
  getStartedBtn.addEventListener('click', () => {
    const user = getCurrentUser();
    if (user) {
      showDashboard();
    } else {
      showSection('auth');
      switchAuthTab('register');
      window.scrollTo({ top: document.getElementById('authSection').offsetTop - 60, behavior: 'smooth' });
    }
  });

  document.getElementById('logoutBtn').addEventListener('click', logout);
  document.getElementById('analyzeBtn').addEventListener('click', analyzeStock);
  stockSelect.addEventListener('change', analyzeStock);
  document.getElementById('setAlertBtn').addEventListener('click', setPriceAlert);
  document.getElementById('enableSoundBtn').addEventListener('click', enableSound);
  document.getElementById('disableSoundBtn').addEventListener('click', disableSound);
  document.getElementById('addWatchlistBtn').addEventListener('click', addToWatchlist);
  document.getElementById('removeWatchlistBtn').addEventListener('click', removeFromWatchlist);
  document.getElementById('compareBtn').addEventListener('click', handleCompare);

  initAuthTabs();
}

function initApp() {
  renderMarketCards();
  populateStockSelect();
  renderWatchlist();
  handleCompare();
  initEvents();

  const user = getCurrentUser();
  if (user) {
    showDashboard();
  } else {
    showSection('auth');
    switchAuthTab('login');
  }
}

window.addEventListener('DOMContentLoaded', initApp);
