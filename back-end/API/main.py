from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from uuid import uuid4

app = FastAPI()

class CityWeather(BaseModel):
   id: str
   name: str
   region: str


@app.get('/')
async def root():
    return {"message": "Hello World"}

#Test line to check git authentication