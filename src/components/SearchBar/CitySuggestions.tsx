import type { City } from '../../types/city';
import './SearchBar.css';

interface CitySuggestionsProps {
  suggestions: City[];
  onSelect: (city: City) => void;
}

function CitySuggestions({ suggestions, onSelect }: CitySuggestionsProps) {
  if (suggestions.length === 0) return null;

  return (
    <ul id="city-suggestion-list" aria-label="City suggestions">
      {suggestions.map((city) => (
        <li
          className="city-suggestion-list-item"
          key={`${city.name}-${city.latitude}-${city.longitude}`}
        >
          <button type="button" onClick={() => onSelect(city)}>
            {city.name}, {city.country}
          </button>
        </li>
      ))}
    </ul>
  );
}

export default CitySuggestions;
