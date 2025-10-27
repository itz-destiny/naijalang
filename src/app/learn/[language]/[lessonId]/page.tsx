'use client';
import * as React from 'react';
import { getLesson, getLessonsByLanguage } from '@/lib/data';
import type { Language } from '@/lib/types';
import { notFound } from 'next/navigation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Mic, BrainCircuit } from 'lucide-react';
import { PronunciationPractice } from '@/components/language/pronunciation-practice';
import { Quiz } from '@/components/language/quiz';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import ProtectedPage from '@/components/auth/protected-page';

type Props = {
  params: Promise<{
    language: Language['slug'];
    lessonId: string;
  }>;
};

function Lesson({ params: paramsPromise }: Props) {
  const params = React.use(paramsPromise);
  const allLessons = getLessonsByLanguage(params.language);
  const lessonIndex = allLessons.findIndex(l => l.id === params.lessonId);
  const lesson = allLessons[lessonIndex];

  if (!lesson) {
    notFound();
  }
  
  const nextLesson = lessonIndex !== -1 && lessonIndex < allLessons.length - 1 ? allLessons[lessonIndex + 1] : null;

  const flashcards = lesson.content.filter(item => item.type === 'flashcard');
  const pronunciationPhrases = lesson.content.filter(item => item.type === 'pronunciation');
  const quizItems = lesson.content.filter(item => item.type === 'quiz');

  return (
    <div>
      <h1 className="text-3xl font-bold font-headline">{lesson.title}</h1>
      <p className="text-muted-foreground mt-1 mb-6">{lesson.description}</p>
      
      <Tabs defaultValue="learn" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-muted/80">
          <TabsTrigger value="learn"><BookOpen className="mr-2 h-4 w-4" />Learn</TabsTrigger>
          <TabsTrigger value="practice" disabled={pronunciationPhrases.length === 0}><Mic className="mr-2 h-4 w-4" />Practice</TabsTrigger>
          <TabsTrigger value="quiz" disabled={quizItems.length === 0}><BrainCircuit className="mr-2 h-4 w-4" />Quiz</TabsTrigger>
        </TabsList>
        <TabsContent value="learn" className="mt-4">
          <Card>
            <CardContent className="p-2 sm:p-6">
              {flashcards.length > 0 ? (
                <Carousel className="w-full max-w-lg mx-auto">
                  <CarouselContent>
                    {flashcards.map((card, index) => (
                      <CarouselItem key={index}>
                          <div className="p-1">
                              <Card className="aspect-video relative overflow-hidden flex items-center justify-center">
                                  <Image src={card.imageUrl} alt={card.word} fill style={{objectFit: 'cover'}} data-ai-hint={card.imageHint} />
                                  <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center p-4">
                                      <p className="text-4xl font-bold text-white font-headline">{card.word}</p>
                                      <p className="text-2xl text-accent">{card.translation}</p>
                                  </div>
                              </Card>
                          </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious />
                  <CarouselNext />
                </Carousel>
              ) : (
                <p className="text-center text-muted-foreground py-12">No flashcards for this lesson.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="practice" className="mt-4">
          <PronunciationPractice 
            phrases={pronunciationPhrases} 
            language={params.language} 
          />
        </TabsContent>
        <TabsContent value="quiz" className="mt-4">
           <Quiz 
            items={quizItems} 
            languageSlug={params.language}
            lessonId={params.lessonId}
            nextLessonId={nextLesson?.id}
           />
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default function LessonPage({ params }: Props) {
    return (
        <ProtectedPage>
            <Lesson params={params} />
        </ProtectedPage>
    );
}
