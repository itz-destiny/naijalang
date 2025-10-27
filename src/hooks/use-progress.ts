'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Progress } from '@/lib/types';

const PROGRESS_KEY = 'trilingua_progress';

export function useProgress() {
  const [progress, setProgress] = useState<Progress>({});

  useEffect(() => {
    try {
      const savedProgress = localStorage.getItem(PROGRESS_KEY);
      if (savedProgress) {
        setProgress(JSON.parse(savedProgress));
      }
    } catch (error) {
      console.error('Failed to parse progress from localStorage', error);
    }
  }, []);

  const saveProgress = (newProgress: Progress) => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(newProgress));
      setProgress(newProgress);
    } catch (error) {
      console.error('Failed to save progress to localStorage', error);
    }
  };

  const completeLesson = useCallback((languageSlug: string, lessonId: string) => {
    const newProgress = { ...progress };
    if (!newProgress[languageSlug]) {
      newProgress[languageSlug] = [];
    }

    if (!newProgress[languageSlug].includes(lessonId)) {
      newProgress[languageSlug].push(lessonId);
      saveProgress(newProgress);
    }
  }, [progress]);

  const isLessonCompleted = useCallback((languageSlug: string, lessonId: string) => {
    return progress[languageSlug]?.includes(lessonId) ?? false;
  }, [progress]);
  
  const getCompletedLessonsCount = useCallback((languageSlug:string) => {
    return progress[languageSlug]?.length ?? 0;
  }, [progress]);

  return { completeLesson, isLessonCompleted, getCompletedLessonsCount, progress };
}
