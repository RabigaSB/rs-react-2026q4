import type { Dispatch } from 'react';
import type { SavedLocation, SavedLocationsAction } from '../../types/savedLocation';

export interface SavedLocationItemProps {
  location: SavedLocation;
  dispatch: Dispatch<SavedLocationsAction>;
  onRemove: (id: string) => void;
}
