export function logInfo(message: string, context?: Record<string, unknown>): void {
  console.info(`[INFO] ${message}`, context ?? {});
}

export function logError(message: string, context?: Record<string, unknown>): void {
  console.error(`[ERROR] ${message}`, context ?? {});
}
