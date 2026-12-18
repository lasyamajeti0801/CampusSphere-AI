import { BadRequestError, ForbiddenError } from '../../http/errors.mjs';

const REQUIRED_FIELDS = ["displayName","classification","majorOrTitle"];

export function sanitizeText(value, maxLen = 500) {
  return String(value ?? '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

export function validateProfilesPayload(payload = {}) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new BadRequestError('Request payload must be a JSON object');
  }
  const clean = {};
  for (const [k, v] of Object.entries(payload)) {
    clean[k] = typeof v === 'string' ? sanitizeText(v) : v;
  }
  return { clean, checkedFields: REQUIRED_FIELDS };
}

export function enforceProfilesRole(user, allowedRoles = ['admin', 'staff', 'faculty']) {
  if (!user || !allowedRoles.includes(user.role)) {
    throw new ForbiddenError('Role does not permit profiles privileged action');
  }
  return true;
}
