import type { RavltTrialInputs, RavltScores } from './types';

export const calculateScores = (inputs: RavltTrialInputs): RavltScores => {
  const sumA1toA5 = inputs.A1 + inputs.A2 + inputs.A3 + inputs.A4 + inputs.A5;

  const totalLearning = sumA1toA5;
  const learningRate = inputs.A5 - inputs.A1;
  const proactiveInterference = inputs.B1 - inputs.A1;
  const retroactiveInterference = inputs.A5 - inputs.A6;
  const forgettingRate = ((inputs.A5 - inputs.A7) / inputs.A5) * 100;
  const recognitionScore = inputs.recognition;

  return {
    totalLearning,
    learningRate,
    proactiveInterference,
    retroactiveInterference,
    forgettingRate: isNaN(forgettingRate) || !isFinite(forgettingRate) ? 0 : parseFloat(forgettingRate.toFixed(2)),
    recognitionScore,
  };
};

export const formulas: Record<keyof RavltScores, { name: string; formula: string }> = {
  totalLearning: {
    name: "Total Learning",
    formula: "A1 + A2 + A3 + A4 + A5"
  },
  learningRate: {
    name: "Learning Rate",
    formula: "A5 - A1"
  },
  proactiveInterference: {
    name: "Proactive Interference",
    formula: "B1 - A1"
  },
  retroactiveInterference: {
    name: "Retroactive Interference",
    formula: "A5 - A6"
  },
  forgettingRate: {
    name: "Forgetting Rate (%)",
    formula: "((A5 - A7) / A5) * 100"
  },
  recognitionScore: {
    name: "Recognition Score",
    formula: "Recognition Input"
  },
};
