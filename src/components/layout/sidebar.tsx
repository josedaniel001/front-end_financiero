'use client';

import Link from 'next/link';
import { modules } from '@/config/modules';
import { hasPermission } from '@/lib/auth/session';
import type { UserSession } from '@/types/auth';

export function Sidebar({ session }: { session: UserSession | null }): JSX.Element {
  return (
    <aside className="sidebar">
      <h2>Cooperativa</h2>
      <nav className="grid" style={{ marginTop: '1rem' }}>
        {modules
          .filter((item) => hasPermission(item.requiredPermission, session))
          .map((item) => (
            <Link key={item.key} href={item.href}>
              {item.title}
            </Link>
          ))}
      </nav>
    </aside>
  );
}
