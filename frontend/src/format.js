const DAYS = ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];
const MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
export const val = (v, unit = '') => (v == null ? '—' : `${Math.round(v)}${unit}`);
export const clock = (t) => t.slice(11, 16);
export function day(date) {
  const d = new Date(`${date.slice(0, 10)}T12:00:00Z`);
  return { name: DAYS[d.getUTCDay()], date: `${d.getUTCDate()}-${MONTHS[d.getUTCMonth()]}` };
}
