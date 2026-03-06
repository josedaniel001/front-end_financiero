import type { Asociado } from '@/types/asociado';
import type { UserSession } from '@/types/auth';

export const demoSession: UserSession = {
  userId: 'u-001',
  username: 'admin.coop',
  role: 'admin',
  token: 'mock-token-admin',
  permissions: ['dashboard:view', 'asociados:view', 'asociados:create', 'asociados:edit', 'asociados:delete']
};

export const asociadosSeed: Asociado[] = [
  {
    id: 'a-001', documento: '1001001001', nombres: 'María', apellidos: 'Gómez', email: 'maria@coop.local',
    telefono: '3001112233', direccion: 'Calle 10 #20-30', fechaIngreso: '2025-01-10', estado: 'activo', scoreRiesgo: 15
  },
  {
    id: 'a-002', documento: '1001001002', nombres: 'Jorge', apellidos: 'Pérez', email: 'jorge@coop.local',
    telefono: '3004445566', direccion: 'Carrera 15 #22-11', fechaIngreso: '2024-11-03', estado: 'suspendido', scoreRiesgo: 68
  }
];
