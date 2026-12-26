import mongoose from 'mongoose';
// Data behind a bot message (search results or weather), kept 7 days for its buttons.
const schema = new mongoose.Schema({
  telegramId: Number, type: String, city: Object, data: Object,
  tipState: { type: String, default: null }, tipAt: Date,
  createdAt: { type: Date, default: Date.now, expires: 60 * 60 * 24 * 7 },
});
export const Snapshot = mongoose.model('Snapshot', schema);
