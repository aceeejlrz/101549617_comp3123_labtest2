import React from "react";

const COMPASS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

function degToCompass(deg) {
  if (deg === undefined || deg === null) return "";
  return COMPASS[Math.round(deg / 45) % 8];
}

// Shift a UTC unix timestamp by the city's offset, then read it back as UTC
// so the displayed time is the city's local time (not the viewer's).
function cityDate(unixSec, tzOffsetSec) {
  return new Date((unixSec + (tzOffsetSec || 0)) * 1000);
}

function formatTime(unixSec, tzOffsetSec) {
  if (!unixSec) return "N/A";
  return cityDate(unixSec, tzOffsetSec).toUTCString().slice(17, 22);
}

function formatDay(unixSec, tzOffsetSec) {
  if (!unixSec) return { weekday: "", date: "" };
  const d = cityDate(unixSec, tzOffsetSec);
  return {
    weekday: d.toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" }),
    date: d.toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }),
  };
}

function Metric({ label, value }) {
  return (
    <div className="metric">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default function WeatherCard({ weather, units }) {
  if (!weather) return null;

  const tempUnit = units === "metric" ? "°C" : "°F";
  const speedUnit = units === "metric" ? "m/s" : "mph";
  const condition = weather.weather?.[0];
  const iconUrl = condition?.icon
    ? `https://openweathermap.org/img/wn/${condition.icon}@4x.png`
    : null;
  const { weekday, date } = formatDay(weather.dt, weather.timezone);
  const main = weather.main || {};
  const wind = weather.wind || {};

  return (
    <section className="weather-card">
      <div className="hero">
        <div>
          <h2 className="weekday">{weekday}</h2>
          <p className="date">{date}</p>
          <p className="location">
            📍 {weather.name}, {weather.sys?.country}
          </p>
        </div>

        {iconUrl && (
          <img
            className="weather-icon"
            src={iconUrl}
            alt={condition?.description || "Weather icon"}
            width="140"
            height="140"
          />
        )}

        <div>
          <div className="temp-display">
            {Math.round(main.temp)}
            {tempUnit}
          </div>
          <p className="condition-text">
            {condition?.main} — {condition?.description}
          </p>
          <p className="feels-like">
            Feels like {Math.round(main.feels_like)}
            {tempUnit}
          </p>
        </div>
      </div>

      <div className="details">
        <div className="metrics-grid">
          <Metric
            label="Min / Max"
            value={`${Math.round(main.temp_min)}${tempUnit} / ${Math.round(main.temp_max)}${tempUnit}`}
          />
          <Metric label="Humidity" value={`${main.humidity}%`} />
          <Metric
            label="Wind"
            value={`${wind.speed} ${speedUnit} ${degToCompass(wind.deg)}`}
          />
          {wind.gust !== undefined && (
            <Metric label="Wind Gust" value={`${wind.gust} ${speedUnit}`} />
          )}
          <Metric label="Pressure" value={`${main.pressure} hPa`} />
          {main.sea_level !== undefined && (
            <Metric label="Sea Level" value={`${main.sea_level} hPa`} />
          )}
          {main.grnd_level !== undefined && (
            <Metric label="Ground Level" value={`${main.grnd_level} hPa`} />
          )}
          <Metric label="Cloudiness" value={`${weather.clouds?.all ?? 0}%`} />
          <Metric
            label="Visibility"
            value={`${((weather.visibility || 0) / 1000).toFixed(1)} km`}
          />
          <Metric label="Sunrise" value={formatTime(weather.sys?.sunrise, weather.timezone)} />
          <Metric label="Sunset" value={formatTime(weather.sys?.sunset, weather.timezone)} />
          <Metric
            label="Coordinates"
            value={`${weather.coord?.lat?.toFixed(2)}, ${weather.coord?.lon?.toFixed(2)}`}
          />
        </div>
        <p className="updated">
          Last updated {formatTime(weather.dt, weather.timezone)} (local time) · UTC
          {weather.timezone >= 0 ? "+" : "−"}
          {Math.abs(weather.timezone / 3600)}
        </p>
      </div>
    </section>
  );
}
