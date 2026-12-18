import { BadRequestError, ForbiddenError } from '../../http/errors.mjs';

const REQUIRED_FIELDS = ["action","resource","key"];

export function sanitizeText(value, maxLen = 500) {
  return String(value ?? '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

export function validateAdminPayload(payload = {}) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new BadRequestError('Request payload must be a JSON object');
  }
  const clean = {};
  for (const [k, v] of Object.entries(payload)) {
    clean[k] = typeof v === 'string' ? sanitizeText(v) : v;
  }
  return { clean, checkedFields: REQUIRED_FIELDS };
}

export function enforceAdminRole(user, allowedRoles = ['admin', 'staff', 'faculty']) {
  if (!user || !allowedRoles.includes(user.role)) {
    throw new ForbiddenError('Role does not permit admin privileged action');
  }
  return true;
}
