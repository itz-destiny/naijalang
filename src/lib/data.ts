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
      title: 'Basics 1: Greetings',
      description: 'Learn fundamental greetings and introductions.',
      level: 1,
      content: [
        { type: 'flashcard', word: 'E kaaro', translation: 'Good morning', imageUrl: 'https://placehold.co/600x400', imageHint: 'sunrise morning' },
        { type: 'flashcard', word: 'E kaasan', translation: 'Good afternoon', imageUrl: 'https://placehold.co/600x400', imageHint: 'sun sky' },
        { type: 'flashcard', word: 'E ku irole', translation: 'Good evening', imageUrl: 'https://placehold.co/600x400', imageHint: 'sunset evening' },
        { type: 'flashcard', word: 'Orukọ mi ni...', translation: 'My name is...', imageUrl: 'https://placehold.co/600x400', imageHint: 'person introducing' },
        { type: 'pronunciation', phrase: 'Bawo ni?' },
        { type: 'pronunciation', phrase: 'O daabo' },
        { type: 'quiz', question: 'How do you say "Good morning" in Yoruba?', options: ['E kaaro', 'E kaasan', 'E ku irole'], correctAnswer: 'E kaaro' },
        { type: 'quiz', question: 'What does "Bawo ni?" mean?', options: ['How are you?', 'What is your name?', 'Goodbye'], correctAnswer: 'How are you?' },
      ],
    },
    {
      id: 'food-1',
      title: 'Food 1: Staples',
      description: 'Discover common food items.',
      level: 2,
      content: [
         { type: 'flashcard', word: 'Iresi', translation: 'Rice', imageUrl: 'https://placehold.co/600x400', imageHint: 'bowl rice' },
         { type: 'flashcard', word: 'Ewa', translation: 'Beans', imageUrl: 'https://placehold.co/600x400', imageHint: 'bowl beans' },
         { type: 'flashcard', word: 'Iṣu', translation: 'Yam', imageUrl: 'https://placehold.co/600x400', imageHint: 'yams' },
         { type: 'flashcard', word: 'Gari', translation: 'Cassava flakes', imageUrl: 'https://placehold.co/600x400', imageHint: 'cassava flour' },
         { type: 'pronunciation', phrase: 'Mo fẹ jẹun' },
         { type: 'pronunciation', phrase: 'Ounjẹ yii dun' },
         { type: 'quiz', question: 'What is "Iresi" in English?', options: ['Rice', 'Beans', 'Yam'], correctAnswer: 'Rice' },
         { type: 'quiz', question: 'How do you say "I want to eat"?', options: ['Mo fẹ jẹun', 'Ebi n pa mi', 'Omi'], correctAnswer: 'Mo fẹ jẹun' },
      ],
    },
    {
      id: 'family-1',
      title: 'Family 1: Core Family',
      description: 'Learn words for family members.',
      level: 3,
      content: [
        { type: 'flashcard', word: 'Baba', translation: 'Father', imageUrl: 'https://placehold.co/600x400', imageHint: 'father child' },
        { type: 'flashcard', word: 'Iya', translation: 'Mother', imageUrl: 'https://placehold.co/600x400', imageHint: 'mother child' },
        { type: 'flashcard', word: 'Ọmọkunrin', translation: 'Son', imageUrl: 'https://placehold.co/600x400', imageHint: 'boy smiling' },
        { type: 'flashcard', word: 'Ọmọbinrin', translation: 'Daughter', imageUrl: 'https://placehold.co/600x400', imageHint: 'girl smiling' },
        { type: 'pronunciation', phrase: 'Ebi mi niyi' },
        { type: 'quiz', question: 'What is the Yoruba word for "Mother"?', options: ['Iya', 'Baba', 'Ebi'], correctAnswer: 'Iya' },
      ],
    },
  ],
  hausa: [
    {
      id: 'basics-1',
      title: 'Basics 1: Greetings',
      description: 'Learn fundamental greetings and introductions in Hausa.',
      level: 1,
      content: [
        { type: 'flashcard', word: 'Sannu', translation: 'Hello', imageUrl: 'https://placehold.co/600x400', imageHint: 'friendly wave' },
        { type: 'flashcard', word: 'Na gode', translation: 'Thank you', imageUrl: 'https://placehold.co/600x400', imageHint: 'thank you' },
        { type: 'pronunciation', phrase: 'Ina kwana?' },
        { type: 'pronunciation', phrase: 'Sunana...' },
        { type: 'quiz', question: 'How do you say "Hello" in Hausa?', options: ['Sannu', 'Na gode', 'Eh'], correctAnswer: 'Sannu' },
        { type: 'quiz', question: 'What does "Na gode" mean?', options: ['Thank you', 'Hello', 'Goodbye'], correctAnswer: 'Thank you' },
      ],
    },
    {
      id: 'food-1',
      title: 'Food 1: Common Dishes',
      description: 'Learn about popular food items in Hausa culture.',
      level: 2,
      content: [
        { type: 'flashcard', word: 'Shinkafa', translation: 'Rice', imageUrl: 'https://placehold.co/600x400', imageHint: 'plate rice' },
        { type: 'flashcard', word: 'Waina', translation: 'Rice cake', imageUrl: 'https://placehold.co/600x400', imageHint: 'rice cake' },
        { type: 'flashcard', word: 'Miyan kuka', translation: 'Baobab leaf soup', imageUrl: 'https://placehold.co/600x400', imageHint: 'green soup' },
        { type: 'pronunciation', phrase: 'Ina son abinci' },
        { type: 'quiz', question: 'What is "Shinkafa"?', options: ['Rice', 'Soup', 'Meat'], correctAnswer: 'Rice' },
      ],
    },
    {
      id: 'family-1',
      title: 'Family 1: Immediate Family',
      description: 'Learn the Hausa words for family members.',
      level: 3,
      content: [
        { type: 'flashcard', word: 'Uba', translation: 'Father', imageUrl: 'https://placehold.co/600x400', imageHint: 'father son' },
        { type: 'flashcard', word: 'Uwa', translation: 'Mother', imageUrl: 'https://placehold.co/600x400', imageHint: 'mother daughter' },
        { type: 'flashcard', word: 'Ɗa', translation: 'Son', imageUrl: 'https://placehold.co/600x400', imageHint: 'young boy' },
        { type: 'flashcard', word: 'Yarinya', translation: 'Daughter', imageUrl: 'https://placehold.co/600x400', imageHint: 'young girl' },
        { type: 'pronunciation', phrase: 'Wannan iyalina ne' },
        { type: 'quiz', question: 'How do you say "Father" in Hausa?', options: ['Uba', 'Uwa', 'Da'], correctAnswer: 'Uba' },
      ],
    },
  ],
  igbo: [
    {
      id: 'basics-1',
      title: 'Basics 1: Greetings',
      description: 'Learn fundamental greetings and introductions in Igbo.',
      level: 1,
      content: [
        { type: 'flashcard', word: 'Ndewo', translation: 'Hello', imageUrl: 'https://placehold.co/600x400', imageHint: 'person greeting' },
        { type: 'flashcard', word: 'Dalu', translation: 'Thank you', imageUrl: 'https://placehold.co/600x400', imageHint: 'gratitude' },
        { type: 'pronunciation', phrase: 'Kedu ka ị melụ?' },
        { type: 'pronunciation', phrase: 'Aha m bụ...' },
        { type: 'quiz', question: 'How do you say "Hello" in Igbo?', options: ['Ndewo', 'Dalu', 'Biko'], correctAnswer: 'Ndewo' },
        { type: 'quiz', question: 'What does "Kedu ka ị melụ?" mean?', options: ['How are you?', 'What is your name?', 'Thank you'], correctAnswer: 'How are you?' },
      ],
    },
    {
      id: 'food-1',
      title: 'Food 1: Staples',
      description: 'Learn the names of common Igbo foods.',
      level: 2,
      content: [
        { type: 'flashcard', word: 'Osi-kapa', translation: 'Rice', imageUrl: 'https://placehold.co/600x400', imageHint: 'white rice' },
        { type: 'flashcard', word: 'Ji', translation: 'Yam', imageUrl: 'https://placehold.co/600x400', imageHint: 'sliced yam' },
        { type: 'flashcard', word: 'Akpụ', translation: 'Cassava', imageUrl: 'https://placehold.co/600x400', imageHint: 'cassava root' },
        { type: 'pronunciation', phrase: 'Biko nyem nri' },
        { type: 'quiz', question: 'What is "Ji" in English?', options: ['Yam', 'Rice', 'Soup'], correctAnswer: 'Yam' },
      ],
    },
    {
      id: 'family-1',
      title: 'Family 1: Close Relatives',
      description: 'Learn words for your immediate family.',
      level: 3,
      content: [
        { type: 'flashcard', word: 'Nna', translation: 'Father', imageUrl: 'https://placehold.co/600x400', imageHint: 'father holding baby' },
        { type: 'flashcard', word: 'Nne', translation: 'Mother', imageUrl: 'https://placehold.co/600x400', imageHint: 'mother holding baby' },
        { type: 'flashcard', word: 'Nwa nwoke', translation: 'Son', imageUrl: 'https://placehold.co/600x400', imageHint: 'little boy' },
        { type: 'flashcard', word: 'Nwa nwanyị', translation: 'Daughter', imageUrl: 'https://placehold.co/600x400', imageHint: 'little girl' },
        { type: 'pronunciation', phrase: 'Nke a bụ ezinụlọ m' },
        { type: 'quiz', question: 'What is the Igbo word for "Mother"?', options: ['Nne', 'Nna', 'Nwa'], correctAnswer: 'Nne' },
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
