import type { Language, Lesson, UserProfile, LeaderboardUser, Badge, LanguageName } from './types';
import { BookOpen, Flame, Star } from 'lucide-react';

const languages: Language[] = [
  { name: 'Yoruba', slug: 'yoruba', flag: '🇳🇬', description: 'Spoken in Southwestern Nigeria, Benin, and Togo.' },
  { name: 'Hausa', slug: 'hausa', flag: '🇳🇬', description: 'Widely spoken in West Africa, a member of the Chadic language family.' },
  { name: 'Igbo', slug: 'igbo', flag: '🇳🇬', description: 'Native to the southeastern region of Nigeria.' },
];

const lessons: Record<Language['slug'], Lesson[]> = {
  yoruba: [
    {
      id: 'basics-1',
      title: 'Basics 1',
      description: 'Learn fundamental greetings and introductions.',
      level: 1,
      content: [
        { type: 'flashcard', word: 'E kaaro', translation: 'Good morning', imageUrl: 'https://placehold.co/600x400', imageHint: 'sunrise morning' },
        { type: 'flashcard', word: 'Orukọ mi ni...', translation: 'My name is...', imageUrl: 'https://placehold.co/600x400', imageHint: 'person introducing' },
        { type: 'pronunciation', phrase: 'Bawo ni?' },
        { type: 'quiz', question: 'How do you say "Good morning" in Yoruba?', options: ['E kaaro', 'E kaasan', 'E ku irole'], correctAnswer: 'E kaaro' },
      ],
    },
    {
      id: 'food-1',
      title: 'Food 1',
      description: 'Discover common food items.',
      level: 2,
      content: [
         { type: 'flashcard', word: 'Iresi', translation: 'Rice', imageUrl: 'https://placehold.co/600x400', imageHint: 'bowl rice' },
         { type: 'flashcard', word: 'Ewa', translation: 'Beans', imageUrl: 'https://placehold.co/600x400', imageHint: 'bowl beans' },
         { type: 'pronunciation', phrase: 'Mo fẹ jeun' },
         { type: 'quiz', question: 'What is "Iresi" in English?', options: ['Rice', 'Beans', 'Yam'], correctAnswer: 'Rice' },
      ],
    },
  ],
  hausa: [
    {
      id: 'basics-1',
      title: 'Basics 1',
      description: 'Learn fundamental greetings and introductions in Hausa.',
      level: 1,
      content: [
        { type: 'flashcard', word: 'Sannu', translation: 'Hello', imageUrl: 'https://placehold.co/600x400', imageHint: 'friendly wave' },
        { type: 'pronunciation', phrase: 'Ina kwana?' },
        { type: 'quiz', question: 'How do you say "Hello" in Hausa?', options: ['Sannu', 'Na gode', 'Eh'], correctAnswer: 'Sannu' },
      ],
    },
  ],
  igbo: [
    {
      id: 'basics-1',
      title: 'Basics 1',
      description: 'Learn fundamental greetings and introductions in Igbo.',
      level: 1,
      content: [
        { type: 'flashcard', word: 'Ndewo', translation: 'Hello', imageUrl: 'https://placehold.co/600x400', imageHint: 'person greeting' },
        { type: 'pronunciation', phrase: 'Kedu ka ị melụ?' },
        { type: 'quiz', question: 'How do you say "Hello" in Igbo?', options: ['Ndewo', 'Dalu', 'Biko'], correctAnswer: 'Ndewo' },
      ],
    },
  ],
};

const badges: Badge[] = [
  { name: 'Quick Learner', icon: Flame, description: 'Completed a lesson in under 5 minutes.' },
  { name: 'Perfect Score', icon: Star, description: 'Got all answers correct in a quiz.' },
  { name: 'Bookworm', icon: BookOpen, description: 'Completed 5 lessons.' },
];

const userProfile: UserProfile = {
  name: 'Alex',
  avatarUrl: 'https://placehold.co/100x100',
  points: 1250,
  progress: [
    { language: 'Yoruba', level: 2, percentage: 60 },
    { language: 'Hausa', level: 1, percentage: 25 },
    { language: 'Igbo', level: 1, percentage: 10 },
  ],
  badges: badges.slice(0, 2),
};

const leaderboard: LeaderboardUser[] = [
  { rank: 1, name: 'Bola', avatarUrl: 'https://placehold.co/100x100', points: 2500 },
  { rank: 2, name: 'Amina', avatarUrl: 'https://placehold.co/100x100', points: 2200 },
  { rank: 3, name: 'Chidi', avatarUrl: 'https://placehold.co/100x100', points: 1800 },
  { rank: 4, name: 'Alex', avatarUrl: 'https://placehold.co/100x100', points: 1250 },
  { rank: 5, name: 'Zainab', avatarUrl: 'https://placehold.co/100x100', points: 900 },
];

export function getLanguages() {
  return languages;
}

export function getLanguageBySlug(slug: Language['slug']) {
  return languages.find((lang) => lang.slug === slug);
}

export function getLessonsByLanguage(slug: Language['slug']) {
  return lessons[slug] || [];
}

export function getLesson(slug: Language['slug'], lessonId: string) {
  const langLessons = lessons[slug] || [];
  return langLessons.find((lesson) => lesson.id === lessonId);
}

export function getUserProfile() {
  return userProfile;
}

export function getLeaderboard() {
  return leaderboard;
}
