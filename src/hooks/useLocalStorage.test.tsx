import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SavedLocationsReducer } from '../reducers/savedLocationsReducer';
import { isSavedLocationArray } from '../types/savedLocation';
import type { SavedLocation } from '../types/savedLocation';
import { useLocalStorage } from './useLocalStorage';

const storageKey = 'test:saved-locations';
const savedLocation: SavedLocation = {
  id: 'location-1',
  name: 'Astana',
  latitude: 51.1694,
  longitude: 71.4491,
  units: 'metric',
  status: 'idle',
};

afterEach(() => vi.restoreAllMocks());

describe('useLocalStorage hydration', () => {
  it('hydrates reducer state and persists dispatched updates', () => {
    window.localStorage.setItem(storageKey, JSON.stringify([savedLocation]));

    const { result } = renderHook(() =>
      useLocalStorage(storageKey, SavedLocationsReducer, [], isSavedLocationArray),
    );

    expect(result.current.state).toEqual([savedLocation]);
    act(() => {
      result.current.dispatch({
        type: 'REMOVE_LOCATION',
        payload: { id: savedLocation.id },
      });
    });

    expect(result.current.state).toEqual([]);
    expect(window.localStorage.getItem(storageKey)).toBe('[]');
    expect(result.current.storageError).toBeNull();
  });

  it('falls back to initial state and reports malformed stored JSON', () => {
    window.localStorage.setItem(storageKey, '{');

    const { result } = renderHook(() =>
      useLocalStorage(storageKey, SavedLocationsReducer, [], isSavedLocationArray),
    );

    expect(result.current.state).toEqual([]);
    expect(result.current.storageError).toContain('Unable to read local storage');
  });
});

describe('useLocalStorage read errors', () => {
  it('rejects invalid stored data and reports a read failure', () => {
    window.localStorage.setItem(storageKey, JSON.stringify({ not: 'locations' }));
    const invalidData = renderHook(() =>
      useLocalStorage(storageKey, SavedLocationsReducer, [], isSavedLocationArray),
    );
    expect(invalidData.result.current.storageError).toContain('is invalid');

    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('storage blocked');
    });
    const readFailure = renderHook(() =>
      useLocalStorage(storageKey, SavedLocationsReducer, [], isSavedLocationArray),
    );

    expect(readFailure.result.current.state).toEqual([]);
    expect(readFailure.result.current.storageError).toContain('storage blocked');
  });
});

describe('useLocalStorage persistence errors', () => {
  it('keeps the reducer update in memory and reports a write failure', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota exceeded');
    });

    const { result } = renderHook(() =>
      useLocalStorage(storageKey, SavedLocationsReducer, [], isSavedLocationArray),
    );

    act(() => {
      result.current.dispatch({
        type: 'ADD_LOCATION',
        payload: savedLocation,
      });
    });

    expect(result.current.state).toEqual([savedLocation]);
    expect(result.current.storageError).toContain('quota exceeded');
  });
});
