const searchForm = document.querySelector(".search-form");
const cityInput = document.querySelector("#city-input");

const cityName = document.querySelector("#city-name");
const temperature = document.querySelector("#temperature");
const conditions = document.querySelector("#conditions");

const humidity = document.querySelector("#humidity");
const windSpeed = document.querySelector("#wind-speed");
const errorMessage = document.querySelector("#error-message");

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const city = cityInput.value.trim();
  if (city) {
    getWeatherData(city);
  }
});

async function getWeatherData(city) {
  errorMessage.textContent = ""; // Clear any previous error messages
  const baseURL =
    "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";

  const url = `${baseURL}${encodeURIComponent(city)}?unitGroup=metric&include=current&key=${window.API_KEY}&contentType=json`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      const errorMessage = await response.text();
      throw new Error(errorMessage);
    }

    const data = await response.json();
    console.log(data);

    cityName.textContent = data.resolvedAddress;
    temperature.textContent = `${data.currentConditions.temp} °C`;
    conditions.textContent = data.currentConditions.conditions;

    humidity.textContent = ` ${data.currentConditions.humidity}%`;
    windSpeed.textContent = ` ${data.currentConditions.windspeed} km/h`;
  } catch (error) {
    console.error("Something went wrong:", error);
  }
}
getWeatherData("London");
