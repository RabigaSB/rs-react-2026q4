import { getWeatherDescription } from '../../utils/weatherDescriptions';
import type { Units } from '../../types/weather';
import type { SavedLocationItemProps } from './SavedLocationItem-types';
import './SavedLocationItem.css';

function getDisplayTemperature(tempC: number, units: Units) {
  return units === 'imperial' ? (tempC * 9) / 5 + 32 : tempC;
}

function SavedLocationItem({ location, dispatch, onRemove }: SavedLocationItemProps) {
  const unit = location.units === 'metric' ? '°C' : '°F';

  return (
    <article className="saved-location-item">
      <div className="saved-location-info">
        <h3>{location.name}</h3>

        {location.weather && (
          <>
            <p>
              Temperature: {getDisplayTemperature(location.weather.tempC, location.units)}
              {unit}
            </p>
            <p>{getWeatherDescription(location.weather.code)}</p>
            <small>Last updated: {new Date(location.weather.fetchedAt).toLocaleString()}</small>
          </>
        )}

        {location.status === 'loading' && <p>Updating weather...</p>}

        {location.status === 'error' && <p role="alert">{location.error}</p>}

        {!location.weather && location.status === 'success' && <p>No weather data available.</p>}
      </div>

      <div className="saved-location-actions">
        <button
          type="button"
          onClick={() =>
            dispatch({
              type: 'UPDATE_STATUS',
              payload: {
                id: location.id,
                status: 'loading',
              },
            })
          }
          disabled={location.status === 'loading'}
        >
          Refresh
        </button>

        <button type="button" onClick={() => onRemove(location.id)}>
          Remove
        </button>
      </div>
    </article>
  );
}

export default SavedLocationItem;
