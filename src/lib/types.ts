import type { User } from 'firebase/auth';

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

export type Progress = Record<string, string[]>; // { [languageSlug]: lessonId[] }

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  points: number;
  progress: Progress;
  badges: Badge[];
};

export type LeaderboardUser = Pick<UserProfile, 'id' | 'name' | 'avatarUrl' | 'points'>;

export type Badge = {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
};

// This is a combination of the auth user and the profile doc
export type AppUser = {
  authUser: User;
  profile: UserProfile | null;
}
