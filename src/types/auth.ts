export type Role = 'admin' | 'analista' | 'cajero';

export type Permission =
  | 'dashboard:view'
  | 'asociados:view'
  | 'asociados:create'
  | 'asociados:edit'
  | 'asociados:delete';

export interface UserSession {
  userId: string;
  username: string;
  role: Role;
  permissions: Permission[];
  token: string;
}
