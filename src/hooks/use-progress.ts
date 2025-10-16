'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Progress } from '@/lib/types';
import { useFirebase } from '@/firebase';
import { doc, updateDoc, increment } from 'firebase/firestore';
import { useAppUser } from './use-app-user';


export function useProgress(initialProgress?: Progress) {
  const { firestore } = useFirebase();
  const { user: appUser } = useAppUser();
  const [progress, setProgress] = useState<Progress>(initialProgress || {});

  useEffect(() => {
    if (initialProgress) {
        setProgress(initialProgress);
    }
  }, [initialProgress]);


  const completeLesson = useCallback(async (languageSlug: string, lessonId: string, points: number) => {
    if (!appUser?.authUser || !firestore) return;

    const currentProgress = progress[languageSlug] || [];
    if (currentProgress.includes(lessonId)) {
        console.log("Lesson already completed");
        return; // Already completed
    }

    const newProgressForLang = [...currentProgress, lessonId];
    const newProgress = {
      ...progress,
      [languageSlug]: newProgressForLang,
    };
    
    const userProfileRef = doc(firestore, 'users', appUser.authUser.uid);

    try {
        await updateDoc(userProfileRef, {
            progress: newProgress,
            points: increment(points),
        });
        setProgress(newProgress);
    } catch (error) {
        console.error('Error updating progress in Firestore:', error);
    }

  }, [progress, appUser, firestore]);

  const isLessonCompleted = useCallback((languageSlug: string, lessonId: string) => {
    return progress[languageSlug]?.includes(lessonId) ?? false;
  }, [progress]);

  const getCompletedLessonsCount = useCallback((languageSlug:string) => {
    return progress[languageSlug]?.length ?? 0;
  }, [progress]);

  return { completeLesson, isLessonCompleted, getCompletedLessonsCount, progress };
}
