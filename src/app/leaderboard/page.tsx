'use client';
import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Crown } from 'lucide-react';
import ProtectedPage from '@/components/auth/protected-page';
import { useFirebase, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import type { UserProfile } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

function Leaderboard() {
  const { firestore } = useFirebase();

  const leaderboardQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'users'), orderBy('points', 'desc'), limit(10));
  }, [firestore]);

  const { data: leaderboard, isLoading } = useCollection<UserProfile>(leaderboardQuery);

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'text-yellow-500';
    if (rank === 2) return 'text-gray-400';
    if (rank === 3) return 'text-orange-600';
    return 'text-muted-foreground';
  };
  
  if (isLoading) {
      return (
          <Card>
              <CardHeader>
                  <CardTitle className="font-headline">Leaderboard</CardTitle>
                  <CardDescription>See who's at the top of their game.</CardDescription>
              </CardHeader>
              <CardContent>
                  <Table>
                      <TableHeader>
                          <TableRow>
                              <TableHead className="w-[80px]">Rank</TableHead>
                              <TableHead>User</TableHead>
                              <TableHead className="text-right">Points</TableHead>
                          </TableRow>
                      </TableHeader>
                      <TableBody>
                          {Array.from({ length: 5 }).map((_, i) => (
                              <TableRow key={i}>
                                  <TableCell><Skeleton className="h-6 w-6" /></TableCell>
                                  <TableCell>
                                      <div className="flex items-center gap-3">
                                          <Skeleton className="h-10 w-10 rounded-full" />
                                          <Skeleton className="h-4 w-[100px]" />
                                      </div>
                                  </TableCell>
                                  <TableCell className="text-right"><Skeleton className="h-4 w-[50px] ml-auto" /></TableCell>
                              </TableRow>
                          ))}
                      </TableBody>
                  </Table>
              </CardContent>
          </Card>
      );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Leaderboard</CardTitle>
        <CardDescription>See who's at the top of their game.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Rank</TableHead>
              <TableHead>User</TableHead>
              <TableHead className="text-right">Points</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leaderboard?.map((user, index) => (
              <TableRow key={user.id}>
                <TableCell className="font-bold text-lg">
                  <span className={getRankColor(index + 1)}>
                    {index + 1 === 1 ? <Crown className="inline-block h-5 w-5 -mt-1" /> : index + 1}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={user.avatarUrl} data-ai-hint="profile avatar" />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{user.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right font-semibold text-primary">{user.points.toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}


export default function LeaderboardPage() {
    return (
        <ProtectedPage>
            <Leaderboard />
        </ProtectedPage>
    );
}
