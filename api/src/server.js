import 'dotenv/config';

import { ExpressAdapter } from 'ask-sdk-express-adapter';
import express from 'express';

import { createDailyBriefing } from './controllers/dailyBriefingController.js';
import { authenticateBriefing } from './middlewares/authenticateBriefing.js';
import skill from './skill.js';

const app = express();

const PORT = Number(process.env.PORT || 3336);

const adapter = new ExpressAdapter(skill, true, true);

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'alexa-noticias-api',
    environment: process.env.NODE_ENV,
  });
});

app.post('/alexa', adapter.getRequestHandlers());

app.post(
  '/daily-briefings',
  authenticateBriefing,
  express.json({ limit: '32kb' }),
  createDailyBriefing,
);

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
