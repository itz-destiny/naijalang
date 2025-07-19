import { getLanguageBySlug, getLessonsByLanguage } from '@/lib/data';
import type { Language } from '@/lib/types';
import { notFound } from 'next/navigation';
import { LessonCard } from '@/components/language/lesson-card';

type Props = {
  params: {
    language: Language['slug'];
  };
};

export default function LanguageLessonsPage({ params }: Props) {
  const language = getLanguageBySlug(params.language);
  const lessons = getLessonsByLanguage(params.language);

  if (!language) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline flex items-center gap-3">
          <span>{language.flag}</span>
          Learn {language.name}
        </h1>
        <p className="text-muted-foreground mt-2">{language.description}</p>
      </div>
      <div className="space-y-4">
        {lessons.map((lesson, index) => (
          <LessonCard key={lesson.id} languageSlug={params.language} lesson={lesson} index={index} />
        ))}
      </div>
    </div>
  );
}
