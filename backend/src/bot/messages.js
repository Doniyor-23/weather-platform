const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
const n = (v, unit = '') => (v == null ? '—' : `${Math.round(v)}${unit}`);
const head = (city, title) => `<b>${title} — ${esc(city.name)}</b>\n`;
export const format = {
  current: (city, { current: c, daily }) => `${head(city, 'Hozirgi ob-havo')}
${c.emoji} <b>${n(c.temperature, '°C')}</b>, ${c.label}
🤔 Seziladi: ${n(c.feelsLike, '°C')}
💧 Namlik: ${n(c.humidity, '%')}
💨 Shamol: ${n(c.wind, ' km/soat')}
🔆 UV indeks: ${n(c.uvIndex)}
🌅 ${daily[0].sunrise.slice(11, 16)}   🌇 ${daily[0].sunset.slice(11, 16)}`,
  hourly: (city, { hourly }) => head(city, 'Soatlik prognoz') + hourly.slice(0, 12)
    .map((h) => `${h.time.slice(11, 16)}  ${h.emoji} ${n(h.temperature, '°')}  ☔ ${n(h.rainChance, '%')}`).join('\n'),
  daily: (city, { daily }) => head(city, '7 kunlik prognoz') + daily
    .map((d) => `${d.date.slice(8)}.${d.date.slice(5, 7)}  ${d.emoji} ${n(d.max, '°')} / ${n(d.min, '°')}  ☔ ${n(d.rainChance, '%')}`).join('\n'),
  air: (city, a) => `${head(city, 'Havo sifati')}
🌬️ AQI (US): <b>${n(a.aqi)}</b> — ${a.status}
PM2.5: ${n(a.pm25, ' µg/m³')}
PM10: ${n(a.pm10, ' µg/m³')}

${a.explanation}`,
};
