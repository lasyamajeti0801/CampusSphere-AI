import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { HousingService } from '../../server/modules/housing/housing.service.mjs';

test('housing service: core domain workflow succeeds', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const service = new HousingService(db);
  const u = Number(db.prepare("INSERT INTO users (email, password_hash, full_name) VALUES ('h1@c.edu','x:y','H1')").run().lastInsertRowid);
  const room = service.createRoom({ building: 'Oak Hall', roomNumber: '304', bedCapacity: 1 });
  const a = service.assignStudent({ roomId: room.id, studentUserId: u, mealPlanTier: 'unlimited' });
  assert.equal(a.meal_plan_tier, 'unlimited');
  const tick = service.createTicket({ roomId: room.id, reporterUserId: u, issue: 'AC filter check' });
  assert.equal(tick.status, 'open');
  db.close();
});
