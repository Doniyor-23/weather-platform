import { Markup } from 'telegraf';
const btn = Markup.button.callback;
const rows = () => [
  [btn('🌤 Hozir', 'w:current'), btn('🕐 Soatlik', 'w:hourly')],
  [btn('📅 7 kunlik', 'w:daily'), btn('🌬 Havo sifati', 'w:air')],
  [btn('📍 Shaharni o‘zgartirish', 'city'), btn('🏠 Menyu', 'menu')],
];
export const mainMenu = () => Markup.inlineKeyboard(rows());
export const weatherMenu = (id) => Markup.inlineKeyboard([[btn('💡 Qisqacha tavsiya', `tip:${id}`)], ...rows()]);
export const cityList = (id, cities) => Markup.inlineKeyboard(cities.map((c, i) =>
  [btn([c.name, c.region, c.country].filter(Boolean).join(', ').slice(0, 60), `pick:${id}:${i}`)]));
