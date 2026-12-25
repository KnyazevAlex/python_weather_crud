export type WeatherCondition =
  | 'partly-cloudy'
  | 'sunny'
  | 'cloudy'
  | 'rainy'
  | 'night';

export interface HourlyItem {
  time: string;
  temperature: number;
  condition: WeatherCondition;
  label: string;
}

export interface DailyItem {
  date: string;
  highC: number;
  lowC: number;
  condition: WeatherCondition;
  label: string;
  precipChance: number;
}

export interface CityWeather {
  id: string;
  name: string;
  region: string;
  current: {
    tempC: number;
    condition: WeatherCondition;
    label: string;
    humidity: number;
    windKmh: number;
    sunrise: string;
    sunset: string;
  };
  hourly: HourlyItem[];
  daily: DailyItem[];
}

export type CitySuggestion = {
  id: number;
  name: string;
  // region: string; // e.g. "California, United States"
  latitude: number;
  longitude: number;
  location: string
};

export type City = {name: string}

export function formatTemp(tempC: number, unit: 'C' | 'F'): number {
  return unit === 'C' ? Math.round(tempC) : Math.round((tempC * 9) / 5 + 32);
}

export function formatWind(windKmh: number, unit: 'km/h' | 'mph'): string {
  if (unit === 'km/h') return `${windKmh} km/h`;
  return `${Math.round(windKmh * 0.621371)} mph`;
}
