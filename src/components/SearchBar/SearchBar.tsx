import type { Units } from '../../types/weather';
import type { SearchBarProps } from './SearchBar-types';
import CitySuggestions from './CitySuggestions';
import { useSearchBar } from './useSearchBar';

function SearchBar({ onSearch }: SearchBarProps) {
  const { units, setUnits, search, handleSelect, handleSubmit } = useSearchBar(onSearch);

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={search.city}
        onChange={(event) => {
          search.setCity(event.target.value);
          search.setSelectedCity(null);
          search.setError('');
        }}
        placeholder="Search for a city..."
        aria-label="Search city"
      />
      {search.loading && <p>Searching...</p>}
      <CitySuggestions suggestions={search.suggestions} onSelect={handleSelect} />
      <select value={units} onChange={(event) => setUnits(event.target.value as Units)}>
        <option value="metric">Celsius (°C)</option>
        <option value="imperial">Fahrenheit (°F)</option>
      </select>
      <button type="submit">Search</button>
      {search.error && <p role="alert">{search.error}</p>}
    </form>
  );
}

export default SearchBar;
