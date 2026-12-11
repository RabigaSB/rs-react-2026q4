import { useEffect, useState } from 'react';
import { getWeather } from '../../services/weatherApi';
import type { WeatherData, Units } from '../../types/weather';

interface WeatherResult {
  key: string;
  weather: WeatherData | null;
  error: string | null;
}

export function useWeather(latitude: number, longitude: number, units: Units) {
  const [result, setResult] = useState<WeatherResult | null>(null);
  const key = `${latitude}-${longitude}-${units}`;

  useEffect(() => {
    const controller = new AbortController();

    getWeather(latitude, longitude, units, controller.signal)
      .then((weather) => {
        if (!controller.signal.aborted) {
          setResult({ key, weather, error: null });
        }
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setResult({
          key,
          weather: null,
          error: err instanceof Error ? err.message : 'Something went wrong',
        });
      });

    return () => controller.abort();
  }, [latitude, longitude, units, key]);

  const currentResult = result?.key === key ? result : null;

  return {
    weather: currentResult?.weather ?? null,
    loading: currentResult === null,
    error: currentResult?.error ?? null,
  };
}
