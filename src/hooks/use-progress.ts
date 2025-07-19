'use client';

import { useState, useEffect, useCallback } from 'react';

type Progress = Record<string, string[]>; // { languageSlug: lessonId[] }

const PROGRESS_KEY = 'trilingua_progress';

const getInitialProgress = (): Progress => {
  if (typeof window === 'undefined') {
    return {};
  }
  try {
    const item = window.localStorage.getItem(PROGRESS_KEY);
    return item ? JSON.parse(item) : {};
  } catch (error) {
    console.error('Error reading progress from localStorage', error);
    return {};
  }
};

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(getInitialProgress);

  useEffect(() => {
    setProgress(getInitialProgress());
  }, []);

  const saveProgress = (newProgress: Progress) => {
    try {
      const jsonValue = JSON.stringify(newProgress);
      window.localStorage.setItem(PROGRESS_KEY, jsonValue);
      setProgress(newProgress);
    } catch (error) {
      console.error('Error saving progress to localStorage', error);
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

  const getCompletedLessonsCount = useCallback((languageSlug: string) => {
    return progress[languageSlug]?.length ?? 0;
  }, [progress]);

  return { completeLesson, isLessonCompleted, getCompletedLessonsCount, progress };
}
