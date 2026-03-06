import { logInfo } from '@/lib/logging/logger';

export function registerAudit(action: string, actor: string, entity: string): void {
  logInfo('audit_event', { action, actor, entity, timestamp: new Date().toISOString() });
}
