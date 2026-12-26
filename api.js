let weatherController;

export async function getWeatherData(city) {
  if (weatherController) {
    weatherController.abort();
  }

  const controller = new AbortController();
  weatherController = controller;

  try {
    const baseURL = "https://weather-app-er14.onrender.com/api/weather";
    const url = `${baseURL}?city=${encodeURIComponent(city)}`;

    const response = await fetch(url, {
      signal: controller.signal,
    });

    if (!response.ok) {
      const errorData = await response.json();

      throw new Error(
        errorData.error || "Something went wrong. Please try again.",
      );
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
