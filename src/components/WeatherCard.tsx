import { useEffect, useState } from 'react';
import { getWeather } from '../services/weatherApi';
import type { WeatherData } from '../types/weather';
import { getWeatherDescription } from '../utils/weatherDescriptions';

function WeatherCard() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const latitude = 51.1694;
  const longitude = 71.4491;

  useEffect(() => {
    const controller = new AbortController();

    async function fetchWeather() {
      try {
        setLoading(true);
        setError(null);

        const data = await getWeather(latitude, longitude, controller.signal);
        setWeather(data);
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Something went wrong');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    fetchWeather();
    return () => controller.abort();
  }, [latitude, longitude]);

  if (loading) return <div>Loading weather...</div>;
  if (error) return <div role="alert">{error}</div>;
  if (!weather) return <div>No weather data available</div>;

  return (
    <div>
      <h2>Astana</h2>
      <p>Temperature: {weather.current.temperature_2m}°C</p>
      <p>{getWeatherDescription(weather.current.weather_code)}</p>
    </div>
  );
}

export default WeatherCard;
