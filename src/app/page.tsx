'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { NaijaLangLogo } from '@/components/icons/naijalang-logo';
import { Globe, Users, Target, ArrowRight } from 'lucide-react';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';

export default function LandingPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && user) {
      router.push('/dashboard');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || (!isUserLoading && user)) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <NaijaLangLogo className="h-12 w-12 text-primary animate-pulse" />
          <p className="text-muted-foreground">Loading your learning journey...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="px-4 lg:px-6 h-16 flex items-center shadow-sm">
        <Link href="/" className="flex items-center justify-center gap-2">
          <NaijaLangLogo className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold font-headline tracking-tight">NaijaLang</span>
        </Link>
        <nav className="ml-auto flex gap-2 sm:gap-4">
          <Button asChild variant="ghost">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Get Started</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-muted/20">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-24 items-center">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-4">
                  <h1 className="text-4xl font-bold tracking-tighter font-headline sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                    Unlock Nigeria's Languages
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Learn Yoruba, Hausa, and Igbo with interactive lessons, AI-powered feedback, and a vibrant community.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/signup">Start Learning for Free <ArrowRight className="ml-2"/></Link>
                  </Button>
                </div>
              </div>
              <Image
                src="https://picsum.photos/seed/langhero/600/600"
                width="600"
                height="600"
                alt="Hero"
                data-ai-hint="language learning app"
                className="mx-auto aspect-square overflow-hidden rounded-xl object-cover shadow-2xl"
              />
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Why NaijaLang?</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  We've built a platform to make learning Nigerian languages fun, effective, and accessible to everyone.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 py-12 sm:grid-cols-1 md:grid-cols-3 md:gap-12">
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 flex flex-col justify-center space-y-4 items-center text-center">
                  <div className="p-4 bg-primary/10 rounded-full">
                    <Globe className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold">Three Languages</h3>
                  <p className="text-muted-foreground">
                    Master Yoruba, Hausa, and Igbo, all in one place. Our curriculum is designed by experts for all levels.
                  </p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 flex flex-col justify-center space-y-4 items-center text-center">
                   <div className="p-4 bg-primary/10 rounded-full">
                    <Target className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold">AI Pronunciation Coach</h3>
                  <p className="text-muted-foreground">
                    Get instant feedback on your pronunciation to sound like a native speaker faster than ever.
                  </p>
                </CardContent>
              </Card>
               <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 flex flex-col justify-center space-y-4 items-center text-center">
                  <div className="p-4 bg-primary/10 rounded-full">
                    <Users className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold">Community Leaderboard</h3>
                  <p className="text-muted-foreground">
                    Compete with friends and other learners. Earn points, unlock badges, and climb the ranks.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 NaijaLang. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4">
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
