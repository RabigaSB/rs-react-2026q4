import type { Units } from '../../types/weather';

export interface WeatherCardProps {
  latitude: number;
  longitude: number;
  units: Units;
  cityName: string;
}
