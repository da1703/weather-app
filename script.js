const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");

function handleSearch(){
    let city = cityInput.value.trim();
    
    if(city === ""){
        weatherResult.innerHTML = "City name cannot be empty";
        return;
    }

    getData(city);
}

searchBtn.addEventListener("click", handleSearch);

cityInput.addEventListener("keydown", function(e){
    if(e.key === "Enter"){
        handleSearch();
    }
});

const weatherCodes = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    51: "Light drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    71: "Slight snow",
    80: "Rain showers",
    95: "Thunderstorm"
};

//fetch weather data from API

async function getData(city){
    weatherResult.innerHTML = "Loading...";
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}`;
    const geoResponse = await fetch(geoUrl);
    const geoData = await geoResponse.json();

    if(!geoData.results){
        weatherResult.innerHTML = "City not found. Please check the spelling.";
        return;
    }

    const lat = geoData.results[0].latitude;
    const lon = geoData.results[0].longitude;
    const cityName = geoData.results[0].name;

    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,relative_humidity_2m,wind_speed_10m`;
    const weatherResponse = await fetch(weatherUrl);
    const weatherData = await weatherResponse.json();

    const temp = weatherData.current.temperature_2m;
    const code = weatherData.current.weather_code;
    const humid = weatherData.current.relative_humidity_2m;
    const wind = weatherData.current.wind_speed_10m;
    const condition = weatherCodes[code] || "Unknown";

    weatherResult.innerHTML = `
        <h2>${cityName}</h2>
        <p>${temp}°C</p>
        <p>${condition}</p>
        <p>Humidity: ${humid}%</p>
        <p>Wind: ${wind} km/h</p>
    `;
}