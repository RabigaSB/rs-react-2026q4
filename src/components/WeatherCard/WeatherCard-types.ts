import type { Units, WeatherData } from '../../types/weather';

export interface WeatherCardProps {
  cityName: string;
  units: Units;
  weather: WeatherData | null;
  loading: boolean;
  error: string | null;
  onAdd?: () => void;
  isSaved?: boolean;
}
