export async function getUserFirstName(handlerInput) {
  try {
    const system = handlerInput.requestEnvelope.context?.System;

    if (!system?.apiAccessToken || !handlerInput.serviceClientFactory) {
      return null;
    }

    const client = handlerInput.serviceClientFactory.getUpsServiceClient();

    const givenName = await client.getProfileGivenName();

    if (typeof givenName !== 'string' || !givenName.trim()) {
      return null;
    }

    return givenName.trim().split(/\s+/)[0];
  } catch {
    return null;
  }
}
