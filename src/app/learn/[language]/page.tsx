'use client';
import * as React from 'react';
import { getLanguageBySlug, getLessonsByLanguage } from '@/lib/data';
import type { Language } from '@/lib/types';
import { notFound } from 'next/navigation';
import { LessonCard } from '@/components/language/lesson-card';
import ProtectedPage from '@/components/auth/protected-page';

type Props = {
  params: Promise<{
    language: Language['slug'];
  }>;
};

function LanguageLessons({ params: paramsPromise }: Props) {
  const params = React.use(paramsPromise);
  const language = getLanguageBySlug(params.language);
  const lessons = getLessonsByLanguage(params.language);

  if (!language) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight font-headline flex items-center gap-4">
          <span className="text-5xl">{language.flag}</span>
          Learn {language.name}
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">{language.description}</p>
      </div>
      <div className="space-y-4">
        {lessons.map((lesson, index) => (
          <LessonCard key={lesson.id} languageSlug={params.language} lesson={lesson} index={index} />
        ))}
      </div>
    </div>
  );
}

export default function LanguageLessonsPage({ params }: Props) {
    return (
        <ProtectedPage>
            <LanguageLessons params={params} />
        </ProtectedPage>
    );
}
