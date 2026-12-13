import type { Units } from '../types/weather';

const weatherURL = 'https://api.open-meteo.com/v1/forecast';

export async function getWeather(
  latitude: number,
  longitude: number,
  units: Units,
  signal?: AbortSignal,
) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    temperature_unit: units === 'imperial' ? 'fahrenheit' : 'celsius',
    wind_speed_unit: units === 'imperial' ? 'mph' : 'kmh',
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'precipitation',
      'weather_code',
      'wind_speed_10m',
    ].join(','),
    hourly: 'temperature_2m,precipitation_probability',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min',
    timezone: 'auto',
  });

  const response = await fetch(`${weatherURL}?${params}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error(`We couldn't load weather data (HTTP ${response.status}). Please try again.`);
  }

  return response.json();
}
