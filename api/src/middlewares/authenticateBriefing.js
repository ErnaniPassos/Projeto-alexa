import { Buffer } from 'node:buffer';
import { timingSafeEqual } from 'node:crypto';

export function authenticateBriefing(req, res, next) {
  const token = process.env.BRIEFING_API_TOKEN;

  if (!token || token.length < 32) {
    return res.status(503).json({
      error: 'Serviço indisponível.',
    });
  }

  const expected = Buffer.from(`Bearer ${token}`);
  const received = Buffer.from(req.get('authorization') || '');

  if (
    received.length !== expected.length ||
    !timingSafeEqual(received, expected)
  ) {
    return res.status(401).json({
      error: 'Não autorizado.',
    });
  }

  return next();
}
