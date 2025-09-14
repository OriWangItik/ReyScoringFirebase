// This file serves as a mock database for normative data.
// In a real-world application, this data would likely come from a dedicated database or API.
// Data is structured by exam, then by score key, then by age range.
// Each age range provides a mean and a standard deviation (sd).

interface Norm {
  mean: number;
  sd: number;
}

interface AgeGroupNorms {
  [ageRange: string]: Norm; // e.g., "18-39"
}

interface ExamNorms {
  [scoreKey: string]: AgeGroupNorms;
}

interface NormativeData {
  ravlt: ExamNorms;
  cvlt: ExamNorms;
}

export const normativeData: NormativeData = {
  ravlt: {
    totalLearning: {
      "3-17": { mean: 35, sd: 5 },
      "18-39": { mean: 55, sd: 7 },
      "40-59": { mean: 50, sd: 8 },
      "60-150": { mean: 45, sd: 9 },
    },
    learningRate: {
      "3-17": { mean: 5, sd: 2 },
      "18-39": { mean: 8, sd: 2 },
      "40-59": { mean: 7, sd: 2.5 },
      "60-150": { mean: 6, sd: 3 },
    },
    proactiveInterference: {
      "3-17": { mean: 1, sd: 1 },
      "18-39": { mean: -1, sd: 2 },
      "40-59": { mean: 0, sd: 2 },
      "60-150": { mean: 1, sd: 2.5 },
    },
    retroactiveInterference: {
      "3-17": { mean: 2, sd: 1.5 },
      "18-39": { mean: 1, sd: 2 },
      "40-59": { mean: 2, sd: 2 },
      "60-150": { mean: 3, sd: 2.5 },
    },
    forgettingRate: {
      "3-17": { mean: 20, sd: 10 },
      "18-39": { mean: 10, sd: 10 },
      "40-59": { mean: 15, sd: 12 },
      "60-150": { mean: 25, sd: 15 },
    },
    recognitionScore: {
      "3-17": { mean: 12, sd: 2 },
      "18-39": { mean: 14, sd: 1.5 },
      "40-59": { mean: 13, sd: 2 },
      "60-150": { mean: 12, sd: 2.5 },
    },
  },
  cvlt: {
    TotalRecall_1_5: {
      "3-17": { mean: 40, sd: 6 },
      "18-39": { mean: 60, sd: 8 },
      "40-59": { mean: 55, sd: 9 },
      "60-150": { mean: 50, sd: 10 },
    },
    LearningSlope: {
      "3-17": { mean: 6, sd: 2 },
      "18-39": { mean: 9, sd: 2 },
      "40-59": { mean: 8, sd: 2.5 },
      "60-150": { mean: 7, sd: 3 },
    },
    ProactiveInterference: {
      "3-17": { mean: 0.8, sd: 0.2 },
      "18-39": { mean: 0.6, sd: 0.3 },
      "40-59": { mean: 0.7, sd: 0.3 },
      "60-150": { mean: 0.9, sd: 0.4 },
    },
    RetroactiveInterference: {
      "3-17": { mean: 3, sd: 2 },
      "18-39": { mean: 2, sd: 2 },
      "40-59": { mean: 3, sd: 2.5 },
      "60-150": { mean: 4, sd: 3 },
    },
    LongDelayFreeRecall: {
      "3-17": { mean: 8, sd: 2 },
      "18-39": { mean: 12, sd: 3 },
      "40-59": { mean: 10, sd: 3 },
      "60-150": { mean: 8, sd: 4 },
    },
    RecognitionDiscriminability: {
      "3-17": { mean: 13, sd: 2 },
      "18-39": { mean: 15, sd: 1 },
      "40-59": { mean: 14, sd: 1.5 },
      "60-150": { mean: 13, sd: 2 },
    },
  },
};
