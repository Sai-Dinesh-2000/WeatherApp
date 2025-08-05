// frontend/src/App.js
import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const getWeather = async () => {
    if (!city) return alert('Please enter a city');
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/weather/${city}`);
      setWeather(res.data);
    } catch (error) {
      alert('City not found or error fetching data');
      setWeather(null);
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: '400px', margin: '30px auto', fontFamily: 'Arial, sans-serif' }}>
      <h2>Weather Dashboard</h2>
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={e => setCity(e.target.value)}
        style={{ padding: '8px', width: 'calc(100% - 100px)', marginRight: '10px' }}
      />
      <button onClick={getWeather} style={{ padding: '8px 15px' }}>
        {loading ? 'Loading...' : 'Search'}
      </button>

      {weather && (
        <div style={{ marginTop: '30px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h3>{weather.name}, {weather.sys.country}</h3>
          <p><strong>{weather.weather[0].main}</strong>: {weather.weather[0].description}</p>
          <p>Temperature: {weather.main.temp} °C</p>
          <p>Humidity: {weather.main.humidity} %</p>
          <p>Wind Speed: {weather.wind.speed} m/s</p>
          <img
            alt="weather icon"
            src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
          />
        </div>
      )}
    </div>
  );
}

export default App;
