import type { Dispatch } from 'react';
import type { SavedLocation, SavedLocationsAction } from '../../types/savedLocation';
import { useSavedLocationRequests } from '../../hooks/useSavedLocationRequests';
import SavedLocationItem from '../SavedLocationItem/SavedLocationItem';
import './SavedLocationsList.css';

interface SavedLocationsListProps {
  locations: SavedLocation[];
  dispatch: Dispatch<SavedLocationsAction>;
  onRemove: (id: string) => void;
}

function EmptySavedLocations() {
  return (
    <section className="saved-locations">
      <h2>Saved Locations</h2>
      <p>No saved locations yet.</p>
    </section>
  );
}

function SavedLocationsList({ locations, dispatch, onRemove }: SavedLocationsListProps) {
  useSavedLocationRequests(locations, dispatch);

  if (locations.length === 0) {
    return <EmptySavedLocations />;
  }

  return (
    <section className="saved-locations">
      <h2>Saved Locations</h2>

      <div className="saved-locations-list">
        {locations.map((location) => (
          <SavedLocationItem
            key={location.id}
            location={location}
            dispatch={dispatch}
            onRemove={onRemove}
          />
        ))}
      </div>
    </section>
  );
}

export default SavedLocationsList;
