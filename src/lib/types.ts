export interface InputField {
  key: string;
  label: string;
}

export type ScoreKey<T extends string> = T extends 'ravlt' 
  ? keyof RavltScores 
  : T extends 'cvlt' 
  ? keyof CvltScores
  : string;

export interface Formula {
  name: string;
  formula: string;
}

export interface Exam {
  id: 'ravlt' | 'cvlt';
  name: string;
  description: string;
  inputFields: InputField[];
  formulas: Record<string, Formula>;
  calculateScores: (inputs: Record<string, number>) => Record<string, number>;
}

export interface ClientDetails {
  name: string;
  age: string;
  gender: string;
  notes: string[];
}

export interface CalculationHistoryItem {
  id: string;
  timestamp: string;
  examId: string;
  inputs: Record<string, number>;
  scores: Record<string, number>;
  clientDetails?: ClientDetails;
}


// RAVLT Specific Types
export interface RavltTrialInputs {
  A1: number; A2: number; A3: number; A4: number; A5: number;
  B1: number; A6: number; A7: number; recognition: number;
}

export interface RavltScores {
  totalLearning: number;
  learningRate: number;
  proactiveInterference: number;
  retroactiveInterference: number;
  forgettingRate: number;
  recognitionScore: number;
}


// CVLT Specific Types
export interface CvltTrialInputs {
    T1: number; T2: number; T3: number; T4: number; T5: number;
    ListB: number; SF_delay: number; LF_delay: number;
    SF_cued: number; LF_cued: number; RecogHits: number; FalsePos: number;
}

export interface CvltScores {
    TotalRecall_1_5: number;
    LearningSlope: number;
    ProactiveInterference: number;
    RetroactiveInterference: number;
    ShortDelayFreeRecall: number;
    LongDelayFreeRecall: number;
    RecognitionDiscriminability: number;
}
