export type NavSection =
  | 'home'
  | 'knowledge'
  | 'exercises'
  | 'lab'
  | 'realworld'
  | 'games'
  | 'assessment'
  | 'leaderboard';

export type DifficultyLevel = 'basic' | 'intermediate' | 'advanced';

export interface ExerciseExample {
  title: string;
  statement: string;
  equationLatex?: string;
  given: string[];
  steps: string[];
  resultText: string;
}

export interface ExerciseItem {
  id: string;
  typeId: number; // 1..10
  level: DifficultyLevel;
  question: string;
  equationLatex?: string;
  hint: string;
  answer: number;
  unit: string;
  tolerance?: number; // absolute tolerance
  solution: string[];
  conditionsNote?: string;
}

export interface ExerciseTypeData {
  id: number;
  shortTitle: string;
  title: string;
  summary: string;
  methodSteps: string[];
  formulaLatex: string[];
  examples: ExerciseExample[];
  practices: ExerciseItem[];
}

export type QuestionKind = 'mcq' | 'truefalse' | 'short' | 'essay' | 'practical';

export interface BankQuestion {
  id: string;
  typeId: number; // 1..10
  kind: QuestionKind;
  level: 1 | 2 | 3 | 4; // 1 Nhận biết, 2 Thông hiểu, 3 Vận dụng, 4 Vận dụng cao
  question: string;
  equationLatex?: string;
  options?: string[]; // for mcq
  correctIndex?: number; // for mcq (0..3)
  correctBool?: boolean; // for truefalse
  correctNumber?: number; // for short / practical
  unit?: string;
  tolerance?: number;
  rubric?: string[]; // for essay grading
  maxPoints: number;
  explanation: string;
}

export interface ExamConfig {
  id: string;
  title: string;
  subtitle: string;
  level: 1 | 2 | 3 | 4;
  durationMinutes: number;
  questionIds: string[];
}

export interface ExamAttempt {
  id: string;
  examId: string;
  examTitle: string;
  studentName: string;
  className: string;
  studentCode: string;
  score: number; // /10
  autoScore: number;
  essayScore: number;
  essayMax: number;
  essayGraded: boolean;
  essayResponses: Record<string, string>;
  essayTeacherScores: Record<string, number>;
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
  durationSeconds: number;
  completionRate: number; // %
  weakTypes: number[]; // exercise typeIds with < 60% accuracy
  typeAccuracy: Record<number, { correct: number; total: number }>;
  submittedAt: string; // ISO
}

export interface StudentProfile {
  name: string;
  className: string;
  studentCode: string;
}

export interface StudentProgress {
  profile: StudentProfile;
  completedExercises: string[]; // exercise IDs solved correctly
  completedTypeIds: number[]; // typeIds where student solved >= 1 or mastered
  practiceAttempts: number;
  studySeconds: number;
  labExperimentsRun: number;
  realWorldExplored: string[];
  gameHighScores: {
    chemistQuiz: number;
    rescueFactory: number;
    spinWheel: number;
    formulaMatch: number;
    chemRace: number;
  };
  examAttempts: ExamAttempt[];
  warmupAnswered: boolean;
  warmupCorrect: boolean;
}

export interface RealWorldTopic {
  id: string;
  title: string;
  category: string;
  equationLatex: string;
  yieldRange: string;
  roleOfYield: string;
  realSituation: string;
  envMessage: string;
  accentColor: 'teal' | 'blue' | 'amber' | 'emerald';
  svgKind: 'lime' | 'ferment' | 'ethanol' | 'fertilizer' | 'metal' | 'pharma' | 'energy' | 'green';
  question: {
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  calculation: {
    prompt: string;
    hint: string;
    answer: number;
    unit: string;
    solution: string;
  };
}
