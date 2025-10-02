// src/App.js
import React, { useState } from 'react';
import { ChevronRight,Award } from 'lucide-react';
import exercisesData from './exercises.json';
import { WorkoutPlan } from './components/WorkoutPlan';
import { recommendExercises } from './utils/recommendExercises';
import { buildWeeklyPlan } from './utils/buildWeeklyPlan';
import { exportWorkoutToPDF } from './utils/exportToPDF';

// --- Step Components (fora do componente principal) ---

const Step1 = ({ formData, handleInputChange, handleNext }) => (
  <div className="space-y-6 animate-fadeIn">
    <div className="text-center mb-8">
      <div className="text-6xl mb-4">💪</div>
      <h2 className="text-2xl font-bold text-white mb-2">Crie seu personagem</h2>
      <p className="text-purple-300">Qual é o seu nome de guerreiro(a) da maromba?</p>
    </div>

    <div className="space-y-4">
      <input
        type="text"
        value={formData.name}
        onChange={(e) => handleInputChange('name', e.target.value)}
        placeholder="Ex: Hulkzinho, Dona Maromba, Zé Supino"
        className="w-full px-6 py-4 bg-purple-900/30 border-2 border-purple-500 rounded-2xl text-white placeholder-purple-400 text-lg focus:outline-none focus:border-purple-400 transition-all"
      />

      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => handleInputChange('gender', 'M')}
          className={`p-4 rounded-2xl font-bold transition-all ${
            formData.gender === 'M'
              ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white scale-105'
              : 'bg-purple-900/30 text-purple-300 border-2 border-purple-700'
          }`}
        >
          <div className="text-3xl mb-2">🦸‍♂️</div>
          Guerreiro
        </button>
        <button
          onClick={() => handleInputChange('gender', 'F')}
          className={`p-4 rounded-2xl font-bold transition-all ${
            formData.gender === 'F'
              ? 'bg-gradient-to-r from-pink-600 to-pink-500 text-white scale-105'
              : 'bg-purple-900/30 text-purple-300 border-2 border-purple-700'
          }`}
        >
          <div className="text-3xl mb-2">🦸‍♀️</div>
          Guerreira
        </button>
      </div>

      <input
        type="number"
        value={formData.age}
        onChange={(e) => handleInputChange('age', e.target.value)}
        placeholder="Idade"
        className="w-full px-6 py-4 bg-purple-900/30 border-2 border-purple-500 rounded-2xl text-white placeholder-purple-400 text-lg focus:outline-none focus:border-purple-400"
      />
    </div>

    <button
      onClick={handleNext}
      disabled={!formData.name || !formData.gender || !formData.age}
      className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all ${
        formData.name && formData.gender && formData.age
          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:scale-105'
          : 'bg-gray-700 text-gray-500 cursor-not-allowed'
      }`}
    >
      Próximo <ChevronRight />
    </button>
  </div>
);

const Step2 = ({ formData, handleInputChange, handleNext, toggleRestriction }) => (
  <div className="space-y-6 animate-fadeIn">
    <div className="text-center mb-8">
      <div className="text-6xl mb-4">⚡</div>
      <h2 className="text-2xl font-bold text-white mb-2">Defina seus atributos</h2>
      <p className="text-purple-300">Configure suas stats de guerreiro!</p>
    </div>

    <div className="space-y-6">
      <div className="bg-purple-900/30 p-6 rounded-2xl border-2 border-purple-700">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl">📏</span>
          <span className="text-white font-bold">Altura: {formData.height}cm</span>
        </div>
        <input
          type="range"
          min="140"
          max="220"
          value={formData.height}
          onChange={(e) => handleInputChange('height', Number(e.target.value))}
          className="w-full h-3 bg-purple-800 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      <div className="bg-purple-900/30 p-6 rounded-2xl border-2 border-purple-700">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl">⚖️</span>
          <span className="text-white font-bold">Peso: {formData.weight}kg</span>
        </div>
        <input
          type="range"
          min="40"
          max="150"
          value={formData.weight}
          onChange={(e) => handleInputChange('weight', Number(e.target.value))}
          className="w-full h-3 bg-purple-800 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      <div>
        <p className="text-white font-bold mb-3">Nível atual:</p>
        <div className="grid grid-cols-3 gap-3">
          {[
            { value: 'beginner', label: 'Iniciante', emoji: '🥚' },
            { value: 'intermediate', label: 'Intermediário', emoji: '🔥' },
            { value: 'advanced', label: 'Avançado', emoji: '⚡' }
          ].map((level) => (
            <button
              key={level.value}
              onClick={() => handleInputChange('level', level.value)}
              className={`p-4 rounded-2xl font-bold transition-all ${
                formData.level === level.value
                  ? 'bg-gradient-to-r from-yellow-600 to-orange-600 text-white scale-105'
                  : 'bg-purple-900/30 text-purple-300 border-2 border-purple-700'
              }`}
            >
              <div className="text-3xl mb-1">{level.emoji}</div>
              <div className="text-xs">{level.label}</div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-white font-bold mb-3">Objetivo principal:</p>
        <div className="grid grid-cols-2 gap-3">
          {[
            { value: 'hypertrophy', label: 'Hipertrofia', emoji: '💪' },
            { value: 'weight_loss', label: 'Emagrecimento', emoji: '🏃' },
            { value: 'endurance', label: 'Resistência', emoji: '🏋️' },
            { value: 'health', label: 'Saúde', emoji: '❤️' }
          ].map((goal) => (
            <button
              key={goal.value}
              onClick={() => handleInputChange('goal', goal.value)}
              className={`p-4 rounded-2xl font-bold transition-all ${
                formData.goal === goal.value
                  ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white scale-105'
                  : 'bg-purple-900/30 text-purple-300 border-2 border-purple-700'
              }`}
            >
              <div className="text-3xl mb-1">{goal.emoji}</div>
              <div className="text-sm">{goal.label}</div>
            </button>
          ))}
        </div>
      </div>
    </div>

    <button
      onClick={handleNext}
      disabled={!formData.level || !formData.goal}
      className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all ${
        formData.level && formData.goal
          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:scale-105'
          : 'bg-gray-700 text-gray-500 cursor-not-allowed'
      }`}
    >
      Próximo <ChevronRight />
    </button>
  </div>
);

const Step3 = ({ formData, handleInputChange, handleNext, toggleRestriction }) => (
  <div className="space-y-6 animate-fadeIn">
    <div className="text-center mb-8">
      <div className="text-6xl mb-4">🎯</div>
      <h2 className="text-2xl font-bold text-white mb-2">Escolha sua jornada</h2>
      <p className="text-purple-300">Como será sua rotina de treino?</p>
    </div>

    <div className="space-y-6">
      <div>
        <p className="text-white font-bold mb-3">Frequência semanal:</p>
        <div className="grid grid-cols-4 gap-2">
          {['2x', '3x', '5x', '7x'].map((freq) => (
            <button
              key={freq}
              onClick={() => handleInputChange('frequency', freq)}
              className={`py-4 rounded-2xl font-bold transition-all ${
                formData.frequency === freq
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white scale-105'
                  : 'bg-purple-900/30 text-purple-300 border-2 border-purple-700'
              }`}
            >
              {freq}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-white font-bold mb-3">Estilo de treino:</p>
        <div className="grid grid-cols-3 gap-3">
          {[
            { value: 'gym', label: 'Musculação', emoji: '🏋️' },
            { value: 'crossfit', label: 'CrossFit', emoji: '🔥' },
            { value: 'cardio', label: 'Cardio', emoji: '🏃' }
          ].map((style) => (
            <button
              key={style.value}
              onClick={() => handleInputChange('style', style.value)}
              className={`p-4 rounded-2xl font-bold transition-all ${
                formData.style === style.value
                  ? 'bg-gradient-to-r from-red-600 to-orange-600 text-white scale-105'
                  : 'bg-purple-900/30 text-purple-300 border-2 border-purple-700'
              }`}
            >
              <div className="text-3xl mb-1">{style.emoji}</div>
              <div className="text-xs">{style.label}</div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-white font-bold mb-3">Restrições:</p>
        <div className="space-y-2">
          {[
            { value: 'knee', label: 'Tenho lesão no joelho', emoji: '🦵' },
            { value: 'shoulder', label: 'Tenho problema no ombro', emoji: '💥' },
            { value: 'back', label: 'Tenho dor nas costas', emoji: '🔙' }
          ].map((restriction) => (
            <button
              key={restriction.value}
              onClick={() => toggleRestriction(restriction.value)}
              className={`w-full p-4 rounded-2xl font-bold flex items-center gap-3 transition-all ${
                formData.restrictions.includes(restriction.value)
                  ? 'bg-gradient-to-r from-yellow-600 to-amber-600 text-white'
                  : 'bg-purple-900/30 text-purple-300 border-2 border-purple-700'
              }`}
            >
              <span className="text-2xl">{restriction.emoji}</span>
              <span className="text-sm">{restriction.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>

    <button
      onClick={handleNext}
      disabled={!formData.frequency || !formData.style}
      className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all ${
        formData.frequency && formData.style
          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:scale-105'
          : 'bg-gray-700 text-gray-500 cursor-not-allowed'
      }`}
    >
      Finalizar <Award />
    </button>
  </div>
);

const SuccessScreen = ({ formData, onRestart }) => {
  const recommended = recommendExercises(formData, exercisesData);
  const weeklyPlan = buildWeeklyPlan(recommended, formData.frequency);

  const handleExportPDF = () => {
    exportWorkoutToPDF(weeklyPlan, formData.name);
    // ✅ Alerta de sucesso
    alert('✅ Seu treino foi baixado com sucesso!');
  };

  return (
    <div className="space-y-6 animate-fadeIn text-center">
      <div className="confetti">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="confetti-piece"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              backgroundColor: ['#ec4899', '#8b5cf6', '#f59e0b', '#10b981'][Math.floor(Math.random() * 4)]
            }}
          />
        ))}
      </div>

      <div className="text-8xl mb-4 animate-bounce">🎊</div>

      <h2 className="text-3xl font-bold text-white mb-4">
        Parabéns, {formData.name}!
      </h2>

      <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 rounded-2xl">
        <p className="text-white text-xl mb-2">Você subiu de nível!</p>
        <p className="text-yellow-300 text-2xl font-bold">⭐ Novato da Academia ⭐</p>
      </div>

      <div className="bg-purple-900/50 p-6 rounded-2xl border-2 border-purple-500">
        <div className="text-5xl mb-3">💪</div>
        <p className="text-purple-300 text-lg mb-2">Conquista Desbloqueada!</p>
        <p className="text-white font-bold text-xl">+100 XP de Força de Vontade</p>
      </div>

      {/* Treino recomendado */}
      <WorkoutPlan weeklyPlan={weeklyPlan} />

      {/* Botão de PDF com feedback */}
      <button
        onClick={handleExportPDF}
        className="w-full py-3 rounded-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 text-white"
      >
        📥 Baixar meu treino em PDF
      </button>

      {/* Botão para reiniciar */}
      <button
        onClick={onRestart}
        className="w-full py-3 rounded-xl font-bold bg-gradient-to-r from-gray-600 to-gray-700 text-white hover:scale-105 transition-all"
      >
        ↺ Criar novo personagem
      </button>

      <div className="pt-4 text-purple-400 text-sm">
        Seu personagem está pronto para a jornada! 🚀
      </div>
    </div>
  );
};
// --- Componente Principal ---

// --- Componente Principal ---

const GymRPGOnboarding = () => {
  const [step, setStep] = useState(0);
  const [xp, setXp] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    height: 170,
    weight: 70,
    level: '',
    goal: '',
    frequency: '',
    style: '',
    restrictions: []
  });

  const updateXP = (amount) => {
    setTimeout(() => setXp(prev => Math.min(prev + amount, 100)), 300);
  };

  const handleNext = () => {
    // Só adiciona XP se NÃO estiver na última etapa do onboarding
    if (step < 2) {
      updateXP(30);
    }
    setStep(step + 1);
  };

  const handleRestart = () => {
    setStep(0);
    setXp(0); // ✅ Reseta o XP
    setFormData({
      name: '',
      age: '',
      gender: '',
      height: 170,
      weight: 70,
      level: '',
      goal: '',
      frequency: '',
      style: '',
      restrictions: []
    });
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleRestriction = (restriction) => {
    setFormData((prev) => {
      const current = prev.restrictions;
      if (current.includes(restriction)) {
        return { ...prev, restrictions: current.filter(r => r !== restriction) };
      } else {
        return { ...prev, restrictions: [...current, restriction] };
      }
    });
  };

  const renderStep = () => {
    switch (step) {
      case 0: return <Step1 formData={formData} handleInputChange={handleInputChange} handleNext={handleNext} />;
      case 1: return <Step2 formData={formData} handleInputChange={handleInputChange} handleNext={handleNext} toggleRestriction={toggleRestriction} />;
      case 2: return <Step3 formData={formData} handleInputChange={handleInputChange} handleNext={handleNext} toggleRestriction={toggleRestriction} />;
      case 3: return <SuccessScreen formData={formData} onRestart={handleRestart} />; // ✅ Passa handleRestart
      default: return <Step1 formData={formData} handleInputChange={handleInputChange} handleNext={handleNext} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-pink-900 p-4 flex items-center justify-center">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 24px;
          height: 24px;
          background: linear-gradient(135deg, #ec4899, #8b5cf6);
          border-radius: 50%;
          cursor: pointer;
        }
        .confetti {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          overflow: hidden;
        }
        .confetti-piece {
          position: absolute;
          width: 10px;
          height: 10px;
          top: -10px;
          animation: confetti-fall 3s linear infinite;
        }
        @keyframes confetti-fall {
          to {
            transform: translateY(100vh) rotate(360deg);
          }
        }
      `}</style>

      <div className="w-full max-w-md">
        {/* Barra de XP só aparece nas etapas de onboarding (step 0, 1, 2) */}
        {step < 3 && (
          <div className="mb-6 bg-purple-950/50 p-4 rounded-2xl border-2 border-purple-700">
            <div className="flex items-center justify-between mb-2">
              <span className="text-purple-300 font-bold">Progresso XP</span>
              <span className="text-yellow-400 font-bold">{xp} / 100 XP</span>
            </div>
            <div className="w-full bg-purple-950 rounded-full h-4 overflow-hidden">
              <div
                className="bg-gradient-to-r from-yellow-400 to-orange-500 h-full transition-all duration-500 ease-out"
                style={{ width: `${xp}%` }}
              />
            </div>
          </div>
        )}

        <div className="bg-purple-950/50 backdrop-blur-sm p-6 rounded-3xl border-2 border-purple-700 shadow-2xl">
          {renderStep()}
        </div>

        {/* Indicador de passo */}
        {step < 3 && (
          <div className="flex justify-center gap-2 mt-6">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={`h-2 rounded-full transition-all ${
                  i === step ? 'w-8 bg-purple-400' : 'w-2 bg-purple-700'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default GymRPGOnboarding;