import { LmsContentRepository } from './lms-content.repo.mjs';
import { BadRequestError, NotFoundError } from '../../http/errors.mjs';

export class LmsContentService {
  constructor(db) {
    this.repo = new LmsContentRepository(db);
    this.db = db;
  }

  createMaterial(payload) {
    const courseId = Number(payload.courseId);
    if (!courseId || !payload.title || !payload.contentType || !payload.resourceUrl) {
      throw new BadRequestError('courseId, title, contentType, and resourceUrl are required');
    }
    if (!this.db.prepare('SELECT id FROM courses WHERE id = ?').get(courseId)) {
      throw new NotFoundError('Course not found');
    }
    return this.repo.createMaterial({
      courseId,
      weekNumber: Number(payload.weekNumber ?? 1),
      title: payload.title.trim(),
      contentType: payload.contentType,
      resourceUrl: payload.resourceUrl,
      durationMinutes: Number(payload.durationMinutes ?? 30),
    });
  }

  listMaterials(courseId) {
    return this.repo.listMaterials(courseId ? Number(courseId) : null);
  }

  markCompleted({ materialId, studentUserId }) {
    if (!materialId || !studentUserId) throw new BadRequestError('materialId and studentUserId are required');
    return this.repo.markCompleted({ materialId: Number(materialId), studentUserId: Number(studentUserId) });
  }

  getCourseProgress({ courseId, studentUserId }) {
    return this.repo.getCourseProgress(Number(courseId), Number(studentUserId));
  }
}
