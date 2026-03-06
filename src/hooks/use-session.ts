'use client';

import { useEffect, useState } from 'react';
import type { UserSession } from '@/types/auth';
import { clearSession, getSession } from '@/lib/auth/session';

export function useSession(): { session: UserSession | null; logout: () => void } {
  const [session, setSession] = useState<UserSession | null>(null);

  useEffect(() => {
    setSession(getSession());
  }, []);

  const logout = (): void => {
    clearSession();
    setSession(null);
  };

  return { session, logout };
}
