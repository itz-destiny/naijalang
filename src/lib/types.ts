export type LanguageName = 'Yoruba' | 'Hausa' | 'Igbo';

export type Language = {
  name: LanguageName;
  slug: 'yoruba' | 'hausa' | 'igbo';
  flag: string;
  description: string;
};

export type Lesson = {
  id: string;
  title: string;
  description: string;
  level: number;
  content: (Flashcard | QuizItem | PronunciationPhrase)[];
};

export type Flashcard = {
  type: 'flashcard';
  word: string;
  translation: string;
  imageUrl: string;
  imageHint: string;
};

export type PronunciationPhrase = {
  type: 'pronunciation';
  phrase: string;
};

export type QuizItem = {
  type: 'quiz';
  question: string;
  options: string[];
  correctAnswer: string;
};

export type UserProfile = {
  name: string;
  avatarUrl: string;
  points: number;
  progress: {
    language: LanguageName;
    level: number;
    percentage: number;
  }[];
  badges: Badge[];
};

export type Badge = {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
};

export type LeaderboardUser = {
  rank: number;
  name: string;
  avatarUrl: string;
  points: number;
};
