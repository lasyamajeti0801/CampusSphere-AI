export class NotificationsQueryCache {
  constructor(ttlMs = 30000) {
    this.ttlMs = ttlMs;
    this.store = new Map();
  }

  get(key) {
    const entry = this.store.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) {
      this.store.delete(key);
      return null;
    }
    return entry.value;
  }

  set(key, value) {
    this.store.set(key, { value, expiresAt: Date.now() + this.ttlMs });
    return value;
  }

  invalidatePrefix(prefix) {
    for (const k of this.store.keys()) {
      if (k.startsWith(prefix)) this.store.delete(k);
    }
  }
}

export function paginateRows(db, tableName, { limit = 25, cursorId = 0 } = {}) {
  const safeLimit = Math.min(100, Math.max(1, Number(limit) || 25));
  const safeCursor = Math.max(0, Number(cursorId) || 0);
  const rows = db.prepare(`SELECT * FROM ${tableName} WHERE id > ? ORDER BY id ASC LIMIT ?`).all(safeCursor, safeLimit + 1);
  const hasMore = rows.length > safeLimit;
  const items = hasMore ? rows.slice(0, safeLimit) : rows;
  const nextCursor = hasMore ? items[items.length - 1].id : null;
  return { items, nextCursor, hasMore };
}
