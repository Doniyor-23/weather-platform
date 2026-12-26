import { getJson } from './http.js';
import { condition } from './conditions.js';
export async function getWeather(latitude, longitude) {
  const d = await getJson('https://api.open-meteo.com/v1/forecast', {
    latitude, longitude, timezone: 'auto', forecast_days: 7,
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_gusts_10m,surface_pressure,cloud_cover,uv_index,is_day',
    hourly: 'temperature_2m,precipitation_probability,precipitation,weather_code,is_day',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,sunrise,sunset,uv_index_max,wind_speed_10m_max',
  });
  const c = d.current, h = d.hourly, day = d.daily;
  const from = Math.max(0, h.time.findIndex((t) => t >= `${c.time.slice(0, 13)}:00`));
  return {
    timezone: d.timezone,
    current: {
      time: c.time, temperature: c.temperature_2m, feelsLike: c.apparent_temperature,
      humidity: c.relative_humidity_2m, precipitation: c.precipitation, wind: c.wind_speed_10m,
      gusts: c.wind_gusts_10m, pressure: c.surface_pressure, cloudCover: c.cloud_cover,
      uvIndex: c.uv_index, isDay: Boolean(c.is_day), ...condition(c.weather_code),
    },
    hourly: h.time.slice(from, from + 24).map((time, i) => ({
      time, temperature: h.temperature_2m[from + i], rainChance: h.precipitation_probability[from + i],
      precipitation: h.precipitation[from + i], isDay: Boolean(h.is_day[from + i]), ...condition(h.weather_code[from + i]),
    })),
    daily: day.time.map((date, i) => ({
      date, max: day.temperature_2m_max[i], min: day.temperature_2m_min[i],
      rainChance: day.precipitation_probability_max[i], precipitation: day.precipitation_sum[i],
      sunrise: day.sunrise[i], sunset: day.sunset[i], uvMax: day.uv_index_max[i],
      windMax: day.wind_speed_10m_max[i], ...condition(day.weather_code[i]),
    })),
  };
}
