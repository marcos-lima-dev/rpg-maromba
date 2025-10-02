// utils/recommendExercises.js

/**
 * Recomenda exercícios com base no perfil do usuário e na base completa de exercícios.
 * @param {Object} formData - Dados do onboarding
 * @param {Array} exercises - Array de exercícios (seu JSON completo)
 * @returns {Array} - Exercícios recomendados (ordenados por pontuação)
 */
export function recommendExercises(formData, exercises) {
  const { level, goal, style, restrictions, frequency } = formData;

  // 🔒 Mapeamento: restrição → músculos a evitar
  const restrictionMap = {
    knee: ['quadriceps', 'isquiotibiais', 'panturrilhas'],
    shoulder: ['ombros', 'triceps', 'dorsais', 'trapezio'],
    back: ['inferior-das-costas', 'meio-das-costas']
  };

  // 🚫 Função de rejeição absoluta
  const isRejected = (ex) => {
    // Nível incompatível
    if (level === 'iniciante' && ex.level !== 'iniciante') return true;
    if (level === 'intermediario' && ex.level === 'avancado') return true;

    // Restrições
    for (const r of restrictions) {
      const badMuscles = restrictionMap[r] || [];
      const hasConflict = badMuscles.some(muscle =>
        ex.primaryMuscles.includes(muscle) || ex.secondaryMuscles.includes(muscle)
      );
      if (hasConflict) return true;
    }

    // Estilo incompatível
    if (style === 'cardio' && ex.category !== 'cardio') return true;
    if (style === 'musculacao' && ex.category === 'cardio') return true;

    return false;
  };

  // 🎯 Função de pontuação
  const scoreExercise = (ex) => {
    let score = 0;

    // Meta: hipertrofia
    if (goal === 'hypertrophy') {
      if (ex.mechanic === 'composto') score += 15;
      else if (ex.mechanic === 'isolado') score += 8;
      else return -1; // rejeita exercícios estáticos/pliometria
    }

    // Meta: emagrecimento
    if (goal === 'weight_loss') {
      if (ex.category === 'cardio') score += 12;
      else if (ex.category === 'pliometria') score += 10;
      else if (ex.mechanic === 'composto') score += 6; // treino funcional
    }

    // Meta: resistência
    if (goal === 'endurance') {
      if (['cardio', 'pliometria'].includes(ex.category)) score += 12;
    }

    // Meta: saúde
    if (goal === 'health') {
      if (ex.category === 'alongamento') score += 10;
      if (ex.level === 'iniciante') score += 5;
    }

    // Estilo: crossfit → prioriza composto + pliometria
    if (style === 'crossfit') {
      if (ex.mechanic === 'composto') score += 6;
      if (['pliometria', 'levantamento-olimpico'].includes(ex.category)) score += 8;
    }

    // Equipamento: prioriza peso do corpo se não há equipamento específico
    if (ex.equipment === 'peso-do-corpo') score += 4;

    // Bônus por exercícios com imagens (melhor experiência)
    if (ex.images && ex.images.length > 0) score += 2;

    return score;
  };

  // 🔍 Filtrar, pontuar e ordenar
  const scored = exercises
    .filter(ex => !isRejected(ex))
    .map(ex => ({ ...ex, score: scoreExercise(ex) }))
    .filter(ex => ex.score > 0)
    .sort((a, b) => b.score - a.score);

  // Quantidade baseada na frequência
  const count = { '2x': 6, '3x': 8, '5x': 10, '7x': 12 }[frequency] || 8;

  return scored.slice(0, count);
}