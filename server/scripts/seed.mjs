import { createApp } from '../app.mjs';

const app = createApp();
console.log(
  JSON.stringify({
    status: 'seeded',
    migrations: app.migrationResult.applied.length + app.migrationResult.skipped.length,
  }),
);
await app.close();
