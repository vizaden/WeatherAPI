const API_KEY = "86f0c81e5baf911078e589b4d857a4e2";

// Default city shown on load
const DEFAULT_CITY = "Bugallon";

const cityInput = document.getElementById("cityInput");
const city = document.getElementById("city");
const temp = document.getElementById("temp");
const humidity = document.getElementById("humidity");
const description = document.getElementById("description");
const icon = document.getElementById("icon");
const forecastContainer = document.getElementById("forecastContainer");
const themeBtn = document.getElementById("themeBtn");

cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    // If input is empty, fall back to default city
    getWeather(cityInput.value || DEFAULT_CITY);
  }
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("night");
  document.body.classList.toggle("day");
});

async function getWeather(cityName) {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
  );
  const data = await res.json();

  city.textContent = data.name;
  temp.textContent = `${Math.round(data.main.temp)}°C`;
  humidity.textContent = `${data.main.humidity}%`;
  description.textContent = data.weather[0].description;
  icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  getForecast(cityName);
}

// Set initial input value and fetch default city's weather on load
cityInput.value = DEFAULT_CITY;
getWeather(DEFAULT_CITY);

async function getForecast(cityName) {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${API_KEY}&units=metric`
  );
  const data = await res.json();

  forecastContainer.innerHTML = "";

  const daily = data.list.filter(item => item.dt_txt.includes("12:00:00"));

  daily.slice(0, 5).forEach(day => {
    const div = document.createElement("div");
    div.className = "forecast-item";

    div.innerHTML = `
      <p>${new Date(day.dt_txt).toDateString()}</p>
      <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png">
      <p>${Math.round(day.main.temp)}°C</p>
    `;

    forecastContainer.appendChild(div);
  });
}
