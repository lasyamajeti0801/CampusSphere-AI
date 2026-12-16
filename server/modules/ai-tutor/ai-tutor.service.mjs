import { AiTutorRepository } from './ai-tutor.repo.mjs';
import { BadRequestError } from '../../http/errors.mjs';

export class AiTutorService {
  constructor(db) {
    this.repo = new AiTutorRepository(db);
  }

  askTutor({ studentUserId, courseId = null, topic, question }) {
    const sId = Number(studentUserId);
    if (!sId || !topic || !question) {
      throw new BadRequestError('studentUserId, topic, and question are required');
    }
    const cleanTopic = topic.trim();
    const cleanQ = question.trim();
    const explanation = `Structured Breakdown for ${cleanTopic}: 1) Core intuition behind "${cleanQ}". 2) Key invariants and edge cases. 3) Worked verification example.`;
    const flashcards = [
      { front: `Define ${cleanTopic}`, back: `Core principle addressing: ${cleanQ}` },
      { front: `Common pitfall in ${cleanTopic}`, back: 'Verify boundary conditions and assumptions before applying.' },
    ];
    return this.repo.createSession({
      studentUserId: sId,
      courseId: courseId ? Number(courseId) : null,
      topic: cleanTopic,
      question: cleanQ,
      explanation,
      flashcards,
    });
  }

  listSessions(studentUserId) {
    return this.repo.listSessions(studentUserId ? Number(studentUserId) : null);
  }
}
