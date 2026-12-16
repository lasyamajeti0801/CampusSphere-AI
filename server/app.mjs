import http from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
import { loadConfig } from './config.mjs';
import { createDatabase } from './db/connection.mjs';
import { runMigrations } from './db/migrator.mjs';
import { Router, sendJson } from './http/router.mjs';
import { createAuthMiddleware } from './http/authMiddleware.mjs';
import { registerModules, REGISTERED_MODULES } from './modules/registry.mjs';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

function serveStatic(frontendDir, req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') return false;
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  let relPath = decodeURIComponent(url.pathname);
  if (relPath === '/' || !relPath.includes('.')) {
    if (!relPath.startsWith('/api/')) {
      relPath = '/index.html';
    } else {
      return false;
    }
  }

  const safePath = normalize(relPath).replace(/^(\.\.[/\\])+/, '');
  const fullPath = resolve(frontendDir, `.${safePath}`);
  if (!fullPath.startsWith(resolve(frontendDir))) {
    return false;
  }

  if (!existsSync(fullPath) || !statSync(fullPath).isFile()) {
    return false;
  }

  const ext = extname(fullPath);
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const content = readFileSync(fullPath);
  res.writeHead(200, {
    'Content-Type': contentType,
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(req.method === 'HEAD' ? undefined : content);
  return true;
}

export function createApp(overrides = {}) {
  const config = loadConfig(overrides);
  const db = createDatabase(config.dbPath);
  const migrationsDir = join(config.rootDir, 'server', 'migrations');
  const migrationResult = runMigrations(db, migrationsDir);

  const router = new Router();
  router.use(createAuthMiddleware(config));

  router.get('/api/health', () => ({
    status: 'ok',
    service: 'CampusSphere AI',
    modulesCount: REGISTERED_MODULES.length,
    migrationsApplied: migrationResult.applied.length + migrationResult.skipped.length,
    timestamp: new Date().toISOString(),
  }));

  router.get('/api/modules', () => ({
    modules: REGISTERED_MODULES.map((m) => ({
      id: m.id,
      name: m.name,
      category: m.category,
      routePrefix: m.routePrefix,
    })),
  }));

  const context = { db, config };
  registerModules(router, context);

  const frontendDir = join(config.rootDir, 'frontend');
  const server = http.createServer(async (req, res) => {
    const handled = await router.handle(req, res, context);
    if (handled) return;

    if (serveStatic(frontendDir, req, res)) return;

    sendJson(res, 404, {
      error: {
        code: 'NOT_FOUND',
        message: `Route not found: ${req.method} ${req.url}`,
      },
    });
  });

  return {
    server,
    db,
    config,
    router,
    migrationResult,
    listen(port = config.port, host = config.host) {
      return new Promise((resolveListen) => {
        server.listen(port, host, () => {
          const addr = server.address();
          resolveListen(addr);
        });
      });
    },
    close() {
      return new Promise((resolveClose) => {
        server.closeAllConnections?.();
        server.close(() => {
          try {
            db.close();
          } catch {
            // ignore if already closed
          }
          resolveClose();
        });
      });
    },
  };
}
