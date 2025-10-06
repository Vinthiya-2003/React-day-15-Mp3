import React, { useState, useEffect } from "react";
import WeatherCard from "./components/WeatherCard";
import { useTempUnit } from "./context/TempUnitContext";

const API_KEY = "YOUR_OPENWEATHERMAP_API_KEY"; // <-- Replace with your OpenWeatherMap API key

const App = () => {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const { unit, toggleUnit } = useTempUnit();

  const fetchWeather = async (cityName) => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${API_KEY}`
      );
      if (!response.ok) throw new Error("City not found");
      const data = await response.json();
      setWeatherData(data);
    } catch (error) {
      alert(error.message);
      setWeatherData(null);
    }
    setLoading(false);
  };

  // Auto-detect user location (Bonus)
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords;
        setLoading(true);
        try {
          const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${API_KEY}`
          );
          const data = await response.json();
          setWeatherData(data);
        } catch {
          setWeatherData(null);
        }
        setLoading(false);
      });
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) fetchWeather(city);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "auto" }}>
      <h1>Weather App</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
          style={{ width: "300px", marginRight: "10px" }}
        />
        <button type="submit">Search</button>
      </form>
      <button onClick={toggleUnit} style={{ marginTop: "10px" }}>
        Toggle to {unit === "C" ? "Fahrenheit" : "Celsius"}
      </button>
      {loading ? <p>Loading...</p> : <WeatherCard data={weatherData} />}
    </div>
  );
};

export default App;
