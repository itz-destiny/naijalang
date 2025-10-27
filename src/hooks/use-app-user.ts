
'use client';

import { useMemo } from 'react';
import { useUser, useDoc, useFirebase, useMemoFirebase } from '@/firebase';
import type { UserProfile, AppUser } from '@/lib/types';
import { doc } from 'firebase/firestore';

export const useAppUser = (): { user: AppUser | null, isLoading: boolean } => {
    const { user: authUser, isUserLoading: isAuthUserLoading } = useUser();
    const { firestore } = useFirebase();

    const userProfileRef = useMemoFirebase(() => {
        if (!firestore || !authUser) return null;
        return doc(firestore, 'users', authUser.uid);
    }, [firestore, authUser]);

    const { data: userProfile, isLoading: isProfileLoading } = useDoc<UserProfile>(userProfileRef);

    const appUser = useMemo<AppUser | null>(() => {
        if (!authUser) return null;
        return {
            authUser,
            profile: userProfile,
        };
    }, [authUser, userProfile]);

    const isLoading = isAuthUserLoading || (!!authUser && isProfileLoading);

    return { user: appUser, isLoading };
};
