import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Language } from '@/lib/types';
import { ArrowRight } from 'lucide-react';

type LanguageCardProps = {
  language: Language;
};

export function LanguageCard({ language }: LanguageCardProps) {
  return (
    <Card className="flex flex-col hover:shadow-lg transition-shadow duration-300 group">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 font-headline text-2xl">
          <span className="text-4xl">{language.flag}</span>
          {language.name}
        </CardTitle>
        <CardDescription>{language.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow"></CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/learn/${language.slug}`}>
            Start Learning
            <ArrowRight className="ml-2 h-4 w-4 transform transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
