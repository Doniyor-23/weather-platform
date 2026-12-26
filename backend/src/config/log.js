import { env } from './env.js';
// Library errors can embed request URLs, which contain the bot token.
export function log(...parts) {
  let line = parts.join(' ');
  for (const secret of [env.botToken, env.geminiKey, env.mongoUri]) if (secret) line = line.replaceAll(secret, '[redacted]');
  console.error(line);
}
