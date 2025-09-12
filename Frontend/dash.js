
        // FIREBASE CONFIGURATION (Replace with your config)
        const firebaseConfig = {
            // Your Firebase config here
            apiKey: "demo-key",
            authDomain: "carbon-demo.firebaseapp.com",
            databaseURL: "https://carbon-demo-default-rtdb.firebaseio.com/",
            projectId: "carbon-demo",
            storageBucket: "carbon-demo.appspot.com",
            messagingSenderId: "123456789",
            appId: "demo-app-id"
        };

        // Initialize Firebase (for demo, we'll simulate)
        let db;
        try {
            // firebase.initializeApp(firebaseConfig);
            // db = firebase.database();
            console.log('Firebase initialized (demo mode)');
        } catch (error) {
            console.log('Firebase demo mode - using simulated data');
        }

        // Global Variables
        let currentSection = 'dashboard';
        let charts = {};
        let realTimeInterval;

        // NAVIGATION
        function showSection(sectionName) {
            // Update nav items
            document.querySelectorAll('.nav-item').forEach(item => {
                item.classList.remove('active');
            });
            event.target.closest('.nav-item').classList.add('active');

            // Update sections
            document.querySelectorAll('.section').forEach(section => {
                section.classList.remove('active');
            });
            document.getElementById(sectionName).classList.add('active');

            currentSection = sectionName;
            
            // Load section data
            loadSectionData(sectionName);
        }

        // LOAD SECTION DATA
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

        // DASHBOARD DATA
        function loadDashboardData() {
            loadIndustryOverview();
            loadLeaderboard();
            initializeDashboardCharts();
            updateMetrics();
        }

        function loadIndustryOverview() {
            const industries = [
                { name: 'Tesla Manufacturing', id: 'TES-001', emissions: 1247, status: 'safe' },
                { name: 'Microsoft Azure', id: 'MSF-002', emissions: 2856, status: 'warning' },
                { name: 'Apple Production', id: 'APL-003', emissions: 987, status: 'safe' },
                { name: 'Amazon Logistics', id: 'AMZ-004', emissions: 3245, status: 'danger' },
                { name: 'Google Data Centers', id: 'GOG-005', emissions: 1876, status: 'warning' },
                { name: 'Meta Operations', id: 'MTA-006', emissions: 756, status: 'safe' }
            ];

            const industryList = document.getElementById('industryList');
            industryList.innerHTML = industries.map(industry => `
                <div class="industry-item ${industry.status}">
                    <div class="industry-info">
                        <h4>${industry.name}</h4>
                        <div class="industry-id">${industry.id}</div>
                    </div>
                    <div class="emission-value ${industry.status}">
                        ${industry.emissions.toLocaleString()} tons
                    </div>
                </div>
            `).join('');
        }

        function loadLeaderboard() {
            const leaderboard = [
                { name: 'Tesla Manufacturing', points: 24750, rank: 1 },
                { name: 'Apple Production', points: 22340, rank: 2 },
                { name: 'Microsoft Azure', points: 19875, rank: 3 },
                { name: 'Google Data Centers', points: 18456, rank: 4 },
                { name: 'Meta Operations', points: 16789, rank: 5 }
            ];

            const leaderboardEl = document.getElementById('leaderboard');
            leaderboardEl.innerHTML = leaderboard.map(item => `
                <div class="leaderboard-item">
                    <div class="rank ${item.rank === 1 ? 'first' : item.rank === 2 ? 'second' : item.rank === 3 ? 'third' : 'other'}">
                        ${item.rank}
                    </div>
                    <div style="flex: 1;">
                        <h4>${item.name}</h4>
                        <p>${item.points.toLocaleString()} credits</p>
                    </div>
                </div>
            `).join('');
        }

        function initializeDashboardCharts() {
            // Emission Trend Chart
            const emissionCtx = document.getElementById('emissionTrendChart').getContext('2d');
            charts.emissionTrend = new Chart(emissionCtx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                    datasets: [{
                        label: 'Emissions (tons)',
                        data: [12000, 11500, 10800, 9500, 8900, 8456],
                        borderColor: '#f44336',
                        backgroundColor: 'rgba(244, 67, 54, 0.1)',
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } }
                }
            });

            // Credit Balance Chart
            const creditCtx = document.getElementById('creditBalanceChart').getContext('2d');
            charts.creditBalance = new Chart(creditCtx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                    datasets: [{
                        label: 'Credit Balance ($)',
                        data: [850000, 920000, 1050000, 1150000, 1200000, 1247850],
                        borderColor: '#4CAF50',
                        backgroundColor: 'rgba(76, 175, 80, 0.1)',
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                        y: {
                            ticks: {
                                callback: function(value) {
                                    return '$' + (value / 1000) + 'K';
                                }
                            }
                        }
                    }
                }
            });

            // Comparison Chart
            const compCtx = document.getElementById('comparisonChart').getContext('2d');
            charts.comparison = new Chart(compCtx, {
                type: 'bar',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                    datasets: [{
                        label: 'Emissions',
                        data: [12000, 11500, 10800, 9500, 8900, 8456],
                        backgroundColor: 'rgba(244, 67, 54, 0.7)',
                    }, {
                        label: 'Credits',
                        data: [15000, 14500, 13200, 12800, 11900, 15247],
                        backgroundColor: 'rgba(76, 175, 80, 0.7)',
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
        }

        // IOT DATA
        function loadIoTData() {
            initializeIoTCharts();
            updateIoTMetrics();
        }

        function initializeIoTCharts() {
            // Environmental Chart
            const envCtx = document.getElementById('environmentalChart').getContext('2d');
            charts.environmental = new Chart(envCtx, {
                type: 'line',
                data: {
                    labels: Array.from({length: 24}, (_, i) => `${i}:00`),
                    datasets: [{
                        label: 'Temperature (°C)',
                        data: generateRandomData(24, 22, 3),
                        borderColor: '#ff9800',
                        tension: 0.4
                    }, {
                        label: 'Humidity (%)',
                        data: generateRandomData(24, 60, 10),
                        borderColor: '#2196F3',
                        tension: 0.4
                    }, {
                        label: 'CO2 (ppm)',
                        data: generateRandomData(24, 400, 50),
                        borderColor: '#f44336',
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false
                }
            });

            // Sensor Status Chart
            const sensorCtx = document.getElementById('sensorStatusChart').getContext('2d');
            charts.sensorStatus = new Chart(sensorCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Active', 'Warning', 'Offline'],
                    datasets: [{
                        data: [85, 12, 3],
                        backgroundColor: ['#4CAF50', '#ff9800', '#f44336']
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false
                }
            });
        }

        function updateIoTMetrics() {
            setInterval(() => {
                const airQuality = Math.floor(Math.random() * 50) + 70;
                const temp = (Math.random() * 5 + 22).toFixed(1);
                const humidity = Math.floor(Math.random() * 20) + 50;
                const co2 = Math.floor(Math.random() * 100) + 380;

                document.getElementById('airQuality').textContent = airQuality;
                document.getElementById('temperature').textContent = temp + '°C';
                document.getElementById('humidity').textContent = humidity + '%';
                document.getElementById('co2Level').textContent = co2;

                updateCardStatus('airQuality', airQuality, 100, 150);
                updateCardStatus('temperature', parseFloat(temp), 25, 30);
                updateCardStatus('humidity', humidity, 70, 85);
                updateCardStatus('co2Level', co2, 450, 500);
            }, 5000);
        }

        // ANALYTICS DATA
        function loadAnalyticsData() {
            initializeAnalyticsCharts();
        }

        function initializeAnalyticsCharts() {
            // Prediction Chart
            const predCtx = document.getElementById('predictionChart').getContext('2d');
            charts.prediction = new Chart(predCtx, {
                type: 'line',
                data: {
                    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                    datasets: [{
                        label: 'AI Prediction',
                        data: [8500, 8200, 7900, 7650],
                        borderColor: '#667eea',
                        borderDash: [5, 5]
                    }, {
                        label: 'Actual',
                        data: [8456, 8180, 7895, null],
                        borderColor: '#4CAF50'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false
                }
            });

            // Impact Chart
            const impactCtx = document.getElementById('impactChart').getContext('2d');
            charts.impact = new Chart(impactCtx, {
                type: 'bar',
                data: {
                    labels: ['Energy Efficiency', 'Process Optimization', 'Waste Reduction', 'Transport'],
                    datasets: [{
                        label: 'CO2 Reduction (tons)',
                        data: [1250, 890, 670, 430],
                        backgroundColor: ['#4CAF50', '#2196F3', '#ff9800', '#9c27b0']
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false
                }
            });
        }

        // TRADING DATA
        function loadTradingData() {
            initializeTradingCharts();
            setupTradingCalculations();
        }

        function initializeTradingCharts() {
            // Market Chart
            const marketCtx = document.getElementById('marketChart').getContext('2d');
            charts.market = new Chart(marketCtx, {
                type: 'line',
                data: {
                    labels: ['9:00', '10:00', '11:00', '12:00', '1:00', '2:00', '3:00'],
                    datasets: [{
                        label: 'Renewable Energy',
                        data: [45.50, 46.20, 45.80, 47.10, 46.90, 47.50, 47.20],
                        borderColor: '#4CAF50'
                    }, {
                        label: 'Forest Conservation',
                        data: [38.25, 38.90, 38.45, 39.20, 38.80, 39.10, 38.95],
                        borderColor: '#2196F3'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false
                }
            });

            // Volume Chart
            const volCtx = document.getElementById('volumeChart').getContext('2d');
            charts.volume = new Chart(volCtx, {
                type: 'bar',
                data: {
                    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
                    datasets: [{
                        label: 'Trading Volume',
                        data: [1200, 1900, 3000, 5000, 2000],
                        backgroundColor: '#667eea'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false
                }
            });
        }

        function setupTradingCalculations() {
            const buyQuantity = document.getElementById('buyQuantity');
            const buyPrice = document.getElementById('buyPrice');
            const sellQuantity = document.getElementById('sellQuantity');
            const sellPrice = document.getElementById('sellPrice');

            buyQuantity.addEventListener('input', calculateBuyCost);
            buyPrice.addEventListener('input', calculateBuyCost);
            sellQuantity.addEventListener('input', calculateSellRevenue);
            sellPrice.addEventListener('input', calculateSellRevenue);
        }

        function calculateBuyCost() {
            const quantity = parseFloat(document.getElementById('buyQuantity').value) || 0;
            const price = parseFloat(document.getElementById('buyPrice').value) || 0;
            document.getElementById('buyCost').textContent = (quantity * price).toFixed(2);
        }

        function calculateSellRevenue() {
            const quantity = parseFloat(document.getElementById('sellQuantity').value) || 0;
            const price = parseFloat(document.getElementById('sellPrice').value) || 0;
            document.getElementById('sellRevenue').textContent = (quantity * price).toFixed(2);
        }

        function executeBuy() {
            const type = document.getElementById('buyType').value;
            const quantity = document.getElementById('buyQuantity').value;
            const price = document.getElementById('buyPrice').value;
            
            if (quantity && price) {
                alert(`Buy order executed: ${quantity} tons of ${type} at $${price} per ton`);
                // Clear form
                document.getElementById('buyQuantity').value = '';
                document.getElementById('buyPrice').value = '';
                document.getElementById('buyCost').textContent = '0.00';
            }
        }

        function executeSell() {
            const type = document.getElementById('sellType').value;
            const quantity = document.getElementById('sellQuantity').value;
            const price = document.getElementById('sellPrice').value;
            
            if (quantity && price) {
                alert(`Sell order executed: ${quantity} tons of ${type} at $${price} per ton`);
                // Clear form
                document.getElementById('sellQuantity').value = '';
                document.getElementById('sellPrice').value = '';
                document.getElementById('sellRevenue').textContent = '0.00';
            }
        }

        // EMISSIONS DATA
        function loadEmissionsData() {
            loadEmissionSources();
            initializeEmissionsCharts();
        }

        function loadEmissionSources() {
            const sources = [
                { name: 'Power Plant A', level: 2450, status: 'danger', icon: 'fa-industry' },
                { name: 'Manufacturing Unit B', level: 1680, status: 'warning', icon: 'fa-cogs' },
                { name: 'Transport Fleet', level: 890, status: 'safe', icon: 'fa-truck' },
                { name: 'Data Center C', level: 567, status: 'safe', icon: 'fa-server' },
                { name: 'Office Complex', level: 234, status: 'safe', icon: 'fa-building' },
                { name: 'Warehouse D', level: 445, status: 'safe', icon: 'fa-warehouse' }
            ];

            const emissionsMonitor = document.getElementById('emissionsMonitor');
            emissionsMonitor.innerHTML = sources.map(source => `
                <div class="emission-source">
                    <div class="source-icon ${source.status}">
                        <i class="fas ${source.icon}"></i>
                    </div>
                    <h4>${source.name}</h4>
                    <div class="emission-level ${source.status}">${source.level} tons</div>
                    <div class="metric-label">CO2 Emissions</div>
                </div>
            `).join('');
        }

        function initializeEmissionsCharts() {
            // Real-time Emissions Chart
            const realTimeCtx = document.getElementById('realTimeEmissionsChart').getContext('2d');
            charts.realTimeEmissions = new Chart(realTimeCtx, {
                type: 'line',
                data: {
                    labels: Array.from({length: 10}, (_, i) => `${new Date(Date.now() - (9-i) * 60000).toLocaleTimeString()}`),
                    datasets: [{
                        label: 'Total Emissions',
                        data: generateRandomData(10, 6500, 500),
                        borderColor: '#f44336',
                        backgroundColor: 'rgba(244, 67, 54, 0.1)',
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } }
                }
            });

            // Source Distribution Chart
            const sourceCtx = document.getElementById('sourceDistributionChart').getContext('2d');
            charts.sourceDistribution = new Chart(sourceCtx, {
                type: 'pie',
                data: {
                    labels: ['Power Plant A', 'Manufacturing B', 'Transport', 'Data Center', 'Office', 'Warehouse'],
                    datasets: [{
                        data: [2450, 1680, 890, 567, 234, 445],
                        backgroundColor: [
                            '#f44336',
                            '#ff9800',
                            '#4CAF50',
                            '#2196F3',
                            '#9c27b0',
                            '#607d8b'
                        ]
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false
                }
            });
        }

        // UTILITY FUNCTIONS
        function generateRandomData(length, base, variation) {
            return Array.from({length}, () => 
                Math.floor(base + (Math.random() - 0.5) * variation)
            );
        }

        function updateCardStatus(elementId, value, warningThreshold, dangerThreshold) {
            const card = document.getElementById(elementId).closest('.card');
            const icon = card.querySelector('.card-icon');
            const metricValue = card.querySelector('.metric-value');
            
            card.classList.remove('safe', 'warning', 'danger');
            icon.classList.remove('safe', 'warning', 'danger');
            metricValue.classList.remove('safe', 'warning', 'danger');
            
            if (value >= dangerThreshold) {
                card.classList.add('danger');
                icon.classList.add('danger');
                metricValue.classList.add('danger');
            } else if (value >= warningThreshold) {
                card.classList.add('warning');
                icon.classList.add('warning');
                metricValue.classList.add('warning');
            } else {
                card.classList.add('safe');
                icon.classList.add('safe');
                metricValue.classList.add('safe');
            }
        }

        function updateMetrics() {
            setInterval(() => {
                // Update system status
                const statusDot = document.getElementById('systemStatus');
                const statusText = document.getElementById('statusText');
                const randomStatus = Math.random();
                
                if (randomStatus > 0.8) {
                    statusDot.className = 'status-dot warning';
                    statusText.textContent = 'System Warning';
                } else if (randomStatus > 0.95) {
                    statusDot.className = 'status-dot danger';
                    statusText.textContent = 'System Alert';
                } else {
                    statusDot.className = 'status-dot safe';
                    statusText.textContent = 'System Healthy';
                }

                // Update main metrics
                const baseCredits = 15247;
                const newCredits = baseCredits + Math.floor((Math.random() - 0.5) * 100);
                document.getElementById('totalCredits').textContent = newCredits.toLocaleString();

                const baseEmissions = 8456;
                const newEmissions = baseEmissions + Math.floor((Math.random() - 0.5) * 200);
                document.getElementById('monthlyEmissions').textContent = newEmissions.toLocaleString();

                const baseBalance = 1247850;
                const newBalance = baseBalance + Math.floor((Math.random() - 0.5) * 10000);
                document.getElementById('creditBalance').textContent = '$' + newBalance.toLocaleString();
            }, 10000);
        }

        // FIREBASE SIMULATION (Replace with real Firebase calls)
        function simulateFirebaseData() {
            // Simulate real-time database updates
            console.log('Simulating Firebase real-time updates...');
            
            // In real implementation, you would:
            // db.ref('emissions').on('value', (snapshot) => {
            //     const data = snapshot.val();
            //     updateEmissionsDisplay(data);
            // });
        }

        // INITIALIZE APPLICATION
        document.addEventListener('DOMContentLoaded', function() {
            console.log('Carbon Credits Dashboard Initialized');
            loadDashboardData();
            simulateFirebaseData();
            updateMetrics();
        });

        // Start real-time updates
        function startRealTimeUpdates() {
            if (realTimeInterval) clearInterval(realTimeInterval);
            
            realTimeInterval = setInterval(() => {
                if (currentSection === 'emissions' && charts.realTimeEmissions) {
                    // Update real-time emissions chart
                    const chart = charts.realTimeEmissions;
                    const newData = chart.data.datasets[0].data;
                    newData.shift();
                    newData.push(Math.floor(6500 + (Math.random() - 0.5) * 500));
                    
                    // Update labels
                    chart.data.labels.shift();
                    chart.data.labels.push(new Date().toLocaleTimeString());
                    
                    chart.update('none');
                }
            }, 5000);
        }

        // Start real-time updates when page loads
        window.addEventListener('load', startRealTimeUpdates);
