import { Router } from 'express';
import { cities, forecast } from '../controllers/weather.js';
export const api = Router();
api.get('/health', (req, res) => res.json({ ok: true }));
api.get('/cities', cities);
api.get('/forecast', forecast);
