import Alexa from 'ask-sdk-core';

const LaunchRequestHandler = {
  canHandle(handlerInput) {
    return (
      Alexa.getRequestType(handlerInput.requestEnvelope) === 'LaunchRequest'
    );
  },

  handle(handlerInput) {
    const speechText =
      'Olá, Ernani! Seu sistema de resumo diário de notícias está funcionando corretamente.';

    return handlerInput.responseBuilder
      .speak(speechText)
      .withShouldEndSession(true)
      .getResponse();
  },
};

export default LaunchRequestHandler;
