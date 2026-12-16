import { ProfilesRepository } from './profiles.repo.mjs';
import { BadRequestError, NotFoundError } from '../../http/errors.mjs';

export class ProfilesService {
  constructor(db) {
    this.repo = new ProfilesRepository(db);
    this.db = db;
  }

  upsertProfile(payload) {
    const userId = Number(payload.userId);
    if (!userId || !payload.displayName || !payload.classification) {
      throw new BadRequestError('userId, displayName, and classification are required');
    }
    const user = this.db.prepare('SELECT id FROM users WHERE id = ?').get(userId);
    if (!user) throw new NotFoundError('Referenced user does not exist');

    const skills = Array.isArray(payload.skills)
      ? payload.skills.map((s) => String(s).trim()).filter(Boolean)
      : String(payload.skills || '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);

    return this.repo.upsertProfile({
      userId,
      displayName: payload.displayName.trim(),
      classification: payload.classification,
      cohortYear: payload.cohortYear ? Number(payload.cohortYear) : null,
      majorOrTitle: payload.majorOrTitle || 'Undeclared',
      bio: payload.bio || '',
      skills,
      officeLocation: payload.officeLocation || null,
    });
  }

  getByUserId(userId) {
    const profile = this.repo.findByUserId(Number(userId));
    if (!profile) throw new NotFoundError('Profile not found');
    return profile;
  }

  search(filters) {
    return this.repo.searchProfiles(filters);
  }
}
