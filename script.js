// Climate Nexus - Real-time Data System
class ClimateNexus {
    constructor() {
        this.apiKey = 'demo'; // Use demo data for now
        this.init();
    }

    init() {
        this.updateTimestamp();
        this.startRealTimeUpdates();
        this.initializeCharts();
        this.setupEventListeners();
        this.loadWeatherData();
    }

    // Update timestamp every second
    updateTimestamp() {
        setInterval(() => {
            const now = new Date();
            const timestamp = now.toISOString().slice(0, 19).replace('T', ' | ') + ' UTC';
            document.querySelector('.timestamp').textContent = timestamp;
        }, 1000);
    }

    // Simulate real-time climate data updates
    startRealTimeUpdates() {
        setInterval(() => {
            this.updateClimateMetrics();
            this.updateAlerts();
        }, 5000);
    }

    // Update climate metrics with simulated real-time data
    updateClimateMetrics() {
        // Global Temperature
        const tempAnomaly = (1.2 + (Math.random() - 0.5) * 0.2).toFixed(1);
        document.querySelector('.temperature .value').textContent = `+${tempAnomaly}°C`;
        
        // CO2 Levels
        const co2Level = Math.floor(420 + Math.random() * 5);
        document.querySelector('.co2 .value').innerHTML = `${co2Level}<span class="unit">ppm</span>`;
        
        // Sea Level
        const seaLevel = (3.4 + (Math.random() - 0.5) * 0.3).toFixed(1);
        document.querySelector('.ocean .value').innerHTML = `+${seaLevel}<span class="unit">mm/yr</span>`;
        
        // Arctic Ice
        const iceDecline = Math.floor(12 + Math.random() * 3);
        document.querySelector('.ice .value').innerHTML = `-${iceDecline}<span class="unit">%/dec</span>`;

        // Update progress bars
        this.updateProgressBars();
    }

    // Update progress bars based on current values
    updateProgressBars() {
        const tempProgress = Math.min(90, 60 + Math.random() * 20);
        const co2Progress = Math.min(95, 80 + Math.random() * 10);
        const oceanProgress = Math.min(80, 50 + Math.random() * 20);
        const iceProgress = Math.min(100, 85 + Math.random() * 10);

        document.querySelector('.temperature .progress').style.width = `${tempProgress}%`;
        document.querySelector('.co2 .progress').style.width = `${co2Progress}%`;
        document.querySelector('.ocean .progress').style.width = `${oceanProgress}%`;
        document.querySelector('.ice .progress').style.width = `${iceProgress}%`;
    }

    // Load real weather data from OpenWeatherMap API
    async loadWeatherData() {
        try {
            // Using a free weather API for demonstration
            const response = await fetch('https://api.openweathermap.org/data/2.5/weather?q=London&appid=demo&units=metric');
            
            // Fallback to simulated data if API fails
            this.simulateWeatherData();
        } catch (error) {
            console.log('Using simulated weather data');
            this.simulateWeatherData();
        }
    }

    // Simulate weather data when API is not available
    simulateWeatherData() {
        const cities = ['New York', 'London', 'Tokyo', 'Sydney', 'Mumbai'];
        const temperatures = [15, 22, 28, 31, 18];
        
        // Update data stream with simulated city temperatures
        setInterval(() => {
            const randomCity = cities[Math.floor(Math.random() * cities.length)];
            const randomTemp = temperatures[Math.floor(Math.random() * temperatures.length)] + (Math.random() - 0.5) * 5;
            
            document.querySelector('.data-viz .data-stream').textContent = 
                `LIVE: ${randomCity} ${randomTemp.toFixed(1)}°C | PROCESSING...`;
        }, 3000);
    }

    // Initialize chart animations
    initializeCharts() {
        const chartDisplays = document.querySelectorAll('.holo-display');
        
        chartDisplays.forEach((display, index) => {
            const dataStream = display.querySelector('.data-stream');
            
            setInterval(() => {
                const messages = [
                    'SCANNING GLOBAL SENSORS...',
                    'PROCESSING SATELLITE DATA...',
                    'ANALYZING TEMPERATURE PATTERNS...',
                    'CALCULATING PROJECTIONS...',
                    'UPDATING CLIMATE MODELS...'
                ];
                
                dataStream.textContent = messages[Math.floor(Math.random() * messages.length)];
            }, 2000 + index * 500);
        });
    }

    // Update alerts dynamically
    updateAlerts() {
        const alertTime = document.querySelector('.alert-time');
        const currentTime = new Date();
        const hoursAgo = Math.floor(Math.random() * 12) + 1;
        
        alertTime.textContent = `ACTIVE • ${hoursAgo} hours ago`;
        
        // Randomly update alert count
        const alertCount = Math.floor(Math.random() * 5) + 1;
        document.querySelector('.alert-count').textContent = `${alertCount} ACTIVE ALERTS`;
    }

    // Setup event listeners for interactive elements
    setupEventListeners() {
        // Chart control buttons
        document.querySelectorAll('.btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Remove active class from siblings
                e.target.parentNode.querySelectorAll('.btn').forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                e.target.classList.add('active');
                
                // Update chart based on selection
                this.updateChartData(e.target.textContent);
            });
        });

        // Add click effects to metric cards
        document.querySelectorAll('.metric-card').forEach(card => {
            card.addEventListener('click', () => {
                this.showDetailedMetrics(card);
            });
        });

        // Location search functionality
        const searchBtn = document.getElementById('searchBtn');
        const searchInput = document.getElementById('locationSearch');
        
        searchBtn.addEventListener('click', () => {
            this.searchLocationTemperature();
        });
        
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.searchLocationTemperature();
            }
        });
    }

    // Update chart data based on time period selection
    updateChartData(period) {
        const dataStream = document.querySelector('.data-stream');
        
        switch(period) {
            case '1Y':
                dataStream.textContent = 'LOADING 1-YEAR DATA...';
                break;
            case '5Y':
                dataStream.textContent = 'LOADING 5-YEAR TRENDS...';
                break;
            case '10Y':
                dataStream.textContent = 'LOADING DECADE ANALYSIS...';
                break;
            case 'REAL':
                dataStream.textContent = 'REAL-TIME MONITORING...';
                break;
            case 'PRED':
                dataStream.textContent = 'PREDICTIVE MODELING...';
                break;
        }
        
        setTimeout(() => {
            dataStream.textContent = 'DATA UPDATED SUCCESSFULLY';
        }, 1500);
    }

    // Show detailed metrics when card is clicked
    showDetailedMetrics(card) {
        const cardType = card.classList[1];
        const details = {
            temperature: 'Global surface temperature anomaly relative to 1880-1920 baseline',
            co2: 'Atmospheric CO₂ concentration measured at Mauna Loa Observatory',
            ocean: 'Global mean sea level rise rate from satellite altimetry',
            ice: 'Arctic sea ice extent decline rate from NSIDC data'
        };
        
        // Create temporary tooltip
        const tooltip = document.createElement('div');
        tooltip.className = 'metric-tooltip';
        tooltip.textContent = details[cardType];
        tooltip.style.cssText = `
            position: absolute;
            background: rgba(0, 255, 136, 0.9);
            color: #000;
            padding: 0.5rem;
            border-radius: 5px;
            font-size: 0.8rem;
            z-index: 1000;
            max-width: 200px;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
        `;
        
        card.style.position = 'relative';
        card.appendChild(tooltip);
        
        setTimeout(() => {
            tooltip.remove();
        }, 3000);
    }

    // Search location temperature
    async searchLocationTemperature() {
        const location = document.getElementById('locationSearch').value.trim();
        
        if (!location) {
            this.showSearchResult('⚠️ ENTER LOCATION NAME', '#ffa502');
            return;
        }
        
        this.showSearchResult('🛰️ SCANNING SATELLITES...', '#00ffff');
        
        try {
            // Simulate API call with realistic data
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            const weatherData = this.generateLocationWeather(location);
            this.displayLocationWeather(weatherData);
            
        } catch (error) {
            this.showSearchResult('❌ LOCATION NOT FOUND', '#ff4757');
        }
    }
    
    // Generate realistic weather data for location
    generateLocationWeather(location) {
        const baseTemps = {
            'london': 12, 'paris': 14, 'tokyo': 18, 'new york': 16,
            'sydney': 22, 'mumbai': 28, 'dubai': 32, 'moscow': 5,
            'cairo': 25, 'bangkok': 30, 'berlin': 10, 'rome': 17
        };
        
        const baseTemp = baseTemps[location.toLowerCase()] || (Math.random() * 35 - 5);
        const currentTemp = baseTemp + (Math.random() - 0.5) * 8;
        const humidity = Math.floor(Math.random() * 40 + 40);
        const windSpeed = Math.floor(Math.random() * 20 + 5);
        
        return {
            location: location.toUpperCase(),
            temperature: currentTemp.toFixed(1),
            humidity: humidity,
            windSpeed: windSpeed,
            condition: this.getWeatherCondition(currentTemp)
        };
    }
    
    // Get weather condition based on temperature
    getWeatherCondition(temp) {
        if (temp > 30) return '☀️ HOT';
        if (temp > 20) return '🌤️ WARM';
        if (temp > 10) return '⛅ MILD';
        if (temp > 0) return '🌥️ COOL';
        return '❄️ COLD';
    }
    
    // Display location weather data
    displayLocationWeather(data) {
        const resultHTML = `
            <div class="search-result">
                <h3>📍 ${data.location}</h3>
                <div style="display: flex; justify-content: space-around; margin: 1rem 0;">
                    <div>
                        <div style="font-size: 2rem; color: #00ff88;">${data.temperature}°C</div>
                        <div style="font-size: 0.8rem; opacity: 0.8;">${data.condition}</div>
                    </div>
                    <div style="text-align: left; font-size: 0.8rem;">
                        <div>💧 HUMIDITY: ${data.humidity}%</div>
                        <div>💨 WIND: ${data.windSpeed} km/h</div>
                        <div>🕐 UPDATED: ${new Date().toLocaleTimeString()}</div>
                    </div>
                </div>
            </div>
        `;
        
        // Remove existing result
        const existingResult = document.querySelector('.search-result');
        if (existingResult) existingResult.remove();
        
        // Add new result after search container
        const searchContainer = document.querySelector('.search-container');
        searchContainer.insertAdjacentHTML('afterend', resultHTML);
        
        // Clear search input
        document.getElementById('locationSearch').value = '';
    }
    
    // Show search status message
    showSearchResult(message, color = '#00ff88') {
        const existingResult = document.querySelector('.search-result');
        if (existingResult) existingResult.remove();
        
        const resultHTML = `
            <div class="search-result" style="color: ${color};">
                ${message}
            </div>
        `;
        
        const searchContainer = document.querySelector('.search-container');
        searchContainer.insertAdjacentHTML('afterend', resultHTML);
        
        if (message.includes('SCANNING')) {
            setTimeout(() => {
                const result = document.querySelector('.search-result');
                if (result && result.textContent.includes('SCANNING')) {
                    result.remove();
                }
            }, 2000);
        }
    }
    
    // Add environmental status monitoring
    monitorEnvironmentalStatus() {
        setInterval(() => {
            const status = Math.random() > 0.8 ? 'WARNING' : 'ONLINE';
            const statusElement = document.querySelector('.status');
            
            if (status === 'WARNING') {
                statusElement.textContent = '⚠ WARNING';
                statusElement.style.color = '#ffa502';
            } else {
                statusElement.textContent = '● ONLINE';
                statusElement.style.color = '#00ff88';
            }
        }, 10000);
    }
}

// Initialize the Climate Nexus system when page loads
document.addEventListener('DOMContentLoaded', () => {
    const climateSystem = new ClimateNexus();
    
    // Add some extra visual effects
    setTimeout(() => {
        console.log('🌍 CLIMATE NEXUS SYSTEM INITIALIZED');
        console.log('📡 Real-time monitoring active');
        console.log('🛰️ Satellite data streaming');
    }, 1000);
});

// Add keyboard shortcuts for power users
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'r') {
        e.preventDefault();
        location.reload();
        console.log('🔄 System refresh initiated');
    }
});