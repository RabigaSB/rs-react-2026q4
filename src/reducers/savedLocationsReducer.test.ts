import { describe, expect, it } from 'vitest';
import { SavedLocationsReducer } from './savedLocationsReducer';
import type { SavedLocation } from '../types/savedLocation';

const savedLocation: SavedLocation = {
  id: 'location-1',
  name: 'Astana',
  latitude: 51.1694,
  longitude: 71.4491,
  units: 'metric',
  status: 'idle',
};

const savedLocationWithWeather: SavedLocation = {
  ...savedLocation,
  weather: {
    tempC: 20,
    code: 1,
    fetchedAt: 100,
  },
  status: 'success',
};

describe('SavedLocationsReducer add', () => {
  it('adds a location and rejects a duplicate with matching coordinates and units', () => {
    const added = SavedLocationsReducer([], {
      type: 'ADD_LOCATION',
      payload: savedLocation,
    });
    const duplicate = SavedLocationsReducer(added, {
      type: 'ADD_LOCATION',
      payload: { ...savedLocation, id: 'location-2' },
    });

    expect(added).toEqual([savedLocation]);
    expect(duplicate).toBe(added);
  });
});

describe('SavedLocationsReducer refresh', () => {
  it('preserves cached weather while loading and after an error', () => {
    const loading = SavedLocationsReducer([savedLocationWithWeather], {
      type: 'UPDATE_STATUS',
      payload: { id: savedLocationWithWeather.id, status: 'loading' },
    });
    const failed = SavedLocationsReducer(loading, {
      type: 'FETCH_ERROR',
      payload: { id: savedLocationWithWeather.id, error: 'Request failed' },
    });

    expect(loading[0].weather).toEqual(savedLocationWithWeather.weather);
    expect(failed[0].weather).toEqual(savedLocationWithWeather.weather);
    expect(failed[0]).toMatchObject({
      status: 'error',
      error: 'Request failed',
    });
  });

  it('replaces cached weather after a successful refresh', () => {
    const refreshed = SavedLocationsReducer([savedLocation], {
      type: 'FETCH_SUCCESS',
      payload: {
        id: savedLocation.id,
        weather: {
          tempC: 15,
          code: 3,
          fetchedAt: 200,
        },
      },
    });

    expect(refreshed[0]).toMatchObject({
      status: 'success',
      weather: {
        tempC: 15,
        code: 3,
        fetchedAt: 200,
      },
    });
  });
});
