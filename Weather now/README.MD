
## Features

-  Search for any city worldwide  
-  Fetches live weather data using [Open-Meteo API](https://open-meteo.com/)  
-  Displays:
  - City name & country
  - Current temperature (°C)
  - Wind speed (km/h)
  - Weather condition (e.g., Clear, Rain, Fog, etc.)
-  Uses [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) to get city coordinates
-  Beautiful and responsive UI with gradient background and modern styling


## Tech Stack

- **HTML5** – Structure of the web app  
- **CSS3** – Styling and layout design  
- **JavaScript (ES6)** – Functionality, API integration, and dynamic updates  
- **APIs Used:**
  - [Geocoding API](https://geocoding-api.open-meteo.com/v1/search?name={city}) — to get latitude and longitude of a city  
  - [Weather Forecast API](https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current_weather=true) — to fetch live weather data

---

##  How It Works

1. User enters a **city name** in the input box.  
2. App fetches the **latitude and longitude** from the Geocoding API.  
3. It then uses these coordinates to request **current weather details** from the Open-Meteo API.  
4. The app displays:
   -  Temperature  
   -  Wind speed  
   -  Weather condition  

---

##  Project Structure

weather-now/
│
├── index.html # Main HTML file
├── style.css # Styles for the app
└── script.js # JavaScript logic (API calls, event handling)


---

##  Code Highlights

- Uses **async/await** for clean asynchronous API calls  
- Includes error handling for:
  - Invalid or empty city input  
  - Network or API failures  
- Weather codes are translated to human-readable text using a helper function

---

##  Example Weather Codes (from Open-Meteo)

| Code | Description                   |
|------|-------------------------------|
| 0    | Clear sky                     |
| 1-3  | Partly cloudy to overcast     |
| 45   | Fog                           |
| 61-65| Rain (slight to heavy)        |
| 95-99| Thunderstorms with hail       |
