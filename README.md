# 🌤️ Weather App

A simple, responsive weather application built with vanilla JavaScript. Search for any city to view its current weather conditions and a five-day forecast.

## ✨ Features

- **City Search:** Search for weather information by city name.
- **Current Weather:** View temperature, weather conditions, humidity, wind speed and feels-like temperature.
- **Five-Day Forecast:** See upcoming weather conditions with daily high and low temperatures.
- **Temperature Conversion:** Switch between Celsius and Fahrenheit without making another API request.
- **Weather Icons:** Display weather-related icons based on current conditions.
- **Error Handling:** Provides feedback for invalid cities and API errors.
- **Loading State:** Displays a loading indicator while fetching weather data.
- **Responsive Design:** A clean interface designed to work across different screen sizes.

## 🌐 Live Demo

**[Check out the live Weather App here!](https://rada0-byte.github.io/weather-app/)**

Try searching for a city to see its current weather and 5-day forecast.

## 🛠️ Built With

- HTML5
- CSS3
- JavaScript (ES6+)
- Visual Crossing Weather API

## 📚 What I Learned

Building this project helped me strengthen my understanding of:

- Working with APIs using `fetch()` and `async/await`.
- Handling promises, errors and HTTP responses.
- JavaScript modules using `import` and `export`.
- DOM manipulation and dynamically creating elements.
- Event listeners and form handling.
- Array methods such as `slice()` and `forEach()`.
- Converting temperatures between Celsius and Fahrenheit.
- Managing asynchronous requests using `AbortController`.
- Separating application logic into different modules.
- Responsive styling using CSS Flex-box and Grid.

## 🚀 Getting Started

1. Clone this repository:

   ```bash
   git clone git@github.com:rada0-byte/weather-app.git
   ```

2. Open the project folder in your code editor.

3. Obtain an API key from [Visual Crossing](https://www.visualcrossing.com/weather-api/).

4. Create a local `config.js` file and add:

   ```js
   window.API_KEY = "YOUR_API_KEY";
   ```

5. Start the application using a local development server, such as VS Code Live Server.

## 📁 Project Structure

```text
weather-app/
├── index.html
├── styles.css
├── script.js
├── api.js
├── ui.js
├── config.js
└── .gitignore
```

## 🔐 API Key Security

The API key is stored locally in `config.js`, which is excluded from version control through `.gitignore`.

**Important:** This setup is suitable for a local learning project. However, API keys used in browser-side JavaScript can be accessed by users. For production applications, API credentials should be protected using a secure backend.

## 💙 About the Project

This project was built as part of my journey learning JavaScript and web development through The Odin Project.

The goal was to practice working with real-world APIs, asynchronous JavaScript, DOM manipulation and modular code while building something practical and interactive.
