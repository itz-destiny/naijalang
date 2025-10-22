'use client';

import Link from 'next/link';
import * as React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, Lock, PlayCircle } from 'lucide-react';
import type { Lesson } from '@/lib/types';
import { useProgress } from '@/hooks/use-progress';
import { Skeleton } from '@/components/ui/skeleton';
import { useAppUser } from '@/hooks/use-app-user';

type LessonCardProps = {
  languageSlug: string;
  lesson: Lesson;
  index: number;
};

export function LessonCard({ languageSlug, lesson, index }: LessonCardProps) {
  const { user: appUser, isLoading } = useAppUser();
  const { isLessonCompleted, getCompletedLessonsCount } = useProgress(appUser?.profile?.progress);
  
  // By tracking hydration status, we can safely render a skeleton on the server
  // and the actual content on the client, avoiding a mismatch.
  const [isHydrated, setIsHydrated] = React.useState(false);
  React.useEffect(() => {
    setIsHydrated(true);
  }, []);


  if (!isHydrated || isLoading || !appUser) {
    return (
        <Card>
            <CardContent className="p-4 flex items-center gap-4">
                 <Skeleton className="h-8 w-8 rounded-full" />
                 <div className="flex-grow space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                 </div>
                 <Skeleton className="h-10 w-24" />
            </CardContent>
        </Card>
    );
  }
  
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
