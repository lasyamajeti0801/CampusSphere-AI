import { AiAdvisorRepository } from './ai-advisor.repo.mjs';
import { BadRequestError } from '../../http/errors.mjs';

export class AiAdvisorService {
  constructor(db) {
    this.repo = new AiAdvisorRepository(db);
  }

  generatePlan({ studentUserId, targetProgramId = null, careerGoal = 'Software Engineering', maxCredits = 15, completedCourseCodes = [] }) {
    const sId = Number(studentUserId);
    if (!sId) throw new BadRequestError('studentUserId is required');
    const completed = new Set((completedCourseCodes || []).map((c) => String(c).toUpperCase()));
    const keywords = String(careerGoal).toLowerCase().split(/\s+/).filter(Boolean);

    const candidates = this.repo.getCatalogForAdvice().filter((c) => !completed.has(c.code));
    const scored = candidates.map((course) => {
      const haystack = `${course.code} ${course.title} ${course.description}`.toLowerCase();
      const hits = keywords.reduce((acc, kw) => acc + (haystack.includes(kw) ? 1 : 0), 0);
      return { ...course, score: 10 + hits * 15 - Math.floor(course.level / 100) };
    });
    scored.sort((a, b) => b.score - a.score);

    const chosen = [];
    let totalCredits = 0;
    for (const item of scored) {
      if (totalCredits + item.credits <= Number(maxCredits)) {
        chosen.push({ id: item.id, code: item.code, title: item.title, credits: item.credits, relevanceScore: item.score });
        totalCredits += item.credits;
      }
    }

    const rationale = chosen.length
      ? `Selected ${chosen.length} courses (${totalCredits} credits) aligned with "${careerGoal}".`
      : `No uncompleted catalog courses fit within ${maxCredits} credits for "${careerGoal}".`;

    return this.repo.savePlan({
      studentUserId: sId,
      targetProgramId: targetProgramId ? Number(targetProgramId) : null,
      careerGoal,
      recommendedCourses: chosen,
      creditLoad: totalCredits,
      aiRationale: rationale,
    });
  }

  listPlans(studentUserId) {
    return this.repo.listPlans(studentUserId ? Number(studentUserId) : null);
  }
}
