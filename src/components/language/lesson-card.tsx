'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, Lock, PlayCircle } from 'lucide-react';
import type { Lesson } from '@/lib/types';
import { useProgress } from '@/hooks/use-progress';

type LessonCardProps = {
  languageSlug: string;
  lesson: Lesson;
  index: number;
};

export function LessonCard({ languageSlug, lesson, index }: LessonCardProps) {
  const { isLessonCompleted, getCompletedLessonsCount } = useProgress();
  const completedLessonsCount = getCompletedLessonsCount(languageSlug);
  
  const isCompleted = isLessonCompleted(languageSlug, lesson.id);
  const isCurrent = index === completedLessonsCount;
  const isLocked = index > completedLessonsCount;

  const getStatusIcon = () => {
    if (isCompleted) return <CheckCircle className="h-8 w-8 text-green-500" />;
    if (isLocked) return <Lock className="h-8 w-8 text-muted-foreground" />;
    return <PlayCircle className="h-8 w-8 text-primary" />;
  };

  const getStatusButton = () => {
    if (isLocked) {
      return (
        <Button disabled variant="secondary">
          Locked
        </Button>
      );
    }
    if (isCompleted) {
      return (
        <Button asChild variant="outline">
          <Link href={`/learn/${languageSlug}/${lesson.id}`}>Review</Link>
        </Button>
      );
    }
    return (
      <Button asChild>
        <Link href={`/learn/${languageSlug}/${lesson.id}`}>Start</Link>
      </Button>
    );
  };

  return (
    <Card className={`transition-all ${isLocked ? 'bg-muted/50' : 'bg-card hover:bg-muted/50'}`}>
      <CardContent className="p-4 flex items-center gap-4">
        <div className="flex-shrink-0">{getStatusIcon()}</div>
        <div className="flex-grow">
          <h3 className={`font-bold font-headline ${isLocked ? 'text-muted-foreground' : ''}`}>{lesson.title}</h3>
          <p className="text-sm text-muted-foreground">{lesson.description}</p>
        </div>
        <div className="flex-shrink-0">{getStatusButton()}</div>
      </CardContent>
    </Card>
  );
}
