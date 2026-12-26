import { getWeatherData } from "./api.js";

import {
  searchForm,
  cityInput,
  displayWeatherData,
  displayError,
  setLoading,
  displayForecast,
} from "./ui.js";

let latestRequest = 0;

searchForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const city = cityInput.value.trim();

  if (!city) return;

  const requestId = ++latestRequest;

  setLoading(true);

  try {
    const data = await getWeatherData(city);

    if (requestId !== latestRequest || !data) return;

    displayWeatherData(data);
    displayForecast(data);
  } catch (error) {
    if (requestId === latestRequest) {
      displayError(error);
    }
  } finally {
    if (requestId === latestRequest) {
      setLoading(false);
    }
  }
});
