import assert from 'node:assert/strict';
import test from 'node:test';

import skill from '../src/skill.js';

test('Deve retornar a mensagem de abertura da Skill', async () => {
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

  const speech = response.response.outputSpeech.ssml;

  console.log(speech);

  assert.match(speech, /Olá, Ernani/);
  assert.equal(response.response.shouldEndSession, true);
});
