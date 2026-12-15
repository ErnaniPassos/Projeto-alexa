import Alexa from 'ask-sdk-core';

import { getTodayBriefing } from '../services/dailyBriefingService.js';

const LaunchRequestHandler = {
  canHandle(handlerInput) {
    return (
      Alexa.getRequestType(handlerInput.requestEnvelope) === 'LaunchRequest'
    );
  },

  async handle(handlerInput) {
    let speechText;

    try {
      const briefing = await getTodayBriefing();

      if (briefing?.content?.trim()) {
        const content = briefing.content
          .replaceAll('&', '&amp;')
          .replaceAll('<', '&lt;')
          .replaceAll('>', '&gt;');

        speechText = `Olá, Ernani! Aqui está o seu resumo de notícias de hoje. ${content}`;
      } else {
        speechText =
          'Olá, Ernani! O resumo de notícias de hoje ainda não está disponível. Tente novamente mais tarde.';
      }
    } catch (error) {
      console.error('Erro ao consultar o resumo de notícias:', error);

      speechText =
        'Olá, Ernani! Encontrei uma dificuldade para consultar suas notícias. Tente novamente em alguns instantes.';
    }

    return handlerInput.responseBuilder
      .speak(speechText)
      .withShouldEndSession(true)
      .getResponse();
  },
};

export default LaunchRequestHandler;
