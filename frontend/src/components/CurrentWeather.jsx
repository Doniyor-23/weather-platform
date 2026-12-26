import WeatherIcon from './WeatherIcon.jsx';
import { val, clock, day } from '../format.js';

export default function CurrentWeather({ city, current: c, today }) {
  const facts = [
    ['Seziladi', val(c.feelsLike, '°')], ['Namlik', val(c.humidity, '%')], ['Shamol', val(c.wind, ' km/s')],
    ['UV indeks', val(c.uvIndex)], ['Quyosh chiqishi', clock(today.sunrise)], ['Quyosh botishi', clock(today.sunset)],
  ];
  const d = day(c.time);
  return (
    <section id="now" className="bg-cream text-forest">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr] md:py-24">
        <div>
          <h1 className="rise-item break-words text-5xl md:text-7xl" style={{ '--d': '40ms' }}>{city.name}</h1>
          <p className="rise-item mt-2" style={{ '--d': '100ms' }}>{[city.country, `${d.name}, ${d.date}`, clock(c.time)].filter(Boolean).join(', ')}</p>
          <p className="rise-item mt-8 font-serif text-[8rem] font-light leading-none tracking-tighter md:text-[13rem]" style={{ '--d': '160ms' }}>{val(c.temperature, '°')}</p>
          <p className="rise-item mt-4 flex items-center gap-4 font-serif text-2xl" style={{ '--d': '240ms' }}>
            <WeatherIcon icon={c.icon} isDay={c.isDay} label={c.label} className="h-14 w-14" animated />{c.label}
          </p>
        </div>
        <dl className="self-end">
          {facts.map(([k, v], i) => (
            <div key={k} className="rise-item flex justify-between border-b border-forest/20 py-4 transition-colors duration-200 hover:border-forest/50" style={{ '--d': `${180 + i * 50}ms` }}>
              <dt>{k}</dt><dd className="font-serif text-2xl">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
