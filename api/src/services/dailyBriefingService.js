import prisma from '../config/prisma.js';

export const briefingRepository = {
  findUnique(options) {
    return prisma.dailyBriefing.findUnique(options);
  },

  upsert(options) {
    return prisma.dailyBriefing.upsert(options);
  },
};

export function getTodayDate() {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'America/Sao_Paulo',
  }).format(new Date());
}

export async function getTodayBriefing() {
  const today = getTodayDate();

  const referenceDate = new Date(`${today}T00:00:00.000Z`);

  return briefingRepository.findUnique({
    where: {
      referenceDate,
    },
  });
}

export async function saveDailyBriefing({ data, titulo, narracao }) {
  if (data !== getTodayDate()) {
    throw new Error('Data de referência inválida.');
  }

  const referenceDate = new Date(`${data}T00:00:00.000Z`);

  return briefingRepository.upsert({
    where: {
      referenceDate,
    },
    update: {
      title: titulo,
      content: narracao,
    },
    create: {
      referenceDate,
      title: titulo,
      content: narracao,
    },
    select: {
      id: true,
      referenceDate: true,
      title: true,
      updatedAt: true,
    },
  });
}
