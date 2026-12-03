import { Observable } from "rxjs";

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

export function fetchWeather$(city, units = "metric") {
  return new Observable((subscriber) => {
    const controller = new AbortController();
    const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

    if (!apiKey) {
      subscriber.error(new Error("Missing OpenWeatherMap API key."));
      return;
    }

    const query = encodeURIComponent(city.trim());
    const url = `${BASE_URL}?q=${query}&units=${units}&appid=${apiKey}`;

    fetch(url, { signal: controller.signal })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message || "City not found");
        }
        subscriber.next(data);
        subscriber.complete();
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          subscriber.error(err);
        }
      });

    return () => controller.abort();
  });
}
