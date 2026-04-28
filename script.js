const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const weatherInfo = document.getElementById("weather-info");
const errorMsg = document.getElementById("error-msg");
const weatherIcon = document.querySelector(".weather-icon");

// DETECTOR INTELIGENTE
let myApiUrl;
if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
    myApiUrl = "http://localhost:3000/api/clima/";
} else {
    myApiUrl = window.location.origin + "/api/clima/";
}

async function checkWeather(city) {
    if (!city) return;
    try {
        const response = await fetch(myApiUrl + city);
        if (response.status == 404) {
            errorMsg.style.display = "block";
            weatherInfo.style.display = "none";
        } else {
            const data = await response.json();
            document.querySelector(".city").innerHTML = data.ciudad;
            document.querySelector(".temp").innerHTML = Math.round(data.temperatura) + "°C";
            document.querySelector(".humidity").innerHTML = data.humedad + "%";
            document.querySelector(".wind").innerHTML = "10 km/h"; 
            weatherIcon.src = "https://openweathermap.org/img/wn/01d@4x.png"; 
            weatherInfo.style.display = "block";
            errorMsg.style.display = "none";
        }
    } catch (error) {
        console.error(error);
    }
}

searchBtn.addEventListener("click", () => checkWeather(cityInput.value.trim()));
cityInput.addEventListener("keypress", (e) => { if (e.key === "Enter") checkWeather(cityInput.value.trim()); });