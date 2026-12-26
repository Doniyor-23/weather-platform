import { Snapshot } from '../models/Snapshot.js';
import { aiConfigured, getRecommendation } from '../services/ai.js';
import { log } from '../config/log.js';

const recent = new Map(); // userId -> request times
function limited(id) {
  const now = Date.now();
  const times = (recent.get(id) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (times.length >= 8) return true;
  recent.set(id, [...times, now]);
  return false;
}
const toast = (ctx, text) => ctx.answerCbQuery(text).catch(() => {});

export async function handleTip(ctx) {
  const filter = { _id: ctx.match[1], telegramId: ctx.from.id };
  if (!aiConfigured()) return toast(ctx, 'AI tavsiyalar hozircha sozlanmagan.');
  // Atomic claim: only one press per message can win. A claim stuck for 60s (crash) is reusable.
  const snap = await Snapshot.findOneAndUpdate(
    { ...filter, $or: [{ tipState: null }, { tipState: 'pending', tipAt: { $lt: new Date(Date.now() - 60000) } }] },
    { $set: { tipState: 'pending', tipAt: new Date() } },
    { returnDocument: 'after' },
  ).lean();
  if (!snap) {
    const old = await Snapshot.findOne(filter).lean();
    if (!old) return toast(ctx, 'Bu ma’lumot eskirgan. Ob-havoni qayta oching.');
    return toast(ctx, old.tipState === 'done' ? 'Tavsiya allaqachon yuborilgan 👆' : 'Tavsiya tayyorlanmoqda…');
  }
  const release = () => Snapshot.updateOne(filter, { $set: { tipState: null } });
  if (limited(ctx.from.id)) {
    await release();
    return toast(ctx, 'Juda ko‘p so‘rov. Birozdan so‘ng urinib ko‘ring.');
  }
  // Not awaited by the caller, so other updates keep flowing while Gemini works.
  (async () => {
    await toast(ctx, 'Tayyorlanmoqda…');
    const reply = { reply_parameters: { message_id: ctx.callbackQuery.message.message_id, allow_sending_without_reply: true } };
    const wait = await ctx.reply('⏳ Tavsiya tayyorlanmoqda…', reply);
    const edit = (text) => ctx.telegram.editMessageText(ctx.chat.id, wait.message_id, undefined, text);
    try {
      await edit(await getRecommendation(snap));
      await Snapshot.updateOne(filter, { $set: { tipState: 'done' } });
    } catch (e) {
      log('Gemini error:', e.status || '', e.message);
      await release();
      await edit(e.status === 429 ? '⚠️ AI hozir band. Bir daqiqadan so‘ng tugmani qayta bosing.'
        : '⚠️ Tavsiya olinmadi. Tugmani qayta bosib ko‘ring.');
    }
  })().catch(async (e) => { log('Tip delivery failed:', e.message); await release().catch(() => {}); });
}
