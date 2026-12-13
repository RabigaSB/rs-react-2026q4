import { useState } from 'react';
import { useWeather } from '../components/WeatherCard/useWeather';
import { SavedLocationsReducer } from '../reducers/savedLocationsReducer';
import { useLocalStorage } from './useLocalStorage';
import { isSavedLocationArray } from '../types/savedLocation';
import type { SavedLocation } from '../types/savedLocation';
import type { City } from '../types/city';
import type { Units, WeatherData } from '../types/weather';

function createSavedLocation(
  city: City,
  units: Units,
  weather: WeatherData,
  fetchedAt: number,
): SavedLocation {
  const temperature = weather.current.temperature_2m;

  return {
    id: crypto.randomUUID(),
    name: city.name,
    latitude: city.latitude,
    longitude: city.longitude,
    units,
    weather: {
      tempC: units === 'imperial' ? ((temperature - 32) * 5) / 9 : temperature,
      code: weather.current.weather_code,
      fetchedAt,
    },
    status: 'success',
  };
}

function isLocationSaved(locations: SavedLocation[], city: City | null, units: Units) {
  return (
    city !== null &&
    locations.some(
      (location) =>
        location.latitude === city.latitude &&
        location.longitude === city.longitude &&
        location.units === units,
    )
  );
}

export function useDashboard() {
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [units, setUnits] = useState<Units>('metric');
  const {
    state: savedLocations,
    dispatch,
    storageError,
  } = useLocalStorage(
    'weather-dashboard:saved-locations',
    SavedLocationsReducer,
    [],
    isSavedLocationArray,
  );
  const { weather, loading, error, fetchedAt } = useWeather(selectedCity, units);

  function handleSearch(city: City, selectedUnits: Units) {
    setSelectedCity(city);
    setUnits(selectedUnits);
  }

  function handleRemove(id: string) {
    dispatch({ type: 'REMOVE_LOCATION', payload: { id } });
  }

  function handleAdd() {
    if (!selectedCity || !weather || fetchedAt === null || loading || error) return;
    dispatch({
      type: 'ADD_LOCATION',
      payload: createSavedLocation(selectedCity, units, weather, fetchedAt),
    });
  }

  return {
    selectedCity,
    units,
    savedLocations,
    dispatch,
    storageError,
    weather,
    loading,
    error,
    handleSearch,
    handleRemove,
    handleAdd,
    isSelectedLocationSaved: isLocationSaved(savedLocations, selectedCity, units),
  };
}
