let weatherController;

export async function getWeatherData(city) {
  if (weatherController) {
    weatherController.abort();
  }

  const controller = new AbortController();
  weatherController = controller;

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

    return await response.json();
  } catch (error) {
    if (error.name === "AbortError") {
      return;
    }

    throw error;
  } finally {
    if (weatherController === controller) {
      weatherController = null;
    }
  }
}
