import { LanguageCard } from '@/components/language/language-card';
import { getLanguages } from '@/lib/data';

export default function DashboardPage() {
  const languages = getLanguages();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Choose a language</h1>
        <p className="text-muted-foreground">
          Select a language to start your learning journey.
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
