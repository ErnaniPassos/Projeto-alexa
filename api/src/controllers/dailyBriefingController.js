import {
  getTodayDate,
  saveDailyBriefing,
} from '../services/dailyBriefingService.js';

export async function createDailyBriefing(req, res) {
  const { data, titulo, narracao } = req.body ?? {};

  if (typeof data !== 'string' || data !== getTodayDate()) {
    return res.status(400).json({
      error: 'Data de referência inválida.',
    });
  }

  if (typeof titulo !== 'string' || !titulo.trim() || titulo.length > 150) {
    return res.status(400).json({
      error: 'Título inválido.',
    });
  }

  if (typeof narracao !== 'string' || narracao.length > 6000) {
    return res.status(400).json({
      error: 'Narração inválida.',
    });
  }

  const content = narracao.trim();
  const totalWords = content.split(/\s+/).length;

  if (totalWords < 300 || totalWords > 450) {
    return res.status(400).json({
      error: 'Narração fora do limite de palavras.',
    });
  }

  if (/[<>\p{Cf}]|https?:|www\./iu.test(content)) {
    return res.status(400).json({
      error: 'Conteúdo inadequado para narração.',
    });
  }

  try {
    const briefing = await saveDailyBriefing({
      data,
      titulo: titulo.trim(),
      narracao: content,
    });

    return res.status(200).json({
      message: 'Resumo diário salvo com sucesso.',
      briefing,
    });
  } catch {
    return res.status(500).json({
      error: 'Erro ao salvar resumo diário.',
    });
  }
}
