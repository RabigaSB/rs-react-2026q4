import type { SavedLocation, SavedLocationsAction } from '../types/savedLocation';

export function SavedLocationsReducer(
  state: SavedLocation[],
  action: SavedLocationsAction,
): SavedLocation[] {
  switch (action.type) {
    case 'ADD_LOCATION': {
      const isDuplicate = state.some(
        (location) =>
          location.latitude === action.payload.latitude &&
          location.longitude === action.payload.longitude &&
          location.units === action.payload.units,
      );

      if (isDuplicate) return state;
      return [...state, action.payload];
    }

    case 'REMOVE_LOCATION': {
      return state.filter((location) => location.id !== action.payload.id);
    }

    case 'UPDATE_STATUS': {
      return state.map((location) =>
        location.id === action.payload.id
          ? {
              ...location,
              status: action.payload.status,
              error: undefined,
            }
          : location,
      );
    }

    case 'FETCH_SUCCESS': {
      return state.map((location) =>
        location.id === action.payload.id
          ? {
              ...location,
              status: 'success',
              weather: action.payload.weather,
              error: undefined,
            }
          : location,
      );
    }

    case 'FETCH_ERROR': {
      return state.map((location) =>
        location.id === action.payload.id
          ? {
              ...location,
              status: 'error',
              error: action.payload.error,
            }
          : location,
      );
    }

    default:
      return state;
  }
}
