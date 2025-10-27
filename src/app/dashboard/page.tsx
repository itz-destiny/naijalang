
'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { getLanguages, getLessonsByLanguage, getMockUserProfile } from '@/lib/data';
import type { Language } from '@/lib/types';
import { LanguageCard } from '@/components/language/language-card';
import { Progress } from '@/components/ui/progress';
import ProtectedPage from '@/components/auth/protected-page';
import { useProgress } from '@/hooks/use-progress';
import { useUser } from '@/firebase';

function Dashboard() {
  const { user } = useUser();
  const languages = getLanguages();
  const { getCompletedLessonsCount } = useProgress();


  const getProgressPercentage = (languageSlug: string) => {
    const totalLessons = getLessonsByLanguage(languageSlug).length;
    if (totalLessons === 0) return 0;
    const completedLessons = getCompletedLessonsCount(languageSlug);
    return Math.round((completedLessons / totalLessons) * 100);
  };

  const progressData = languages.map(lang => ({
      language: lang.name,
      percentage: getProgressPercentage(lang.slug)
  }));


  const chartData = progressData.map((p) => ({
    name: p.language,
    Progress: p.percentage,
  }));

  const chartConfig = {
    Progress: {
      label: "Progress",
      color: "hsl(var(--primary))",
    },
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Welcome back, {user?.displayName}!</h1>
        <p className="text-muted-foreground">You're doing great. Keep up the momentum!</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle className="font-headline">Overall Progress</CardTitle>
            <CardDescription>Your lesson completion percentage across all languages.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
              <BarChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="name" tickLine={false} tickMargin={10} axisLine={false} />
                <YAxis />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar dataKey="Progress" fill="var(--color-Progress)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle className="font-headline">Languages</CardTitle>
                <CardDescription>Your current progress in each language.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {progressData.map((langProgress) => (
                    <div key={langProgress.language}>
                        <div className="flex justify-between mb-1">
                            <h3 className="font-semibold">{langProgress.language}</h3>
                            <p className="text-sm text-primary font-bold">{langProgress.percentage}%</p>
                        </div>
                        <Progress value={langProgress.percentage} className="h-2" />
                    </div>
                ))}
            </CardContent>
        </Card>
      </div>
      
       <div>
        <h2 className="text-2xl font-bold tracking-tight font-headline">Continue Learning</h2>
        <p className="text-muted-foreground">
          Select a language to start or continue your learning journey.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {languages.map((lang) => (
          <LanguageCard key={lang.name} language={lang} />
        ))}
      </div>
    </div>
  );
}


export default function DashboardPage() {
    return (
        <ProtectedPage>
            <Dashboard />
        </ProtectedPage>
    );
}
