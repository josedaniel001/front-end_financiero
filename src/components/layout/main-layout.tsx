'use client';

import { Sidebar } from './sidebar';
import { Header } from './header';
import { useSession } from '@/hooks/use-session';

export function MainLayout({ children }: { children: React.ReactNode }): JSX.Element {
  const { session } = useSession();

  return (
    <div className="layout">
      <Sidebar session={session} />
      <main className="content">
        <Header />
        {children}
      </main>
    </div>
  );
}
