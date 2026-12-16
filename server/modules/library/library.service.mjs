import { LibraryRepository } from './library.repo.mjs';
import { withTransaction } from '../../db/connection.mjs';
import { BadRequestError, ConflictError, NotFoundError } from '../../http/errors.mjs';

export class LibraryService {
  constructor(db) {
    this.repo = new LibraryRepository(db);
    this.db = db;
  }

  addItem(payload) {
    if (!payload.isbnOrCode || !payload.title || !payload.author) {
      throw new BadRequestError('isbnOrCode, title, and author are required');
    }
    return this.repo.addItem({ ...payload, copies: Number(payload.copies ?? 1) });
  }

  listItems(q) {
    return this.repo.listItems(q);
  }

  checkout({ itemId, userId, dueDate = '2026-12-31' }) {
    return withTransaction(this.db, () => {
      const item = this.db.prepare('SELECT * FROM library_items WHERE id = ?').get(Number(itemId));
      if (!item) throw new NotFoundError('Library item not found');
      if (item.copies_available <= 0) throw new ConflictError('No copies currently available');
      return this.repo.checkout({ itemId: item.id, userId: Number(userId), dueDate });
    });
  }

  bookRoom({ roomName, userId, slotDate, slotHour }) {
    if (!roomName || !userId || !slotDate || slotHour === undefined) {
      throw new BadRequestError('roomName, userId, slotDate, and slotHour are required');
    }
    const existing = this.db
      .prepare('SELECT id FROM study_room_bookings WHERE room_name = ? AND slot_date = ? AND slot_hour = ?')
      .get(roomName, slotDate, Number(slotHour));
    if (existing) throw new ConflictError('Study room already reserved for this time slot');
    return this.repo.bookRoom({ roomName, userId: Number(userId), slotDate, slotHour: Number(slotHour) });
  }
}
