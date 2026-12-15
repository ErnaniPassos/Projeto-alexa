import assert from 'node:assert/strict';
import { test } from 'node:test';

import { createDailyBriefing } from '../src/controllers/dailyBriefingController.js';
import {
  briefingRepository,
  getTodayDate,
} from '../src/services/dailyBriefingService.js';

function executeController(body) {
  const req = { body };

  const res = {
    status(code) {
      return {
        json: (data) => ({ code, data }),
      };
    },
  };

  return createDailyBriefing(req, res);
}

function validBriefing() {
  return {
    data: getTodayDate(),
    titulo: 'Resumo diário de notícias',
    narracao: 'Notícia '.repeat(380).trim(),
  };
}

test('Deve rejeitar data inválida', async () => {
  const result = await executeController({
    ...validBriefing(),
    data: '2020-01-01',
  });

  assert.equal(result.code, 400);
});

test('Deve rejeitar título vazio', async () => {
  const result = await executeController({
    ...validBriefing(),
    titulo: '',
  });

  assert.equal(result.code, 400);
});

test('Deve rejeitar narração curta', async () => {
  const result = await executeController({
    ...validBriefing(),
    narracao: 'Resumo muito curto.',
  });

  assert.equal(result.code, 400);
});

test('Deve rejeitar narração acima de 450 palavras', async () => {
  const result = await executeController({
    ...validBriefing(),
    narracao: 'Notícia '.repeat(451),
  });

  assert.equal(result.code, 400);
});

test('Deve rejeitar links na narração', async () => {
  const result = await executeController({
    ...validBriefing(),
    narracao: `${validBriefing().narracao} https://example.com`,
  });

  assert.equal(result.code, 400);
});

test('Deve salvar um resumo válido', async (t) => {
  const mock = t.mock.method(briefingRepository, 'upsert', async () => ({
    id: 'teste',
  }));

  const result = await executeController(validBriefing());

  assert.equal(result.code, 200);
  assert.equal(mock.mock.callCount(), 1);
  assert.equal(result.data.briefing.id, 'teste');
});

test('Deve tratar falha na gravação do resumo', async (t) => {
  t.mock.method(briefingRepository, 'upsert', async () => {
    throw new Error('Falha simulada');
  });

  const result = await executeController(validBriefing());

  assert.equal(result.code, 500);
});
