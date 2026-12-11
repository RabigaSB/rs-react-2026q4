import type { Units } from '../../types/weather';
import type { City } from '../../types/city';

export interface SearchBarProps {
  onSearch: (city: City, units: Units) => void;
}

export interface SearchResult {
  query: string;
  suggestions: City[];
  error: string;
}
