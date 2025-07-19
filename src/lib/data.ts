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
    {
      id: 'numbers-1',
      title: 'Numbers 1: One to Ten',
      description: 'Learn how to count from one to ten.',
      level: 4,
      content: [
        { type: 'flashcard', word: 'Ọkan', translation: 'One', imageUrl: 'https://placehold.co/600x400', imageHint: 'number one' },
        { type: 'flashcard', word: 'Èjì', translation: 'Two', imageUrl: 'https://placehold.co/600x400', imageHint: 'number two' },
        { type: 'flashcard', word: 'Èta', translation: 'Three', imageUrl: 'https://placehold.co/600x400', imageHint: 'number three' },
        { type: 'flashcard', word: 'Èrin', translation: 'Four', imageUrl: 'https://placehold.co/600x400', imageHint: 'number four' },
        { type: 'flashcard', word: 'Àrún', translation: 'Five', imageUrl: 'https://placehold.co/600x400', imageHint: 'number five' },
        { type: 'flashcard', word: 'Èfà', translation: 'Six', imageUrl: 'https://placehold.co/600x400', imageHint: 'number six' },
        { type: 'flashcard', word: 'Èje', translation: 'Seven', imageUrl: 'https://placehold.co/600x400', imageHint: 'number seven' },
        { type: 'flashcard', word: 'Èjọ', translation: 'Eight', imageUrl: 'https://placehold.co/600x400', imageHint: 'number eight' },
        { type: 'flashcard', word: 'Èsán', translation: 'Nine', imageUrl: 'https://placehold.co/600x400', imageHint: 'number nine' },
        { type: 'flashcard', word: 'Èwá', translation: 'Ten', imageUrl: 'https://placehold.co/600x400', imageHint: 'number ten' },
        { type: 'pronunciation', phrase: 'Melo ni?' },
        { type: 'quiz', question: 'What is "Three" in Yoruba?', options: ['Èta', 'Èjì', 'Èrin'], correctAnswer: 'Èta' },
        { type: 'quiz', question: 'What is "Èwá" in English?', options: ['Ten', 'Nine', 'One'], correctAnswer: 'Ten' },
      ],
    },
    {
      id: 'colors-1',
      title: 'Colors 1: Basic Colors',
      description: 'Learn the names of basic colors.',
      level: 5,
      content: [
        { type: 'flashcard', word: 'Pupa', translation: 'Red', imageUrl: 'https://placehold.co/600x400', imageHint: 'red color' },
        { type: 'flashcard', word: 'Búlúù', translation: 'Blue', imageUrl: 'https://placehold.co/600x400', imageHint: 'blue color' },
        { type: 'flashcard', word: 'Yẹ́lò', translation: 'Yellow', imageUrl: 'https://placehold.co/600x400', imageHint: 'yellow color' },
        { type: 'flashcard', word: 'Dúdú', translation: 'Black', imageUrl: 'https://placehold.co/600x400', imageHint: 'black color' },
        { type: 'flashcard', word: 'Funfun', translation: 'White', imageUrl: 'https://placehold.co/600x400', imageHint: 'white color' },
        { type: 'pronunciation', phrase: 'Àwọ̀ wo ni?' },
        { type: 'quiz', question: 'What is the Yoruba word for "Red"?', options: ['Pupa', 'Dúdú', 'Búlúù'], correctAnswer: 'Pupa' },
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
     {
      id: 'numbers-1',
      title: 'Numbers 1: One to Ten',
      description: 'Learn to count from one to ten in Hausa.',
      level: 4,
      content: [
        { type: 'flashcard', word: 'Ɗaya', translation: 'One', imageUrl: 'https://placehold.co/600x400', imageHint: 'number one' },
        { type: 'flashcard', word: 'Biyu', translation: 'Two', imageUrl: 'https://placehold.co/600x400', imageHint: 'number two' },
        { type: 'flashcard', word: 'Uku', translation: 'Three', imageUrl: 'https://placehold.co/600x400', imageHint: 'number three' },
        { type: 'flashcard', word: 'Huɗu', translation: 'Four', imageUrl: 'https://placehold.co/600x400', imageHint: 'number four' },
        { type: 'flashcard', word: 'Biyar', translation: 'Five', imageUrl: 'https://placehold.co/600x400', imageHint: 'number five' },
        { type: 'flashcard', word: 'Shida', translation: 'Six', imageUrl: 'https://placehold.co/600x400', imageHint: 'number six' },
        { type: 'flashcard', word: 'Bakwai', translation: 'Seven', imageUrl: 'https://placehold.co/600x400', imageHint: 'number seven' },
        { type: 'flashcard', word: 'Takwas', translation: 'Eight', imageUrl: 'https://placehold.co/600x400', imageHint: 'number eight' },
        { type: 'flashcard', word: 'Tara', translation: 'Nine', imageUrl: 'https://placehold.co/600x400', imageHint: 'number nine' },
        { type: 'flashcard', word: 'Goma', translation: 'Ten', imageUrl: 'https://placehold.co/600x400', imageHint: 'number ten' },
        { type: 'pronunciation', phrase: 'Nawa ne?' },
        { type: 'quiz', question: 'What is "Five" in Hausa?', options: ['Biyar', 'Huɗu', 'Shida'], correctAnswer: 'Biyar' },
        { type: 'quiz', question: 'What is "Takwas" in English?', options: ['Eight', 'Seven', 'Nine'], correctAnswer: 'Eight' },
      ],
    },
    {
      id: 'colors-1',
      title: 'Colors 1: Basic Colors',
      description: 'Learn the names of basic colors.',
      level: 5,
      content: [
        { type: 'flashcard', word: 'Ja', translation: 'Red', imageUrl: 'https://placehold.co/600x400', imageHint: 'red apple' },
        { type: 'flashcard', word: 'Shuɗi', translation: 'Blue', imageUrl: 'https://placehold.co/600x400', imageHint: 'blue sky' },
        { type: 'flashcard', word: 'Rawaya', translation: 'Yellow', imageUrl: 'https://placehold.co/600x400', imageHint: 'yellow sun' },
        { type: 'flashcard', word: 'Baƙi', translation: 'Black', imageUrl: 'https://placehold.co/600x400', imageHint: 'black cat' },
        { type: 'flashcard', word: 'Fari', translation: 'White', imageUrl: 'https://placehold.co/600x400', imageHint: 'white cloud' },
        { type: 'pronunciation', phrase: 'Wane launi ne?' },
        { type: 'quiz', question: 'What is the Hausa word for "Black"?', options: ['Baƙi', 'Ja', 'Fari'], correctAnswer: 'Baƙi' },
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
    {
      id: 'numbers-1',
      title: 'Numbers 1: One to Ten',
      description: 'Learn to count from one to ten in Igbo.',
      level: 4,
      content: [
        { type: 'flashcard', word: 'Otu', translation: 'One', imageUrl: 'https://placehold.co/600x400', imageHint: 'number one finger' },
        { type: 'flashcard', word: 'Abụọ', translation: 'Two', imageUrl: 'https://placehold.co/600x400', imageHint: 'number two fingers' },
        { type: 'flashcard', word: 'Atọ', translation: 'Three', imageUrl: 'https://placehold.co/600x400', imageHint: 'number three fingers' },
        { type: 'flashcard', word: 'Anọ', translation: 'Four', imageUrl: 'https://placehold.co/600x400', imageHint: 'number four fingers' },
        { type: 'flashcard', word: 'Ise', translation: 'Five', imageUrl: 'https://placehold.co/600x400', imageHint: 'number five fingers' },
        { type: 'flashcard', word: 'Isii', translation: 'Six', imageUrl: 'https://placehold.co/600x400', imageHint: 'number six' },
        { type: 'flashcard', word: 'Asaa', translation: 'Seven', imageUrl: 'https://placehold.co/600x400', imageHint: 'number seven' },
        { type: 'flashcard', word: 'Asatọ', translation: 'Eight', imageUrl: 'https://placehold.co/600x400', imageHint: 'number eight' },
        { type: 'flashcard', word: 'Iteghete', translation: 'Nine', imageUrl: 'https://placehold.co/600x400', imageHint: 'number nine' },
        { type: 'flashcard', word: 'Iri', translation: 'Ten', imageUrl: 'https://placehold.co/600x400', imageHint: 'number ten' },
        { type: 'pronunciation', phrase: 'Ego ole ka ọ bụ?' },
        { type: 'quiz', question: 'What is "Seven" in Igbo?', options: ['Asaa', 'Isii', 'Asatọ'], correctAnswer: 'Asaa' },
        { type: 'quiz', question: 'What is "Otu" in English?', options: ['One', 'Two', 'Ten'], correctAnswer: 'One' },
      ],
    },
    {
      id: 'colors-1',
      title: 'Colors 1: Basic Colors',
      description: 'Learn the names of basic colors.',
      level: 5,
      content: [
        { type: 'flashcard', word: 'Uhie', translation: 'Red', imageUrl: 'https://placehold.co/600x400', imageHint: 'red fabric' },
        { type: 'flashcard', word: 'Anụnụ anụnụ', translation: 'Blue', imageUrl: 'https://placehold.co/600x400', imageHint: 'blue water' },
        { type: 'flashcard', word: 'Nchara', translation: 'Yellow', imageUrl: 'https://placehold.co/600x400', imageHint: 'yellow flower' },
        { type: 'flashcard', word: 'Oji', translation: 'Black', imageUrl: 'https://placehold.co/600x400', imageHint: 'black stone' },
        { type: 'flashcard', word: 'Ọcha', translation: 'White', imageUrl: 'https://placehold.co/600x400', imageHint: 'white paper' },
        { type: 'pronunciation', phrase: 'Kedu ụcha ọ bụ?' },
        { type: 'quiz', question: 'What is the Igbo word for "Blue"?', options: ['Anụnụ anụnụ', 'Uhie', 'Oji'], correctAnswer: 'Anụnụ anụnụ' },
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
