import { useEffect, useMemo, useState } from 'react';
import mountainSunset from './assets/mountain-sunset.jpg';
import { Header } from './components/Header';
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  ConditionIcon,
  HumidityIcon,
  SearchIcon,
  SunriseIcon,
  SunsetIcon,
  WindIcon,
} from './components/WeatherIcons';
import {
  formatTemp,
  formatWind,
  type CityWeather,
  type CitySuggestion,
} from './data/weatherData';
import './App.css';

function App() {
  const [cities, setCities] = useState<CityWeather[]>([]);
  const [selectedCity, setSelectedCity] = useState<CityWeather | null>(null);
  const [suggestions, setSuggestions] = useState<CitySuggestion[] | null>(null)
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedHourIndex, setSelectedHourIndex] = useState(0);
  const [showAllHours, setShowAllHours] = useState(false);
  const [showAllDays, setShowAllDays] = useState(false);
  const [tempUnit, setTempUnit] = useState<'C' | 'F'>('C');
  const [windUnit, setWindUnit] = useState<'km/h' | 'mph'>('km/h');


  
  // async function fetchCities() {

  //   const controller = new AbortController();

  //     try {
  //       setLoading(true);
  //       setError(null);
  //       const response = await fetch('http://127.0.0.1:8000/', {
          
  //       });
  //       if (!response.ok) {
  //         throw new Error(`HTTP ${response.status} ${response.statusText}`);
  //       }
  //       const data: CityWeather[] = await response.json();

       
  //       setCities(data);
  //       setSelectedCity(data[0]);
  //       setLoading(false)
  //     } catch (err) {
  //       if (err instanceof DOMException && err.name === 'AbortError') return;
  //       setError(
  //         err instanceof Error
  //           ? `Error fetching data from FastAPI: ${err.message}`
  //           : 'Error fetching data from FastAPI',
  //       );
  //     } 
  //     finally {
  //       if (!controller.signal.aborted) {
  //         setLoading(false);
  //       }
  //     }
  //    return () => controller.abort();
  //   }

  //   useEffect(() => {
      
  //     fetchCities();
  //     console.log('Cities:' + cities )
  //     console.log('Selected city:' + selectedCity)
  //     console.log(displayedHours)
    
  //   }, []);

  useEffect(() => {

  const trimmed = query.trim();

  if(trimmed.length < 2){
      setSuggestions([]);
      return
  }

  const controller = new AbortController();

  const timeoutId = setTimeout(async() =>{

    try {

      const req = await fetch(`http://127.0.0.1:8000/suggestions/?name=${trimmed}&count=3`, {signal: controller.signal})

      if(!req.ok) throw new Error('Response unsuccessful!')

      else{
      
      const res: CitySuggestion[] = await req.json()

      console.log('Res', res)

      setSuggestions(res)

      }

    }

  catch(err){

    if (!(err instanceof Error && err.name === 'AbortError')) {
        setSuggestions([]);
    }
    else{
      return
    }
    
    
  }
}, 300)
 
return () => {
  clearTimeout(timeoutId);
  controller.abort();
}

 },[query])

  const displayedHours = useMemo(() => {
    if (!selectedCity) return [];
    return showAllHours ? selectedCity.hourly : selectedCity.hourly.slice(0, 7);
  }, [selectedCity, showAllHours]);

  const displayedDays = useMemo(() => {
    if (!selectedCity) return [];
    return showAllDays ? selectedCity.daily : selectedCity.daily.slice(0, 5);
  }, [selectedCity, showAllDays]);

  const activeHour = selectedCity
    ? selectedCity.hourly[selectedHourIndex] ?? selectedCity.hourly[0]
    : null;

  function selectCity(city: CityWeather) {
    setSelectedCity(city);
    setSelectedHourIndex(0);
    setQuery('');
    setShowSuggestions(false);
  }

  async function handleSearchSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const req = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=37.7749&longitude=-122.4194&current=temperature_2m,relative_humidity_2m,is_day,weather_code,wind_speed_10m&hourly=temperature_2m,weather_code,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max&temperature_unit=celsius&wind_speed_unit=kmh&timezone=auto&forecast_days=7`)
    const res = await req.json()
    console.log(res.results)
  
  }

  return (
    <div className="weather-page">
      <div
        className="weather-bg"
        style={{ backgroundImage: `url(${mountainSunset})` }}
        aria-hidden="true"
      />
      <div className="weather-bg-scrim" aria-hidden="true" />

      <main className="weather-shell">
        <Header
          tempUnit={tempUnit}
          windUnit={windUnit}
          onTempUnitChange={setTempUnit}
          onWindUnitChange={setWindUnit}
        />

        <section className="search-section" aria-label="City search">
          <form className="search-form" onSubmit={handleSearchSubmit}>
            <div className="search-bar">
              <SearchIcon className="search-input-icon" />
              <input
                type="text"
                className="search-input"
                placeholder="Search for a city..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 140)}
                aria-label="Search for a city"
              />
              <button
                type="submit"
                className="search-submit-btn"
                aria-label="Search"
              >
                <SearchIcon className="search-submit-icon" />
              </button>
            </div>

            {suggestions && query.trim().length > 0 && suggestions && suggestions.length > 0 && (
              <ul className="search-suggestions" role="listbox" aria-label="City suggestions">
                {suggestions.map((s) => (
        
                  <li key={s.id}>
                    <button
                      type="button"
                      data-latitude={s.latitude}
                      data-longitude={s.longitude}
                      className="search-suggestion-btn"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        const lat = e.currentTarget.getAttribute('data-latitude')
                        const long = e.currentTarget.getAttribute('data-longitude')
                        console.log(lat, long)
                        
                      }}
                    >
                       <span className="suggestion-name">{s.name}</span>
                      <span className="suggestion-meta">
                        <p>{s.location ?? s.location }</p>
                      </span> 
                    </button>
                  </li>
                ))}
              </ul>
            )}  
          </form>
        </section>

        {loading && (
          <section className="glass-card hero-card" aria-label="Loading weather">
            <p className="hero-condition">Loading weather data...</p>
          </section>
        )}

        {!loading && error && (
          <section className="glass-card hero-card" role="alert">
            <p className="hero-condition">{error}</p>
          </section>
        )}

        {!loading && !error && !selectedCity && (
          <section className="glass-card hero-card" aria-label="No weather data">
            <p className="hero-condition">No weather data available.</p>
          </section>
        )}

        {!loading && !error && selectedCity && (
          <>
            
            <section className="glass-card hero-card" aria-label="Current weather">
              
              <h1 className=''>
                  {selectedCity.name}
              </h1>
              <div className="hero-primary">
          
                <ConditionIcon
                  condition={
                    selectedHourIndex === 0 || !activeHour
                      ? selectedCity.current.condition
                      : activeHour.condition
                  }
                  className="hero-icon"
                />
                <div className="hero-temp-block">
                  <h1 className="hero-temp">
                    {formatTemp(
                      selectedHourIndex === 0 || !activeHour
                        ? selectedCity.current.tempC
                        : activeHour.temperature,
                      tempUnit,
                    )}
                    °{tempUnit}
                  </h1>
                  <p className="hero-condition">
                    {selectedHourIndex === 0 || !activeHour
                      ? selectedCity.current.label
                      : activeHour.label}
                  </p>
                </div>
              </div>

              <div className="hero-divider" aria-hidden="true" />

              <div className="hero-metrics">
                <div className="metric-item">
                  <HumidityIcon className="metric-icon" />
                  <div className="metric-text">
                    <span className="metric-label">Humidity</span>
                    <span className="metric-value">{selectedCity.current.humidity}%</span>
                  </div>
                </div>

                <div className="metric-item">
                  <WindIcon className="metric-icon" />
                  <div className="metric-text">
                    <span className="metric-label">Wind Speed</span>
                    <span className="metric-value">
                      {formatWind(selectedCity.current.windKmh, windUnit)}
                    </span>
                  </div>
                </div>

                <div className="metric-item">
                  <SunriseIcon className="metric-icon" />
                  <div className="metric-text">
                    <span className="metric-label">Sunrise</span>
                    <span className="metric-value">{selectedCity.current.sunrise}</span>
                  </div>
                </div>

                <div className="metric-item">
                  <SunsetIcon className="metric-icon" />
                  <div className="metric-text">
                    <span className="metric-label">Sunset</span>
                    <span className="metric-value">{selectedCity.current.sunset}</span>
                  </div>
                </div>
              </div>
            </section>

            <section className="glass-card forecast-card" aria-label="Hourly forecast">
              <div className="forecast-header">
                <div className="forecast-title-group">
                  <ClockIcon className="forecast-header-icon" />
                  <h2 className="forecast-title">Hourly Forecast</h2>
                </div>
                <button
                  type="button"
                  className="see-more-btn"
                  onClick={() => setShowAllHours((prev) => !prev)}
                >
                  <span>{showAllHours ? 'Show less' : 'See more'}</span>
                  <ArrowRightIcon className="see-more-arrow" />
                </button>
              </div>

              <div className="hourly-strip">
                {displayedHours.map((item, idx) => (
                  <button
                    key={item.time}
                    type="button"
                    className={`hourly-item${idx === selectedHourIndex ? ' is-selected' : ''}`}
                    onClick={() => setSelectedHourIndex(idx)}
                    aria-pressed={idx === selectedHourIndex}
                  >
                    <span className="hourly-time">{item.time}</span>
                    <ConditionIcon condition={item.condition} className="hourly-icon" />
                    <span className="hourly-temp">{formatTemp(item.temperature, tempUnit)}°</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="glass-card forecast-card" aria-label="5-Day forecast">
              <div className="forecast-header">
                <div className="forecast-title-group">
                  <CalendarIcon className="forecast-header-icon" />
                  <h2 className="forecast-title">
                    {showAllDays ? '7-Day Forecast' : '5-Day Forecast'}
                  </h2>
                </div>
                <button
                  type="button"
                  className="see-more-btn"
                  onClick={() => setShowAllDays((prev) => !prev)}
                >
                  <span>{showAllDays ? 'Show less' : 'See more'}</span>
                  <ArrowRightIcon className="see-more-arrow" />
                </button>
              </div>

              <div className={`daily-grid${showAllDays ? ' is-expanded' : ''}`}>
                {displayedDays.map((day) => (
                  <div key={day.date} className="daily-item">
                    <span className="daily-day">{day.date}</span>
                    <ConditionIcon condition={day.condition} className="daily-icon" />
                    <div className="daily-temps">
                      <span className="daily-high">{formatTemp(day.highC, tempUnit)}°</span>
                      <span className="daily-slash">/</span>
                      <span className="daily-low">{formatTemp(day.lowC, tempUnit)}°</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
