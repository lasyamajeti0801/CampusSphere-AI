export class LmsContentRepository {
  constructor(db) {
    this.db = db;
  }

  createMaterial({ courseId, weekNumber = 1, title, contentType, resourceUrl, durationMinutes = 30 }) {
    const res = this.db
      .prepare(`INSERT INTO learning_materials (course_id, week_number, title, content_type, resource_url, duration_minutes)
                VALUES (?, ?, ?, ?, ?, ?)`)
      .run(courseId, weekNumber, title, contentType, resourceUrl, durationMinutes);
    return this.db.prepare('SELECT * FROM learning_materials WHERE id = ?').get(Number(res.lastInsertRowid));
  }

  listMaterials(courseId) {
    if (courseId) {
      return this.db.prepare('SELECT * FROM learning_materials WHERE course_id = ? ORDER BY week_number ASC, id ASC').all(courseId);
    }
    return this.db.prepare('SELECT * FROM learning_materials ORDER BY id DESC LIMIT 100').all();
  }

  markCompleted({ materialId, studentUserId }) {
    this.db
      .prepare('INSERT OR IGNORE INTO material_progress (material_id, student_user_id, completed) VALUES (?, ?, 1)')
      .run(materialId, studentUserId);
    return this.db.prepare('SELECT * FROM material_progress WHERE material_id = ? AND student_user_id = ?').get(materialId, studentUserId);
  }

  getCourseProgress(courseId, studentUserId) {
    const total = this.db.prepare('SELECT COUNT(*) AS cnt FROM learning_materials WHERE course_id = ?').get(courseId).cnt;
    const done = this.db
      .prepare(`SELECT COUNT(*) AS cnt FROM material_progress mp
                JOIN learning_materials lm ON lm.id = mp.material_id
                WHERE lm.course_id = ? AND mp.student_user_id = ?`)
      .get(courseId, studentUserId).cnt;
    return { totalItems: Number(total), completedItems: Number(done), completionPercent: total ? Math.round((done / total) * 100) : 0 };
  }
}
