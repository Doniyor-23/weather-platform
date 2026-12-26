import Section from './Section.jsx';
import { val } from '../format.js';

export default function Highlights({ current: c, today }) {
  const items = [
    ['Bugungi yog‘in', today.precipitation == null ? '—' : `${today.precipitation} mm`, `Ehtimoli ${val(today.rainChance, '%')}, hozir ${c.precipitation ?? '—'} mm`],
    ['Harorat oralig‘i', `${val(today.min, '°')} / ${val(today.max, '°')}`, 'Bugungi eng past va eng yuqori'],
    ['Eng yuqori UV', val(today.uvMax), today.uvMax >= 6 ? 'Quyoshdan himoyalaning' : today.uvMax >= 3 ? 'O‘rtacha daraja' : 'Past daraja'],
    ['Shamol', val(today.windMax, ' km/s'), `Hozirgi shiddatli esish ${val(c.gusts, ' km/s')}`],
    ['Bosim', val(c.pressure, ' hPa'), 'Yer sathida'],
    ['Bulutlilik', val(c.cloudCover, '%'), 'Osmonning qoplangan qismi'],
  ];
  return (
    <Section id="details" title="Bugungi tafsilotlar">
      <dl className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(([k, v, note], i) => (
          <div key={k} className="reveal-item border-t border-beige/20 py-6 hover:border-beige/55" style={{ '--d': `${i * 55}ms` }}>
            <dt>{k}</dt>
            <dd className="my-2 font-serif text-4xl">{v}</dd>
            <dd className="text-sm text-beige">{note}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
