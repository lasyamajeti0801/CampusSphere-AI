import { resolve } from 'node:path';

export function loadConfig(overrides = {}) {
  const rootDir = resolve(process.cwd());
  return {
    port: Number(overrides.port ?? process.env.PORT ?? 3000),
    host: overrides.host ?? process.env.HOST ?? '127.0.0.1',
    dbPath: overrides.dbPath ?? process.env.DB_PATH ?? resolve(rootDir, 'campussphere.db'),
    tokenSecret: overrides.tokenSecret ?? process.env.TOKEN_SECRET ?? 'campussphere-dev-signing-secret',
    env: overrides.env ?? process.env.NODE_ENV ?? 'development',
    rootDir,
  };
}
