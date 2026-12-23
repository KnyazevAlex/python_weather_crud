import { useMemo, useState, useEffect} from 'react';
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
  CITIES,
  formatTemp,
  formatWind,
  type CityWeather,
} from './data/weatherData';
import './App.css';

function App() {
  const [selectedCity, setSelectedCity] = useState<CityWeather>(CITIES[0]);
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedHourIndex, setSelectedHourIndex] = useState(0);
  const [showAllHours, setShowAllHours] = useState(false);
  const [showAllDays, setShowAllDays] = useState(false);
  const [tempUnit, setTempUnit] = useState<'C' | 'F'>('C');
  const [windUnit, setWindUnit] = useState<'km/h' | 'mph'>('km/h');

//fetch from FASTAPI

useEffect(() => {

  fetch('http://127.0.0.1:8000/')
    .then((response) => response.json())
    .then((data) => {
      console.log(data);
    })
    .catch(err => {
      throw new Error(`Error fetching data from FastAPI: ${err}`)
    });

}, []);

  const suggestions = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return CITIES;
    return CITIES.filter(
      (city) =>
        city.name.toLowerCase().includes(trimmed) ||
        city.region.toLowerCase().includes(trimmed),
    );
  }, [query]);

  const displayedHours = showAllHours
    ? selectedCity.hourly
    : selectedCity.hourly.slice(0, 7);

  const displayedDays = showAllDays
    ? selectedCity.daily
    : selectedCity.daily.slice(0, 5);

  const activeHour = selectedCity.hourly[selectedHourIndex] ?? selectedCity.hourly[0];

  function selectCity(city: CityWeather) {
    setSelectedCity(city);
    setSelectedHourIndex(0);
    setQuery('');
    setShowSuggestions(false);
  }

  function handleSearchSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (suggestions.length > 0) {
      selectCity(suggestions[0]);
    }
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

            {showSuggestions && query.trim().length > 0 && suggestions.length > 0 && (
              <ul className="search-suggestions" role="listbox" aria-label="City suggestions">
                {suggestions.map((city) => (
                  <li key={city.id}>
                    <button
                      type="button"
                      className="search-suggestion-btn"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        selectCity(city);
                      }}
                    >
                      <span className="suggestion-name">{city.name}</span>
                      <span className="suggestion-meta">
                        {city.region} · {formatTemp(city.current.tempC, tempUnit)}°{tempUnit}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </form>
        </section>

        <section className="glass-card hero-card" aria-label="Current weather">
          <div className="hero-primary">
            <ConditionIcon
              condition={selectedHourIndex === 0 ? selectedCity.current.condition : activeHour.condition}
              className="hero-icon"
            />
            <div className="hero-temp-block">
              <h1 className="hero-temp">
                {formatTemp(
                  selectedHourIndex === 0 ? selectedCity.current.tempC : activeHour.tempC,
                  tempUnit,
                )}
                °{tempUnit}
              </h1>
              <p className="hero-condition">
                {selectedHourIndex === 0 ? selectedCity.current.label : activeHour.label}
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
                <span className="hourly-temp">{formatTemp(item.tempC, tempUnit)}°</span>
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
              <div key={day.day} className="daily-item">
                <span className="daily-day">{day.day}</span>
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
      </main>
    </div>
  );
}

export default App;
