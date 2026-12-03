import React, { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import { fetchWeather$ } from "./services/weatherService";
import "./App.css";

export default function App() {
  const [city, setCity] = useState("Toronto");
  const [units, setUnits] = useState("metric");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    const subscription = fetchWeather$(city, units).subscribe({
      next: (data) => {
        setWeather(data);
        setLoading(false);
      },
      error: (err) => {
        setError(err.message || "Failed to load weather data.");
        setWeather(null);
        setLoading(false);
      },
    });

    return () => subscription.unsubscribe();
  }, [city, units]);

  const weatherMain = weather?.weather?.[0]?.main?.toLowerCase() || "clear";
  const isNight = weather?.weather?.[0]?.icon?.endsWith("n");

  return (
    <main className={`app-shell theme-${weatherMain} ${isNight ? "is-night" : "is-day"}`}>
      <div className="container">
        <h1>
          Weather <strong>Dashboard</strong>
        </h1>
        <SearchBar
          initialCity={city}
          units={units}
          onSearch={(newCity) => setCity(newCity)}
          onToggleUnits={() =>
            setUnits((prev) => (prev === "metric" ? "imperial" : "metric"))
          }
        />

        {loading && <p className="status-msg">Loading weather data...</p>}
        {error && <p className="error-msg">⚠ {error}</p>}
        {!loading && !error && <WeatherCard weather={weather} units={units} />}

        <footer>
          Data from{" "}
          <a href="https://openweathermap.org/" target="_blank" rel="noreferrer">
            OpenWeatherMap
          </a>
        </footer>
      </div>
    </main>
  );
}
