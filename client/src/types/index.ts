export type OPIcLevel = 'IL' | 'IM1' | 'IM2' | 'IM3' | 'IH' | 'AL';

export type QuestionType = 'describe' | 'experience' | 'compare' | 'roleplay' | 'unexpected' | 'advanced';

export type Topic =
  | 'daily' | 'travel' | 'work' | 'hobbies'
  | 'technology' | 'environment' | 'health'
  | 'culture' | 'education' | 'social';

export interface Question {
  id: string;
  topic: Topic;
  level: OPIcLevel;
  difficulty: number; // 1-6
  type: QuestionType;
  question: string;
  questionKo: string;
  sampleAnswer: string;
  keywords: string[];
  hints?: string[];
  expectedDuration?: number; // seconds
}

export interface UserProfile {
  id: string;
  email: string;
  nickname: string;
  job?: string;
  familyType?: string;
  region?: string;
  targetLevel: OPIcLevel;
  targetDifficulty?: number;
  interests?: string[];
  createdAt: string;
}

export interface SurveyData {
  job: string;
  familyType: string;
  region: string;
  targetLevel: OPIcLevel;
  difficulty: number;
  interests: string[];
}

export interface Recording {
  id: string;
  userId: string;
  questionId: string;
  audioUrl?: string;
  transcript?: string;
  duration: number;
  createdAt: string;
}

export interface AIFeedback {
  predictedLevel: string;
  overallScore: number;
  categories: {
    content: number;
    vocabulary: number;
    grammar: number;
    pronunciation: number;
    fluency: number;
  };
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

export interface StudyRecord {
  id: string;
  userId: string;
  questionId: string;
  question?: Question;
  audioUrl?: string;
  duration: number;
  selfScore: number;
  note?: string;
  createdAt: string;
}

export interface DailyGoal {
  practiceCount: number;
  practiceTarget: number;
  mockExamCount: number;
  mockExamTarget: number;
  feedbackCount: number;
  feedbackTarget: number;
}
