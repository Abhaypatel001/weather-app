const API_KEY = "87c5aee2d823a67f447b162a9a571dfa";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const feelsLike = document.getElementById("feelsLike");
const pressure = document.getElementById("pressure");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const errorMessage = document.getElementById("errorMessage");
const weatherIcon = document.getElementById("weatherIcon");

async function getWeather(city) {

    if (city === "") {
        errorMessage.textContent = "Please enter a city name.";
        return;
    }

    errorMessage.textContent = "";

    try {

        const url =
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        console.log(data);
        const iconCode = data.weather[0].icon;

weatherIcon.src =
    `https://openweathermap.org/img/wn/${iconCode}@2x.png`;


        feelsLike.textContent =
    `${Math.round(data.main.feels_like)}°C`;

pressure.textContent =
    `${data.main.pressure} hPa`;

        cityName.textContent =
            `${data.name}, ${data.sys.country}`;

        temperature.textContent =
            `${Math.round(data.main.temp)}°C`;

        description.textContent =
            data.weather[0].description;

        humidity.textContent =
            `${data.main.humidity}%`;

        wind.textContent =
            `${data.wind.speed} m/s`;

    } catch (error) {

        console.log(error);

        errorMessage.textContent =
            "❌ City not found. Please try again.";

        cityName.textContent = "--";
        temperature.textContent = "--°C";
        description.textContent = "--";
        humidity.textContent = "--";
        wind.textContent = "--";
    }
}

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    getWeather(city);

});

cityInput.addEventListener("keypress", (event) => {

    if (event.key === "Enter") {

        const city = cityInput.value.trim();

        getWeather(city);
    }

});