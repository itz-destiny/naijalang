'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Home, User, Trophy, Moon, Sun, LogOut } from 'lucide-react';
import { getAuth, signOut } from 'firebase/auth';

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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useTheme } from 'next-themes';
import { Button } from '../ui/button';
import { useUser, useFirebase } from '@/firebase';
import { getUserProfile } from '@/lib/data';

const getPageTitle = (pathname: string) => {
  if (pathname === '/dashboard') return 'Dashboard';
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
  const { user: authUser, isUserLoading } = useUser();
  const router = useRouter();
  const { auth } = useFirebase();

  const [user, setUser] = React.useState<ReturnType<typeof getUserProfile> | null>(null);
  const { setTheme } = useTheme();

  React.useEffect(() => {
    if (!isUserLoading && !authUser) {
      router.push('/login');
    }
    if(authUser) {
        setUser(getUserProfile());
    }
  }, [authUser, isUserLoading, router]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push('/');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const navItems = [
    { href: '/dashboard', icon: Home, label: 'Dashboard' },
    { href: '/profile', icon: User, label: 'Profile' },
    { href: '/leaderboard', icon: Trophy, label: 'Leaderboard' },
  ];

  const pageTitle = getPageTitle(pathname);

  if (isUserLoading || !authUser || !user) {
    return (
        <div className="flex h-screen w-full items-center justify-center">
            <div className="text-center">
                <h1 className="text-2xl font-bold">Loading...</h1>
                <p className="text-muted-foreground">Preparing your learning experience.</p>
            </div>
        </div>
    );
  }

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
                    item.href === '/dashboard'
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
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                 <Button variant="ghost" className="w-full justify-start p-2 h-auto">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint="profile avatar" />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col items-start">
                        <span className="text-sm font-medium">{user.name}</span>
                        <span className="text-xs text-muted-foreground">{user.points} points</span>
                      </div>
                    </div>
                  </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 mb-2 ml-2" side="top" align="start">
                <DropdownMenuItem asChild>
                  <Link href="/profile">
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                 <DropdownMenuItem onClick={() => setTheme('light')}>
                  <Sun className="mr-2 h-4 w-4" />
                  <span>Light</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme('dark')}>
                  <Moon className="mr-2 h-4 w-4" />
                  <span>Dark</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Logout</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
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
