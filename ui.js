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

function getWeatherIcon(conditions) {
  const weatherConditions = conditions.toLowerCase();

  if (weatherConditions.includes("thunder")) return "⛈️";
  if (weatherConditions.includes("snow")) return "❄️";
  if (weatherConditions.includes("rain")) return "🌧️";
  if (weatherConditions.includes("cloud")) return "☁️";
  if (weatherConditions.includes("clear")) return "☀️";

  return "🌤️";
}

export function displayWeatherData(data) {
  weatherIcon.textContent = getWeatherIcon(data.currentConditions.conditions);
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
  updateForecastTemperatures();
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

function celsiusToFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

unitToggle.addEventListener("click", () => {
  currentUnit = currentUnit === "C" ? "F" : "C";

  unitToggle.textContent =
    currentUnit === "C" ? "Switch to °F" : "Switch to °C";

  updateTemperatureDisplays();
  updateForecastTemperatures();
});

export function displayForecast(data) {
  forecastContainer.replaceChildren();

  data.days.slice(0, 5).forEach((day) => {
    const card = document.createElement("div");
    card.classList.add("forecast-card");

    const icon = document.createElement("p");
    icon.textContent = getWeatherIcon(day.conditions);

    const date = document.createElement("p");
    date.textContent = new Date(day.datetime).toLocaleDateString("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });

    const conditions = document.createElement("p");
    conditions.textContent = day.conditions;

    const high = document.createElement("p");
    high.dataset.tempC = day.tempmax;
    high.dataset.label = "High";

    const low = document.createElement("p");
    low.dataset.tempC = day.tempmin;
    low.dataset.label = "Low";

    card.append(date, icon, conditions, high, low);
    forecastContainer.appendChild(card);
  });
  updateForecastTemperatures();
}

function updateForecastTemperatures() {
  const forecastTemps = forecastContainer.querySelectorAll("[data-temp-c]");

  forecastTemps.forEach((element) => {
    const celsius = Number(element.dataset.tempC);

    if (currentUnit === "C") {
      element.textContent = `${element.dataset.label}: ${celsius.toFixed(1)} °C`;
    } else {
      const fahrenheit = celsiusToFahrenheit(celsius);
      element.textContent = `${element.dataset.label}: ${fahrenheit.toFixed(1)} °F`;
    }
  });
}
