import type { Exam, RavltScores, RcvltScores, Norm } from './types';
import { normativeData } from './normative-data';

// Helper function to find the correct normative data for a given age and gender
const getNorms = (examId: 'ravlt' | 'rcvlt', scoreKey: string, age: number, gender: string): Norm => {
    const defaultNorm = { mean: 0, sd: 1 };
    const examNorms = normativeData[examId]?.[scoreKey];
    if (!examNorms) return defaultNorm;

    const ageGroup = Object.keys(examNorms).find(group => {
        const [min, max] = group.split('-').map(Number);
        // For RCVLT, ages can be floats like 6.5, so we need to be inclusive of the max value.
        // For RAVLT, the max is exclusive (e.g., 8-9 means up to 8.99).
        if (examId === 'rcvlt') {
            return age >= min && age <= max;
        }
        return age >= min && age < max;
    });

    if (!ageGroup) return defaultNorm;

    const genderNorms = examNorms[ageGroup];
    
    // RCVLT might only have 'all' norms
    if (genderNorms.all && (!genderNorms.female || !genderNorms.male)) {
        return genderNorms.all;
    }

    if (gender === 'female' && genderNorms.female) {
        return genderNorms.female;
    }
    if (gender === 'male' && genderNorms.male) {
        return genderNorms.male;
    }
    // Fallback for 'other' or unspecified gender
    return genderNorms.all;
};

// Helper function to calculate T-score
const calculateTScore = (raw: number, mean: number, sd: number): number => {
    if (sd === 0) return 50; // A T-score of 50 represents the mean
    const tScore = 50 + 10 * ((raw - mean) / sd);
    return parseFloat(tScore.toFixed(2));
};

const ravlt: Exam = {
    id: 'ravlt',
    name: 'RAVLT',
    description: 'Rey Auditory Verbal Learning Test assesses verbal learning and memory.',
    inputFields: [
        { key: "A1", label: "Trial A1" }, 
        { key: "A2", label: "Trial A2" },
        { key: "A3", label: "Trial A3" }, 
        { key: "A4", label: "Trial A4" },
        { key: "A5", label: "Trial A5" }, 
        { key: "B1", label: "Trial B1" },
        { key: "A6", label: "Short-Delay Recall" },
        { key: "A7", label: "Long-Delay Recall" },
        { key: "recognition", label: "Recognition Score" },
        { key: "serial_memory", label: "Serial Memory (Absolute Deviation)"},
    ],
    formulas: {
        totalLearning: { name: "Total Learning", formula: "A1 + A2 + A3 + A4 + A5" },
        learningRate: { name: "Learning Rate", formula: "A5 - A1" },
        proactiveInterference: { name: "Proactive Interference", formula: "B1 - A1" },
        retroactiveInterference: { name: "Retroactive Interference", formula: "A5 - A6" },
        forgettingRate: { name: "Forgetting Rate (%)", formula: "((A6 - A7) / A6) * 100" },
        recognitionScore: { name: "Recognition Score", formula: "Recognition Input" },
    },
    calculateScores: (inputs, age, gender): RavltScores => {
        const i = inputs as any;
        
        // Calculate raw scores for composite formulas
        const rawScores = {
            totalLearning: i.A1 + i.A2 + i.A3 + i.A4 + i.A5,
            learningRate: i.A5 - i.A1,
            proactiveInterference: i.B1 - i.A1,
            retroactiveInterference: i.A5 - i.A6,
            forgettingRate: i.A6 > 0 ? parseFloat((((i.A6 - i.A7) / i.A6) * 100).toFixed(2)) : 0,
            recognitionScore: i.recognition,
        };

        // Combine inputs and raw scores to calculate T-scores for everything
        const allScores = { ...inputs, ...rawScores };

        return Object.entries(allScores).reduce((acc, [key, raw]) => {
            const norms = getNorms('ravlt', key, age, gender);
            acc[key as keyof RavltScores] = {
                raw: raw,
                tScore: norms ? calculateTScore(raw, norms.mean, norms.sd) : NaN,
            };
            return acc;
        }, {} as RavltScores);
    }
};

const rcvlt: Exam = {
    id: 'rcvlt',
    name: 'RCVLT',
    description: 'Repeatable California Verbal Learning Test for detailed evaluation of verbal memory.',
    inputFields: [
        { key: "T1", label: "Trial 1" }, { key: "T2", label: "Trial 2" },
        { key: "T3", label: "Trial 3" }, { key: "T4", label: "Trial 4" },
        { key: "T5", label: "Trial 5" }, { key: "ListB", label: "List B" },
        { key: "SF_delay", label: "Short Free" }, { key: "LF_delay", label: "Long Free" },
        { key: "SF_cued", label: "Short Cued" }, { key: "LF_cued", label: "Long Cued" },
        { key: "RecogHits", label: "Recog Hits" }, { key: "FalsePos", label: "False Positives" },
    ],
    formulas: {
        TotalRecall_1_5: { name: "Total Recall (1-5)", formula: "T1 + T2 + T3 + T4 + T5" },
        LearningSlope: { name: "Learning Slope", formula: "T5 - T1" },
        ProactiveInterference: { name: "Proactive Interference", formula: "(ListB / T1)" },
        RetroactiveInterference: { name: "Retroactive Interference", formula: "(T5 - SF_delay)" },
        LongDelayFreeRecall: { name: "Long Delay Free", formula: "LF_delay" },
        RecognitionDiscriminability: { name: "Recog Discriminability", formula: "RecogHits - FalsePos" },
    },
    calculateScores: (inputs, age, gender): RcvltScores => {
        const i = inputs as any;
        const proactiveInterference = i.T1 > 0 ? parseFloat((i.ListB / i.T1).toFixed(2)) : 0;
        
        // Calculate raw scores for composite formulas
        const rawScores = {
            TotalRecall_1_5: i.T1 + i.T2 + i.T3 + i.T4 + i.T5,
            LearningSlope: i.T5 - i.T1,
            ProactiveInterference: proactiveInterference,
            RetroactiveInterference: i.T5 - i.SF_delay,
            LongDelayFreeRecall: i.LF_delay,
            RecognitionDiscriminability: i.RecogHits - i.FalsePos,
        };
        
        // Combine inputs and raw scores to calculate T-scores for everything
        const allScores = { ...inputs, ...rawScores };
        
        return Object.entries(allScores).reduce((acc, [key, raw]) => {
            const norms = getNorms('rcvlt', key, age, gender);
            acc[key as keyof RcvltScores] = {
                raw: raw,
                tScore: norms ? calculateTScore(raw, norms.mean, norms.sd) : NaN,
            };
            return acc;
        }, {} as RcvltScores);
    }
};

export const exams: Exam[] = [ravlt, rcvlt];
