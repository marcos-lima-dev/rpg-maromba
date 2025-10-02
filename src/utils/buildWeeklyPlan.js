// utils/buildWeeklyPlan.js

export function buildWeeklyPlan(recommendedExercises, frequency) {
  const days = parseInt(frequency) || 3;
  const exercisesPerDay = Math.ceil(recommendedExercises.length / days);
  const plan = {};

  for (let i = 0; i < days; i++) {
    const start = i * exercisesPerDay;
    const end = start + exercisesPerDay;
    plan[`Dia ${i + 1}`] = recommendedExercises.slice(start, end);
  }

  return plan;
}