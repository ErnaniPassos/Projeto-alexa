import Alexa from 'ask-sdk-core';

import { getTodayBriefing } from '../services/dailyBriefingService.js';
import { getGreeting } from '../services/greetingService.js';
import { getUserFirstName } from '../services/userProfileService.js';

function escapeSpeech(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

const LaunchRequestHandler = {
  canHandle(handlerInput) {
    return (
      Alexa.getRequestType(handlerInput.requestEnvelope) === 'LaunchRequest'
    );
  },

  async handle(handlerInput) {
    const { greeting, farewell } = getGreeting();
    const firstName = await getUserFirstName(handlerInput);

    const welcome = firstName
      ? `${greeting}, ${escapeSpeech(firstName)}!`
      : `${greeting}!`;

    let speechText;

    try {
      const briefing = await getTodayBriefing();

      if (briefing?.content?.trim()) {
        const content = escapeSpeech(briefing.content.trim());

        speechText = `${welcome} ${content} ${farewell}`;
      } else {
        speechText = `${welcome} O resumo de notícias de hoje ainda não está disponível. Tente novamente mais tarde.`;
      }
    } catch (error) {
      console.error('Erro ao consultar o resumo de notícias:', error);

      speechText = `${welcome} Encontrei uma dificuldade para consultar suas notícias. Tente novamente em alguns instantes.`;
    }

    return handlerInput.responseBuilder
      .speak(speechText)
      .withShouldEndSession(true)
      .getResponse();
  },
};

export default LaunchRequestHandler;
