const apiKey = 'f16c4119c57514f1c3222f135ad2200b';
const weatherInfo = document.getElementById('weatherInfo');
const getWeatherBtn = document.getElementById('getWeatherBtn');

getWeatherBtn.addEventListener('click', async () => {
  const city = document.getElementById('cityInput').value.trim();
  if (!city) return;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
  console.log('Fetching URL:', url);

  try {
    const response = await fetch(url);
    console.log('HTTP status:', response.status, response.statusText);

    if (!response.ok) {
      throw new Error('City not found');
    }

    const data = await response.json(); // ✅ This line is now included!
    console.log('API response JSON:', data);

    const iconCode = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    weatherInfo.innerHTML = `
      <div class="weather-card">
        <h2>${data.name}, ${data.sys.country}</h2>
        <img src="${iconUrl}" alt="${data.weather[0].description}" />
        <p>🌡️ ${data.main.temp}°C - ${data.weather[0].main}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>💨 Wind: ${data.wind.speed} m/s</p>
      </div>
    `;
  } catch (error) {
    console.error(error);
    weatherInfo.innerHTML = `<p class="error">❌ ${error.message}</p>`;
  }
});
