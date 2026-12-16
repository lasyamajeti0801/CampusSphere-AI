import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { AnalyticsService } from '../../server/modules/analytics/analytics.service.mjs';

test('analytics service: core domain workflow succeeds', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const service = new AnalyticsService(db);
  const u = Number(db.prepare("INSERT INTO users (email, password_hash, full_name) VALUES ('ana@c.edu','x:y','Ana')").run().lastInsertRowid);
  const res = service.assessRetentionRisk({ studentUserId: u, attendanceRate: 62, gpa: 1.8, missedAssignments: 3 });
  assert.equal(res.risk_tier, 'high');
  assert.ok(res.factors.includes('low_attendance'));
  db.close();
});
