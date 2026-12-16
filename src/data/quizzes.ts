export type SubjectId = 'english' | 'bangla' | 'math';
export type QuizId = 'preposition' | 'sentence' | 'sandhi';

export interface QuizSessionRecord {
  date: string;
  total: number;
  correct: number;
  label?: string;
}

export interface QuizModuleMeta {
  id: QuizId;
  subject: SubjectId;
  subSection: 'grammar' | 'bekoron';
  kicker: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  source: string;
  htmlPath: string;
  storageKey: string;
  totalQuestions: number;
  hasLecture?: boolean;
  answerKey: number[];
}

export interface QuizProgressStats {
  answered: number;
  correct: number;
  wrong: number;
  remaining: number;
  accuracy: number;
  completion: number;
  hasActiveBatch: boolean;
  activeBatchPos: number;
  activeBatchTotal: number;
  history: QuizSessionRecord[];
}

export const ENGLISH_GRAMMAR_MODULES: QuizModuleMeta[] = [
  {
    id: 'preposition',
    subject: 'english',
    subSection: 'grammar',
    kicker: 'English Grammar · Topic 01',
    title: 'Preposition Quiz',
    shortTitle: 'Preposition',
    subtitle:
      'Practice appropriate prepositions, fixed collocations, and contextual usage with exam tags, most repeated markers, and importance 1–3.',
    source: 'Eminent 7 in 1',
    htmlPath: '/assets/aistudio/preposition_34c1530b.html',
    storageKey: 'prepQuiz_v2',
    totalQuestions: 130,
    answerKey: [
      3, 2, 0, 1, 2, 0, 2, 3, 1, 1, 1, 3, 1, 1, 0, 0, 1, 1, 0, 1, 2, 2, 3, 1, 2, 0,
      1, 0, 2, 2, 0, 0, 1, 0, 1, 3, 3, 2, 3, 1, 1, 2, 2, 1, 3, 0, 2, 1, 1, 0, 3, 2,
      1, 3, 1, 0, 0, 0, 0, 3, 0, 3, 3, 3, 4, 1, 1, 0, 2, 2, 3, 0, 0, 3, 1, 0, 1, 0,
      0, 0, 2, 3, 2, 3, 2, 2, 1, 2, 0, 1, 0, 1, 1, 1, 2, 3, 0, 2, 2, 2, 1, 0, 1, 3,
      0, 1, 2, 3, 0, 2, 0, 1, 2, 1, 0, 0, 3, 1, 2, 3, 0, 2, 0, 2, 2, 1, 0, 1, 3, 4,
    ],
  },
  {
    id: 'sentence',
    subject: 'english',
    subSection: 'grammar',
    kicker: 'English Grammar · Topic 02',
    title: 'Sentence Transformation',
    shortTitle: 'Sentences',
    subtitle:
      'Transform Simple, Complex, Compound, Affirmative, and Negative sentences with university/BCS/bank exam citations, repeat counts, and importance 1–3.',
    source: 'MASTER',
    htmlPath: '/assets/aistudio/_simple_complex_compound_sentence_quiz_13701a3c.html',
    storageKey: 'sentQuiz_v1',
    totalQuestions: 161,
    answerKey: [
      1, 0, 2, 3, 0, 0, 3, 2, 1, 2, 0, 0, 0, 2, 1, 3, 0, 2, 3, 0, 1, 2, 3, 3, 0, 3,
      0, 1, 2, 3, 3, 3, 2, 1, 1, 3, 1, 3, 1, 0, 2, 1, 0, 0, 0, 1, 1, 0, 3, 2, 2, 2,
      3, 0, 2, 1, 0, 2, 3, 1, 1, 0, 0, 0, 2, 1, 0, 2, 1, 2, 1, 1, 0, 1, 0, 2, 0, 2,
      0, 0, 0, 3, 3, 0, 0, 1, 1, 1, 2, 3, 1, 1, 1, 1, 1, 2, 2, 3, 2, 0, 1, 0, 1, 2,
      1, 1, 1, 2, 3, 0, 0, 3, 1, 0, 3, 1, 3, 2, 0, 2, 1, 2, 0, 2, 1, 0, 3, 2, 3, 1,
      1, 1, 1, 2, 2, 2, 3, 0, 1, 0, 2, 1, 3, 0, 0, 1, 0, 0, 1, 2, 3, 3, 2, 3, 2, 1,
      0, 1, 2, 1, 3,
    ],
  },
];

export const BANGLA_BEKORON_MODULES: QuizModuleMeta[] = [
  {
    id: 'sandhi',
    subject: 'bangla',
    subSection: 'bekoron',
    kicker: 'বাংলা ব্যাকরণ · অধ্যায় ০১',
    title: 'সন্ধি (Sandhi)',
    shortTitle: 'সন্ধি',
    subtitle:
      'তিনটি বই ও পিএসসি নন-ক্যাডার পরীক্ষার সব তথ্য পুনরাবৃত্তিহীনভাবে সংকলিত—লেকচার, গল্প, গুরুত্ব ১–৩, সর্বাধিক কমন চিহ্ন এবং 208টি একক ব্যাংক, বিসিএস ও পিএসসি কুইজ।',
    source: 'Eminent, Preceptors’, BCS & PSC',
    htmlPath: '/assets/aistudio/sandhi_quiz.html',
    storageKey: 'sandhiQuiz_v2',
    totalQuestions: 208,
    hasLecture: true,
    answerKey: [
      3, 2, 2, 1, 1, 1, 3, 3, 3, 0, 2, 1, 0, 0, 1, 0, 0, 1, 1, 0, 2, 0, 2, 3, 2, 1,
      3, 1, 0, 3, 1, 3, 0, 2, 3, 0, 3, 1, 2, 2, 1, 3, 0, 0, 3, 2, 1, 1, 0, 3, 1, 3,
      0, 0, 2, 2, 3, 1, 1, 1, 3, 2, 0, 1, 1, 1, 2, 1, 2, 1, 1, 0, 2, 1, 2, 0, 1, 1,
      2, 0, 1, 0, 1, 2, 1, 2, 2, 0, 1, 1, 0, 2, 1, 1, 1, 0, 1, 1, 1, 2, 1, 2, 1, 1,
      1, 2, 1, 1, 1, 1, 1, 0, 0, 1, 2, 2, 1, 2, 1, 1, 0, 0, 1, 2, 1, 0, 1, 1, 0, 1,
      2, 1, 2, 2, 2, 3, 1, 1, 0, 1, 1, 2, 2, 1, 2, 0, 1, 1, 0, 2, 1, 1, 1, 1, 0, 2,
      0, 1, 1, 2, 1, 0, 1, 1, 1, 1, 2, 2, 1, 0, 1, 0, 0, 1, 0, 1, 1, 1, 0, 2, 1, 2,
      1, 1, 1, 0, 2, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1,
    ],
  },
];

export const ALL_QUIZ_MODULES: QuizModuleMeta[] = [
  ...ENGLISH_GRAMMAR_MODULES,
  ...BANGLA_BEKORON_MODULES,
];

export function readQuizStats(meta: QuizModuleMeta): QuizProgressStats {
  const empty: QuizProgressStats = {
    answered: 0,
    correct: 0,
    wrong: 0,
    remaining: meta.totalQuestions,
    accuracy: 0,
    completion: 0,
    hasActiveBatch: false,
    activeBatchPos: 0,
    activeBatchTotal: 0,
    history: [],
  };

  if (typeof window === 'undefined') return empty;

  try {
    const raw = window.localStorage.getItem(meta.storageKey);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as {
      answers?: Record<string, number>;
      batch?: { ids?: number[]; pos?: number } | null;
      history?: QuizSessionRecord[];
    };

    const answers = parsed.answers ?? {};
    let answered = 0;
    let correct = 0;

    for (let i = 0; i < meta.answerKey.length; i++) {
      const chosen = answers[String(i)];
      if (typeof chosen === 'number') {
        answered++;
        if (chosen === meta.answerKey[i]) {
          correct++;
        }
      }
    }

    const wrong = Math.max(0, answered - correct);
    const remaining = Math.max(0, meta.totalQuestions - answered);
    const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    const completion =
      meta.totalQuestions > 0 ? Math.round((answered / meta.totalQuestions) * 100) : 0;

    const batchIds = parsed.batch?.ids;
    const batchPos = parsed.batch?.pos ?? 0;
    const hasActiveBatch =
      Array.isArray(batchIds) && batchIds.length > 0 && batchPos < batchIds.length;

    return {
      answered,
      correct,
      wrong,
      remaining,
      accuracy,
      completion,
      hasActiveBatch,
      activeBatchPos: batchPos,
      activeBatchTotal: Array.isArray(batchIds) ? batchIds.length : 0,
      history: Array.isArray(parsed.history) ? parsed.history : [],
    };
  } catch {
    return empty;
  }
}
