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
import type { Units } from './types/weather';
import type { City } from './types/city';
import './style.css';

export function App() {
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [units, setUnits] = useState<Units>('metric');

  function handleSearch(city: City, selectedUnits: Units) {
    setSelectedCity(city);
    setUnits(selectedUnits);
  }

  return (
    <main className="app_container">
      <h1>Weather Dashboard</h1>

      <SearchBar onSearch={handleSearch} />

      {selectedCity && (
        <WeatherCard
          latitude={selectedCity.latitude}
          longitude={selectedCity.longitude}
          units={units}
          cityName={selectedCity.name}
        />
      )}
    </main>
  );
}
