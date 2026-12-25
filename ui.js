export const searchForm = document.querySelector(".search-form");
export const cityInput = document.querySelector("#city-input");

const cityName = document.querySelector("#city-name");
const temperature = document.querySelector("#temperature");
const conditions = document.querySelector("#conditions");
const humidity = document.querySelector("#humidity");
const windSpeed = document.querySelector("#wind-speed");
const errorMessage = document.querySelector("#error-message");
const searchButton = document.querySelector(".search-form button");

export function setLoading(isLoading) {
  searchButton.disabled = isLoading;

  if (isLoading) {
    errorMessage.textContent = "";
    cityName.textContent = "Loading...";
    temperature.textContent = "-- °C";
    conditions.textContent = "";
    humidity.textContent = "--%";
    windSpeed.textContent = "-- km/h";
  }
}

export function displayWeatherData(data) {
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
