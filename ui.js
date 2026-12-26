export const searchForm = document.querySelector(".search-form");
export const cityInput = document.querySelector("#city-input");

const cityName = document.querySelector("#city-name");
const temperature = document.querySelector("#temperature");
const conditions = document.querySelector("#conditions");
const humidity = document.querySelector("#humidity");
const windSpeed = document.querySelector("#wind-speed");
const errorMessage = document.querySelector("#error-message");
const searchButton = document.querySelector(".search-form button");
const weatherIcon = document.querySelector("#weather-icon");

const feelsLike = document.querySelector("#feels-like");
const tempLow = document.querySelector("#temp-low");
const tempHigh = document.querySelector("#temp-high");
const unitToggle = document.querySelector("#unit-toggle");

const forecastContainer = document.querySelector("#forecast-container");

let currentWeatherData = null;
let currentUnit = "C";

function celsiusToFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

export function setLoading(isLoading) {
  searchButton.disabled = isLoading;

  if (isLoading) {
    errorMessage.textContent = "";
    weatherIcon.textContent = "";
    cityName.textContent = "Loading...";
    temperature.textContent = "-- °C";
    conditions.textContent = "";
    humidity.textContent = "--%";
    windSpeed.textContent = "-- km/h";
  }
}

function getWeatherIcon(data) {
  const weatherConditions = data.currentConditions.conditions.toLowerCase();

  if (weatherConditions.includes("thunder")) {
    return "⛈️";
  } else if (weatherConditions.includes("snow")) {
    return "❄️";
  } else if (weatherConditions.includes("rain")) {
    return "🌧️";
  } else if (weatherConditions.includes("cloud")) {
    return "☁️";
  } else if (weatherConditions.includes("clear")) {
    return "☀️";
  } else {
    return "🌤️";
  }
}

export function displayWeatherData(data) {
  weatherIcon.textContent = getWeatherIcon(data);
  cityName.textContent = data.resolvedAddress;
  temperature.textContent = `${data.currentConditions.temp} °C`;
  conditions.textContent = data.currentConditions.conditions;

  humidity.textContent = `${data.currentConditions.humidity}%`;
  windSpeed.textContent = `${data.currentConditions.windspeed} km/h`;

  feelsLike.textContent = `${data.currentConditions.feelslike} °C`;

  tempHigh.textContent = `${data.days[0].tempmax} °C`;
  tempLow.textContent = `${data.days[0].tempmin} °C`;

  currentWeatherData = data;
  updateTemperatureDisplays();
}

export function displayError(error) {
  console.error("Something went wrong:", error);
  cityName.textContent = "Oops!";
  errorMessage.textContent = error.message;
}

function updateTemperatureDisplays() {
  const current = currentWeatherData.currentConditions;
  const today = currentWeatherData.days[0];

  if (currentUnit === "C") {
    temperature.textContent = `${current.temp.toFixed(1)} °C`;
    feelsLike.textContent = `${current.feelslike.toFixed(1)} °C`;
    tempLow.textContent = `${today.tempmin.toFixed(1)} °C`;
    tempHigh.textContent = `${today.tempmax.toFixed(1)} °C`;
  } else {
    temperature.textContent = `${celsiusToFahrenheit(current.temp).toFixed(1)} °F`;
    feelsLike.textContent = `${celsiusToFahrenheit(current.feelslike).toFixed(1)} °F`;
    tempLow.textContent = `${celsiusToFahrenheit(today.tempmin).toFixed(1)} °F`;
    tempHigh.textContent = `${celsiusToFahrenheit(today.tempmax).toFixed(1)} °F`;
  }
}

unitToggle.addEventListener("click", () => {
  currentUnit = currentUnit === "C" ? "F" : "C";

  unitToggle.textContent =
    currentUnit === "C" ? "Switch to °F" : "Switch to °C";

  updateTemperatureDisplays();
});

export function displayForecast(data) {
  forecastContainer.replaceChildren();

  data.days.slice(0, 5).forEach((day) => {
    const card = document.createElement("div");
    card.classList.add("forecast-card");

    const date = document.createElement("p");
    date.textContent = day.datetime;

    const conditions = document.createElement("p");
    conditions.textContent = day.conditions;

    const high = document.createElement("p");
    high.textContent = `High: ${day.tempmax} °C`;

    const low = document.createElement("p");
    low.textContent = `Low: ${day.tempmin} °C`;

    card.append(date, conditions, high, low);
    forecastContainer.appendChild(card);
  });
}
