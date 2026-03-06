'use client';

import { hasPermission } from '@/lib/auth/session';
import { useSession } from '@/hooks/use-session';
import type { Permission } from '@/types/auth';

export function PermissionGuard({ permission, children }: { permission: Permission; children: React.ReactNode }): JSX.Element {
  const { session } = useSession();

  if (!hasPermission(permission, session)) {
    return <div className="card">No tienes permisos para acceder a esta sección.</div>;
  }

  return <>{children}</>;
}
