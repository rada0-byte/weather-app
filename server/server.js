const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

const allowedOrigins = [
  "https://rada0-byte.github.io",
  "http://localhost:5500",
  "http://127.0.0.1:5500",
];

app.use(cors({ origin: allowedOrigins }));

const BASE_URL =
  "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";

app.get("/", (req, res) => {
  res.send("Weather API server is running!");
});

app.get("/api/weather", async (req, res) => {
  try {
    const city = req.query.city;

    if (!city || !city.trim()) {
      return res.status(400).json({
        error: "Please provide a city name.",
      });
    }

    if (!process.env.WEATHER_API_KEY) {
      return res.status(500).json({
        error: "Weather API key is not configured.",
      });
    }

    const apiKey = process.env.WEATHER_API_KEY.trim();

    const url = `${BASE_URL}${encodeURIComponent(city)}?unitGroup=metric&include=current&key=${apiKey}&contentType=json`;

    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 400 || response.status === 404) {
        return res.status(404).json({
          error: "City not found. Please try another city.",
        });
      }

      if (response.status === 401) {
        return res.status(502).json({
          error: "Weather provider authentication failed.",
        });
      }

      if (response.status === 429) {
        return res.status(429).json({
          error: "Too many requests. Please try again later.",
        });
      }

      return res.status(502).json({
        error: "Weather provider request failed.",
      });
    }

    const data = await response.json();

    res.json(data);
  } catch (error) {
    console.error("Weather request failed:", error);

    res.status(502).json({
      error: "Unable to retrieve weather data.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
