import { useState } from 'react';
import type { City } from '../../types/city';
import type { Units } from '../../types/weather';
import { useCitySearch } from './useCitySearch';

export function useSearchBar(onSearch: (city: City, units: Units) => void) {
  const [units, setUnits] = useState<Units>('metric');
  const search = useCitySearch();

  function handleSelect(city: City) {
    search.setSelectedCity(city);
    search.setCity(`${city.name}, ${city.country}`);
    search.setError('');
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!search.selectedCity) {
      search.setError('Please select a city.');
      return;
    }

    onSearch(search.selectedCity, units);
  }

  return { units, setUnits, search, handleSelect, handleSubmit };
}
