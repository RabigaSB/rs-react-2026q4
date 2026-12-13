import { useEffect, useRef } from 'react';
import type { Dispatch } from 'react';
import { getWeather } from '../services/weatherApi';
import type { SavedLocation, SavedLocationsAction } from '../types/savedLocation';
import type { WeatherData } from '../types/weather';
import { getErrorMessage } from '../utils/getErrorMessage';

function fetchLocationWeather(
  location: SavedLocation,
  dispatch: Dispatch<SavedLocationsAction>,
  activeRequests: Map<string, AbortController>,
) {
  const controller = new AbortController();
  activeRequests.set(location.id, controller);

  getWeather(location.latitude, location.longitude, 'metric', controller.signal)
    .then((data: WeatherData) => {
      if (controller.signal.aborted) return;

      dispatch({
        type: 'FETCH_SUCCESS',
        payload: {
          id: location.id,
          weather: {
            tempC: data.current.temperature_2m,
            code: data.current.weather_code,
            fetchedAt: Date.now(),
          },
        },
      });
    })
    .catch((err: unknown) => {
      if (controller.signal.aborted) return;

      dispatch({
        type: 'FETCH_ERROR',
        payload: {
          id: location.id,
          error: getErrorMessage(err),
        },
      });
    })
    .finally(() => activeRequests.delete(location.id));
}

export function useSavedLocationRequests(
  locations: SavedLocation[],
  dispatch: Dispatch<SavedLocationsAction>,
) {
  const activeRequests = useRef(new Map<string, AbortController>());

  useEffect(() => {
    const savedIds = new Set(locations.map((location) => location.id));

    for (const [id, controller] of activeRequests.current) {
      if (savedIds.has(id)) continue;

      controller.abort();
      activeRequests.current.delete(id);
    }

    for (const location of locations) {
      if (location.status !== 'loading' || activeRequests.current.has(location.id)) continue;
      fetchLocationWeather(location, dispatch, activeRequests.current);
    }
  }, [locations, dispatch]);

  useEffect(() => {
    const requests = activeRequests.current;

    return () => {
      for (const controller of requests.values()) {
        controller.abort();
      }
      requests.clear();
    };
  }, []);
}
