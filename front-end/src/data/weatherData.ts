export type WeatherCondition =
  | 'partly-cloudy'
  | 'sunny'
  | 'cloudy'
  | 'rainy'
  | 'night';

export interface HourlyItem {
  time: string;
  tempC: number;
  condition: WeatherCondition;
  label: string;
}

export interface DailyItem {
  day: string;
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

export const CITIES: CityWeather[] = [
  {
    id: 'default',
    name: 'San Francisco',
    region: 'California, US',
    current: {
      tempC: 42,
      condition: 'partly-cloudy',
      label: 'Partly Cloudy',
      humidity: 68,
      windKmh: 12,
      sunrise: '7:12 AM',
      sunset: '4:35 PM',
    },
    hourly: [
      { time: 'Now', tempC: 42, condition: 'partly-cloudy', label: 'Partly Cloudy' },
      { time: '1 PM', tempC: 44, condition: 'sunny', label: 'Sunny' },
      { time: '2 PM', tempC: 45, condition: 'sunny', label: 'Sunny' },
      { time: '3 PM', tempC: 46, condition: 'sunny', label: 'Sunny' },
      { time: '4 PM', tempC: 45, condition: 'cloudy', label: 'Cloudy' },
      { time: '5 PM', tempC: 43, condition: 'cloudy', label: 'Cloudy' },
      { time: '6 PM', tempC: 41, condition: 'night', label: 'Clear Night' },
      { time: '7 PM', tempC: 39, condition: 'night', label: 'Clear Night' },
      { time: '8 PM', tempC: 37, condition: 'night', label: 'Clear Night' },
      { time: '9 PM', tempC: 36, condition: 'night', label: 'Clear Night' },
    ],
    daily: [
      { day: 'Mon', highC: 48, lowC: 34, condition: 'sunny', label: 'Sunny', precipChance: 5 },
      { day: 'Tue', highC: 47, lowC: 36, condition: 'cloudy', label: 'Cloudy', precipChance: 20 },
      { day: 'Wed', highC: 45, lowC: 33, condition: 'rainy', label: 'Light Rain', precipChance: 75 },
      { day: 'Thu', highC: 50, lowC: 37, condition: 'sunny', label: 'Sunny', precipChance: 10 },
      { day: 'Fri', highC: 52, lowC: 40, condition: 'cloudy', label: 'Cloudy', precipChance: 15 },
      { day: 'Sat', highC: 49, lowC: 38, condition: 'partly-cloudy', label: 'Partly Cloudy', precipChance: 25 },
      { day: 'Sun', highC: 46, lowC: 35, condition: 'rainy', label: 'Showers', precipChance: 65 },
    ],
  },
  {
    id: 'new-york',
    name: 'New York',
    region: 'New York, US',
    current: {
      tempC: 18,
      condition: 'sunny',
      label: 'Mostly Sunny',
      humidity: 52,
      windKmh: 16,
      sunrise: '6:58 AM',
      sunset: '5:14 PM',
    },
    hourly: [
      { time: 'Now', tempC: 18, condition: 'sunny', label: 'Mostly Sunny' },
      { time: '1 PM', tempC: 20, condition: 'sunny', label: 'Sunny' },
      { time: '2 PM', tempC: 21, condition: 'partly-cloudy', label: 'Partly Cloudy' },
      { time: '3 PM', tempC: 22, condition: 'partly-cloudy', label: 'Partly Cloudy' },
      { time: '4 PM', tempC: 20, condition: 'cloudy', label: 'Cloudy' },
      { time: '5 PM', tempC: 18, condition: 'cloudy', label: 'Cloudy' },
      { time: '6 PM', tempC: 15, condition: 'night', label: 'Clear Night' },
      { time: '7 PM', tempC: 14, condition: 'night', label: 'Clear Night' },
      { time: '8 PM', tempC: 13, condition: 'night', label: 'Clear Night' },
      { time: '9 PM', tempC: 12, condition: 'night', label: 'Clear Night' },
    ],
    daily: [
      { day: 'Mon', highC: 22, lowC: 12, condition: 'sunny', label: 'Sunny', precipChance: 5 },
      { day: 'Tue', highC: 19, lowC: 11, condition: 'partly-cloudy', label: 'Partly Cloudy', precipChance: 15 },
      { day: 'Wed', highC: 16, lowC: 9, condition: 'rainy', label: 'Rain', precipChance: 80 },
      { day: 'Thu', highC: 18, lowC: 10, condition: 'cloudy', label: 'Cloudy', precipChance: 25 },
      { day: 'Fri', highC: 21, lowC: 13, condition: 'sunny', label: 'Sunny', precipChance: 5 },
      { day: 'Sat', highC: 23, lowC: 14, condition: 'sunny', label: 'Sunny', precipChance: 10 },
      { day: 'Sun', highC: 20, lowC: 12, condition: 'partly-cloudy', label: 'Partly Cloudy', precipChance: 20 },
    ],
  },
  {
    id: 'london',
    name: 'London',
    region: 'United Kingdom',
    current: {
      tempC: 13,
      condition: 'cloudy',
      label: 'Overcast',
      humidity: 78,
      windKmh: 21,
      sunrise: '7:42 AM',
      sunset: '4:18 PM',
    },
    hourly: [
      { time: 'Now', tempC: 13, condition: 'cloudy', label: 'Overcast' },
      { time: '1 PM', tempC: 14, condition: 'cloudy', label: 'Cloudy' },
      { time: '2 PM', tempC: 14, condition: 'rainy', label: 'Light Rain' },
      { time: '3 PM', tempC: 13, condition: 'rainy', label: 'Light Rain' },
      { time: '4 PM', tempC: 12, condition: 'cloudy', label: 'Cloudy' },
      { time: '5 PM', tempC: 11, condition: 'cloudy', label: 'Cloudy' },
      { time: '6 PM', tempC: 10, condition: 'night', label: 'Cloudy Night' },
      { time: '7 PM', tempC: 9, condition: 'night', label: 'Cloudy Night' },
      { time: '8 PM', tempC: 9, condition: 'night', label: 'Cloudy Night' },
      { time: '9 PM', tempC: 8, condition: 'night', label: 'Clear Night' },
    ],
    daily: [
      { day: 'Mon', highC: 14, lowC: 8, condition: 'rainy', label: 'Light Rain', precipChance: 70 },
      { day: 'Tue', highC: 13, lowC: 7, condition: 'cloudy', label: 'Cloudy', precipChance: 35 },
      { day: 'Wed', highC: 15, lowC: 9, condition: 'partly-cloudy', label: 'Partly Cloudy', precipChance: 20 },
      { day: 'Thu', highC: 12, lowC: 6, condition: 'rainy', label: 'Showers', precipChance: 85 },
      { day: 'Fri', highC: 14, lowC: 8, condition: 'partly-cloudy', label: 'Partly Cloudy', precipChance: 15 },
      { day: 'Sat', highC: 16, lowC: 9, condition: 'sunny', label: 'Sunny', precipChance: 10 },
      { day: 'Sun', highC: 15, lowC: 8, condition: 'cloudy', label: 'Cloudy', precipChance: 30 },
    ],
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    region: 'Japan',
    current: {
      tempC: 24,
      condition: 'partly-cloudy',
      label: 'Partly Cloudy',
      humidity: 60,
      windKmh: 9,
      sunrise: '6:14 AM',
      sunset: '4:42 PM',
    },
    hourly: [
      { time: 'Now', tempC: 24, condition: 'partly-cloudy', label: 'Partly Cloudy' },
      { time: '1 PM', tempC: 25, condition: 'sunny', label: 'Sunny' },
      { time: '2 PM', tempC: 26, condition: 'sunny', label: 'Sunny' },
      { time: '3 PM', tempC: 25, condition: 'partly-cloudy', label: 'Partly Cloudy' },
      { time: '4 PM', tempC: 23, condition: 'cloudy', label: 'Cloudy' },
      { time: '5 PM', tempC: 21, condition: 'cloudy', label: 'Cloudy' },
      { time: '6 PM', tempC: 19, condition: 'night', label: 'Clear Night' },
      { time: '7 PM', tempC: 18, condition: 'night', label: 'Clear Night' },
      { time: '8 PM', tempC: 17, condition: 'night', label: 'Clear Night' },
      { time: '9 PM', tempC: 16, condition: 'night', label: 'Clear Night' },
    ],
    daily: [
      { day: 'Mon', highC: 26, lowC: 16, condition: 'sunny', label: 'Sunny', precipChance: 5 },
      { day: 'Tue', highC: 24, lowC: 15, condition: 'partly-cloudy', label: 'Partly Cloudy', precipChance: 15 },
      { day: 'Wed', highC: 21, lowC: 14, condition: 'rainy', label: 'Rain', precipChance: 70 },
      { day: 'Thu', highC: 23, lowC: 15, condition: 'sunny', label: 'Sunny', precipChance: 10 },
      { day: 'Fri', highC: 25, lowC: 17, condition: 'sunny', label: 'Sunny', precipChance: 5 },
      { day: 'Sat', highC: 24, lowC: 16, condition: 'cloudy', label: 'Cloudy', precipChance: 25 },
      { day: 'Sun', highC: 22, lowC: 14, condition: 'rainy', label: 'Light Rain', precipChance: 60 },
    ],
  },
  {
    id: 'paris',
    name: 'Paris',
    region: 'France',
    current: {
      tempC: 16,
      condition: 'rainy',
      label: 'Light Rain',
      humidity: 74,
      windKmh: 15,
      sunrise: '7:36 AM',
      sunset: '5:02 PM',
    },
    hourly: [
      { time: 'Now', tempC: 16, condition: 'rainy', label: 'Light Rain' },
      { time: '1 PM', tempC: 17, condition: 'cloudy', label: 'Cloudy' },
      { time: '2 PM', tempC: 18, condition: 'partly-cloudy', label: 'Partly Cloudy' },
      { time: '3 PM', tempC: 18, condition: 'sunny', label: 'Sunny' },
      { time: '4 PM', tempC: 17, condition: 'partly-cloudy', label: 'Partly Cloudy' },
      { time: '5 PM', tempC: 15, condition: 'cloudy', label: 'Cloudy' },
      { time: '6 PM', tempC: 13, condition: 'night', label: 'Clear Night' },
      { time: '7 PM', tempC: 12, condition: 'night', label: 'Clear Night' },
      { time: '8 PM', tempC: 11, condition: 'night', label: 'Clear Night' },
      { time: '9 PM', tempC: 10, condition: 'night', label: 'Clear Night' },
    ],
    daily: [
      { day: 'Mon', highC: 18, lowC: 10, condition: 'rainy', label: 'Light Rain', precipChance: 65 },
      { day: 'Tue', highC: 19, lowC: 11, condition: 'partly-cloudy', label: 'Partly Cloudy', precipChance: 20 },
      { day: 'Wed', highC: 20, lowC: 12, condition: 'sunny', label: 'Sunny', precipChance: 10 },
      { day: 'Thu', highC: 17, lowC: 10, condition: 'cloudy', label: 'Cloudy', precipChance: 30 },
      { day: 'Fri', highC: 16, lowC: 9, condition: 'rainy', label: 'Showers', precipChance: 75 },
      { day: 'Sat', highC: 18, lowC: 11, condition: 'partly-cloudy', label: 'Partly Cloudy', precipChance: 20 },
      { day: 'Sun', highC: 21, lowC: 12, condition: 'sunny', label: 'Sunny', precipChance: 5 },
    ],
  },
];

export function formatTemp(tempC: number, unit: 'C' | 'F'): number {
  return unit === 'C' ? Math.round(tempC) : Math.round((tempC * 9) / 5 + 32);
}

export function formatWind(windKmh: number, unit: 'km/h' | 'mph'): string {
  if (unit === 'km/h') return `${windKmh} km/h`;
  return `${Math.round(windKmh * 0.621371)} mph`;
}
