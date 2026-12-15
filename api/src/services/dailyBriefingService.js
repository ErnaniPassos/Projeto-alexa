import prisma from '../config/prisma.js';

export const briefingRepository = {
  findUnique(options) {
    return prisma.dailyBriefing.findUnique(options);
  },
};

export async function getTodayBriefing() {
  const today = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'America/Sao_Paulo',
  }).format(new Date());

  const referenceDate = new Date(`${today}T00:00:00.000Z`);

  return briefingRepository.findUnique({
    where: {
      referenceDate,
    },
  });
}
