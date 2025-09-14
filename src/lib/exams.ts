import type { Exam, RavltScores, CvltScores } from './types';

const ravlt: Exam = {
    id: 'ravlt',
    name: 'RAVLT',
    description: 'Rey Auditory Verbal Learning Test assesses verbal learning and memory.',
    inputFields: [
        { key: "A1", label: "Trial A1" }, { key: "A2", label: "Trial A2" },
        { key: "A3", label: "Trial A3" }, { key: "A4", label: "Trial A4" },
        { key: "A5", label: "Trial A5" }, { key: "B1", label: "Trial B1" },
        { key: "A6", label: "Short-Delay Recall" },
        { key: "A7", label: "Long-Delay Recall" },
        { key: "recognition", label: "Recognition Score" },
    ],
    formulas: {
        totalLearning: { name: "Total Learning", formula: "A1 + A2 + A3 + A4 + A5" },
        learningRate: { name: "Learning Rate", formula: "A5 - A1" },
        proactiveInterference: { name: "Proactive Interference", formula: "B1 - A1" },
        retroactiveInterference: { name: "Retroactive Interference", formula: "A5 - A6" },
        forgettingRate: { name: "Forgetting Rate (%)", formula: "((A5 - A7) / A5) * 100" },
        recognitionScore: { name: "Recognition Score", formula: "Recognition Input" },
    },
    calculateScores: (inputs): RavltScores => {
        const i = inputs as any;
        const sumA1toA5 = i.A1 + i.A2 + i.A3 + i.A4 + i.A5;
        const forgettingRate = ((i.A5 - i.A7) / i.A5) * 100;

        return {
            totalLearning: sumA1toA5,
            learningRate: i.A5 - i.A1,
            proactiveInterference: i.B1 - i.A1,
            retroactiveInterference: i.A5 - i.A6,
            forgettingRate: isNaN(forgettingRate) || !isFinite(forgettingRate) ? 0 : parseFloat(forgettingRate.toFixed(2)),
            recognitionScore: i.recognition,
        };
    }
};

const cvlt: Exam = {
    id: 'cvlt',
    name: 'CVLT',
    description: 'California Verbal Learning Test for detailed evaluation of verbal memory.',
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
        ShortDelayFreeRecall: { name: "Short Delay Free", formula: "SF_delay" },
        LongDelayFreeRecall: { name: "Long Delay Free", formula: "LF_delay" },
        RecognitionDiscriminability: { name: "Recog Discriminability", formula: "RecogHits - FalsePos" },
    },
    calculateScores: (inputs): CvltScores => {
        const i = inputs as any;
        const proactiveInterference = i.T1 > 0 ? (i.ListB / i.T1) : 0;
        return {
            TotalRecall_1_5: i.T1 + i.T2 + i.T3 + i.T4 + i.T5,
            LearningSlope: i.T5 - i.T1,
            ProactiveInterference: parseFloat(proactiveInterference.toFixed(2)),
            RetroactiveInterference: i.T5 - i.SF_delay,
            ShortDelayFreeRecall: i.SF_delay,
            LongDelayFreeRecall: i.LF_delay,
            RecognitionDiscriminability: i.RecogHits - i.FalsePos,
        };
    }
};

export const exams: Exam[] = [ravlt, cvlt];
