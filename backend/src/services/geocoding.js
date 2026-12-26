import { getJson } from './http.js';
export async function searchCities(name) {
  const data = await getJson('https://geocoding-api.open-meteo.com/v1/search', { name, count: 6, language: 'en' });
  return (data.results || []).map((c) => ({
    name: c.name, region: c.admin1 || '', country: c.country || '',
    latitude: c.latitude, longitude: c.longitude,
  }));
}
