'use client';

import type { UserSession, Permission } from '@/types/auth';
import { demoSession } from '@/lib/mocks/seeds';

const SESSION_KEY = 'coop_session';

export function saveSession(session: UserSession): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
}

export function getSession(): UserSession | null {
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) {
    return demoSession;
  }

  return JSON.parse(raw) as UserSession;
}

export function hasPermission(permission: Permission, session: UserSession | null): boolean {
  if (!session) return false;
  return session.permissions.includes(permission);
}
