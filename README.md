# 101549617_comp3123_labtest2 — Weather Dashboard

COMP 3123 Full Stack Development I — Lab Test 2.

A React weather app that shows the **current weather for any city** using the
OpenWeatherMap API. The page theme changes with the weather condition
(clear, clouds, rain, snow, thunderstorm, mist, etc.) and darkens at night.

**Live demo:** _add your Vercel URL here_

## API used

[OpenWeatherMap — Current Weather Data](https://openweathermap.org/current)

```
GET https://api.openweathermap.org/data/2.5/weather?q={city}&units={metric|imperial}&appid={API_KEY}
```

Weather icons come from `https://openweathermap.org/img/wn/{icon}@4x.png`
([weather conditions](https://openweathermap.org/weather-conditions)).

## Features

- Search any city; the weather updates on submit.
- °C / °F toggle (`units=metric` / `units=imperial`).
- Shows all useful fields from the response: city and country, local day and date,
  condition and description, OpenWeatherMap icon, temperature, feels-like, min/max,
  humidity, wind speed, direction and gust, pressure, sea-level and ground-level pressure,
  cloudiness, visibility, sunrise and sunset (in the city's local time), coordinates and last-updated time.
- Background theme per weather group, with a night variant.
- Loading and error states (for example "city not found").
- Responsive layout for mobile.

## React concepts used

| Concept | Where |
| --- | --- |
| `useState` | `App.jsx` (city, units, weather, loading, error), `SearchBar.jsx` (input value) |
| `useEffect` | `App.jsx`: fetches on load and whenever `city` or `units` change, and unsubscribes on cleanup |
| Props | `App` passes data and callbacks to `SearchBar` and `WeatherCard` |
| RxJS Observable | `services/weatherService.js`: `fetchWeather$()` wraps `fetch` in an `Observable`; unsubscribing aborts the request |

## Project structure

```
src/
  App.jsx                  # state + effect subscribing to the RxJS stream
  App.css                  # themes, layout, fonts (Poppins)
  main.jsx
  components/
    SearchBar.jsx          # city search + unit toggle
    WeatherCard.jsx        # weather display
  services/
    weatherService.js      # RxJS Observable around fetch
```

## Setup

1. Clone the repo and install dependencies:
   ```bash
   git clone https://github.com/<your-username>/101549617_comp3123_labtest2.git
   cd 101549617_comp3123_labtest2
   npm install
   ```
2. Create a `.env` file in the project root (see `.env.example`):
   ```
   VITE_OPENWEATHER_API_KEY=your_openweathermap_api_key
   ```
3. Run the dev server:
   ```bash
   npm run dev
   ```
4. Production build: `npm run build`, then `npm run preview`.

### Deployment (Vercel)

Import the GitHub repo in Vercel (it detects Vite, and the output folder is `dist`). Add
`VITE_OPENWEATHER_API_KEY` under **Project Settings → Environment Variables** and
redeploy, because Vite reads the variable at build time.

## Screenshots

| Screen | Description |
| --- | --- |
| ![Home](screenshots/home.png) | Default view: Toronto, metric units |
| ![Search](screenshots/search.png) | Results after searching another city |
| ![Fahrenheit](screenshots/imperial.png) | Same city after switching to °F |
| ![Error](screenshots/error.png) | Error message for a city that doesn't exist |
| ![Mobile](screenshots/mobile.png) | Responsive mobile layout |
| ![Postman](screenshots/postman.png) | Postman request to the current-weather endpoint |

## Notes and assumptions

- `.env` is listed in `.gitignore`, so the API key is never committed. This is a client-only
  app, so the key is still included in the built JavaScript bundle that browsers download.
  That's acceptable for a free-tier OpenWeatherMap key; a production app would proxy the
  request through a backend.
- Times (sunrise, sunset, last updated) use the `timezone` offset from the response, so they
  show the searched city's local time, not the viewer's.
- HTTPS is used for the API and icon URLs so the deployed (HTTPS) site has no mixed-content errors.
- A new OpenWeatherMap key can take up to a couple of hours to activate. Until then the
  API returns `401 Invalid API key`.
