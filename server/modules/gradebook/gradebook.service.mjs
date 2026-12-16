import { GradebookRepository } from './gradebook.repo.mjs';
import { BadRequestError, NotFoundError } from '../../http/errors.mjs';

export function mapNumericToLetter(score) {
  if (score >= 93) return { letter: 'A', points: 4.0 };
  if (score >= 90) return { letter: 'A-', points: 3.7 };
  if (score >= 87) return { letter: 'B+', points: 3.3 };
  if (score >= 83) return { letter: 'B', points: 3.0 };
  if (score >= 80) return { letter: 'B-', points: 2.7 };
  if (score >= 77) return { letter: 'C+', points: 2.3 };
  if (score >= 73) return { letter: 'C', points: 2.0 };
  if (score >= 70) return { letter: 'C-', points: 1.7 };
  if (score >= 60) return { letter: 'D', points: 1.0 };
  return { letter: 'F', points: 0.0 };
}

export class GradebookService {
  constructor(db) {
    this.repo = new GradebookRepository(db);
    this.db = db;
  }

  publishGrade({ studentUserId, sectionId, numericScore }) {
    const sId = Number(studentUserId);
    const secId = Number(sectionId);
    const score = Number(numericScore);
    if (!sId || !secId || Number.isNaN(score) || score < 0 || score > 100) {
      throw new BadRequestError('Valid studentUserId, sectionId, and numericScore (0-100) are required');
    }
    const sec = this.db
      .prepare('SELECT s.id, c.credits FROM course_sections s JOIN courses c ON c.id = s.course_id WHERE s.id = ?')
      .get(secId);
    if (!sec) throw new NotFoundError('Section not found');
    const mapped = mapNumericToLetter(score);
    return this.repo.recordGrade({
      studentUserId: sId,
      sectionId: secId,
      numericScore: score,
      letterGrade: mapped.letter,
      gradePoints: mapped.points,
      credits: sec.credits,
    });
  }

  getTranscript(studentUserId) {
    const grades = this.repo.listStudentGrades(Number(studentUserId));
    let totalCredits = 0;
    let weightedPoints = 0;
    for (const g of grades) {
      totalCredits += g.credits;
      weightedPoints += g.grade_points * g.credits;
    }
    const gpa = totalCredits === 0 ? 0 : Math.round((weightedPoints / totalCredits) * 100) / 100;
    const standing = gpa >= 3.5 ? 'Deans List' : gpa >= 2.0 ? 'Good Standing' : grades.length ? 'Academic Probation' : 'New';
    return { grades, totalCredits, gpa, standing };
  }

  listAll() {
    return this.repo.listAll();
  }
}
