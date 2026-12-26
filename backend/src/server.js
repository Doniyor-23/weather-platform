import { env } from './config/env.js';
import { connectDB } from './config/db.js';
import { app } from './app.js';
import { log } from './config/log.js';
import { createBot } from './bot/index.js';

app.listen(env.port, () => console.log(`API: http://localhost:${env.port}`));

// The website works without MongoDB or a bot token; the bot needs both.
try {
  if (!env.botToken) throw new Error('TELEGRAM_BOT_TOKEN is not set');
  await connectDB(env.mongoUri);
  const bot = createBot(env.botToken);
  bot.launch(() => console.log('Telegram bot started'))
    .catch((e) => log('Bot failed:', e.message));
  for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => {
    try { bot.stop(signal); } catch {}
    process.exit(0);
  });
} catch (e) {
  log('Bot disabled:', e.message);
}
