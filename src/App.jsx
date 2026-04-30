import React, { useState } from "react";
import axios from "axios";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const apiKey = "67ec7f6b61ded691e16746df12d0e341";

  const getWeather = async () => {
    if (!city) return;

    try {
      setLoading(true);

      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );

      setWeather(res.data);
    } catch {
      alert("City not found");
    } finally {
      setLoading(false);
    }
  };

  const getLocationWeather = () => {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      try {
        setLoading(true);

        const res = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
        );

        setWeather(res.data);
      } catch {
        alert("Unable to get location weather");
      } finally {
        setLoading(false);
      }
    });
  };

  return (
    <div
      className={`min-h-screen flex justify-center items-center p-4 ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-gradient-to-r from-sky-400 to-blue-500"
      }`}
    >
      <div
        className={`rounded-3xl shadow-2xl p-6 w-full max-w-md ${
          darkMode ? "bg-gray-800" : "bg-white text-black"
        }`}
      >
        <div className="flex justify-between items-center mb-5">
          <h1 className="text-2xl font-bold">🌤 Weather App</h1>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-3 py-1 rounded bg-black text-white"
          >
            {darkMode ? "☀ Light" : "🌙 Dark"}
          </button>
        </div>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Enter city"
            className="border p-3 rounded-xl w-full text-black"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && getWeather()}
          />

          <button
            onClick={getWeather}
            className="bg-blue-500 text-white px-4 rounded-xl"
          >
            Search
          </button>
        </div>

        <button
          onClick={getLocationWeather}
          className="w-full bg-green-500 text-white py-2 rounded-xl mb-4"
        >
          📍 Use Current Location
        </button>

        {loading && (
          <p className="text-center font-semibold">Loading...</p>
        )}

        {weather && !loading && (
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold">{weather.name}</h2>

            <img
              className="mx-auto"
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="icon"
            />

            <p className="text-4xl font-bold">
              {weather.main.temp}°C
            </p>

            <p className="capitalize text-lg">
              {weather.weather[0].description}
            </p>

            <p>💧 Humidity: {weather.main.humidity}%</p>
            <p>💨 Wind: {weather.wind.speed} km/h</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;