export class AssignmentsRepository {
  constructor(db) {
    this.db = db;
  }

  createAssignment({ sectionId, title, instructions = '', maxPoints = 100, weightPercent = 10, dueAt, latePenaltyPerDay = 10 }) {
    const res = this.db
      .prepare(`INSERT INTO assignments (section_id, title, instructions, max_points, weight_percent, due_at, late_penalty_per_day)
                VALUES (?, ?, ?, ?, ?, ?, ?)`)
      .run(sectionId, title, instructions, maxPoints, weightPercent, dueAt, latePenaltyPerDay);
    return this.findAssignment(Number(res.lastInsertRowid));
  }

  findAssignment(id) {
    return this.db.prepare('SELECT * FROM assignments WHERE id = ?').get(id) || null;
  }

  listAssignments(sectionId) {
    if (sectionId) {
      return this.db.prepare('SELECT * FROM assignments WHERE section_id = ? ORDER BY due_at ASC').all(sectionId);
    }
    return this.db.prepare('SELECT * FROM assignments ORDER BY id DESC LIMIT 100').all();
  }

  submitWork({ assignmentId, studentUserId, contentUrl, notes = '', submittedAt }) {
    this.db
      .prepare(`INSERT INTO assignment_submissions (assignment_id, student_user_id, content_url, notes, submitted_at)
                VALUES (?, ?, ?, ?, COALESCE(?, datetime('now')))
                ON CONFLICT(assignment_id, student_user_id) DO UPDATE SET
                  content_url = excluded.content_url,
                  notes = excluded.notes,
                  submitted_at = excluded.submitted_at`)
      .run(assignmentId, studentUserId, contentUrl, notes, submittedAt || null);
    return this.db
      .prepare('SELECT * FROM assignment_submissions WHERE assignment_id = ? AND student_user_id = ?')
      .get(assignmentId, studentUserId);
  }

  gradeSubmission({ submissionId, rawScore, penaltyApplied, finalScore, rubricFeedback }) {
    this.db
      .prepare(`UPDATE assignment_submissions
                SET raw_score = ?, penalty_applied = ?, final_score = ?, rubric_feedback = ?, graded_at = datetime('now')
                WHERE id = ?`)
      .run(rawScore, penaltyApplied, finalScore, rubricFeedback, submissionId);
    return this.db.prepare('SELECT * FROM assignment_submissions WHERE id = ?').get(submissionId);
  }

  findSubmission(id) {
    return this.db.prepare('SELECT * FROM assignment_submissions WHERE id = ?').get(id) || null;
  }
}
