import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { env } from '../config/env.js';

const SYSTEM = `Sen ob-havo tavsiyachisisan. Faqat berilgan JSON ma’lumotiga tayanib, o‘zbek tilida (lotin) 1-3 ta qisqa gapli amaliy tavsiya yoz, mos emoji bilan boshla.
Yangi prognoz tuzma. Raqam yozma. Ma’lumotda yo‘q hodisani aytma; null qiymatlarni e’tiborsiz qoldir. Salomlashma, savol berma, boshqa mavzuga o‘tma.
Yog‘in, kuchli shamol, issiq, sovuq, yuqori UV yoki yomon havo bo‘lsa, eng muhimlarini ayt. Aks holda maxsus ehtiyot chorasi shart emasligini ayt.
Birliklar: °C, km/soat, ehtimol foizda, havo sifati AQSH AQI shkalasida (100 dan yuqori — yomon).`;

/** Only the values stored with the message are sent; no user text ever reaches the model. */
export function toPayload({ type, data }) {
  // Messages sent by Part 1 stored the weather or air object directly.
  const weather = data.weather ?? (type === 'air' ? null : data);
  const air = data.air ?? (type === 'air' ? data : null);
  const hour = (h) => ({ time: h.time.slice(11, 16), temp: h.temperature, rainChance: h.rainChance, sky: h.label });
  const day = (d) => ({ date: d.date, max: d.max, min: d.min, rainChance: d.rainChance, wind: d.windMax, uv: d.uvMax, sky: d.label });
  return {
    messageType: type,
    ...(weather && type === 'daily' && { days: weather.daily.map(day) }),
    ...(weather && type === 'hourly' && { next12Hours: weather.hourly.slice(0, 12).map(hour) }),
    ...(weather && ['current', 'air'].includes(type) && {
      now: weather.current, today: day(weather.daily[0]), next12Hours: weather.hourly.slice(0, 12).map(hour),
    }),
    ...(air && { air: { aqi: air.aqi, pm25: air.pm25, pm10: air.pm10, status: air.status } }),
  };
}

/** Drops any sentence containing a digit (so no invented values) and keeps at most three. */
export function clean(text = '') {
  return text.replace(/[*_`#]/g, '').trim().split(/(?<=[.!?])\s+/)
    .filter((s) => s && !/\d/.test(s)).slice(0, 3).join(' ').slice(0, 500);
}

export const aiConfigured = () => Boolean(env.geminiKey);
let client;
export async function getRecommendation(snapshot) {
  client ??= new GoogleGenAI({ apiKey: env.geminiKey });
  const response = await client.models.generateContent({
    model: env.geminiModel,
    contents: JSON.stringify(toPayload(snapshot)),
    config: {
      systemInstruction: SYSTEM,
      maxOutputTokens: 1000,
      thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
      abortSignal: AbortSignal.timeout(15000),
    },
  });
  const text = clean(response.text);
  if (!text) throw new Error('Empty AI response');
  return text;
}
