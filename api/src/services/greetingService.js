export function getGreeting(date = new Date()) {
  const hour = Number(
    new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      hour: '2-digit',
      hourCycle: 'h23',
    }).format(date),
  );

  if (hour >= 5 && hour < 12) {
    return {
      greeting: 'Bom dia',
      farewell: 'Tenha um excelente dia!',
    };
  }

  if (hour >= 12 && hour < 18) {
    return {
      greeting: 'Boa tarde',
      farewell: 'Tenha uma excelente tarde!',
    };
  }

  return {
    greeting: 'Boa noite',
    farewell: 'Tenha uma ótima noite e um bom descanso!',
  };
}
