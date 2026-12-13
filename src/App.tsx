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
import { ErrorBoundary } from './components/ErrorBoundary/ErrorBoundary';
import { useDashboard } from './hooks/useDashboard';
import './style.css';

function TestErrorTrigger({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) {
    throw new Error('Test error from the Error Boundary control');
  }

  return null;
}

function DashboardContent() {
  const {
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
    isSelectedLocationSaved,
  } = useDashboard();

  return (
    <>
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
    </>
  );
}

export function App() {
  const [shouldTriggerError, setShouldTriggerError] = useState(false);

  return (
    <main className="app_container">
      <h1>Weather Dashboard</h1>
      <button type="button" onClick={() => setShouldTriggerError(true)}>
        Test error boundary
      </button>
      <ErrorBoundary onReset={() => setShouldTriggerError(false)}>
        <TestErrorTrigger shouldThrow={shouldTriggerError} />
        <DashboardContent />
      </ErrorBoundary>
    </main>
  );
}
