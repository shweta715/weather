const apiKey = "YOUR_OPENWEATHERMAP_API_KEY"; // Replace with your valid API key
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherInfo = document.getElementById("weatherInfo");
const status = document.getElementById("status");

// Fetch weather for user location on page load
window.addEventListener("load", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      position => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        getWeatherByCoords(lat, lon);
      },
      () => {
        status.textContent = "Location access denied. Enter city manually.";
      }
    );
  } else {
    status.textContent = "Geolocation not supported. Enter city manually.";
  }
});

// Clear previous status and info when typing
cityInput.addEventListener("input", () => {
  status.textContent = "";
  weatherInfo.innerHTML = "";
});

// Search by city
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city !== "") {
    status.textContent = "Fetching weather...";
    getWeatherByCity(city);
  }
});

// Function to fetch weather by coordinates
async function getWeatherByCoords(lat, lon) {
  try {
    status.textContent = "Fetching weather...";
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
    );
    const data = await response.json();
    if (data.cod === 200) {
      displayWeather(data);
      status.textContent = "";
    } else {
      status.textContent = "Unable to fetch weather for your location.";
    }
  } catch (error) {
    status.textContent = "Error fetching weather data.";
  }
}

// Function to fetch weather by city name
async function getWeatherByCity(city) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    const data = await response.json();
    if (data.cod === 200) {
      displayWeather(data);
      status.textContent = "";
    } else {
      status.textContent = "City not found. Try again.";
      weatherInfo.innerHTML = "";
    }
  } catch (error) {
    status.textContent = "Error fetching weather data.";
    weatherInfo.innerHTML = "";
  }
}

// Function to display weather
function displayWeather(data) {
  const { name } = data;
  const { temp, humidity } = data.main;
  const { description, icon } = data.weather[0];
  const windSpeed = data.wind.speed;

  weatherInfo.innerHTML = `
    <h2>Weather in ${name}</h2>
    <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}">
    <p><strong>${temp}°C</strong> | ${description}</p>
    <p>Humidity: ${humidity}%</p>
    <p>Wind Speed: ${windSpeed} m/s</p>
  `;
}
// ...previous JS code remains the same

// After displayWeather function, add:

function updateBackground(description) {
  const container = document.querySelector(".container");
  container.className = "container"; // reset previous class

  description = description.toLowerCase();

  if (description.includes("cloud")) {
    container.classList.add("cloudy");
  } else if (description.includes("rain") || description.includes("drizzle")) {
    container.classList.add("rainy");
  } else if (description.includes("snow")) {
    container.classList.add("snow");
  } else if (description.includes("clear")) {
    container.classList.add("sunny");
  } else if (description.includes("night")) {
    container.classList.add("night");
  } else {
    container.style.background = ""; // default
  }
}

// Update displayWeather function to call updateBackground
function displayWeather(data) {
  const { name } = data;
  const { temp, humidity } = data.main;
  const { description, icon } = data.weather[0];
  const windSpeed = data.wind.speed;

  weatherInfo.innerHTML = `
    <h2>Weather in ${name}</h2>
    <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}">
    <p><strong>${temp}°C</strong> | ${description}</p>
    <p>Humidity: ${humidity}%</p>
    <p>Wind Speed: ${windSpeed} m/s</p>
  `;

  updateBackground(description); // dynamically change background
}
