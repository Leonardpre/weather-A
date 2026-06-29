// 1. API Configuration
const API_KEY = "aba0bdf1e3ceda1f84f5653422e3076d"; // Fixed comma to semicolon
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather"; // Cleaned up template variables here

// 2. DOM Elements Selection
// Match this to whichever selector is active in your HTML (class or ID)
const searchInput = document.querySelector('.search-bar') || document.getElementById('searchBox');

const searchBtn = document.querySelector('.btn-accent');
const locationBtn = document.querySelector('.btn-glass');

const locationName = document.querySelector('.location');
const tempDisplay = document.querySelector('.temp-display');
const conditionText = document.querySelector('.condition-text');
const feelsLikeDisplay = document.querySelector('.feels-like');
const maxTempDisplay = document.querySelector('.hi-temp strong');
const minTempDisplay = document.querySelector('.lo-temp strong');

// Atmospheric Details elements
const humidityVal = document.querySelector('.details-grid .detail-card:nth-child(1) .detail-value');
const windVal = document.querySelector('.details-grid .detail-card:nth-child(3) .detail-value');
const pressureVal = document.querySelector('.details-grid .detail-card:nth-child(6) .detail-value');

/**
 * Core Async function to fetch data from OpenWeather API
 * @param {string} city - The name of the city to look up
 */
async function fetchWeather(city) {
    try {
        // Construct the full URL properly from the clean base url
        const url = `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
        
        // Wait for the initial response fetch
        const response = await fetch(url);
        
        // Check if the city wasn't found or API threw an error
        if (!response.ok) {
            throw new Error(`City not found (${response.status})`);
        }
        
        // Wait for the JSON data payload to parse
        const data = await response.json();
        
        // Pass the live data over to update our UI panels
        updateUI(data);

    } catch (error) {
        console.error("Error fetching weather data:", error);
        alert(`Failed to get weather: ${error.message}`);
    }
}

/**
 * Updates the HTML elements with live API data
 * @param {Object} data - The parsed JSON payload from OpenWeatherMap
 */
function updateUI(data) {
    // Core Elements (Above the fold)
    locationName.textContent = `${data.name}, ${data.sys.country}`;
    tempDisplay.textContent = `${Math.round(data.main.temp)}°C`;
    conditionText.textContent = data.weather[0].description;
    feelsLikeDisplay.textContent = `Feels like ${Math.round(data.main.feels_like)}°C`;
    maxTempDisplay.textContent = `${Math.round(data.main.temp_max)}°C`;
    minTempDisplay.textContent = `${Math.round(data.main.temp_min)}°C`;

    // Atmospheric Grid Items
    humidityVal.textContent = `${data.main.humidity}%`;
    windVal.textContent = `${data.wind.speed} km/h`;
    pressureVal.textContent = `${data.main.pressure} hPa`;
    
    // Dynamic icon switch based on OpenWeather icon codes
    const mainIconContainer = document.querySelector('.weather-icon-main');
    if (mainIconContainer) {
        const iconCode = data.weather[0].icon;
        mainIconContainer.innerHTML = `<img src="https://openweathermap.org/img/wn/${iconCode}@2x.png" alt="Weather Icon" />`;
    }
}

// 3. Event Listeners for Interaction
if (searchBtn) {
    searchBtn.addEventListener('click', () => {
        const city = searchInput.value.trim();
        if (city) {
            fetchWeather(city);
        }
    });
}

// Allow hitting 'Enter' key inside input field to submit search
if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const city = searchInput.value.trim();
            if (city) fetchWeather(city);
        }
    });
}

// Initial application load state defaults
window.addEventListener('DOMContentLoaded', () => {
    fetchWeather('Ogbomoso');
});