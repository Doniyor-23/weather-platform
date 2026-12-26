import Section from './Section.jsx';
import WeatherIcon from './WeatherIcon.jsx';
import { val, day } from '../format.js';

export default function DailyForecast({ days }) {
  return (
    <Section id="week" title="7 kunlik prognoz" className="bg-moss">
      <ol>
        {days.map((d, i) => {
          const when = day(d.date);
          return (
            <li
              key={d.date}
              style={{ '--d': `${i * 55}ms` }}
              className="reveal-item grid grid-cols-[1fr_auto_auto] items-center gap-x-5 gap-y-1 border-t border-beige/20 px-2 py-5 hover:bg-cream/[0.04] md:grid-cols-[1.2fr_1.5fr_1fr_8rem]"
            >
              <p className="font-serif text-2xl">{i ? when.name : 'Bugun'} <span className="block font-sans text-sm text-beige">{when.date}</span></p>
              <p className="order-last col-span-3 flex items-center gap-3 md:order-none md:col-span-1"><WeatherIcon icon={d.icon} label={d.label} />{d.label}</p>
              <p className="text-beige">☂ {val(d.rainChance, '%')}</p>
              <p className="text-right font-serif text-2xl">{val(d.max, '°')} <span className="text-beige/60">{val(d.min, '°')}</span></p>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
