import { AppError, BadRequestError } from './errors.mjs';

function compilePattern(pattern) {
  const keys = [];
  const escaped = pattern
    .split('/')
    .map((segment) => {
      if (segment.startsWith(':')) {
        keys.push(segment.slice(1));
        return '([^/]+)';
      }
      return segment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    })
    .join('/');
  return {
    regex: new RegExp(`^${escaped}$`),
    keys,
  };
}

export async function readJsonBody(req, maxBytes = 1024 * 1024) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > maxBytes) {
      throw new BadRequestError('Request body exceeds maximum size');
    }
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    throw new BadRequestError('Malformed JSON body');
  }
}

export function sendJson(res, statusCode, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    ...extraHeaders,
  });
  res.end(body);
}

export class Router {
  constructor() {
    this.routes = [];
    this.middlewares = [];
  }

  use(fn) {
    this.middlewares.push(fn);
  }

  register(method, pattern, handler, options = {}) {
    const compiled = compilePattern(pattern);
    this.routes.push({
      method: method.toUpperCase(),
      pattern,
      ...compiled,
      handler,
      options,
    });
  }

  get(pattern, handler, options) {
    this.register('GET', pattern, handler, options);
  }

  post(pattern, handler, options) {
    this.register('POST', pattern, handler, options);
  }

  put(pattern, handler, options) {
    this.register('PUT', pattern, handler, options);
  }

  patch(pattern, handler, options) {
    this.register('PATCH', pattern, handler, options);
  }

  delete(pattern, handler, options) {
    this.register('DELETE', pattern, handler, options);
  }

  match(method, pathname) {
    const upper = method.toUpperCase();
    for (const route of this.routes) {
      if (route.method !== upper) continue;
      const match = pathname.match(route.regex);
      if (!match) continue;
      const params = {};
      route.keys.forEach((key, idx) => {
        params[key] = decodeURIComponent(match[idx + 1]);
      });
      return { route, params };
    }
    return null;
  }

  async handle(req, res, baseContext = {}) {
    try {
      const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
      const pathname = url.pathname;
      const query = Object.fromEntries(url.searchParams.entries());
      const matched = this.match(req.method, pathname);

      if (!matched) {
        return false;
      }

      const body = ['POST', 'PUT', 'PATCH'].includes(req.method.toUpperCase())
        ? await readJsonBody(req)
        : {};

      const ctx = {
        ...baseContext,
        req,
        res,
        url,
        pathname,
        query,
        params: matched.params,
        body,
        routeOptions: matched.route.options,
        user: null,
      };

      for (const mw of this.middlewares) {
        await mw(ctx);
      }

      const result = await matched.route.handler(ctx);
      if (!res.writableEnded) {
        if (result === undefined || result === null) {
          sendJson(res, 204, null);
        } else if (typeof result === 'object' && 'statusCode' in result && 'data' in result) {
          sendJson(res, result.statusCode, result.data, result.headers || {});
        } else {
          sendJson(res, 200, result);
        }
      }
      return true;
    } catch (err) {
      if (res.writableEnded) return true;
      if (err instanceof AppError) {
        sendJson(res, err.statusCode, {
          error: {
            code: err.code,
            message: err.message,
            ...(err.details ? { details: err.details } : {}),
          },
        });
      } else {
        sendJson(res, 500, {
          error: {
            code: 'INTERNAL_ERROR',
            message: 'An unexpected server error occurred',
          },
        });
      }
      return true;
    }
  }
}
