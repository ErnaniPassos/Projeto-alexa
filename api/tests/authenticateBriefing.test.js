import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';

import { authenticateBriefing } from '../src/middlewares/authenticateBriefing.js';

const originalToken = process.env.BRIEFING_API_TOKEN;
const validToken = 'a'.repeat(64);

afterEach(() => {
  if (originalToken === undefined) {
    delete process.env.BRIEFING_API_TOKEN;
  } else {
    process.env.BRIEFING_API_TOKEN = originalToken;
  }
});

function executeMiddleware(authorization) {
  const req = {
    get: () => authorization,
  };

  const res = {
    status(code) {
      return {
        json: (body) => ({ code, body }),
      };
    },
  };

  return authenticateBriefing(req, res, () => ({ code: 200 }));
}

test('Deve bloquear quando o token não estiver configurado', () => {
  delete process.env.BRIEFING_API_TOKEN;

  assert.equal(executeMiddleware().code, 503);
});

test('Deve bloquear requisição sem autorização', () => {
  process.env.BRIEFING_API_TOKEN = validToken;

  assert.equal(executeMiddleware().code, 401);
});

test('Deve bloquear token incorreto', () => {
  process.env.BRIEFING_API_TOKEN = validToken;

  assert.equal(executeMiddleware(`Bearer ${'b'.repeat(64)}`).code, 401);
});

test('Deve permitir acesso com token válido', () => {
  process.env.BRIEFING_API_TOKEN = validToken;

  assert.equal(executeMiddleware(`Bearer ${validToken}`).code, 200);
});
