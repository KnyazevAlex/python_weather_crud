from fastapi import FastAPI, HTTPException, Query, Request
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import httpx
# from ..API.modules.weatherTypes import CitySuggestions
# from modules.temp_data import CITIES

STATIC_PARAMS = {
    "current": "temperature_2m,relative_humidity_2m,is_day,weather_code,wind_speed_10m",
    "hourly": "temperature_2m,weather_code,is_day",
    "daily": "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max",
    "temperature_unit": "celsius",
    "wind_speed_unit": "kmh",
    "timezone": "auto",
    "forecast_days": 7,
}

@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.clients = {
        "geo": httpx.AsyncClient(
            base_url="https://geocoding-api.open-meteo.com",
            timeout=httpx.Timeout(connect=2.0, write= 4.0, read= 4.0, pool= 2.0)
        ),
        "weather": httpx.AsyncClient(
            base_url="https://api.open-meteo.com",
            timeout=httpx.Timeout(connect=3.0, write= 4.0, read= 4.0, pool= 2.0),
            params= STATIC_PARAMS
        )
    }
    try:
        yield
        
    finally:
        for client in app.state.clients.values():
            await client.aclose()

app = FastAPI(lifespan=lifespan)


origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins = origins,
    allow_credentials = True,
    allow_methods = ["*"],
    allow_headers = ["*"],
)




@app.get('/suggestions')
async def fetchSuggestions(
    req: Request,
    name: str = Query(..., min_length=2, max_length= 25),
    count: int = Query(5, ge=2, le= 20)
):
    client = req.app.state.clients['geo']
    # need to encode the name later
    try:
        r = await client.get('v1/search',params={'name': name, 'count': count})
        res = r.json().get('results')

        return[

            {
            'id': r['id'],
            'name': r['name'],
            'latitude': r['latitude'],
            'longitude': r['longitude'],
            'location': {r['country']}
            }
            for r in res
        ]    
        
    except httpx.TimeoutException:
        raise(HTTPException(status_code=503, detail='Service timed out!'))
    
    except httpx.HTTPStatusError as e:
        raise HTTPException(502, detail=f"Upstream error: {e.response.status_code}")
    # fetch -> validate -> return a response

@app.get('/weather/city')
async def fetchCityWeather(
    req: Request,
    lat: float,
    long: float
):
    client = req.app.state.clients['weather']

    try:
        req = await client.get('v1/forecast', params={'latitude': lat, 'longitude': long})
        res = req.json()
        return res
        
    except httpx.TimeoutException:
        raise(HTTPException(status_code=503, detail='Service timed out!'))
        
    except httpx.HTTPStatusError as e:
        raise HTTPException(502, detail=f"Upstream error: {e.response.status_code}")