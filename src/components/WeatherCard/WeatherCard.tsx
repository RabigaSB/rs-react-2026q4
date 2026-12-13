import { getWeatherDescription } from '../../utils/weatherDescriptions';
import type { WeatherCardProps } from './WeatherCard-types';
import './WeatherCard.css';

function WeatherCard({
  cityName,
  units,
  weather,
  loading,
  error,
  onAdd,
  isSaved = false,
}: WeatherCardProps) {
  if (loading) return <div className="weather-card-state">Loading weather...</div>;
  if (error)
    return (
      <div className="weather-card-state" role="alert">
        {error}
      </div>
    );
  if (!weather) return <div className="weather-card-state">No weather data available</div>;

  const unit = units === 'metric' ? '°C' : '°F';

  return (
    <div id="weather-card-container">
      <h2>{cityName}</h2>
      <p>
        Temperature: {weather.current.temperature_2m}
        {unit}
      </p>
      <p>{getWeatherDescription(weather.current.weather_code)}</p>
      {onAdd && (
        <button type="button" onClick={onAdd} disabled={isSaved}>
          {isSaved ? 'Already saved' : 'Add to saved locations'}
        </button>
      )}
    </div>
  );
}

export default WeatherCard;
