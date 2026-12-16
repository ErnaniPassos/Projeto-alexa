import assert from 'node:assert/strict';
import test from 'node:test';

import { briefingRepository } from '../src/services/dailyBriefingService.js';
import skill from '../src/skill.js';

async function invokeSkill() {
  const application = {
    applicationId: process.env.ALEXA_SKILL_ID,
  };

  const response = await skill.invoke({
    version: '1.0',
    session: {
      new: true,
      sessionId: 'teste-local',
      application,
      user: { userId: 'usuario-teste' },
      attributes: {},
    },
    context: {
      System: {
        application,
        user: { userId: 'usuario-teste' },
        device: { supportedInterfaces: {} },
      },
    },
    request: {
      type: 'LaunchRequest',
      requestId: 'teste-001',
      timestamp: new Date().toISOString(),
      locale: 'pt-BR',
    },
  });

  assert.equal(response.response.shouldEndSession, true);

  return response.response.outputSpeech.ssml;
}

test('Deve narrar o resumo com saudação dinâmica', async (t) => {
  t.mock.method(briefingRepository, 'findUnique', async () => ({
    content: 'Notícias de inteligência artificial.',
  }));

  const speech = await invokeSkill();

  assert.match(speech, /Bom dia!|Boa tarde!|Boa noite!/);
  assert.match(speech, /Notícias de inteligência artificial/);
  assert.doesNotMatch(speech, /Ernani/);
});

test('Deve informar quando não houver resumo', async (t) => {
  t.mock.method(briefingRepository, 'findUnique', async () => null);

  const speech = await invokeSkill();

  assert.match(speech, /ainda não está disponível/);
});

test('Deve tratar falhas na consulta ao banco', async (t) => {
  t.mock.method(briefingRepository, 'findUnique', async () => {
    throw new Error('Falha simulada no banco');
  });

  t.mock.method(console, 'error', () => {});

  const speech = await invokeSkill();

  assert.match(speech, /dificuldade para consultar/);
});

test('Deve incluir despedida conforme o horário', async (t) => {
  t.mock.method(briefingRepository, 'findUnique', async () => ({
    content: 'Resumo de notícias disponível.',
  }));

  const speech = await invokeSkill();

  assert.match(
    speech,
    /Tenha um excelente dia|Tenha uma excelente tarde|Tenha uma ótima noite/,
  );
});
