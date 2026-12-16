import { DepartmentsRepository } from './departments.repo.mjs';
import { BadRequestError, ConflictError, NotFoundError } from '../../http/errors.mjs';

export class DepartmentsService {
  constructor(db) {
    this.repo = new DepartmentsRepository(db);
    this.db = db;
  }

  createDepartment(payload) {
    if (!payload.code || !payload.name || !payload.school) {
      throw new BadRequestError('code, name, and school are required');
    }
    const existing = this.db.prepare('SELECT id FROM departments WHERE code = ?').get(payload.code.toUpperCase().trim());
    if (existing) throw new ConflictError('Department code already exists');
    return this.repo.createDepartment(payload);
  }

  listDepartments() {
    return this.repo.listDepartments();
  }

  createProgram(payload) {
    const departmentId = Number(payload.departmentId);
    if (!departmentId || !payload.code || !payload.title || !payload.degreeLevel) {
      throw new BadRequestError('departmentId, code, title, and degreeLevel are required');
    }
    const dept = this.db.prepare('SELECT id FROM departments WHERE id = ?').get(departmentId);
    if (!dept) throw new NotFoundError('Department not found');
    const credits = Number(payload.requiredCredits ?? 120);
    if (credits <= 0) throw new BadRequestError('requiredCredits must be positive');
    return this.repo.createProgram({
      departmentId,
      code: payload.code,
      title: payload.title,
      degreeLevel: payload.degreeLevel,
      requiredCredits: credits,
    });
  }

  listPrograms(departmentId) {
    return this.repo.listPrograms(departmentId ? Number(departmentId) : null);
  }
}
