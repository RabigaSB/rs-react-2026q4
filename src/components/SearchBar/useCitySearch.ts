import { useEffect, useState } from 'react';
import type { City } from '../../types/city';
import { searchCities } from '../../services/geocodingApi';
import type { SearchResult } from './SearchBar-types';
import { getErrorMessage } from '../../utils/getErrorMessage';

export function useCitySearch() {
  const [city, setCity] = useState('');
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [result, setResult] = useState<SearchResult | null>(null);
  const [manualError, setManualError] = useState('');
  const query = city.trim();

  useEffect(() => {
    if (query.length < 2 || selectedCity) return;

    const controller = new AbortController();
    const timeout = setTimeout(async () => {
      try {
        const suggestions = await searchCities(query, controller.signal);
        if (!controller.signal.aborted) setResult({ query, suggestions, error: '' });
      } catch (err) {
        if (!controller.signal.aborted)
          setResult({ query, suggestions: [], error: getErrorMessage(err) });
      }
    }, 300);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [query, selectedCity]);

  const currentResult = result?.query === query && !selectedCity ? result : null;

  return {
    city,
    setCity,
    selectedCity,
    setSelectedCity,
    suggestions: currentResult?.suggestions ?? [],
    loading: query.length >= 2 && !selectedCity && currentResult === null,
    error: manualError || currentResult?.error || '',
    setError: setManualError,
  };
}
