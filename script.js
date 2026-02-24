const API_KEY = "VUAZV3FDW5FELWLZAHG93HAB4"; 
let currentUnit = "metric"; // metric = Celsius, us = Fahrenheit
let currentLocation = "";

// DOM Elements
const searchBtn = document.getElementById("searchBtn");
const locationInput = document.getElementById("locationInput");
const weatherContainer = document.getElementById("weatherContainer");
const loadingDiv = document.getElementById("loading");
const errorDiv = document.getElementById("error");
const unitToggle = document.getElementById("unitToggle");

// Weather display elements
const cityName = document.getElementById("cityName");
const condition = document.getElementById("condition");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");


// Fetch Weather Data
async function getWeather(location) {
    try {
        loadingDiv.classList.remove("hidden");
        weatherContainer.classList.add("hidden");
        errorDiv.classList.add("hidden");

        const response = await fetch(
            `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=${currentUnit}&key=${API_KEY}&contentType=json`
        );

        if (!response.ok) {
            throw new Error("Location not found");
        }

        const data = await response.json();
        displayWeather(data);

    } catch (error) {
        errorDiv.textContent = error.message;
        errorDiv.classList.remove("hidden");
    } finally {
        loadingDiv.classList.add("hidden");
    }
}


// Display Weather Data
function displayWeather(data) {
    const current = data.currentConditions;

    cityName.textContent = data.resolvedAddress;
    condition.textContent = `Condition: ${current.conditions}`;
    temperature.textContent = `Temperature: ${current.temp}° ${currentUnit === "metric" ? "C" : "F"}`;
    humidity.textContent = `Humidity: ${current.humidity}%`;
    wind.textContent = `Wind Speed: ${current.windspeed} ${currentUnit === "metric" ? "km/h" : "mph"}`;

    weatherContainer.classList.remove("hidden");
}


// Search Button Click
searchBtn.addEventListener("click", () => {
    const location = locationInput.value.trim();
    if (!location) return;

    currentLocation = location;
    getWeather(location);
});


// Unit Toggle
unitToggle.addEventListener("click", () => {
    if (!currentLocation) return;

    if (currentUnit === "metric") {
        currentUnit = "us";
        unitToggle.textContent = "Switch to °C";
    } else {
        currentUnit = "metric";
        unitToggle.textContent = "Switch to °F";
    }

    getWeather(currentLocation);
});