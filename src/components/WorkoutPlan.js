// components/WorkoutPlan.js
import React from 'react';

export const WorkoutPlan = ({ weeklyPlan }) => {
  return (
    <div className="mt-8 space-y-6">
      <h3 className="text-2xl font-bold text-white text-center mb-6">Seu Treino Personalizado 🏋️</h3>
      
      {Object.entries(weeklyPlan).map(([day, exercises]) => (
        <div key={day} className="bg-purple-900/40 rounded-2xl p-5 border border-purple-700">
          <h4 className="text-xl font-bold text-yellow-300 mb-3">{day}</h4>
          <div className="space-y-4">
            {exercises.map((ex) => (
              <div key={ex.id || ex.name} className="flex gap-3">
                {ex.images?.[0] && (
                  <img
                    src={ex.images[0]}
                    alt={ex.name}
                    className="w-16 h-16 object-cover rounded-lg border border-purple-600"
                    onError={(e) => (e.target.style.display = 'none')}
                  />
                )}
                <div>
                  <div className="font-bold text-white">{ex.name}</div>
                  <div className="text-sm text-purple-200">
                    {ex.category} • {ex.level} • {ex.primaryMuscles.join(', ')}
                  </div>
                  <div className="text-xs mt-1 text-gray-300 line-clamp-2">
                    {ex.instructions?.[0] || 'Instruções não disponíveis.'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};