import 'dotenv/config';

import Alexa from 'ask-sdk-core';

import LaunchRequestHandler from './handlers/LaunchRequestHandler.js';

const skillId = process.env.ALEXA_SKILL_ID?.trim();

if (!skillId) {
  throw new Error('A variável ALEXA_SKILL_ID não foi configurada.');
}

const skill = Alexa.SkillBuilders.custom()
  .withSkillId(skillId)
  .withApiClient(new Alexa.DefaultApiClient())
  .addRequestHandlers(LaunchRequestHandler)
  .create();

export default skill;
