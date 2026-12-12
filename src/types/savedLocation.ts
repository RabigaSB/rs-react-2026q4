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
