import { User } from '../models/User.js';
const upsert = (telegramId, set = {}) => User.findOneAndUpdate(
  { telegramId }, { $set: set, $setOnInsert: { telegramId } },
  { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true },
);
export const ensureUser = (id) => upsert(id);
export const saveCity = (id, city) => upsert(id, { city });
