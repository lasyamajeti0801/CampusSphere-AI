import { EnrollmentRepository } from './enrollment.repo.mjs';
import { withTransaction } from '../../db/connection.mjs';
import { BadRequestError, ConflictError, NotFoundError } from '../../http/errors.mjs';

export class EnrollmentService {
  constructor(db) {
    this.repo = new EnrollmentRepository(db);
    this.db = db;
  }

  enroll({ studentUserId, sectionId }) {
    const sId = Number(studentUserId);
    const secId = Number(sectionId);
    if (!sId || !secId) throw new BadRequestError('studentUserId and sectionId are required');

    return withTransaction(this.db, () => {
      const section = this.repo.getSection(secId);
      if (!section) throw new NotFoundError('Section not found');
      const existing = this.repo.findEnrollment(sId, secId);
      if (existing && (existing.status === 'enrolled' || existing.status === 'waitlisted')) {
        throw new ConflictError(`Student already ${existing.status} in section`);
      }

      if (section.enrolled_count < section.capacity) {
        this.repo.updateSectionCount(secId, 1);
        return this.repo.upsertEnrollment({ studentUserId: sId, sectionId: secId, status: 'enrolled', waitlistPosition: null });
      }
      const nextPos = this.repo.countActiveWaitlist(secId) + 1;
      return this.repo.upsertEnrollment({ studentUserId: sId, sectionId: secId, status: 'waitlisted', waitlistPosition: nextPos });
    });
  }

  drop({ studentUserId, sectionId }) {
    const sId = Number(studentUserId);
    const secId = Number(sectionId);
    return withTransaction(this.db, () => {
      const existing = this.repo.findEnrollment(sId, secId);
      if (!existing || existing.status === 'dropped') {
        throw new NotFoundError('Active enrollment not found');
      }
      const wasEnrolled = existing.status === 'enrolled';
      const dropped = this.repo.upsertEnrollment({ studentUserId: sId, sectionId: secId, status: 'dropped', waitlistPosition: null });

      let promoted = null;
      if (wasEnrolled) {
        const next = this.repo.nextWaitlisted(secId);
        if (next) {
          promoted = this.repo.upsertEnrollment({
            studentUserId: next.student_user_id,
            sectionId: secId,
            status: 'enrolled',
            waitlistPosition: null,
          });
        } else {
          this.repo.updateSectionCount(secId, -1);
        }
      }
      return { dropped, promoted };
    });
  }

  listStudentEnrollments(studentUserId) {
    return this.repo.listStudentEnrollments(Number(studentUserId));
  }

  listAll() {
    return this.repo.listAll();
  }
}
