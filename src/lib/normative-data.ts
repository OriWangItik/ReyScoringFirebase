// This file serves as a mock database for normative data.
// In a real-world application, this data would likely come from a dedicated database or API.
// Data is structured by exam, then by score key, then by age range, then by gender.
// Each gender group provides a mean and a standard deviation (sd).

import type { ExamNorms, GenderNorms, Norm } from './types';

interface NormativeData {
  ravlt: ExamNorms;
  rvdlt: ExamNorms;
}

const createGenderNorms = (female: Norm, male: Norm, all?: Norm): GenderNorms => ({
  female,
  male,
  all: all || { mean: (female.mean + male.mean) / 2, sd: (female.sd + male.sd) / 2 },
});

const createAllGenderNorms = (all: Norm): GenderNorms => ({
  all,
  female: all,
  male: all,
});


export const normativeData: NormativeData = {
  ravlt: {
    A1: {
      "8-9": createGenderNorms({ mean: 5.87, sd: 1.54 }, { mean: 6.04, sd: 1.94 }),
      "9-10": createGenderNorms({ mean: 5.78, sd: 1.66 }, { mean: 5.65, sd: 1.52 }),
      "10-11": createGenderNorms({ mean: 6.97, sd: 1.58 }, { mean: 6.19, sd: 1.12 }),
      "11-12": createGenderNorms({ mean: 7.44, sd: 1.60 }, { mean: 7.32, sd: 1.67 }),
      "12-13": createGenderNorms({ mean: 7.00, sd: 1.52 }, { mean: 6.88, sd: 1.93 }),
    },
    A2: {
      "8-9": createGenderNorms({ mean: 8.00, sd: 1.98 }, { mean: 7.92, sd: 1.95 }),
      "9-10": createGenderNorms({ mean: 8.75, sd: 1.87 }, { mean: 8.34, sd: 1.49 }),
      "10-11": createGenderNorms({ mean: 9.62, sd: 2.19 }, { mean: 8.90, sd: 1.78 }),
      "11-12": createGenderNorms({ mean: 10.56, sd: 2.08 }, { mean: 10.60, sd: 1.80 }),
      "12-13": createGenderNorms({ mean: 10.35, sd: 1.66 }, { mean: 9.42, sd: 2.16 }),
    },
     A3: {
      "8-9": createGenderNorms({ mean: 9.83, sd: 2.31 }, { mean: 9.40, sd: 2.32 }),
      "9-10": createGenderNorms({ mean: 10.42, sd: 2.53 }, { mean: 10.00, sd: 2.22 }),
      "10-11": createGenderNorms({ mean: 11.68, sd: 1.96 }, { mean: 10.47, sd: 1.83 }),
      "11-12": createGenderNorms({ mean: 12.16, sd: 1.62 }, { mean: 11.96, sd: 1.56 }),
      "12-13": createGenderNorms({ mean: 12.03, sd: 1.51 }, { mean: 11.60, sd: 1.66 }),
    },
    A4: {
      "8-9": createGenderNorms({ mean: 10.51, sd: 2.40 }, { mean: 10.00, sd: 2.16 }),
      "9-10": createGenderNorms({ mean: 11.53, sd: 1.68 }, { mean: 10.50, sd: 2.51 }),
      "10-11": createGenderNorms({ mean: 12.22, sd: 1.86 }, { mean: 11.28, sd: 1.76 }),
      "11-12": createGenderNorms({ mean: 12.84, sd: 1.93 }, { mean: 12.44, sd: 1.53 }),
      "12-13": createGenderNorms({ mean: 12.09, sd: 1.46 }, { mean: 12.20, sd: 1.54 }),
    },
    A5: {
      "8-9": createGenderNorms({ mean: 11.71, sd: 1.84 }, { mean: 10.16, sd: 1.77 }),
      "9-10": createGenderNorms({ mean: 12.03, sd: 1.75 }, { mean: 11.38, sd: 1.98 }),
      "10-11": createGenderNorms({ mean: 12.57, sd: 1.77 }, { mean: 11.66, sd: 1.65 }),
      "11-12": createGenderNorms({ mean: 13.24, sd: 1.58 }, { mean: 12.52, sd: 1.85 }),
      "12-13": createGenderNorms({ mean: 12.71, sd: 1.37 }, { mean: 12.82, sd: 1.48 }),
    },
    B1: { // Trial6 from user data
      "8-9": createGenderNorms({ mean: 4.77, sd: 1.84 }, { mean: 5.20, sd: 1.63 }),
      "9-10": createGenderNorms({ mean: 5.67, sd: 1.30 }, { mean: 5.53, sd: 1.58 }),
      "10-11": createGenderNorms({ mean: 6.74, sd: 2.29 }, { mean: 5.71, sd: 1.84 }),
      "11-12": createGenderNorms({ mean: 6.44, sd: 1.55 }, { mean: 6.88, sd: 1.23 }),
      "12-13": createGenderNorms({ mean: 6.38, sd: 1.54 }, { mean: 6.34, sd: 1.98 }),
    },
    A6: { // Short-Delay Recall (Trial7 from user data)
      "8-9": createGenderNorms({ mean: 9.51, sd: 2.93 }, { mean: 8.84, sd: 2.28 }),
      "9-10": createGenderNorms({ mean: 10.92, sd: 2.22 }, { mean: 9.46, sd: 2.70 }),
      "10-11": createGenderNorms({ mean: 11.08, sd: 1.83 }, { mean: 10.33, sd: 1.85 }),
      "11-12": createGenderNorms({ mean: 11.76, sd: 2.02 }, { mean: 11.76, sd: 1.94 }),
      "12-13": createGenderNorms({ mean: 11.00, sd: 1.59 }, { mean: 11.37, sd: 2.08 }),
    },
    A7: { // Long-Delay Recall (Trial8 from user data)
      "8-9": createGenderNorms({ mean: 10.06, sd: 2.59 }, { mean: 9.00, sd: 2.41 }),
      "9-10": createGenderNorms({ mean: 10.82, sd: 2.35 }, { mean: 9.76, sd: 2.00 }),
      "10-11": createGenderNorms({ mean: 11.31, sd: 2.11 }, { mean: 10.61, sd: 2.03 }),
      "11-12": createGenderNorms({ mean: 11.88, sd: 2.00 }, { mean: 11.80, sd: 1.87 }),
      "12-13": createGenderNorms({ mean: 11.22, sd: 1.90 }, { mean: 11.97, sd: 1.93 }),
    },
    recognition: { // Recognition Score (Trial9 from user data)
      "8-9": createGenderNorms({ mean: 14.03, sd: 1.35 }, { mean: 13.96, sd: 1.01 }),
      "9-10": createGenderNorms({ mean: 14.35, sd: 1.09 }, { mean: 13.53, sd: 1.65 }),
      "10-11": createGenderNorms({ mean: 14.28, sd: 1.10 }, { mean: 14.14, sd: 0.91 }),
      "11-12": createGenderNorms({ mean: 14.60, sd: 0.64 }, { mean: 14.08, sd: 0.90 }),
      "12-13": createGenderNorms({ mean: 14.41, sd: 0.99 }, { mean: 14.48, sd: 0.74 }),
    },
    serial_memory: { //Serial Memory (Trial10 from user data)
      "8-9": createGenderNorms({ mean: 31.03, sd: 16.47 }, { mean: 35.72, sd: 15.64 }),
      "9-10": createGenderNorms({ mean: 26.07, sd: 13.85 }, { mean: 32.84, sd: 16.03 }),
      "10-11": createGenderNorms({ mean: 27.82, sd: 14.53 }, { mean: 25.71, sd: 11.64 }),
      "11-12": createGenderNorms({ mean: 27.84, sd: 18.86 }, { mean: 24.56, sd: 11.62 }),
      "12-13": createGenderNorms({ mean: 25.80, sd: 15.91 }, { mean: 25.25, sd: 15.26 }),
    },
    // Composite scores will need to be re-evaluated or use generic norms if not provided
    totalLearning: { "8-13": createGenderNorms({ mean: 50, sd: 10 }, { mean: 50, sd: 10 })},
    learningRate: { "8-13": createGenderNorms({ mean: 50, sd: 10 }, { mean: 50, sd: 10 })},
    proactiveInterference: { "8-13": createGenderNorms({ mean: 50, sd: 10 }, { mean: 50, sd: 10 })},
    retroactiveInterference: { "8-13": createGenderNorms({ mean: 50, sd: 10 }, { mean: 50, sd: 10 })},
    forgettingRate: { "8-13": createGenderNorms({ mean: 50, sd: 10 }, { mean: 50, sd: 10 })},
    recognitionScore: { "8-13": createGenderNorms({ mean: 50, sd: 10 }, { mean: 50, sd: 10 })},
  },
  rvdlt: {
    // Note: User data only provides 'All' gender norms for RVDLT
    // Mapping T1-T5 to their respective Trial numbers
    T1: { "6-6.5": createAllGenderNorms({ mean: 15.13, sd: 7.24 }) },
    T2: { "6.5-7": createAllGenderNorms({ mean: 18.99, sd: 6.67 }) },
    T3: { "7-7.5": createAllGenderNorms({ mean: 22.29, sd: 6.14 }) },
    T4: { "7.5-8": createAllGenderNorms({ mean: 25.10, sd: 5.65 }) },
    T5: { "8-8.5": createAllGenderNorms({ mean: 27.43, sd: 5.18 }) },
    ListB: { "8.5-9": createAllGenderNorms({ mean: 29.34, sd: 4.75 }) },
    SF_delay: { "9-9.5": createAllGenderNorms({ mean: 30.86, sd: 4.36 }) },
    LF_delay: { "9.5-10": createAllGenderNorms({ mean: 32.04, sd: 3.99 }) },
    
    // Using placeholder norms for other fields until specific data is provided
    SF_cued: { "6-10": createAllGenderNorms({ mean: 50, sd: 10 }) },
    LF_cued: { "6-10": createAllGenderNorms({ mean: 50, sd: 10 }) },
    RecogHits: { "6-10": createAllGenderNorms({ mean: 50, sd: 10 }) },
    FalsePos: { "6-10": createAllGenderNorms({ mean: 50, sd: 10 }) },
    TotalRecall_1_5: { "6-10": createAllGenderNorms({ mean: 50, sd: 10 }) },
    LearningSlope: { "6-10": createAllGenderNorms({ mean: 50, sd: 10 }) },
    ProactiveInterference: { "6-10": createAllGenderNorms({ mean: 50, sd: 10 }) },
    RetroactiveInterference: { "6-10": createAllGenderNorms({ mean: 50, sd: 10 }) },
    LongDelayFreeRecall: { "6-10": createAllGenderNorms({ mean: 50, sd: 10 }) },
    RecognitionDiscriminability: { "6-10": createAllGenderNorms({ mean: 50, sd: 10 }) },
  },
};
