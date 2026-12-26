const table = [
  [[0], 'Ochiq osmon', 'clear', '☀️'], [[1, 2], 'Qisman bulutli', 'partly', '⛅'], [[3], 'Bulutli', 'cloud', '☁️'],
  [[45, 48], 'Tuman', 'fog', '🌫️'], [[51, 53, 55, 56, 57], 'Mayda yomg‘ir', 'rain', '🌦️'],
  [[61, 63, 65, 66, 67, 80, 81, 82], 'Yomg‘ir', 'rain', '🌧️'],
  [[71, 73, 75, 77, 85, 86], 'Qor', 'snow', '❄️'], [[95, 96, 99], 'Momaqaldiroq', 'storm', '⛈️'],
];
export function condition(code) {
  const row = table.find(([codes]) => codes.includes(code));
  return row ? { label: row[1], icon: row[2], emoji: row[3] } : { label: 'Noma’lum', icon: 'cloud', emoji: '🌡️' };
}
