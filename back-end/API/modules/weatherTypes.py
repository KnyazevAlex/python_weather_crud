from typing import Literal, TypeAlias
from pydantic import BaseModel

weatherCondition: TypeAlias = Literal[
    'partly-cloudy',
    'sunny',
    'cloudy',
    'rainy',
    'night'
]

class HourlyItem(BaseModel):
    time: str
    temperature: float
    condition: weatherCondition
    label: str

class DailyItem(BaseModel):
    date: str
    highC: float
    lowC: float
    condition: weatherCondition
    label: str
    precipChance: float

class CurrentWeather(BaseModel):
    tempC: float
    condition: weatherCondition
    label: str
    humidity: float
    windKmh: float
    sunrise: str
    sunset: str
    
class CityWeather(BaseModel):
   id: str
   name: str
   region: str
   current: CurrentWeather
   hourly: list[HourlyItem]
   daily: list[DailyItem]