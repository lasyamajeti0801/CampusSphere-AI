import { BadRequestError, ForbiddenError } from '../../http/errors.mjs';

const REQUIRED_FIELDS = ["name","focusArea","title"];

export function sanitizeText(value, maxLen = 500) {
  return String(value ?? '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

export function validateResearchPayload(payload = {}) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new BadRequestError('Request payload must be a JSON object');
  }
  const clean = {};
  for (const [k, v] of Object.entries(payload)) {
    clean[k] = typeof v === 'string' ? sanitizeText(v) : v;
  }
  return { clean, checkedFields: REQUIRED_FIELDS };
}

export function enforceResearchRole(user, allowedRoles = ['admin', 'staff', 'faculty']) {
  if (!user || !allowedRoles.includes(user.role)) {
    throw new ForbiddenError('Role does not permit research privileged action');
  }
  return true;
}
