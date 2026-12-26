import Section from './Section.jsx';
import WeatherIcon from './WeatherIcon.jsx';
import { val, clock } from '../format.js';

export default function HourlyForecast({ hours }) {
  return (
    <Section id="hours" title="Keyingi 24 soat">
      <ol className="flex snap-x gap-3 overflow-x-auto pb-4 pt-2" tabIndex={0}>
        {hours.map((h, i) => (
          <li
            key={h.time}
            style={{ '--d': `${Math.min(i, 10) * 40}ms` }}
            className={`reveal-item hourly-card group flex w-24 shrink-0 snap-start flex-col items-center gap-4 rounded-t-full px-2 pb-5 pt-8 ${i ? 'bg-moss hover:bg-[#2a372f]' : 'bg-beige text-forest'}`}
          >
            <span>{i ? clock(h.time) : 'Hozir'}</span>
            <WeatherIcon icon={h.icon} isDay={h.isDay} label={h.label} className="h-8 w-8 transition-transform duration-300 group-hover:scale-110" />
            <span className="font-serif text-3xl">{val(h.temperature, '°')}</span>
            <span className="text-sm" title="Yog‘ingarchilik ehtimoli">☂ {val(h.rainChance, '%')}</span>
          </li>
        ))}
      </ol>
    </Section>
  );
}
