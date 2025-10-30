document.getElementById('searchBtn').addEventListener('click', getWeather);

async function getWeather() {
  const city = document.getElementById('cityInput').value.trim();
  if (!city) {
    alert("Please enter a city name.");
    return;
  }

  try {
    // Step 1: Get coordinates from Open-Meteo Geocoding API
    const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      alert("City not found!");
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // Step 2: Get weather data from Open-Meteo API
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );
    const weatherData = await weatherRes.json();

    const weather = weatherData.current_weather;

    // Step 3: Display results
    document.getElementById('cityName').textContent = `${name}, ${country}`;
    document.getElementById('temperature').textContent = weather.temperature;
    document.getElementById('wind').textContent = weather.windspeed;
    document.getElementById('condition').textContent = getWeatherDescription(weather.weathercode);
    document.getElementById('weatherResult').classList.remove('hidden');

  } catch (error) {
    console.error("Error fetching weather:", error);
    alert("Something went wrong. Try again later.");
  }
}

// Helper function to interpret weather codes
function getWeatherDescription(code) {
  const codes = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    71: "Slight snow",
    73: "Moderate snow",
    75: "Heavy snow",
    95: "Thunderstorm",
    96: "Thunderstorm with slight hail",
    99: "Thunderstorm with heavy hail"
  };
  return codes[code] || "Unknown";
}