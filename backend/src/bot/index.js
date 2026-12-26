import { Telegraf } from 'telegraf';
import { ensureUser, saveCity } from '../services/users.js';
import { searchCities } from '../services/geocoding.js';
import { getWeather } from '../services/weather.js';
import { getAirQuality } from '../services/airQuality.js';
import { handleTip } from './tips.js';
import { log } from '../config/log.js';
import { Snapshot } from '../models/Snapshot.js';
import { format } from './messages.js';
import { mainMenu, weatherMenu, cityList } from './keyboards.js';

const askCity = (ctx) => ctx.reply('📍 Shahar nomini yozing (masalan: Tashkent, Samarkand).');
const help = 'ℹ️ Shahar nomini yozib tanlang, so‘ng menyudan foydalaning.\n/current — hozirgi ob-havo\n/hourly — soatlik\n/daily — 7 kunlik\n/air — havo sifati\n/city — shaharni o‘zgartirish';

async function show(ctx, type) {
  const { city } = await ensureUser(ctx.from.id);
  if (!city) return askCity(ctx);
  // Store weather and air together so the tip button always uses this message's data.
  const [w, a] = await Promise.allSettled([getWeather(city.latitude, city.longitude), getAirQuality(city.latitude, city.longitude)]);
  const main = type === 'air' ? a : w;
  if (main.status === 'rejected') throw main.reason;
  const snap = await Snapshot.create({ telegramId: ctx.from.id, type, city: city.toObject(), data: { weather: w.value ?? null, air: a.value ?? null } });
  return ctx.replyWithHTML(format[type](city, main.value), weatherMenu(snap.id));
}

export function createBot(token) {
  const bot = new Telegraf(token);
  bot.start(async (ctx) => {
    const { city } = await ensureUser(ctx.from.id);
    await ctx.reply(`Assalomu alaykum, ${ctx.from.first_name}! 👋\nOb-havo botiga xush kelibsiz.`);
    return city ? ctx.reply(`📍 Tanlangan shahar: ${city.name}`, mainMenu()) : askCity(ctx);
  });
  bot.help((ctx) => ctx.reply(help, mainMenu()));
  bot.command('city', askCity);
  for (const type of ['current', 'hourly', 'daily', 'air']) bot.command(type, (ctx) => show(ctx, type));

  bot.action(/^tip:([a-f0-9]{24})$/, handleTip);
  bot.action(/.*/, async (ctx, next) => { await ctx.answerCbQuery().catch(() => {}); return next(); });
  bot.action('menu', (ctx) => ctx.reply('🏠 Asosiy menyu', mainMenu()));
  bot.action('city', askCity);
  bot.action(/^w:(current|hourly|daily|air)$/, (ctx) => show(ctx, ctx.match[1]));
  bot.action(/^pick:([a-f0-9]{24}):(\d+)$/, async (ctx) => {
    const snap = await Snapshot.findOne({ _id: ctx.match[1], telegramId: ctx.from.id, type: 'search' });
    const city = snap?.data[ctx.match[2]];
    if (!city) return askCity(ctx);
    await saveCity(ctx.from.id, city);
    return show(ctx, 'current');
  });
  bot.on('text', async (ctx) => {
    const query = ctx.message.text.trim();
    if (query.startsWith('/')) return ctx.reply(help, mainMenu());
    if (query.length < 2 || query.length > 60) return askCity(ctx);
    const cities = await searchCities(query);
    if (!cities.length) return ctx.reply('🔍 Shahar topilmadi. Lotin yozuvida qayta urinib ko‘ring.');
    const snap = await Snapshot.create({ telegramId: ctx.from.id, type: 'search', data: cities });
    return ctx.reply('Shaharni tanlang:', cityList(snap.id, cities));
  });
  bot.catch((err, ctx) => {
    log('Bot error:', err.message);
    return ctx.reply('⚠️ Xatolik yuz berdi. Birozdan so‘ng qayta urinib ko‘ring.').catch(() => {});
  });
  return bot;
}
