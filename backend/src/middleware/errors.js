import { log } from '../config/log.js';
export class ApiError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
export const notFound = (req, res) => res.status(404).json({ error: 'Not found' });
export function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  if (status >= 500) log(err.message);
  res.status(status).json({ error: status === 500 ? 'Server error' : err.message });
}
