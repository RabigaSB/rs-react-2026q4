import { useEffect, useState } from 'react';
import { getWeather } from '../../services/weatherApi';
import type { City } from '../../types/city';
import type { WeatherData, Units } from '../../types/weather';
import { getErrorMessage } from '../../utils/getErrorMessage';

interface WeatherResult {
  key: string;
  weather: WeatherData | null;
  error: string | null;
  fetchedAt: number | null;
}

export function useWeather(city: City | null, units: Units) {
  const [result, setResult] = useState<WeatherResult | null>(null);

  const latitude = city?.latitude;
  const longitude = city?.longitude;

  const key =
    latitude !== undefined && longitude !== undefined ? `${latitude}-${longitude}-${units}` : null;

  useEffect(() => {
    if (latitude === undefined || longitude === undefined || !key) return;

    const controller = new AbortController();

    getWeather(latitude, longitude, units, controller.signal)
      .then((weather) => {
        if (!controller.signal.aborted) {
          setResult({ key, weather, error: null, fetchedAt: Date.now() });
        }
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;

        setResult({
          key,
          weather: null,
          error: getErrorMessage(err),
          fetchedAt: null,
        });
      });

    return () => controller.abort();
  }, [latitude, longitude, units, key]);

  const currentResult = result?.key === key && key !== null ? result : null;

  return {
    weather: currentResult?.weather ?? null,
    loading: city !== null && currentResult === null,
    error: currentResult?.error ?? null,
    fetchedAt: currentResult?.fetchedAt ?? null,
  };
}
