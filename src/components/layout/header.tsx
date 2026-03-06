'use client';

import { useRouter } from 'next/navigation';
import { useSession } from '@/hooks/use-session';

export function Header(): JSX.Element {
  const { session, logout } = useSession();
  const router = useRouter();

  const onLogout = (): void => {
    logout();
    router.push('/login');
  };

  return (
    <header className="header">
      <div>
        <strong>{session?.username ?? 'Invitado'}</strong>
        <div className="badge">{session?.role ?? '-'}</div>
      </div>
      <button className="btn btn-danger" onClick={onLogout}>
        Cerrar sesión
      </button>
    </header>
  );
}
