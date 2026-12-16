import assert from 'node:assert/strict';
import test from 'node:test';

import { getUserFirstName } from '../src/services/userProfileService.js';

function createHandlerInput(getProfileGivenName) {
  return {
    requestEnvelope: {
      context: {
        System: {
          apiAccessToken: 'token-teste',
        },
      },
    },
    serviceClientFactory: {
      getUpsServiceClient: () => ({
        getProfileGivenName,
      }),
    },
  };
}

test('Deve retornar o primeiro nome do usuário', async () => {
  const input = createHandlerInput(async () => 'Ernani Passos');

  assert.equal(await getUserFirstName(input), 'Ernani');
});

test('Deve retornar null quando o nome estiver vazio', async () => {
  const input = createHandlerInput(async () => '');

  assert.equal(await getUserFirstName(input), null);
});

test('Deve retornar null quando não houver permissão', async () => {
  const input = createHandlerInput(async () => {
    throw new Error('Permission denied');
  });

  assert.equal(await getUserFirstName(input), null);
});

test('Deve retornar null quando não houver token', async () => {
  const input = {
    requestEnvelope: {
      context: {
        System: {},
      },
    },
  };

  assert.equal(await getUserFirstName(input), null);
});
