// This file serves as a mock database for normative data.
// In a real-world application, this data would likely come from a dedicated database or API.
// Data is structured by exam, then by score key, then by age range, then by gender.
// Each gender group provides a mean and a standard deviation (sd).

import type { ExamNorms, GenderNorms, Norm } from './types';

interface NormativeData {
  ravlt: ExamNorms;
  rcvlt: ExamNorms;
}

const createGenderNorms = (female: Norm, male: Norm, all?: Norm): GenderNorms => ({
  female,
  male,
  all: all || { mean: (female.mean + male.mean) / 2, sd: (female.sd + male.sd) / 2 },
});


export const normativeData: NormativeData = {
  ravlt: {
    A1: {
      "8-9": createGenderNorms({ mean: 5.87, sd: 1.54 }, { mean: 6.04, sd: 1.94 }),
      "9-10": createGenderNorms({ mean: 7.2, sd: 2 }, { mean: 6.8, sd: 2.1 }),
      "10-11": createGenderNorms({ mean: 6.3, sd: 2 }, { mean: 5.7, sd: 2.1 }),
      "11-12": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
      "12-13": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
    },
    A2: {
      "8-9": createGenderNorms({ mean: 8, sd: 1.98 }, { mean: 7.92, sd: 1.95 }),
      "9-10": createGenderNorms({ mean: 7.2, sd: 2 }, { mean: 6.8, sd: 2.1 }),
      "10-11": createGenderNorms({ mean: 6.3, sd: 2 }, { mean: 5.7, sd: 2.1 }),
      "11-12": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
      "12-13": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
    },
     A3: {
      "8-9": createGenderNorms({ mean: 9.83, sd: 2.31 }, { mean: 9.4, sd: 2.32 }),
      "9-10": createGenderNorms({ mean: 7.2, sd: 2 }, { mean: 6.8, sd: 2.1 }),
      "10-11": createGenderNorms({ mean: 6.3, sd: 2 }, { mean: 5.7, sd: 2.1 }),
      "11-12": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
      "12-13": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
    },
    A4: {
      "8-9": createGenderNorms({ mean: 10.51, sd: 2.4 }, { mean: 10, sd: 2.16 }),
      "9-10": createGenderNorms({ mean: 7.2, sd: 2 }, { mean: 6.8, sd: 2.1 }),
      "10-11": createGenderNorms({ mean: 6.3, sd: 2 }, { mean: 5.7, sd: 2.1 }),
      "11-12": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
      "12-13": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
    },
    A5: {
      "8-9": createGenderNorms({ mean: 11.71, sd: 1.84 }, { mean: 10.16, sd: 1.77 }),
      "9-10": createGenderNorms({ mean: 7.2, sd: 2 }, { mean: 6.8, sd: 2.1 }),
      "10-11": createGenderNorms({ mean: 6.3, sd: 2 }, { mean: 5.7, sd: 2.1 }),
      "11-12": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
      "12-13": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
    },
    B1: {
      "8-9": createGenderNorms({ mean: 4.77, sd: 1.84 }, { mean: 5.2, sd: 1.63 }),
      "9-10": createGenderNorms({ mean: 7.2, sd: 2 }, { mean: 6.8, sd: 2.1 }),
      "10-11": createGenderNorms({ mean: 6.3, sd: 2 }, { mean: 5.7, sd: 2.1 }),
      "11-12": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
      "12-13": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
    },
    A6: { // Short-Delay Recall
      "8-9": createGenderNorms({ mean: 9.51, sd: 2.93 }, { mean: 8.84, sd: 2.28 }),
      "9-10": createGenderNorms({ mean: 7.2, sd: 2 }, { mean: 6.8, sd: 2.1 }),
      "10-11": createGenderNorms({ mean: 6.3, sd: 2 }, { mean: 5.7, sd: 2.1 }),
      "11-12": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
      "12-13": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
    },
    A7: { // Long-Delay Recall
      "8-9": createGenderNorms({ mean: 10.06, sd: 2.59 }, { mean: 9, sd: 2.41 }),
      "9-10": createGenderNorms({ mean: 7.2, sd: 2 }, { mean: 6.8, sd: 2.1 }),
      "10-11": createGenderNorms({ mean: 6.3, sd: 2 }, { mean: 5.7, sd: 2.1 }),
      "11-12": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
      "12-13": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
    },
    recognition: { // Recognition Score
      "8-9": createGenderNorms({ mean: 14.03, sd: 1.35 }, { mean: 13.96, sd: 1.01 }),
      "9-10": createGenderNorms({ mean: 7.2, sd: 2 }, { mean: 6.8, sd: 2.1 }),
      "10-11": createGenderNorms({ mean: 6.3, sd: 2 }, { mean: 5.7, sd: 2.1 }),
      "11-12": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
      "12-13": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
    },
    serial_memory: { //Serial Memory (Absolute Deviation)
      "8-9": createGenderNorms({ mean: 31.03, sd: 16.47 }, { mean: 35.72, sd: 15.64 }),
      "9-10": createGenderNorms({ mean: 7.2, sd: 2 }, { mean: 6.8, sd: 2.1 }),
      "10-11": createGenderNorms({ mean: 6.3, sd: 2 }, { mean: 5.7, sd: 2.1 }),
      "11-12": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
      "12-13": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
    },
    totalLearning: {
      "8-9": createGenderNorms({ mean: 1.09, sd: 1.88 }, { mean: 1.09, sd: 1.88 }),
      "9-10": createGenderNorms({ mean: 7.2, sd: 2 }, { mean: 6.8, sd: 2.1 }),
      "10-11": createGenderNorms({ mean: 6.3, sd: 2 }, { mean: 5.7, sd: 2.1 }),
      "11-12": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
      "12-13": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
    },
    learningRate: {
      "8-9": createGenderNorms({ mean: 1.32, sd: 1.54 }, { mean: 2.19, sd: 2.42 }),
      "9-10": createGenderNorms({ mean: 7.2, sd: 2 }, { mean: 6.8, sd: 2.1 }),
      "10-11": createGenderNorms({ mean: 6.3, sd: 2 }, { mean: 5.7, sd: 2.1 }),
      "11-12": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
      "12-13": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
    },
    proactiveInterference: {
      "8-9": createGenderNorms({ mean: 1.16, sd: 1.57 }, { mean: 1.64, sd: 2.1 }),
      "9-10": createGenderNorms({ mean: 7.2, sd: 2 }, { mean: 6.8, sd: 2.1 }),
      "10-11": createGenderNorms({ mean: 6.3, sd: 2 }, { mean: 5.7, sd: 2.1 }),
      "11-12": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
      "12-13": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
    },
    retroactiveInterference: {
      "8-9": createGenderNorms({ mean: 4.96, sd: 1.85 }, { mean: 3.96, sd: 2.71 }),
      "9-10": createGenderNorms({ mean: 7.2, sd: 2 }, { mean: 6.8, sd: 2.1 }),
      "10-11": createGenderNorms({ mean: 6.3, sd: 2 }, { mean: 5.7, sd: 2.1 }),
      "11-12": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
      "12-13": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
    },
    forgettingRate: {
      "8-9": createGenderNorms({ mean: 5.2, sd: 1.5 }, { mean: 4.8, sd: 1.6 }),
      "9-10": createGenderNorms({ mean: 7.2, sd: 2 }, { mean: 6.8, sd: 2.1 }),
      "10-11": createGenderNorms({ mean: 6.3, sd: 2 }, { mean: 5.7, sd: 2.1 }),
      "11-12": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
      "12-13": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
    },
    recognitionScore: {
      "8-9": createGenderNorms({ mean: 5.2, sd: 1.5 }, { mean: 4.8, sd: 1.6 }),
      "9-10": createGenderNorms({ mean: 7.2, sd: 2 }, { mean: 6.8, sd: 2.1 }),
      "10-11": createGenderNorms({ mean: 6.3, sd: 2 }, { mean: 5.7, sd: 2.1 }),
      "11-12": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
      "12-13": createGenderNorms({ mean: 5.1, sd: 2 }, { mean: 4.9, sd: 2.2 }),
    },
  },
  rcvlt: {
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
