export interface RavltTrialInputs {
  A1: number;
  A2: number;
  A3: number;
  A4: number;
  A5: number;
  B1: number;
  A6: number;
  A7: number;
  recognition: number;
}

export interface RavltScores {
  totalLearning: number;
  learningRate: number;
  proactiveInterference: number;
  retroactiveInterference: number;
  forgettingRate: number;
  recognitionScore: number;
}

export type ScoreKey = keyof RavltScores;

export interface CalculationHistoryItem {
  id: string;
  timestamp: string;
  inputs: RavltTrialInputs;
  scores: RavltScores;
}
