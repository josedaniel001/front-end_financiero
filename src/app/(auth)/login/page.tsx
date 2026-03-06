'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { saveSession } from '@/lib/auth/session';
import { demoSession } from '@/lib/mocks/seeds';

export default function LoginPage(): JSX.Element {
  const [username, setUsername] = useState('admin.coop');
  const [password, setPassword] = useState('demo123');
  const router = useRouter();

  const onSubmit = (event: React.FormEvent): void => {
    event.preventDefault();
    if (!username || !password) return;
    saveSession({ ...demoSession, username });
    router.push('/dashboard');
  };

  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
      <form className="card grid" style={{ minWidth: 360 }} onSubmit={onSubmit}>
        <h1>Ingreso al sistema</h1>
        <input className="input" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Usuario" />
        <input className="input" value={password} type="password" onChange={(e) => setPassword(e.target.value)} placeholder="Contraseña" />
        <button className="btn btn-primary" type="submit">Ingresar</button>
      </form>
    </main>
  );
}
