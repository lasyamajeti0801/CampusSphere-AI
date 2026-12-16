import { CoursesRepository } from './courses.repo.mjs';
import { BadRequestError, ConflictError, NotFoundError } from '../../http/errors.mjs';

export class CoursesService {
  constructor(db) {
    this.repo = new CoursesRepository(db);
    this.db = db;
  }

  createCourse(payload) {
    const departmentId = Number(payload.departmentId);
    if (!departmentId || !payload.code || !payload.title) {
      throw new BadRequestError('departmentId, code, and title are required');
    }
    const dept = this.db.prepare('SELECT id FROM departments WHERE id = ?').get(departmentId);
    if (!dept) throw new NotFoundError('Department not found');
    const existing = this.db.prepare('SELECT id FROM courses WHERE code = ?').get(payload.code.toUpperCase().trim());
    if (existing) throw new ConflictError('Course code already exists');

    return this.repo.createCourse({
      departmentId,
      code: payload.code,
      title: payload.title,
      description: payload.description || '',
      credits: Number(payload.credits ?? 3),
      level: Number(payload.level ?? 100),
    });
  }

  listCourses(filters) {
    return this.repo.listCourses(filters);
  }

  addPrerequisite({ courseId, prereqCourseId, minGrade = 'C' }) {
    const cId = Number(courseId);
    const pId = Number(prereqCourseId);
    if (!cId || !pId || cId === pId) {
      throw new BadRequestError('Distinct valid courseId and prereqCourseId are required');
    }
    if (!this.repo.findById(cId) || !this.repo.findById(pId)) {
      throw new NotFoundError('Course or prerequisite course not found');
    }
    // Cycle detection: if cId is already reachable as a prerequisite of pId, adding cId -> pId creates a cycle
    const edges = this.repo.getAllEdges();
    const adj = new Map();
    for (const e of edges) {
      if (!adj.has(e.course_id)) adj.set(e.course_id, []);
      adj.get(e.course_id).push(e.prereq_course_id);
    }
    const stack = [pId];
    const visited = new Set();
    while (stack.length) {
      const curr = stack.pop();
      if (curr === cId) {
        throw new ConflictError('Adding this prerequisite would introduce a dependency cycle');
      }
      if (visited.has(curr)) continue;
      visited.add(curr);
      for (const next of adj.get(curr) || []) stack.push(next);
    }

    return this.repo.addPrerequisite({ courseId: cId, prereqCourseId: pId, minGrade });
  }

  listPrerequisites(courseId) {
    return this.repo.listPrerequisites(Number(courseId));
  }
}
