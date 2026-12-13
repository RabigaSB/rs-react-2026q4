import type { Units } from './weather';

export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: {
    tempC: number;
    code: number;
    fetchedAt: number;
  };
  status: Status;
  error?: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isSavedLocation(value: unknown): value is SavedLocation {
  if (!isRecord(value)) return false;

  const hasValidIdentity =
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    typeof value.latitude === 'number' &&
    typeof value.longitude === 'number';
  const hasValidUnits = value.units === 'metric' || value.units === 'imperial';
  const hasValidStatus =
    value.status === 'idle' ||
    value.status === 'loading' ||
    value.status === 'success' ||
    value.status === 'error';
  const hasValidError = value.error === undefined || typeof value.error === 'string';

  if (!hasValidIdentity || !hasValidUnits || !hasValidStatus || !hasValidError) return false;
  if (value.weather === undefined) return true;
  if (!isRecord(value.weather)) return false;

  return (
    typeof value.weather.tempC === 'number' &&
    typeof value.weather.code === 'number' &&
    typeof value.weather.fetchedAt === 'number'
  );
}

export function isSavedLocationArray(value: unknown): value is SavedLocation[] {
  return Array.isArray(value) && value.every((location) => isSavedLocation(location));
}

export type SavedLocationsAction =
  | { type: 'ADD_LOCATION'; payload: SavedLocation }
  | { type: 'REMOVE_LOCATION'; payload: { id: string } }
  | {
      type: 'UPDATE_STATUS';
      payload: {
        id: string;
        status: 'loading' | 'idle';
      };
    }
  | {
      type: 'FETCH_SUCCESS';
      payload: {
        id: string;
        weather: NonNullable<SavedLocation['weather']>;
      };
    }
  | {
      type: 'FETCH_ERROR';
      payload: {
        id: string;
        error: string;
      };
    };
