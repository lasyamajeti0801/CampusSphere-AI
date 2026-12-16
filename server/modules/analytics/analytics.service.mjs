import { AnalyticsRepository } from './analytics.repo.mjs';
import { BadRequestError } from '../../http/errors.mjs';

export class AnalyticsService {
  constructor(db) {
    this.repo = new AnalyticsRepository(db);
  }

  assessRetentionRisk({ studentUserId, attendanceRate = 100, gpa = 4.0, missedAssignments = 0 }) {
    const sId = Number(studentUserId);
    if (!sId) throw new BadRequestError('studentUserId is required');
    const att = Number(attendanceRate);
    const g = Number(gpa);
    const missed = Number(missedAssignments);

    let score = 0;
    const factors = [];
    if (att < 75) { score += 40; factors.push('low_attendance'); }
    else if (att < 85) { score += 15; factors.push('moderate_attendance_dip'); }
    if (g < 2.0) { score += 40; factors.push('low_gpa'); }
    else if (g < 2.7) { score += 15; factors.push('gpa_watch'); }
    if (missed > 0) { score += Math.min(20, missed * 7); factors.push('missed_assignments'); }

    const riskScore = Math.min(100, score);
    const riskTier = riskScore >= 60 ? 'high' : riskScore >= 30 ? 'moderate' : 'low';
    return this.repo.saveAssessment({ studentUserId: sId, riskScore, riskTier, factors });
  }

  getOverview() {
    return {
      kpis: this.repo.getCampusOverview(),
      assessments: this.repo.listAssessments(),
    };
  }
}
