'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, User, Trophy, BookOpen } from 'lucide-react';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { TrilinguaLogo } from '@/components/icons/trilingua-logo';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getUserProfile } from '@/lib/data';

const getPageTitle = (pathname: string) => {
  if (pathname === '/') return 'Dashboard';
  if (pathname.startsWith('/learn')) {
    const parts = pathname.split('/');
    if (parts.length >= 3) {
      const lang = parts[2];
      return `Learn ${lang.charAt(0).toUpperCase() + lang.slice(1)}`;
    }
    return 'Learn';
  }
  if (pathname === '/profile') return 'My Profile';
  if (pathname === '/leaderboard') return 'Leaderboard';
  return 'TriLingua';
};

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [user, setUser] = React.useState<ReturnType<typeof getUserProfile> | null>(null);

  React.useEffect(() => {
    setUser(getUserProfile());
  }, []);

  const navItems = [
    { href: '/', icon: Home, label: 'Dashboard' },
    { href: '/profile', icon: User, label: 'Profile' },
    { href: '/leaderboard', icon: Trophy, label: 'Leaderboard' },
  ];

  const pageTitle = getPageTitle(pathname);

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2 p-2">
            <TrilinguaLogo className="h-8 w-8 text-primary" />
            <h2 className="text-xl font-bold font-headline tracking-tight">
              TriLingua
            </h2>
          </div>
        </SidebarHeader>

        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={
                    item.href === '/'
                      ? pathname === item.href
                      : pathname.startsWith(item.href)
                  }
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>

        <Separator />

        <SidebarFooter>
          {user && (
            <Link href="/profile" className="w-full">
              <div className="flex items-center gap-3 rounded-md p-2 hover:bg-sidebar-accent transition-colors">
                <Avatar className="h-9 w-9">
                  <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint="profile avatar" />
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{user.name}</span>
                  <span className="text-xs text-muted-foreground">{user.points} points</span>
                </div>
              </div>
            </Link>
          )}
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 sm:px-6">
          <SidebarTrigger className="md:hidden" />
          <h1 className="text-2xl font-bold font-headline">{pageTitle}</h1>
        </header>
        <main className="flex-1 p-4 sm:p-6 bg-background/95">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
