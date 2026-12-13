import type { SavedLocation, SavedLocationsAction } from '../types/savedLocation';

function addLocation(state: SavedLocation[], location: SavedLocation): SavedLocation[] {
  const isDuplicate = state.some(
    (saved) =>
      saved.latitude === location.latitude &&
      saved.longitude === location.longitude &&
      saved.units === location.units,
  );

  return isDuplicate ? state : [...state, location];
}

function updateLocation(
  state: SavedLocation[],
  id: string,
  updates: Partial<SavedLocation>,
): SavedLocation[] {
  return state.map((location) => (location.id === id ? { ...location, ...updates } : location));
}

function updateStatus(
  state: SavedLocation[],
  id: string,
  status: 'loading' | 'idle',
): SavedLocation[] {
  return updateLocation(state, id, { status, error: undefined });
}

function fetchSuccess(
  state: SavedLocation[],
  id: string,
  weather: NonNullable<SavedLocation['weather']>,
): SavedLocation[] {
  return updateLocation(state, id, { status: 'success', weather, error: undefined });
}

function fetchError(state: SavedLocation[], id: string, error: string): SavedLocation[] {
  return updateLocation(state, id, { status: 'error', error });
}

export function SavedLocationsReducer(
  state: SavedLocation[],
  action: SavedLocationsAction,
): SavedLocation[] {
  switch (action.type) {
    case 'ADD_LOCATION':
      return addLocation(state, action.payload);
    case 'REMOVE_LOCATION':
      return state.filter((location) => location.id !== action.payload.id);
    case 'UPDATE_STATUS':
      return updateStatus(state, action.payload.id, action.payload.status);
    case 'FETCH_SUCCESS':
      return fetchSuccess(state, action.payload.id, action.payload.weather);
    case 'FETCH_ERROR':
      return fetchError(state, action.payload.id, action.payload.error);
    default:
      return state;
  }
}
