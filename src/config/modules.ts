import type { Permission } from '@/types/auth';

export interface ModuleNavItem {
  key: string;
  title: string;
  href: string;
  requiredPermission: Permission;
}

export const modules: ModuleNavItem[] = [
  { key: 'dashboard', title: 'Dashboard', href: '/dashboard', requiredPermission: 'dashboard:view' },
  { key: 'asociados', title: 'Asociados', href: '/asociados', requiredPermission: 'asociados:view' }
];
