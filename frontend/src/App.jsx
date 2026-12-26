import { useCallback, useEffect, useState } from 'react';
import { getForecast } from './api.js';
import Navbar from './components/Navbar.jsx';
import CurrentWeather from './components/CurrentWeather.jsx';
import HourlyForecast from './components/HourlyForecast.jsx';
import DailyForecast from './components/DailyForecast.jsx';
import AirQuality from './components/AirQuality.jsx';
import Highlights from './components/Highlights.jsx';
import Footer from './components/Footer.jsx';
import { Loading, ErrorState } from './components/Status.jsx';

const DEFAULT = { name: 'Tashkent', country: 'Uzbekistan', latitude: 41.2995, longitude: 69.2401 };
function savedCity() {
  try { return JSON.parse(localStorage.getItem('city')) || DEFAULT; } catch { return DEFAULT; }
}

export default function App() {
  const [city, setCity] = useState(savedCity);
  const [state, setState] = useState({ loading: true });
  const [attempt, setAttempt] = useState(0);
  const retry = useCallback(() => setAttempt((a) => a + 1), []);

  useEffect(() => {
    const ctrl = new AbortController();
    setState({ loading: true });
    try { localStorage.setItem('city', JSON.stringify(city)); } catch {}
    getForecast(city, ctrl.signal)
      .then((data) => setState({ data }))
      .catch((e) => e.name !== 'AbortError' && setState({ error: e.message }));
    return () => ctrl.abort();
  }, [city, attempt]);

  const { data, loading, error } = state;
  return (
    <>
      <header><Navbar onSelect={setCity} /></header>
      <main>
        {loading && <Loading />}
        {error && <ErrorState message={error} onRetry={retry} />}
        {data && (
          <div key={`${city.latitude},${city.longitude}`} className="rise">
            <CurrentWeather city={city} current={data.current} today={data.daily[0]} />
            <HourlyForecast hours={data.hourly} />
            <DailyForecast days={data.daily} />
            <AirQuality air={data.air} />
            <Highlights current={data.current} today={data.daily[0]} />
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
