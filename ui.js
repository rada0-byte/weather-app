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

  humidity.textContent = ` ${data.currentConditions.humidity}%`;
  windSpeed.textContent = ` ${data.currentConditions.windspeed} km/h`;
}

export function displayError(error) {
  console.error("Something went wrong:", error);
  cityName.textContent = "Oops!";
  errorMessage.textContent = error.message;
}
