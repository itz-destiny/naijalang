'use client';

import * as React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getLanguages, getLessonsByLanguage } from '@/lib/data';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Label } from '@/components/ui/label';
import ProtectedPage from '@/components/auth/protected-page';
import { useAppUser } from '@/hooks/use-app-user';

function Profile() {
  const { user: appUser, isLoading } = useAppUser();
  const [difficulty, setDifficulty] = React.useState('beginner');

  React.useEffect(() => {
    const savedDifficulty = localStorage.getItem('trilingua_difficulty') || 'beginner';
    setDifficulty(savedDifficulty);
  }, []);

  const handleDifficultyChange = (value: string) => {
    setDifficulty(value);
    localStorage.setItem('trilingua_difficulty', value);
  };

  if (isLoading || !appUser?.profile) {
    return <div>Loading profile...</div>;
  }
  
  const { profile } = appUser;
  const languages = getLanguages();
  
  const getProgressPercentage = (languageSlug: string) => {
    const totalLessons = getLessonsByLanguage(languageSlug).length;
    if (totalLessons === 0) return 0;
    const completedLessons = profile.progress?.[languageSlug]?.length ?? 0;
    return Math.round((completedLessons / totalLessons) * 100);
  };
  
  const getLevel = (percentage: number) => {
      return Math.floor(percentage / 20) + 1;
  }

  const progressData = languages.map(lang => {
      const percentage = getProgressPercentage(lang.slug);
      return {
          language: lang.name,
          level: getLevel(percentage),
          percentage,
      }
  });


  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-1 flex flex-col gap-8">
        <Card>
          <CardContent className="pt-6 flex flex-col items-center gap-4">
            <Avatar className="h-24 w-24 border-4 border-primary">
              <AvatarImage src={profile.avatarUrl} data-ai-hint="profile avatar" />
              <AvatarFallback className="text-3xl">{profile.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="text-center">
              <h2 className="text-2xl font-bold font-headline">{profile.name}</h2>
              <p className="text-primary font-semibold">{profile.points.toLocaleString()} points</p>
            </div>
          </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Settings</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-2">
                    <Label htmlFor="difficulty-select">Difficulty Level</Label>
                    <Select value={difficulty} onValueChange={handleDifficultyChange}>
                        <SelectTrigger id="difficulty-select" className="w-full">
                            <SelectValue placeholder="Select difficulty" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="beginner">Beginner</SelectItem>
                            <SelectItem value="intermediate">Intermediate</SelectItem>
                            <SelectItem value="advanced">Advanced</SelectItem>
                        </SelectContent>
                    </Select>
                    <p className="text-sm text-muted-foreground">Adjust the pace and difficulty of lessons.</p>
                </div>
            </CardContent>
        </Card>
      </div>
      <div className="md:col-span-2 flex flex-col gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">My Progress</CardTitle>
            <CardDescription>Your learning journey across languages.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {progressData.map((lang) => (
              <div key={lang.language}>
                <div className="flex justify-between mb-1">
                  <h3 className="font-semibold">{lang.language}</h3>
                  <p className="text-sm text-muted-foreground">Level {lang.level}</p>
                </div>
                <Progress value={lang.percentage} className="h-3" />
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">My Badges</CardTitle>
            <CardDescription>Achievements you've unlocked.</CardDescription>
          </CardHeader>
          <CardContent>
            <TooltipProvider>
              <div className="flex flex-wrap gap-4">
                {profile.badges.map((badge) => (
                  <Tooltip key={badge.name}>
                    <TooltipTrigger>
                      <Badge variant="outline" className="p-2 flex gap-2 items-center text-lg bg-accent/20 border-accent">
                         {/* This will not render icon correctly, needs to be fixed if badges are dynamic */}
                      </Badge>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="font-bold">{badge.name}</p>
                      <p>{badge.description}</p>
                    </TooltipContent>
                  </Tooltip>
                ))}
                 {profile.badges.length === 0 && (
                    <p className="text-muted-foreground">No badges yet. Keep learning to earn them!</p>
                 )}
              </div>
            </TooltipProvider>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function ProfilePage() {
    return (
        <ProtectedPage>
            <Profile />
        </ProtectedPage>
    );
}
