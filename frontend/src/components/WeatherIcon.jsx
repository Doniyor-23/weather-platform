const cloud = <path d="M13 34h22a8 8 0 0 0 1-16 12 12 0 0 0-23-1 8.5 8.5 0 0 0 0 17Z" />;
const sun = <><circle cx="24" cy="24" r="9" /><path d="M24 5v6M24 37v6M5 24h6M37 24h6M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4" /></>;
const moon = <path d="M31 8a17 17 0 1 0 10 27A15 15 0 0 1 31 8Z" />;

export default function WeatherIcon({ icon, isDay = true, label, className = 'h-8 w-8', animated = false }) {
  const sky = animated ? (
    <g className={isDay ? 'wi-sun' : 'wi-moon'}>{isDay ? sun : moon}</g>
  ) : (isDay ? sun : moon);

  const cloudEl = animated ? <g className="wi-cloud">{cloud}</g> : cloud;

  const art = {
    clear: sky,
    partly: <><g transform="translate(17 -3) scale(.6)">{sky}</g><g transform="translate(-2 6)">{cloudEl}</g></>,
    cloud: cloudEl,
    fog: <path className={animated ? 'wi-fog' : undefined} d="M8 16h32M5 24h30M13 32h30M10 40h24" />,
    rain: animated ? (
      <>{cloudEl}<g><path className="wi-rain-drop" d="m17 38-2 5" /><path className="wi-rain-drop" d="m26 38-2 5" /><path className="wi-rain-drop" d="m35 38-2 5" /></g></>
    ) : <>{cloud}<path d="m17 38-2 5M26 38l-2 5M35 38l-2 5" /></>,
    snow: animated ? (
      <>{cloudEl}<g strokeWidth="4"><path className="wi-snow-dot" d="M15 40h.1" /><path className="wi-snow-dot" d="M24 43h.1" /><path className="wi-snow-dot" d="M33 40h.1" /></g></>
    ) : <>{cloud}<path d="M15 40h.1M24 43h.1M33 40h.1" strokeWidth="4" /></>,
    storm: animated ? (
      <>{cloudEl}<path className="wi-bolt" d="m26 34-6 8h7l-4 6" /></>
    ) : <>{cloud}<path d="m26 34-6 8h7l-4 6" /></>,
  };
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label={label}>
      {art[icon]}
    </svg>
  );
}
