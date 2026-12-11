import type { DatabaseSync } from 'node:sqlite';

export interface AuditInput {
  actor: string;
  action: string;
  targetType: string;
  targetId?: string | number | null;
  ipAddress: string;
  meta?: Record<string, unknown>;
}

export function recordAudit(db: DatabaseSync, entry: AuditInput): void {
  db.prepare(`
    INSERT INTO audit_logs (actor, action, target_type, target_id, ip_address, meta_json)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(
    entry.actor,
    entry.action,
    entry.targetType,
    entry.targetId != null ? String(entry.targetId) : null,
    entry.ipAddress,
    JSON.stringify(entry.meta ?? {}),
  );
}
