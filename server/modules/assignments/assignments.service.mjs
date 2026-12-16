import { AssignmentsRepository } from './assignments.repo.mjs';
import { BadRequestError, NotFoundError } from '../../http/errors.mjs';

export class AssignmentsService {
  constructor(db) {
    this.repo = new AssignmentsRepository(db);
    this.db = db;
  }

  createAssignment(payload) {
    const sectionId = Number(payload.sectionId);
    if (!sectionId || !payload.title || !payload.dueAt) {
      throw new BadRequestError('sectionId, title, and dueAt are required');
    }
    const sec = this.db.prepare('SELECT id FROM course_sections WHERE id = ?').get(sectionId);
    if (!sec) throw new NotFoundError('Section not found');
    return this.repo.createAssignment({
      sectionId,
      title: payload.title.trim(),
      instructions: payload.instructions || '',
      maxPoints: Number(payload.maxPoints ?? 100),
      weightPercent: Number(payload.weightPercent ?? 10),
      dueAt: payload.dueAt,
      latePenaltyPerDay: Number(payload.latePenaltyPerDay ?? 10),
    });
  }

  listAssignments(sectionId) {
    return this.repo.listAssignments(sectionId ? Number(sectionId) : null);
  }

  submitWork(payload) {
    const assignmentId = Number(payload.assignmentId);
    const studentUserId = Number(payload.studentUserId);
    if (!assignmentId || !studentUserId || !payload.contentUrl) {
      throw new BadRequestError('assignmentId, studentUserId, and contentUrl are required');
    }
    if (!this.repo.findAssignment(assignmentId)) throw new NotFoundError('Assignment not found');
    return this.repo.submitWork({
      assignmentId,
      studentUserId,
      contentUrl: payload.contentUrl,
      notes: payload.notes || '',
      submittedAt: payload.submittedAt,
    });
  }

  gradeSubmission({ submissionId, rawScore, rubricFeedback = '' }) {
    const sub = this.repo.findSubmission(Number(submissionId));
    if (!sub) throw new NotFoundError('Submission not found');
    const assignment = this.repo.findAssignment(sub.assignment_id);
    const score = Number(rawScore);
    if (Number.isNaN(score) || score < 0 || score > assignment.max_points) {
      throw new BadRequestError(`rawScore must be between 0 and ${assignment.max_points}`);
    }
    const dueMs = Date.parse(assignment.due_at);
    const subMs = Date.parse(sub.submitted_at);
    const lateDays = !Number.isNaN(dueMs) && !Number.isNaN(subMs) && subMs > dueMs
      ? Math.ceil((subMs - dueMs) / 86400000)
      : 0;
    const penalty = Math.min(score, lateDays * assignment.late_penalty_per_day);
    const finalScore = Math.max(0, Math.round((score - penalty) * 100) / 100);
    return this.repo.gradeSubmission({ submissionId: sub.id, rawScore: score, penaltyApplied: penalty, finalScore, rubricFeedback });
  }
}
