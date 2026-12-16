import { CareerRepository } from './career.repo.mjs';
import { BadRequestError, NotFoundError } from '../../http/errors.mjs';

export function computeSkillMatch(studentSkills = [], requiredSkills = []) {
  if (!requiredSkills.length) return 100;
  const studentSet = new Set(studentSkills.map((s) => String(s).toLowerCase().trim()));
  const matched = requiredSkills.filter((req) => studentSet.has(String(req).toLowerCase().trim())).length;
  return Math.round((matched / requiredSkills.length) * 100);
}

export class CareerService {
  constructor(db) {
    this.repo = new CareerRepository(db);
    this.db = db;
  }

  createOpportunity(payload) {
    if (!payload.company || !payload.roleTitle) throw new BadRequestError('company and roleTitle are required');
    const skills = Array.isArray(payload.requiredSkills)
      ? payload.requiredSkills
      : String(payload.requiredSkills || '').split(',').map((s) => s.trim()).filter(Boolean);
    return this.repo.createOpportunity({
      company: payload.company.trim(),
      roleTitle: payload.roleTitle.trim(),
      opportunityType: payload.opportunityType || 'internship',
      requiredSkills: skills,
      location: payload.location || 'Remote',
    });
  }

  listOpportunities() {
    return this.repo.listOpportunities();
  }

  applyWithMatch({ opportunityId, studentUserId, studentSkills = [] }) {
    const opp = this.repo.findOpportunity(Number(opportunityId));
    if (!opp) throw new NotFoundError('Opportunity not found');
    let skills = studentSkills;
    if (!skills.length) {
      const profile = this.db.prepare('SELECT skills_json FROM campus_profiles WHERE user_id = ?').get(Number(studentUserId));
      skills = profile ? JSON.parse(profile.skills_json || '[]') : [];
    }
    const matchScore = computeSkillMatch(skills, opp.requiredSkills);
    return this.repo.apply({ opportunityId: opp.id, studentUserId: Number(studentUserId), matchScore });
  }
}
