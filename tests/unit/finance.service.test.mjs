import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { FinanceService } from '../../server/modules/finance/finance.service.mjs';

test('finance service: core domain workflow succeeds', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const service = new FinanceService(db);
  const u = Number(db.prepare("INSERT INTO users (email, password_hash, full_name) VALUES ('fin@c.edu','x:y','Fin')").run().lastInsertRowid);
  service.postEntry({ studentUserId: u, entryType: 'charge', amountCents: 500000, description: 'Fall Tuition' });
  service.postEntry({ studentUserId: u, entryType: 'scholarship', amountCents: 200000, description: 'Merit Grant' });
  service.postEntry({ studentUserId: u, entryType: 'payment', amountCents: 100000, description: 'ACH Payment' });
  assert.equal(service.getBalance(u).balanceDueCents, 200000);
  db.close();
});
