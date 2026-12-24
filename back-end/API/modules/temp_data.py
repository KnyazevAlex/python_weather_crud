from .weatherTypes import HourlyItem, DailyItem, CityWeather, CurrentWeather
# from uuid import uuid4
from typing import Literal


CITIES: list[CityWeather] = [
    CityWeather(
        id="default",
        name='San Francisco',
        region='California, US',
        current=CurrentWeather(
            tempC=42,
            condition='partly-cloudy',
            label='Partly Cloudy',
            humidity=68,
            windKmh=12,
            sunrise='7:12 AM',
            sunset='4:35 PM',
        ),
        hourly=[
            HourlyItem(time='Now', temperature=42, condition='partly-cloudy', label='Partly Cloudy'),
            HourlyItem(time='1 PM', temperature=44, condition='sunny', label='Sunny'),
            HourlyItem(time='2 PM', temperature=45, condition='sunny', label='Sunny'),
            HourlyItem(time='3 PM', temperature=46, condition='sunny', label='Sunny'),
            HourlyItem(time='4 PM', temperature=45, condition='cloudy', label='Cloudy'),
            HourlyItem(time='5 PM', temperature=43, condition='cloudy', label='Cloudy'),
            HourlyItem(time='6 PM', temperature=41, condition='night', label='Clear Night'),
            HourlyItem(time='7 PM', temperature=39, condition='night', label='Clear Night'),
            HourlyItem(time='8 PM', temperature=37, condition='night', label='Clear Night'),
            HourlyItem(time='9 PM', temperature=36, condition='night', label='Clear Night'),
        ],
        daily=[
            DailyItem(date='Mon', highC=48, lowC=34, condition='sunny', label='Sunny', precipChance=5),
            DailyItem(date='Tue', highC=47, lowC=36, condition='cloudy', label='Cloudy', precipChance=20),
            DailyItem(date='Wed', highC=45, lowC=33, condition='rainy', label='Light Rain', precipChance=75),
            DailyItem(date='Thu', highC=50, lowC=37, condition='sunny', label='Sunny', precipChance=10),
            DailyItem(date='Fri', highC=52, lowC=40, condition='cloudy', label='Cloudy', precipChance=15),
            DailyItem(date='Sat', highC=49, lowC=38, condition='partly-cloudy', label='Partly Cloudy', precipChance=25),
            DailyItem(date='Sun', highC=46, lowC=35, condition='rainy', label='Showers', precipChance=65),
        ],
    ),
    CityWeather(
        id="new-york",
        name='New York',
        region='New York, US',
        current=CurrentWeather(
            tempC=38,
            condition='rainy',
            label='Rainy',
            humidity=75,
            windKmh=15,
            sunrise='6:45 AM',
            sunset='5:20 PM',
        ),
        hourly=[
            HourlyItem(time='Now', temperature=38, condition='rainy', label='Rainy'),
            HourlyItem(time='1 PM', temperature=40, condition='cloudy', label='Cloudy'),
            HourlyItem(time='2 PM', temperature=42, condition='partly-cloudy', label='Partly Cloudy'),
            HourlyItem(time='3 PM', temperature=41, condition='cloudy', label='Cloudy'),
            HourlyItem(time='4 PM', temperature=39, condition='rainy', label='Rainy'),
            HourlyItem(time='5 PM', temperature=37, condition='rainy', label='Rainy'),
            HourlyItem(time='6 PM', temperature=35, condition='night', label='Clear Night'),
            HourlyItem(time='7 PM', temperature=33, condition='night', label='Clear Night'),
            HourlyItem(time='8 PM', temperature=31, condition='night', label='Clear Night'),
            HourlyItem(time='9 PM', temperature=30, condition='night', label='Clear Night'),
        ],
        daily=[
            DailyItem(date='Mon', highC=42, lowC=28, condition='rainy', label='Rainy', precipChance=80),
            DailyItem(date='Tue', highC=40, lowC=26, condition='cloudy', label='Cloudy', precipChance=40),
            DailyItem(date='Wed', highC=41, lowC=27, condition='partly-cloudy', label='Partly Cloudy', precipChance=30),
            DailyItem(date='Thu', highC=43, lowC=29, condition='sunny', label='Sunny', precipChance=10),
            DailyItem(date='Fri', highC=45, lowC=31, condition='sunny', label='Sunny', precipChance=10),
            DailyItem(date='Sat', highC=44, lowC=29, condition='partly-cloudy', label='Partly Cloudy', precipChance=25),
            DailyItem(date='Sun', highC=42, lowC=27, condition='rainy', label='Showers', precipChance=75),
        ],
    ),
    CityWeather(
        id="los-angeles",
        name='Los Angeles',
        region='Los Angeles, US',
        current=CurrentWeather(
            tempC=28,
            condition='sunny',
            label='Sunny',
            humidity=60,
            windKmh=10,
            sunrise='6:30 AM',
            sunset='6:45 PM',
        ),
        hourly=[
            HourlyItem(time='Now', temperature=28, condition='sunny', label='Sunny'),
            HourlyItem(time='1 PM', temperature=30, condition='sunny', label='Sunny'),
            HourlyItem(time='2 PM', temperature=32, condition='sunny', label='Sunny'),
            HourlyItem(time='3 PM', temperature=31, condition='sunny', label='Sunny'),
            HourlyItem(time='4 PM', temperature=29, condition='sunny', label='Sunny'),
            HourlyItem(time='5 PM', temperature=27, condition='sunny', label='Sunny'),
            HourlyItem(time='6 PM', temperature=25, condition='partly-cloudy', label='Partly Cloudy'),
            HourlyItem(time='7 PM', temperature=23, condition='partly-cloudy', label='Partly Cloudy'),
            HourlyItem(time='8 PM', temperature=21, condition='night', label='Clear Night'),
            HourlyItem(time='9 PM', temperature=20, condition='night', label='Clear Night'),
        ],
        daily=[
            DailyItem(date='Mon', highC=32, lowC=18, condition='sunny', label='Sunny', precipChance=10),
            DailyItem(date='Tue', highC=34, lowC=20, condition='sunny', label='Sunny', precipChance=10),
            DailyItem(date='Wed', highC=35, lowC=21, condition='partly-cloudy', label='Partly Cloudy', precipChance=25),
            DailyItem(date='Thu', highC=33, lowC=19, condition='cloudy', label='Cloudy', precipChance=40),
            DailyItem(date='Fri', highC=31, lowC=17, condition='rainy', label='Light Rain', precipChance=75),
            DailyItem(date='Sat', highC=30, lowC=16, condition='rainy', label='Showers', precipChance=80),
            DailyItem(date='Sun', highC=29, lowC=15, condition='rainy', label='Showers', precipChance=75),
        ],
    )
]



def formatTemp(tempC: float, unit: Literal['C', 'F']) -> float:
   return round(tempC) if unit == 'C' else (round(tempC * 9) / 5 + 32)

def formatWind(windKmh: float, unit: Literal['km/h', 'mph']) -> str:
   if unit == 'km/h':
      return f'{windKmh} km/h'
   else:
      return f'{round(windKmh * 0.621371)} mph'
