import type { City } from '../types/city';

export async function searchCities(query: string, signal?: AbortSignal): Promise<City[]> {
  const params = new URLSearchParams({
    name: query,
    count: '5',
    language: 'en',
    format: 'json',
  });

  const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error('Could not search cities');
  }

  const data = await response.json();

  return (data.results ?? []).map((city: City) => ({
    name: city.name,
    country: city.country,
    latitude: city.latitude,
    longitude: city.longitude,
  }));
}
