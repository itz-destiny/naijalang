'use client';

import * as React from 'react';
import { getPronunciationFeedback } from '@/ai/flows/pronunciation-feedback';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mic, StopCircle, Loader2, ChevronLeft, ChevronRight, AlertCircle, Sparkles } from 'lucide-react';
import type { Language, PronunciationPhrase } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';
import { Badge } from '../ui/badge';

type Props = {
  phrases: PronunciationPhrase[];
  language: Language['slug'];
};

export function PronunciationPractice({ phrases, language }: Props) {
  const [currentPhraseIndex, setCurrentPhraseIndex] = React.useState(0);
  const [isRecording, setIsRecording] = React.useState(false);
  const [isFetchingFeedback, setIsFetchingFeedback] = React.useState(false);
  const [feedback, setFeedback] = React.useState<{ feedback: string; score: number } | null>(null);
  const mediaRecorderRef = React.useRef<MediaRecorder | null>(null);
  const audioChunksRef = React.useRef<Blob[]>([]);
  const { toast } = useToast();

  const currentPhrase = phrases[currentPhraseIndex]?.phrase;

  const startRecording = async () => {
    setFeedback(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.addEventListener('dataavailable', (event) => {
        audioChunksRef.current.push(event.data);
      });

      mediaRecorderRef.current.addEventListener('stop', handleRecordingStop);

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (err) {
      console.error('Error accessing microphone:', err);
      toast({
        variant: 'destructive',
        title: 'Microphone Error',
        description: 'Could not access the microphone. Please check your browser permissions.',
      });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleRecordingStop = () => {
    setIsFetchingFeedback(true);
    const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
    
    const reader = new FileReader();
    reader.readAsDataURL(audioBlob);
    reader.onloadend = async () => {
      const base64Audio = reader.result as string;
      try {
        const result = await getPronunciationFeedback({
          language,
          phrase: currentPhrase,
          audioDataUri: base64Audio,
        });
        setFeedback(result);
      } catch (error) {
        console.error('Error getting feedback:', error);
        toast({
          variant: 'destructive',
          title: 'AI Feedback Error',
          description: 'Could not get feedback from the AI. Please try again.',
        });
      } finally {
        setIsFetchingFeedback(false);
      }
    };
  };
  
  const handleNext = () => {
    if (currentPhraseIndex < phrases.length - 1) {
      setCurrentPhraseIndex(currentPhraseIndex + 1);
      setFeedback(null);
    }
  };

  const handlePrev = () => {
    if (currentPhraseIndex > 0) {
      setCurrentPhraseIndex(currentPhraseIndex - 1);
      setFeedback(null);
    }
  };


  if (!phrases || phrases.length === 0) {
    return (
        <Card>
            <CardContent className="pt-6 text-center text-muted-foreground">
                <AlertCircle className="mx-auto h-12 w-12 mb-4 text-primary" />
                <h3 className="text-xl font-semibold">No Pronunciation Practice</h3>
                <p>There are no practice phrases in this lesson.</p>
            </CardContent>
        </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="font-headline">Pronunciation Practice</CardTitle>
        <CardDescription>
          Record yourself saying the phrase and get instant feedback.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center p-8 bg-muted rounded-lg">
          <p className="text-3xl font-bold font-headline text-primary">
            "{currentPhrase}"
          </p>
        </div>
        <div className="flex justify-center">
          <Button
            size="lg"
            className="rounded-full h-20 w-20"
            onClick={isRecording ? stopRecording : startRecording}
            disabled={isFetchingFeedback}
          >
            {isFetchingFeedback ? (
              <Loader2 className="h-8 w-8 animate-spin" />
            ) : isRecording ? (
              <StopCircle className="h-8 w-8" />
            ) : (
              <Mic className="h-8 w-8" />
            )}
          </Button>
        </div>
        {feedback && (
          <Card className="bg-background">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline"><Sparkles className="text-accent h-5 w-5"/>AI Feedback</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="italic">"{feedback.feedback}"</p>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="font-semibold">Accuracy Score</span>
                  <Badge variant={feedback.score > 0.7 ? 'default' : 'destructive'} className="bg-primary">{Math.round(feedback.score * 100)}%</Badge>
                </div>
                <Progress value={feedback.score * 100} className="h-3" />
              </div>
            </CardContent>
          </Card>
        )}
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={handlePrev} disabled={currentPhraseIndex === 0}>
          <ChevronLeft className="mr-2 h-4 w-4" /> Previous
        </Button>
        <span className="text-sm text-muted-foreground">
            {currentPhraseIndex + 1} / {phrases.length}
        </span>
        <Button variant="outline" onClick={handleNext} disabled={currentPhraseIndex === phrases.length - 1}>
          Next <ChevronRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
