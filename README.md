live link : https://abhaypatel001.github.io/weather-app/
# 🌤️ Weather App

A responsive **Weather App** built using **HTML, CSS, and JavaScript** that fetches real-time weather information using the **OpenWeather API**.

## 🚀 Features

* 🔍 Search weather by city name
* 🌡️ Real-time temperature
* 🌤️ Dynamic weather icons
* 📝 Weather description
* 💧 Humidity information
* 💨 Wind speed
* 🌡️ Feels-like temperature
* 🔵 Atmospheric pressure
* ❌ Error handling for invalid cities
* 📱 Responsive design
* ⌨️ Search using Enter key

## 🛠️ Technologies Used

* **HTML5** — Website structure
* **CSS3** — Styling and responsive design
* **JavaScript** — Functionality and API integration
* **OpenWeather API** — Real-time weather data

## 📂 Project Structure

```text
weather-app/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## ⚙️ How to Run

### 1. Clone the repository

```bash
git clone https://github.com/your-username/weather-app.git
```

### 2. Open the project

Open the project folder in **VS Code**.

### 3. Add your API Key

Open:

```text
script.js
```

Find:

```javascript
const API_KEY = "YOUR_API_KEY";
```

Replace `YOUR_API_KEY` with your OpenWeather API key.

### 4. Run the project

Open `index.html` in your browser.

You can also use the **Live Server** extension in VS Code.

## 🔑 API

This project uses the **OpenWeather API** to fetch current weather information.

API endpoint:

```text
https://api.openweathermap.org/data/2.5/weather
```

You need your own API key to use the application.

## 📸 App Preview

Add a screenshot of your project here:

```markdown
![Weather App Screenshot](screenshot.png)
```

## 💡 How It Works

1. User enters a city name.
2. JavaScript sends a request to the OpenWeather API.
3. The API returns weather data.
4. JavaScript reads the response.
5. Temperature, humidity, wind speed, pressure and other information are displayed.
6. The weather icon changes according to the current weather condition.

## 🔮 Future Improvements

* 📅 5-day weather forecast
* 📍 Current location detection
* 🌙 Dark/Light mode
* ⏳ Loading animation
* 🌅 Sunrise and sunset time
* 🌡️ Celsius/Fahrenheit switch
* 📊 Weather charts

## 👨‍💻 Author

**Abhay Patel**

## ⭐ Support

If you like this project, consider giving the repository a ⭐ on GitHub.
