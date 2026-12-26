# 🌤️ Weather App

A responsive weather application built with vanilla JavaScript, HTML and CSS. Search for any city to see its current weather conditions and a 5-day forecast.

## 🌐 Live Demo

**[Visit the Weather App](https://rada0-byte.github.io/weather-app/)**

## ✨ Features

- Search weather conditions by city.
- Display current temperature and feels-like temperature.
- View humidity, wind speed and weather conditions.
- Five-day weather forecast.
- Toggle between Celsius and Fahrenheit.
- Responsive design for different screen sizes.
- Loading and error handling.
- Secure API-key handling through a backend server.

## 🛠️ Built With

**Frontend**

- HTML5
- CSS3
- Vanilla JavaScript (ES6 modules)

**Backend**

- Node.js
- Express.js
- CORS
- dotenv

**API**

- [Visual Crossing Weather API](https://www.visualcrossing.com/weather-api/)

**Deployment**

- GitHub Pages — frontend
- Render — backend

## 🏗️ Architecture

The application uses a frontend/backend architecture:

1. The frontend sends a weather request to the Express backend.
2. The backend securely retrieves the API key from an environment variable.
3. The backend requests weather information from Visual Crossing.
4. The weather data is returned to the frontend and displayed to the user.

The API key is never included in the deployed frontend code.

## 📁 Project Structure

```text
weather-app/
│
├── index.html
├── styles.css
├── script.js
├── api.js
├── ui.js
├── README.md
│
└── server/
    ├── server.js
    ├── package.json
    └── package-lock.json
```

## 🚀 Run Locally

### Prerequisites

- Node.js and npm
- A Visual Crossing API key

### 1. Clone the repository

```bash
git clone https://github.com/rada0-byte/weather-app.git
cd weather-app
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
WEATHER_API_KEY=your_api_key_here
```

### 3. Start the backend

```bash
npm start
```

The backend will run at:

`http://localhost:3000`

### 4. Run the frontend

Open the project using a local development server, such as VS Code Live Server.

For local development, configure the frontend API URL to use:

`http://localhost:3000/api/weather`

For the deployed version, it uses the hosted Render backend.

## 🔒 Security

- API keys are stored in environment variables.
- `.env` files are excluded from Git using `.gitignore`.
- The frontend communicates with the backend instead of exposing the weather provider API key.

## 📚 What I Learned

Building this project helped me develop practical experience with:

- Asynchronous JavaScript and Fetch API.
- Working with third-party APIs and JSON data.
- ES6 modules and code organization.
- DOM manipulation and dynamic UI rendering.
- Error handling and loading states.
- Backend development using Node.js and Express.
- Environment variables and API-key protection.
- CORS and frontend/backend communication.
- Git, GitHub and deployment workflows.

## 👩‍💻 Author

**Ridwan**

[GitHub Profile](https://github.com/rada0-byte)

---

Built with ☀️ and lots of JavaScript.
