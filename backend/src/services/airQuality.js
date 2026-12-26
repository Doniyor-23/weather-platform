import { getJson } from './http.js';
const levels = [
  [50, 'Yaxshi', 'Havo toza, ochiq havoda bemalol bo‘lish mumkin.'],
  [100, 'O‘rtacha', 'Havo maqbul. Juda sezgir odamlar uzoq zo‘riqishni kamaytirgani ma’qul.'],
  [150, 'Sezgirlar uchun zararli', 'Bolalar, keksalar va nafas yo‘li kasalligi borlar tashqarida kamroq bo‘lsin.'],
  [200, 'Zararli', 'Hammaga ta’sir qilishi mumkin. Tashqaridagi mashqlarni qisqartiring.'],
  [300, 'Juda zararli', 'Imkon qadar uyda qoling va derazalarni yoping.'],
  [Infinity, 'Xavfli', 'Tashqariga chiqmaslikka harakat qiling.'],
];
export async function getAirQuality(latitude, longitude) {
  const { current: c } = await getJson('https://air-quality-api.open-meteo.com/v1/air-quality', {
    latitude, longitude, timezone: 'auto',
    current: 'us_aqi,pm2_5,pm10,nitrogen_dioxide,ozone,sulphur_dioxide,carbon_monoxide',
  });
  const level = c.us_aqi == null ? null : levels.find(([max]) => c.us_aqi <= max);
  return {
    time: c.time, aqi: c.us_aqi, pm25: c.pm2_5, pm10: c.pm10, no2: c.nitrogen_dioxide,
    ozone: c.ozone, so2: c.sulphur_dioxide, co: c.carbon_monoxide,
    status: level?.[1] ?? 'Ma’lumot yo‘q',
    explanation: level?.[2] ?? 'Bu hudud uchun AQI hozircha mavjud emas.',
  };
}
