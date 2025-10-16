'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import type { QuizItem } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { AlertCircle, CheckCircle, XCircle, ArrowRight } from 'lucide-react';
import { useProgress } from '@/hooks/use-progress';
import { useAppUser } from '@/hooks/use-app-user';

type Props = {
  items: QuizItem[];
  languageSlug: string;
  lessonId: string;
  nextLessonId?: string;
};

export function Quiz({ items, languageSlug, lessonId, nextLessonId }: Props) {
  const router = useRouter();
  const { user: appUser } = useAppUser();
  const { completeLesson } = useProgress(appUser?.profile?.progress);

  const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
  const [selectedAnswer, setSelectedAnswer] = React.useState<string | null>(null);
  const [isAnswered, setIsAnswered] = React.useState(false);
  const [score, setScore] = React.useState(0);
  const [isFinished, setIsFinished] = React.useState(false);

  const currentQuestion = items[currentQuestionIndex];

  const handleAnswerSelect = (option: string) => {
    if (isAnswered) return;
    setSelectedAnswer(option);
  };

  const handleCheckAnswer = () => {
    if (!selectedAnswer) return;
    setIsAnswered(true);
    if (selectedAnswer === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < items.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      const points = score * 10; // 10 points per correct answer
      completeLesson(languageSlug, lessonId, points);
      setIsFinished(true);
    }
  };
  
  const handleRestartQuiz = () => {
      setCurrentQuestionIndex(0);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setScore(0);
      setIsFinished(false);
  }

  const goToNextLesson = () => {
    if(nextLessonId) {
      router.push(`/learn/${languageSlug}/${nextLessonId}`);
    } else {
      router.push(`/learn/${languageSlug}`);
    }
  };

  const getButtonClass = (option: string) => {
    if (!isAnswered) {
      return selectedAnswer === option ? 'bg-accent' : '';
    }
    if (option === currentQuestion.correctAnswer) {
      return 'bg-green-500 hover:bg-green-600 text-white';
    }
    if (option === selectedAnswer && option !== currentQuestion.correctAnswer) {
      return 'bg-destructive hover:bg-destructive/90 text-white';
    }
    return 'bg-muted/50';
  };

  if (!items || items.length === 0) {
    return (
        <Card>
            <CardContent className="pt-6 text-center text-muted-foreground">
                <AlertCircle className="mx-auto h-12 w-12 mb-4 text-primary" />
                <h3 className="text-xl font-semibold">No Quiz Available</h3>
                <p>There are no quiz questions in this lesson.</p>
            </CardContent>
        </Card>
    );
  }

  if (isFinished) {
      return (
          <Card className="w-full max-w-2xl mx-auto text-center">
              <CardHeader>
                  <CardTitle className="font-headline">Quiz Completed!</CardTitle>
              </CardHeader>
              <CardContent>
                  <p className="text-4xl font-bold">Your score: {score} / {items.length}</p>
                   <p className="text-2xl font-bold text-primary mt-2">+ {score * 10} points</p>
                  <p className="text-lg text-muted-foreground mt-2">
                      {score / items.length > 0.7 ? 'Great job! Lesson unlocked.' : 'Keep practicing!'}
                  </p>
              </CardContent>
              <CardFooter className="justify-center flex-col sm:flex-row gap-2">
                  <Button onClick={handleRestartQuiz} variant="outline">Try Again</Button>
                  <Button onClick={goToNextLesson}>
                    {nextLessonId ? 'Next Lesson' : 'Back to Lessons'}
                    {nextLessonId && <ArrowRight className="ml-2 h-4 w-4" />}
                  </Button>
              </CardFooter>
          </Card>
      )
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="font-headline">Quiz Time!</CardTitle>
        <CardDescription>
          Question {currentQuestionIndex + 1} of {items.length}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <p className="text-xl font-semibold text-center">{currentQuestion.question}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentQuestion.options.map((option, index) => (
            <Button
              key={index}
              variant="outline"
              className={cn('h-auto py-4 text-base whitespace-normal justify-start', getButtonClass(option))}
              onClick={() => handleAnswerSelect(option)}
              disabled={isAnswered}
            >
              <div className="flex items-center w-full">
                <span className="flex-grow">{option}</span>
                {isAnswered && option === currentQuestion.correctAnswer && <CheckCircle className="h-5 w-5 ml-2" />}
                {isAnswered && option === selectedAnswer && option !== currentQuestion.correctAnswer && <XCircle className="h-5 w-5 ml-2" />}
              </div>
            </Button>
          ))}
        </div>
      </CardContent>
      <CardFooter className="justify-end">
        {isAnswered ? (
          <Button onClick={handleNextQuestion}>
            {currentQuestionIndex === items.length - 1 ? 'Finish' : 'Next Question'}
          </Button>
        ) : (
          <Button onClick={handleCheckAnswer} disabled={!selectedAnswer}>
            Check Answer
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
