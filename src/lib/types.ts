export interface InputField {
  key: string;
  label: string;
}

export type ScoreKey<T extends string> = T extends 'ravlt' 
  ? keyof RavltScores 
  : T extends 'rvdlt' 
  ? keyof RvdltScores
  : string;

export interface Formula {
  name: string;
  formula: string;
}

export interface Score {
  raw: number;
  tScore: number;
}

export interface Norm {
  mean: number;
  sd: number;
}

export interface GenderNorms {
  male: Norm;
  female: Norm;
  all: Norm; // Fallback for 'other' or unspecified
}

export interface AgeGroupNorms {
  [ageRange: string]: GenderNorms;
}

export interface ExamNorms {
  [scoreKey: string]: AgeGroupNorms;
}

export interface Exam {
  id: 'ravlt' | 'rvdlt';
  name: string;
  description: string;
  inputFields: InputField[];
  formulas: Record<string, Formula>;
  calculateScores: (inputs: Record<string, number>, age: number, gender: string) => Record<string, Score>;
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
  scores: Record<string, Score>;
  clientDetails?: ClientDetails;
}


// RAVLT Specific Types
export interface RavltTrialInputs {
  A1: number; A2: number; A3: number; A4: number; A5: number;
  B1: number; A6: number; A7: number; recognition: number;
}

export type RavltScores = {
  [key in keyof typeof import('./normative-data').normativeData.ravlt]: Score;
};


// RVDLT Specific Types
export interface RvdltTrialInputs {
    T1: number; T2: number; T3: number; T4: number; T5: number;
    ListB: number; SF_delay: number; LF_delay: number;
    SF_cued: number; LF_cued: number; RecogHits: number; FalsePos: number;
}

export type RvdltScores = {
  [key in keyof typeof import('./normative-data').normativeData.rvdlt]: Score;
};
