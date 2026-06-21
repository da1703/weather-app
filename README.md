# 🌤️ Retro Pixel Weather App

A retro-styled weather app built with vanilla JavaScript that shows real-time weather data for any city in the world — no API key required.

## 🔗 Live Demo
https://da1703.github.io/weather-app/

---

## ✨ Features
- Search weather by city name
- Displays temperature, weather condition, humidity, and wind speed
- Handles invalid city names and empty input gracefully
- Loading indicator while fetching data
- Supports both button click and Enter key to search
- Retro pixel art design with custom SVG sun icon

---

## 🛠️ Built With
- HTML, CSS, Vanilla JavaScript
- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) — converts city name to coordinates
- [Open-Meteo Forecast API](https://open-meteo.com/en/docs) — fetches real-time weather data
- [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) & [VT323](https://fonts.google.com/specimen/VT323) — Google Fonts for retro pixel typography

---

## 💡 Key JavaScript Concepts Used
- DOM selection and manipulation
- Event listeners (click and keydown)
- async / await for asynchronous API calls
- Chained fetch requests (geocoding → weather)
- Template literals for dynamic HTML
- Object lookup tables (WMO weather codes)
- Input validation and error handling with guard clauses

---

## 📡 How It Works
1. User enters a city name and clicks Search (or presses Enter)
2. App calls the Geocoding API to convert the city name into latitude and longitude
3. App uses those coordinates to call the Forecast API for current weather conditions
4. Result is displayed on the page with temperature, condition, humidity, and wind speed
