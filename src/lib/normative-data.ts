// This file serves as a mock database for normative data.
// In a real-world application, this data would likely come from a dedicated database or API.
// Data is structured by exam, then by score key, then by age range, then by gender.
// Each gender group provides a mean and a standard deviation (sd).

import type { ExamNorms, GenderNorms, Norm } from './types';

interface NormativeData {
  ravlt: ExamNorms;
  cvlt: ExamNorms;
}

const createGenderNorms = (female: Norm, male: Norm, all?: Norm): GenderNorms => ({
  female,
  male,
  all: all || { mean: (female.mean + male.mean) / 2, sd: (female.sd + male.sd) / 2 },
});


export const normativeData: NormativeData = {
  ravlt: {
    A1: {
      "3-17": createGenderNorms({ mean: 5.2, sd: 1.5 }, { mean: 4.8, sd: 1.6 }),
      "18-39": createGenderNorms({ mean: 7.2, sd: 2 }, { mean: 6.8, sd: 2.1 }),
      "40-59": createGenderNorms({ mean: 6.3, sd: 2 }, { mean: 5.7, sd: 2.1 }),
      "60-150": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
    },
    A2: {
      "3-17": createGenderNorms({ mean: 7.5, sd: 2 }, { mean: 6.5, sd: 2.1 }),
      "18-39": createGenderNorms({ mean: 9.3, sd: 2 }, { mean: 8.7, sd: 2.2 }),
      "40-59": createGenderNorms({ mean: 8.4, sd: 2.5 }, { mean: 7.6, sd: 2.6 }),
      "60-150": createGenderNorms({ mean: 7.2, sd: 2.5 }, { mean: 6.8, sd: 2.7 }),
    },
     A3: {
      "3-17": createGenderNorms({ mean: 8.5, sd: 2 }, { mean: 7.5, sd: 2.2 }),
      "18-39": createGenderNorms({ mean: 11.2, sd: 2 }, { mean: 10.8, sd: 2.1 }),
      "40-59": createGenderNorms({ mean: 10.3, sd: 2.5 }, { mean: 9.7, sd: 2.6 }),
      "60-150": createGenderNorms({ mean: 9.1, sd: 3 }, { mean: 8.9, sd: 3.1 }),
    },
    A4: {
      "3-17": createGenderNorms({ mean: 9.5, sd: 2.5 }, { mean: 8.5, sd: 2.6 }),
      "18-39": createGenderNorms({ mean: 12.3, sd: 2 }, { mean: 11.7, sd: 2.2 }),
      "40-59": createGenderNorms({ mean: 11.4, sd: 2.5 }, { mean: 10.6, sd: 2.7 }),
      "60-150": createGenderNorms({ mean: 10.2, sd: 3 }, { mean: 9.8, sd: 3.2 }),
    },
    A5: {
      "3-17": createGenderNorms({ mean: 10.5, sd: 2.5 }, { mean: 9.5, sd: 2.7 }),
      "18-39": createGenderNorms({ mean: 13.3, sd: 2 }, { mean: 12.7, sd: 2.1 }),
      "40-59": createGenderNorms({ mean: 12.4, sd: 2.5 }, { mean: 11.6, sd: 2.6 }),
      "60-150": createGenderNorms({ mean: 11.2, sd: 3 }, { mean: 10.8, sd: 3.1 }),
    },
    B1: {
        "3-17": createGenderNorms({ mean: 4.2, sd: 1.5 }, { mean: 3.8, sd: 1.6 }),
        "18-39": createGenderNorms({ mean: 5.3, sd: 2 }, { mean: 4.7, sd: 2.1 }),
        "40-59": createGenderNorms({ mean: 4.1, sd: 2 }, { mean: 3.9, sd: 2.2 }),
        "60-150": createGenderNorms({ mean: 3.2, sd: 2 }, { mean: 2.8, sd: 2.1 }),
    },
    A6: { // Short-Delay Recall
        "3-17": createGenderNorms({ mean: 8.5, sd: 2.5 }, { mean: 7.5, sd: 2.6 }),
        "18-39": createGenderNorms({ mean: 12.4, sd: 3 }, { mean: 11.6, sd: 3.1 }),
        "40-59": createGenderNorms({ mean: 10.5, sd: 3 }, { mean: 9.5, sd: 3.2 }),
        "60-150": createGenderNorms({ mean: 9.3, sd: 3.5 }, { mean: 8.7, sd: 3.6 }),
    },
    A7: { // Long-Delay Recall
        "3-17": createGenderNorms({ mean: 7.5, sd: 3 }, { mean: 6.5, sd: 3.1 }),
        "18-39": createGenderNorms({ mean: 11.4, sd: 3 }, { mean: 10.6, sd: 3.2 }),
        "40-59": createGenderNorms({ mean: 9.5, sd: 3.5 }, { mean: 8.5, sd: 3.6 }),
        "60-150": createGenderNorms({ mean: 8.3, sd: 4 }, { mean: 7.7, sd: 4.1 }),
    },
    recognition: { // Recognition Score
        "3-17": createGenderNorms({ mean: 12.5, sd: 2 }, { mean: 11.5, sd: 2.1 }),
        "18-39": createGenderNorms({ mean: 14.2, sd: 1.5 }, { mean: 13.8, sd: 1.6 }),
        "40-59": createGenderNorms({ mean: 13.3, sd: 2 }, { mean: 12.7, sd: 2.1 }),
        "60-150": createGenderNorms({ mean: 12.2, sd: 2.5 }, { mean: 11.8, sd: 2.6 }),
    },
    totalLearning: {
      "3-17": createGenderNorms({ mean: 36, sd: 5 }, { mean: 34, sd: 5.5 }),
      "18-39": createGenderNorms({ mean: 56, sd: 7 }, { mean: 54, sd: 7.5 }),
      "40-59": createGenderNorms({ mean: 51, sd: 8 }, { mean: 49, sd: 8.5 }),
      "60-150": createGenderNorms({ mean: 46, sd: 9 }, { mean: 44, sd: 9.5 }),
    },
    learningRate: {
      "3-17": createGenderNorms({ mean: 5.3, sd: 2 }, { mean: 4.7, sd: 2.1 }),
      "18-39": createGenderNorms({ mean: 8.2, sd: 2 }, { mean: 7.8, sd: 2.2 }),
      "40-59": createGenderNorms({ mean: 7.3, sd: 2.5 }, { mean: 6.7, sd: 2.6 }),
      "60-150": createGenderNorms({ mean: 6.1, sd: 3 }, { mean: 5.9, sd: 3.1 }),
    },
    proactiveInterference: {
      "3-17": createGenderNorms({ mean: 1.2, sd: 1 }, { mean: 0.8, sd: 1.1 }),
      "18-39": createGenderNorms({ mean: -0.8, sd: 2 }, { mean: -1.2, sd: 2.1 }),
      "40-59": createGenderNorms({ mean: 0.2, sd: 2 }, { mean: -0.2, sd: 2.1 }),
      "60-150": createGenderNorms({ mean: 1.1, sd: 2.5 }, { mean: 0.9, sd: 2.6 }),
    },
    retroactiveInterference: {
      "3-17": createGenderNorms({ mean: 2.2, sd: 1.5 }, { mean: 1.8, sd: 1.6 }),
      "18-39": createGenderNorms({ mean: 1.2, sd: 2 }, { mean: 0.8, sd: 2.1 }),
      "40-59": createGenderNorms({ mean: 2.3, sd: 2 }, { mean: 1.7, sd: 2.2 }),
      "60-150": createGenderNorms({ mean: 3.1, sd: 2.5 }, { mean: 2.9, sd: 2.6 }),
    },
    forgettingRate: {
      "3-17": createGenderNorms({ mean: 18, sd: 10 }, { mean: 22, sd: 11 }),
      "18-39": createGenderNorms({ mean: 8, sd: 10 }, { mean: 12, sd: 11 }),
      "40-59": createGenderNorms({ mean: 13, sd: 12 }, { mean: 17, sd: 13 }),
      "60-150": createGenderNorms({ mean: 23, sd: 15 }, { mean: 27, sd: 16 }),
    },
    recognitionScore: {
      "3-17": createGenderNorms({ mean: 12.5, sd: 2 }, { mean: 11.5, sd: 2.1 }),
      "18-39": createGenderNorms({ mean: 14.2, sd: 1.5 }, { mean: 13.8, sd: 1.6 }),
      "40-59": createGenderNorms({ mean: 13.3, sd: 2 }, { mean: 12.7, sd: 2.1 }),
      "60-150": createGenderNorms({ mean: 12.2, sd: 2.5 }, { mean: 11.8, sd: 2.6 }),
    },
  },
  cvlt: {
     T1: { "3-17": createGenderNorms({ mean: 6.2, sd: 2 }, { mean: 5.8, sd: 2.1 }), "18-39": createGenderNorms({ mean: 8.3, sd: 2 }, { mean: 7.7, sd: 2.1 }), "40-59": createGenderNorms({ mean: 7.2, sd: 2 }, { mean: 6.8, sd: 2.2 }), "60-150": createGenderNorms({ mean: 6.1, sd: 2.5 }, { mean: 5.9, sd: 2.6 }) },
    T2: { "3-17": createGenderNorms({ mean: 8.5, sd: 2 }, { mean: 7.5, sd: 2.1 }), "18-39": createGenderNorms({ mean: 11.2, sd: 2.5 }, { mean: 10.8, sd: 2.6 }), "40-59": createGenderNorms({ mean: 10.3, sd: 2.5 }, { mean: 9.7, sd: 2.7 }), "60-150": createGenderNorms({ mean: 9.1, sd: 3 }, { mean: 8.9, sd: 3.1 }) },
    T3: { "3-17": createGenderNorms({ mean: 9.6, sd: 2.5 }, { mean: 8.4, sd: 2.6 }), "18-39": createGenderNorms({ mean: 13.2, sd: 2 }, { mean: 12.8, sd: 2.1 }), "40-59": createGenderNorms({ mean: 12.3, sd: 2.5 }, { mean: 11.7, sd: 2.6 }), "60-150": createGenderNorms({ mean: 11.1, sd: 3 }, { mean: 10.9, sd: 3.2 }) },
    T4: { "3-17": createGenderNorms({ mean: 10.5, sd: 2.5 }, { mean: 9.5, sd: 2.7 }), "18-39": createGenderNorms({ mean: 14.2, sd: 2 }, { mean: 13.8, sd: 2.1 }), "40-59": createGenderNorms({ mean: 13.3, sd: 2.5 }, { mean: 12.7, sd: 2.6 }), "60-150": createGenderNorms({ mean: 12.1, sd: 3 }, { mean: 11.9, sd: 3.1 }) },
    T5: { "3-17": createGenderNorms({ mean: 11.5, sd: 3 }, { mean: 10.5, sd: 3.1 }), "18-39": createGenderNorms({ mean: 15.2, sd: 1.5 }, { mean: 14.8, sd: 1.6 }), "40-59": createGenderNorms({ mean: 14.3, sd: 2 }, { mean: 13.7, sd: 2.1 }), "60-150": createGenderNorms({ mean: 13.1, sd: 3 }, { mean: 12.9, sd: 3.2 }) },
    ListB: { "3-17": createGenderNorms({ mean: 5.3, sd: 2 }, { mean: 4.7, sd: 2.1 }), "18-39": createGenderNorms({ mean: 6.2, sd: 2 }, { mean: 5.8, sd: 2.1 }), "40-59": createGenderNorms({ mean: 5.3, sd: 2 }, { mean: 4.7, sd: 2.2 }), "60-150": createGenderNorms({ mean: 4.1, sd: 2 }, { mean: 3.9, sd: 2.1 }) },
    SF_delay: { "3-17": createGenderNorms({ mean: 9.4, sd: 3 }, { mean: 8.6, sd: 3.1 }), "18-39": createGenderNorms({ mean: 13.3, sd: 2.5 }, { mean: 12.7, sd: 2.6 }), "40-59": createGenderNorms({ mean: 12.2, sd: 3 }, { mean: 11.8, sd: 3.1 }), "60-150": createGenderNorms({ mean: 10.1, sd: 3.5 }, { mean: 9.9, sd: 3.6 }) },
    LF_delay: { "3-17": createGenderNorms({ mean: 8.5, sd: 3 }, { mean: 7.5, sd: 3.1 }), "18-39": createGenderNorms({ mean: 12.3, sd: 3 }, { mean: 11.7, sd: 3.2 }), "40-59": createGenderNorms({ mean: 10.2, sd: 3 }, { mean: 9.8, sd: 3.1 }), "60-150": createGenderNorms({ mean: 8.1, sd: 4 }, { mean: 7.9, sd: 4.1 }) },
    SF_cued: { "3-17": createGenderNorms({ mean: 10.4, sd: 2.5 }, { mean: 9.6, sd: 2.6 }), "18-39": createGenderNorms({ mean: 14.3, sd: 2 }, { mean: 13.7, sd: 2.1 }), "40-59": createGenderNorms({ mean: 13.2, sd: 2.5 }, { mean: 12.8, sd: 2.6 }), "60-150": createGenderNorms({ mean: 11.1, sd: 3 }, { mean: 10.9, sd: 3.1 }) },
    LF_cued: { "3-17": createGenderNorms({ mean: 10.5, sd: 3 }, { mean: 9.5, sd: 3.1 }), "18-39": createGenderNorms({ mean: 14.2, sd: 2 }, { mean: 13.8, sd: 2.2 }), "40-59": createGenderNorms({ mean: 12.3, sd: 3 }, { mean: 11.7, sd: 3.1 }), "60-150": createGenderNorms({ mean: 10.1, sd: 3.5 }, { mean: 9.9, sd: 3.6 }) },
    RecogHits: { "3-17": createGenderNorms({ mean: 14.3, sd: 2 }, { mean: 13.7, sd: 2.1 }), "18-39": createGenderNorms({ mean: 15.6, sd: 1 }, { mean: 15.4, sd: 1.1 }), "40-59": createGenderNorms({ mean: 15.2, sd: 1.5 }, { mean: 14.8, sd: 1.6 }), "60-150": createGenderNorms({ mean: 14.1, sd: 2 }, { mean: 13.9, sd: 2.2 }) },
    FalsePos: { "3-17": createGenderNorms({ mean: 1.3, sd: 1 }, { mean: 1.7, sd: 1.1 }), "18-39": createGenderNorms({ mean: 0.4, sd: 1 }, { mean: 0.6, sd: 1.1 }), "40-59": createGenderNorms({ mean: 0.8, sd: 1 }, { mean: 1.2, sd: 1.2 }), "60-150": createGenderNorms({ mean: 1.3, sd: 1.5 }, { mean: 1.7, sd: 1.6 }) },
    TotalRecall_1_5: {
      "3-17": createGenderNorms({ mean: 42, sd: 6 }, { mean: 38, sd: 6.5 }),
      "18-39": createGenderNorms({ mean: 62, sd: 8 }, { mean: 58, sd: 8.5 }),
      "40-59": createGenderNorms({ mean: 57, sd: 9 }, { mean: 53, sd: 9.5 }),
      "60-150": createGenderNorms({ mean: 52, sd: 10 }, { mean: 48, sd: 10.5 }),
    },
    LearningSlope: {
      "3-17": createGenderNorms({ mean: 6.3, sd: 2 }, { mean: 5.7, sd: 2.1 }),
      "18-39": createGenderNorms({ mean: 9.2, sd: 2 }, { mean: 8.8, sd: 2.2 }),
      "40-59": createGenderNorms({ mean: 8.3, sd: 2.5 }, { mean: 7.7, sd: 2.6 }),
      "60-150": createGenderNorms({ mean: 7.1, sd: 3 }, { mean: 6.9, sd: 3.1 }),
    },
    ProactiveInterference: {
      "3-17": createGenderNorms({ mean: 0.78, sd: 0.2 }, { mean: 0.82, sd: 0.22 }),
      "18-39": createGenderNorms({ mean: 0.58, sd: 0.3 }, { mean: 0.62, sd: 0.31 }),
      "40-59": createGenderNorms({ mean: 0.68, sd: 0.3 }, { mean: 0.72, sd: 0.32 }),
      "60-150": createGenderNorms({ mean: 0.88, sd: 0.4 }, { mean: 0.92, sd: 0.41 }),
    },
    RetroactiveInterference: {
      "3-17": createGenderNorms({ mean: 3.2, sd: 2 }, { mean: 2.8, sd: 2.1 }),
      "18-39": createGenderNorms({ mean: 2.2, sd: 2 }, { mean: 1.8, sd: 2.2 }),
      "40-59": createGenderNorms({ mean: 3.3, sd: 2.5 }, { mean: 2.7, sd: 2.6 }),
      "60-150": createGenderNorms({ mean: 4.1, sd: 3 }, { mean: 3.9, sd: 3.1 }),
    },
    LongDelayFreeRecall: {
      "3-17": createGenderNorms({ mean: 8.5, sd: 2 }, { mean: 7.5, sd: 2.1 }),
      "18-39": createGenderNorms({ mean: 12.3, sd: 3 }, { mean: 11.7, sd: 3.1 }),
      "40-59": createGenderNorms({ mean: 10.2, sd: 3 }, { mean: 9.8, sd: 3.2 }),
      "60-150": createGenderNorms({ mean: 8.1, sd: 4 }, { mean: 7.9, sd: 4.1 }),
    },
    RecognitionDiscriminability: {
      "3-17": createGenderNorms({ mean: 13.2, sd: 2 }, { mean: 12.8, sd: 2.1 }),
      "18-39": createGenderNorms({ mean: 15.2, sd: 1 }, { mean: 14.8, sd: 1.1 }),
      "40-59": createGenderNorms({ mean: 14.3, sd: 1.5 }, { mean: 13.7, sd: 1.6 }),
      "60-150": createGenderNorms({ mean: 13.2, sd: 2 }, { mean: 12.8, sd: 2.2 }),
    },
  },
};