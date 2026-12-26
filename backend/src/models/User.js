import mongoose from 'mongoose';
const citySchema = new mongoose.Schema({ name: String, region: String, country: String, latitude: Number, longitude: Number }, { _id: false });
const userSchema = new mongoose.Schema({
  telegramId: { type: Number, required: true, unique: true },
  city: { type: citySchema, default: null },
  language: { type: String, default: 'uz' },
}, { timestamps: true });
export const User = mongoose.model('User', userSchema);
