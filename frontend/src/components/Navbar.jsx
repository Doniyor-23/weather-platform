import { useEffect, useState } from 'react';
import { searchCities } from '../api.js';
const links = [['now', 'Hozir'], ['hours', 'Soatlik'], ['week', 'Hafta'], ['air', 'Havo'], ['details', 'Tafsilot']];

export default function Navbar({ onSelect }) {
  const [query, setQuery] = useState('');
  const [state, setState] = useState(null); // { results } | { message }

  useEffect(() => {
    setState(null);
    if (query.trim().length < 2) return;
    const ctrl = new AbortController();
    const timer = setTimeout(() => {
      setState({ message: 'Qidirilmoqda…' });
      searchCities(query.trim(), ctrl.signal)
        .then((results) => setState(results.length ? { results } : { message: 'Shahar topilmadi' }))
        .catch((e) => e.name !== 'AbortError' && setState({ message: e.message }));
    }, 350);
    return () => { clearTimeout(timer); ctrl.abort(); };
  }, [query]);

  const pick = (city) => { onSelect(city); setQuery(''); };

  return (
    <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-10 gap-y-4 px-5 py-6">
      <a href="#now" className="group flex items-center gap-3 font-serif text-3xl">
        <svg viewBox="0 0 32 32" className="h-8 w-8 transition-transform duration-500 ease-out group-hover:rotate-12" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <circle cx="16" cy="16" r="15" /><path d="M5 20q5.500-6 11 0t11 0M9 13a7 7 0 0 1 14 0" />
        </svg>
        Havo
      </a>
      <ul className="order-3 flex w-full gap-6 overflow-x-auto text-beige md:order-none md:w-auto">
        {links.map(([id, text]) => <li key={id}><a href={`#${id}`} className="nav-link hover:text-cream">{text}</a></li>)}
      </ul>
      <form className="relative w-full sm:ml-auto sm:w-72" onSubmit={(e) => { e.preventDefault(); if (state?.results) pick(state.results[0]); }}>
        <input value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === 'Escape' && setQuery('')}
          maxLength={60} aria-label="Shahar qidirish" placeholder="Shahar qidirish"
          className="w-full border-b border-beige/50 bg-transparent py-2 transition-colors duration-300 placeholder:text-beige/70 focus:border-cream focus:outline-none" />
        {state && (
          <ul className="dropdown-enter absolute inset-x-0 top-full z-20 mt-2 bg-cream text-forest shadow-2xl">
            {state.message && <li className="px-4 py-3">{state.message}</li>}
            {state.results?.map((c) => (
              <li key={`${c.latitude},${c.longitude}`}>
                <button type="button" onClick={() => pick(c)} className="w-full px-4 py-3 text-left transition-colors duration-200 hover:bg-beige">
                  {c.name} <span className="text-sm opacity-70">{[c.region, c.country].filter(Boolean).join(', ')}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </form>
    </nav>
  );
}
