const searchForm = document.querySelector(".search-form");
const cityInput = document.querySelector("#city-input");

const cityName = document.querySelector("#city-name");
const temperature = document.querySelector("#temperature");
const conditions = document.querySelector("#conditions");

const humidity = document.querySelector("#humidity");
const windSpeed = document.querySelector("#wind-speed");
const errorMessage = document.querySelector("#error-message");
const searchButton = document.querySelector(".search-form button");
let weatherController;

searchForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const city = cityInput.value.trim();
  if (city) {
    const data = await getWeatherData(city);

    if (data) {
      displayWeatherData(data);
    }
  }
});

async function getWeatherData(city) {
  searchButton.disabled = true; // Disable the search button while fetching data
  errorMessage.textContent = ""; // Clear any previous error messages

  //   this is where we set the loading state for the UI elements
  cityName.textContent = "Loading...";
  temperature.textContent = "-- °C";
  conditions.textContent = "";
  humidity.textContent = "--%";
  windSpeed.textContent = "-- km/h";

  if (weatherController) {
    weatherController.abort(); // Abort the previous request if it exists
  }
  const controller = new AbortController(); // Create a new AbortController for the current request
  weatherController = controller; // Store the controller for future use

  try {
    const baseURL =
      "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";

    const url = `${baseURL}${encodeURIComponent(city)}?unitGroup=metric&include=current&key=${window.API_KEY}&contentType=json`;

    const response = await fetch(url, {
      signal: controller.signal,
    });

    if (!response.ok) {
      if (response.status === 400 || response.status === 404) {
        throw new Error("City not found. Please try another city.");
      }

      if (response.status === 401) {
        throw new Error("API authentication failed.");
      }

      if (response.status === 429) {
        throw new Error("Too many requests. Please try again later.");
      }

      throw new Error("Something went wrong. Please try again.");
    }

    const data = await response.json();

    return data;
  } catch (error) {
    if (error.name === "AbortError") {
      return; // Exit the function if the fetch was aborted
    }
    displayError(error);
  } finally {
    if (weatherController === controller) {
      weatherController = null; // Clear the controller if it's the current one

      searchButton.disabled = false; // Re-enable the search button
    }
  }
}

function displayWeatherData(data) {
  cityName.textContent = data.resolvedAddress;
  temperature.textContent = `${data.currentConditions.temp} °C`;
  conditions.textContent = data.currentConditions.conditions;

  humidity.textContent = ` ${data.currentConditions.humidity}%`;
  windSpeed.textContent = ` ${data.currentConditions.windspeed} km/h`;
}

function displayError(error) {
  console.error("Something went wrong:", error);
  cityName.textContent = "Oops!";
  errorMessage.textContent = error.message;
}
