// Global Variables
let currentSection = 'dashboard';
let charts = {};
let realTimeInterval;

// NAVIGATION
function showSection(sectionName) {
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    document.querySelectorAll('.section').forEach(section => section.classList.remove('active'));
    
    event.target.closest('.nav-item').classList.add('active');
    document.getElementById(sectionName).classList.add('active');

    currentSection = sectionName;
    loadSectionData(sectionName);
}

// --- FIXED FUNCTION ---
// This now includes all cases to load the graphs for every section.
function loadSectionData(sectionName) {
    switch(sectionName) {
        case 'dashboard':
            loadDashboardData();
            break;
        case 'iot':
            loadIoTData();
            break;
        case 'analytics':
            loadAnalyticsData();
            break;
        case 'trading':
            loadTradingData();
            break;
        case 'emissions':
            loadEmissionsData();
            break;
    }
}

// --- 1. DASHBOARD SECTION ---
function loadDashboardData() {
    loadIndustryOverview();
    loadLeaderboard();
    initializeDashboardCharts();
}

function initializeDashboardCharts() {
    if (charts.emissionTrend) charts.emissionTrend.destroy();
    if (charts.creditBalance) charts.creditBalance.destroy();
    if (charts.comparison) charts.comparison.destroy();
    
    const emissionCtx = document.getElementById('emissionTrendChart').getContext('2d');
    charts.emissionTrend = new Chart(emissionCtx, { type: 'line', data: { labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], datasets: [{ label: 'Emissions (tons)', data: [12000, 11500, 10800, 9500, 8900, 8456], borderColor: '#f44336', backgroundColor: 'rgba(244, 67, 54, 0.1)', fill: true, tension: 0.4 }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } } });
    const creditCtx = document.getElementById('creditBalanceChart').getContext('2d');
    charts.creditBalance = new Chart(creditCtx, { type: 'line', data: { labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], datasets: [{ label: 'Credit Balance ($)', data: [850000, 920000, 1050000, 1150000, 1200000, 1247850], borderColor: '#4CAF50', backgroundColor: 'rgba(76, 175, 80, 0.1)', fill: true, tension: 0.4 }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { ticks: { callback: function(value) { return '$' + (value / 1000) + 'K'; } } } } } });
    const compCtx = document.getElementById('comparisonChart').getContext('2d');
    charts.comparison = new Chart(compCtx, { type: 'bar', data: { labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], datasets: [{ label: 'Emissions', data: [12000, 11500, 10800, 9500, 8900, 8456], backgroundColor: 'rgba(244, 67, 54, 0.7)', }, { label: 'Credits', data: [15000, 14500, 13200, 12800, 11900, 15247], backgroundColor: 'rgba(76, 175, 80, 0.7)', }] }, options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } } });
}

// --- 2. IOT MONITORING SECTION ---
function loadIoTData() {
    initializeIoTCharts();
}

function initializeIoTCharts() {
    if(charts.environmental) charts.environmental.destroy();
    if(charts.sensorStatus) charts.sensorStatus.destroy();

    const envCtx = document.getElementById('environmentalChart').getContext('2d');
    charts.environmental = new Chart(envCtx, { type: 'line', data: { labels: Array.from({length: 24}, (_, i) => `${i}:00`), datasets: [{ label: 'Temperature (°C)', data: generateRandomData(24, 22, 3), borderColor: '#ff9800', tension: 0.4 }, { label: 'Humidity (%)', data: generateRandomData(24, 60, 10), borderColor: '#2196F3', tension: 0.4 }, { label: 'CO2 (ppm)', data: generateRandomData(24, 400, 50), borderColor: '#f44336', tension: 0.4 }] }, options: { responsive: true, maintainAspectRatio: false } });
    const sensorCtx = document.getElementById('sensorStatusChart').getContext('2d');
    charts.sensorStatus = new Chart(sensorCtx, { type: 'doughnut', data: { labels: ['Active', 'Warning', 'Offline'], datasets: [{ data: [85, 12, 3], backgroundColor: ['#4CAF50', '#ff9800', '#f44336'] }] }, options: { responsive: true, maintainAspectRatio: false } });
}

// --- 3. AI ANALYTICS SECTION ---
function loadAnalyticsData() {
    initializeAnalyticsCharts();
}

function initializeAnalyticsCharts() {
    if(charts.prediction) charts.prediction.destroy();
    if(charts.impact) charts.impact.destroy();

    const predCtx = document.getElementById('predictionChart').getContext('2d');
    charts.prediction = new Chart(predCtx, { type: 'line', data: { labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'], datasets: [{ label: 'AI Prediction', data: [8500, 8200, 7900, 7650], borderColor: '#667eea', borderDash: [5, 5] }, { label: 'Actual', data: [8456, 8180, 7895, null], borderColor: '#4CAF50' }] }, options: { responsive: true, maintainAspectRatio: false } });
    const impactCtx = document.getElementById('impactChart').getContext('2d');
    charts.impact = new Chart(impactCtx, { type: 'bar', data: { labels: ['Energy Efficiency', 'Process Optimization', 'Waste Reduction', 'Transport'], datasets: [{ label: 'CO2 Reduction (tons)', data: [1250, 890, 670, 430], backgroundColor: ['#4CAF50', '#2196F3', '#ff9800', '#9c27b0'] }] }, options: { responsive: true, maintainAspectRatio: false } });
}

// --- 4. TRADING SECTION ---
function loadTradingData() {
    initializeTradingCharts();
}

function initializeTradingCharts() {
    if(charts.market) charts.market.destroy();
    if(charts.volume) charts.volume.destroy();

    const marketCtx = document.getElementById('marketChart').getContext('2d');
    charts.market = new Chart(marketCtx, { type: 'line', data: { labels: ['9:00', '10:00', '11:00', '12:00', '1:00', '2:00', '3:00'], datasets: [{ label: 'Renewable Energy', data: [45.50, 46.20, 45.80, 47.10, 46.90, 47.50, 47.20], borderColor: '#4CAF50' }, { label: 'Forest Conservation', data: [38.25, 38.90, 38.45, 39.20, 38.80, 39.10, 38.95], borderColor: '#2196F3' }] }, options: { responsive: true, maintainAspectRatio: false } });
    const volCtx = document.getElementById('volumeChart').getContext('2d');
    charts.volume = new Chart(volCtx, { type: 'bar', data: { labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], datasets: [{ label: 'Trading Volume', data: [1200, 1900, 3000, 5000, 2000], backgroundColor: '#667eea' }] }, options: { responsive: true, maintainAspectRatio: false } });
}


// --- 5. EMISSIONS SECTION ---
function loadEmissionsData() {
    initializeEmissionsCharts();
}

function initializeEmissionsCharts() {
    if(charts.realTimeEmissions) charts.realTimeEmissions.destroy();
    if(charts.sourceDistribution) charts.sourceDistribution.destroy();

    const realTimeCtx = document.getElementById('realTimeEmissionsChart').getContext('2d');
    charts.realTimeEmissions = new Chart(realTimeCtx, { type: 'line', data: { labels: Array.from({length: 10}, (_, i) => `${new Date(Date.now() - (9-i) * 60000).toLocaleTimeString()}`), datasets: [{ label: 'Total Emissions', data: generateRandomData(10, 6500, 500), borderColor: '#f44336', backgroundColor: 'rgba(244, 67, 54, 0.1)', fill: true, tension: 0.4 }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } } });
    const sourceCtx = document.getElementById('sourceDistributionChart').getContext('2d');
    charts.sourceDistribution = new Chart(sourceCtx, { type: 'pie', data: { labels: ['Power Plant A', 'Manufacturing B', 'Transport', 'Data Center', 'Office', 'Warehouse'], datasets: [{ data: [2450, 1680, 890, 567, 234, 445], backgroundColor: [ '#f44336', '#ff9800', '#4CAF50', '#2196F3', '#9c27b0', '#607d8b' ] }] }, options: { responsive: true, maintainAspectRatio: false } });
}


// --- DUMMY DATA & UTILITY FUNCTIONS (Unchanged) ---
function loadIndustryOverview() { const industries = [ { name: 'Tesla Manufacturing', id: 'TES-001', emissions: 1247, status: 'safe' }, { name: 'Microsoft Azure', id: 'MSF-002', emissions: 2856, status: 'warning' }, { name: 'Apple Production', id: 'APL-003', emissions: 987, status: 'safe' }, { name: 'Amazon Logistics', id: 'AMZ-004', emissions: 3245, status: 'danger' }, { name: 'Google Data Centers', id: 'GOG-005', emissions: 1876, status: 'warning' }, { name: 'Meta Operations', id: 'MTA-006', emissions: 756, status: 'safe' } ]; const industryList = document.getElementById('industryList'); industryList.innerHTML = industries.map(industry => ` <div class="industry-item ${industry.status}"> <div class="industry-info"> <h4>${industry.name}</h4> <div class="industry-id">${industry.id}</div> </div> <div class="emission-value ${industry.status}"> ${industry.emissions.toLocaleString()} tons </div> </div> `).join(''); }
function loadLeaderboard() { const leaderboardData = [ { name: 'Tesla Manufacturing', points: 24750, rank: 1 }, { name: 'Apple Production', points: 22340, rank: 2 }, { name: 'Microsoft Azure', points: 19875, rank: 3 }, { name: 'Google Data Centers', points: 18456, rank: 4 }, { name: 'Meta Operations', points: 16789, rank: 5 } ]; const leaderboardEl = document.getElementById('leaderboard'); if (leaderboardEl) { leaderboardEl.innerHTML = leaderboardData.map(item => ` <div class="leaderboard-item"> <div class="rank ${item.rank === 1 ? 'first' : item.rank === 2 ? 'second' : item.rank === 3 ? 'third' : 'other'}"> ${item.rank} </div> <div style="flex: 1;"> <h4>${item.name}</h4> <p>${item.points.toLocaleString()} credits</p> </div> </div> `).join(''); } }
function generateRandomData(length, base, variation) { return Array.from({length}, () => Math.floor(base + (Math.random() - 0.5) * variation)); }

// INITIALIZE APPLICATION
document.addEventListener('DOMContentLoaded', function() {
    console.log('Carbon Credits Dashboard Initialized (Offline Mode)');
    loadDashboardData();
});

