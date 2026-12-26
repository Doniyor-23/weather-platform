import Section from './Section.jsx';
import { val } from '../format.js';

export default function AirQuality({ air }) {
  if (!air) return <Section id="air" title="Havo sifati" className="bg-beige text-forest"><p role="alert">Havo sifati ma’lumoti hozir olinmadi. Sahifani birozdan so‘ng yangilang.</p></Section>;
  const rows = [['PM2.5', air.pm25], ['PM10', air.pm10], ['Azot dioksidi', air.no2], ['Ozon', air.ozone], ['Oltingugurt dioksidi', air.so2], ['Uglerod oksidi', air.co]];
  return (
    <Section id="air" title="Havo sifati" className="bg-beige text-forest">
      <div className="grid gap-12 md:grid-cols-2">
        <div className="reveal-item" style={{ '--d': '60ms' }}>
          <p className="font-serif text-9xl font-light">{val(air.aqi)}</p>
          <p className="mb-6">AQI (AQSH shkalasi)</p>
          <h3 className="text-3xl">{air.status}</h3>
          <p className="mt-3 max-w-md">{air.explanation}</p>
          <div className="relative mt-8 h-1" aria-hidden="true">
            <div className="aqi-track h-full w-full bg-gradient-to-r from-forest/20 to-forest" />
            {air.aqi != null && <span className="aqi-marker absolute -top-2 h-5 w-1 bg-forest" style={{ left: `${Math.min(air.aqi / 3, 100)}%` }} />}
          </div>
        </div>
        <dl>
          {rows.map(([k, v], i) => (
            <div key={k} className="reveal-item flex justify-between border-b border-forest/20 py-4 hover:border-forest/50" style={{ '--d': `${100 + i * 50}ms` }}>
              <dt>{k}</dt><dd>{val(v, ' µg/m³')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
