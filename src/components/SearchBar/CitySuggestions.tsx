import type { City } from '../../types/city';

interface CitySuggestionsProps {
  suggestions: City[];
  onSelect: (city: City) => void;
}

function CitySuggestions({ suggestions, onSelect }: CitySuggestionsProps) {
  if (suggestions.length === 0) return null;

  return (
    <ul aria-label="City suggestions">
      {suggestions.map((city) => (
        <li key={`${city.name}-${city.latitude}-${city.longitude}`}>
          <button type="button" onClick={() => onSelect(city)}>
            {city.name}, {city.country}
          </button>
        </li>
      ))}
    </ul>
  );
}

export default CitySuggestions;
