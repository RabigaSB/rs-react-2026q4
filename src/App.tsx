/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */

import { useState } from 'react';
import WeatherCard from './components/WeatherCard/WeatherCard';
import SearchBar from './components/SearchBar/SearchBar';
import SavedLocationsList from './components/SavedLocationsList/SavedLocationsList';
import { SavedLocationsReducer } from './reducers/savedLocationsReducer';
import { useWeather } from './components/WeatherCard/useWeather';
import { useLocalStorage } from './hooks/useLocalStorage';
import { isSavedLocationArray } from './types/savedLocation';
import type { Units } from './types/weather';
import type { City } from './types/city';
import './style.css';

export function App() {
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
    dispatch({
      type: 'REMOVE_LOCATION',
      payload: { id },
    });
  }

  function handleAdd() {
    if (!selectedCity || !weather || fetchedAt === null || loading || error) return;

    const temperature = weather.current.temperature_2m;

    dispatch({
      type: 'ADD_LOCATION',
      payload: {
        id: crypto.randomUUID(),
        name: selectedCity.name,
        latitude: selectedCity.latitude,
        longitude: selectedCity.longitude,
        units,
        weather: {
          tempC: units === 'imperial' ? ((temperature - 32) * 5) / 9 : temperature,
          code: weather.current.weather_code,
          fetchedAt,
        },
        status: 'success',
      },
    });
  }

  const isSelectedLocationSaved =
    selectedCity !== null &&
    savedLocations.some(
      (location) =>
        location.latitude === selectedCity.latitude &&
        location.longitude === selectedCity.longitude &&
        location.units === units,
    );

  return (
    <main className="app_container">
      <h1>Weather Dashboard</h1>

      <SearchBar onSearch={handleSearch} />

      {storageError && (
        <output>
          {storageError} Saved locations are available for this session, but changes may be lost
          after reloading.
        </output>
      )}

      {selectedCity && (
        <WeatherCard
          cityName={selectedCity.name}
          units={units}
          weather={weather}
          loading={loading}
          error={error}
          onAdd={handleAdd}
          isSaved={isSelectedLocationSaved}
        />
      )}

      <SavedLocationsList locations={savedLocations} dispatch={dispatch} onRemove={handleRemove} />
    </main>
  );
}
