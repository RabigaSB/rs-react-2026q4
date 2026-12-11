import { getWeatherDescription } from '../../utils/weatherDescriptions';
import type { WeatherCardProps } from './WeatherCard-types';
import { useWeather } from './useWeather';
import './WeatherCard.css';

function WeatherCard({ latitude, longitude, units, cityName }: WeatherCardProps) {
  const { weather, loading, error } = useWeather(latitude, longitude, units);

  if (loading) return <div>Loading weather...</div>;
  if (error) return <div role="alert">{error}</div>;
  if (!weather) return <div>No weather data available</div>;

  const unit = units === 'metric' ? '°C' : '°F';

  return (
    <div id="weather-card-container">
      <h2>{cityName}</h2>
      <p>
        Temperature: {weather.current.temperature_2m}
        {unit}
      </p>
      <p>{getWeatherDescription(weather.current.weather_code)}</p>
    </div>
  );
}

export default WeatherCard;
