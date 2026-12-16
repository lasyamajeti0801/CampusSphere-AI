import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { LibraryService } from '../../server/modules/library/library.service.mjs';

test('library service: core domain workflow succeeds', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const service = new LibraryService(db);
  const u = Number(db.prepare("INSERT INTO users (email, password_hash, full_name) VALUES ('lib@c.edu','x:y','Lib')").run().lastInsertRowid);
  const item = service.addItem({ isbnOrCode: '978-0262033848', title: 'CLRS Algorithms', author: 'Cormen', copies: 1 });
  const loan = service.checkout({ itemId: item.id, userId: u });
  assert.equal(loan.item_id, item.id);
  assert.throws(() => service.checkout({ itemId: item.id, userId: u }));
  db.close();
});
