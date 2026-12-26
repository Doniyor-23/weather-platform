import { searchCities } from '../services/geocoding.js';
import { getWeather } from '../services/weather.js';
import { getAirQuality } from '../services/airQuality.js';
import { ApiError } from '../middleware/errors.js';

export async function cities(req, res) {
  const q = String(req.query.q || '').trim();
  if (q.length < 2 || q.length > 60) throw new ApiError(400, 'Query must be 2-60 characters');
  res.json(await searchCities(q));
}
export async function forecast(req, res) {
  const lat = Number(req.query.lat), lon = Number(req.query.lon);
  if (!req.query.lat || !req.query.lon || !(Math.abs(lat) <= 90) || !(Math.abs(lon) <= 180)) {
    throw new ApiError(400, 'Valid lat and lon are required');
  }
  // Air quality failing must not hide the weather.
  const [weather, air] = await Promise.all([getWeather(lat, lon), getAirQuality(lat, lon).catch(() => null)]);
  res.json({ ...weather, air });
}
