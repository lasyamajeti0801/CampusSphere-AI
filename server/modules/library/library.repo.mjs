export class LibraryRepository {
  constructor(db) {
    this.db = db;
  }

  addItem({ isbnOrCode, title, author, copies = 1 }) {
    const res = this.db
      .prepare('INSERT INTO library_items (isbn_or_code, title, author, copies_total, copies_available) VALUES (?, ?, ?, ?, ?)')
      .run(isbnOrCode, title, author, copies, copies);
    return this.db.prepare('SELECT * FROM library_items WHERE id = ?').get(Number(res.lastInsertRowid));
  }

  listItems(q = '') {
    if (q) {
      return this.db.prepare('SELECT * FROM library_items WHERE title LIKE ? OR author LIKE ?').all(`%${q}%`, `%${q}%`);
    }
    return this.db.prepare('SELECT * FROM library_items ORDER BY title ASC').all();
  }

  checkout({ itemId, userId, dueDate }) {
    this.db.prepare('UPDATE library_items SET copies_available = copies_available - 1 WHERE id = ? AND copies_available > 0').run(itemId);
    const res = this.db.prepare('INSERT INTO library_loans (item_id, user_id, due_date) VALUES (?, ?, ?)').run(itemId, userId, dueDate);
    return this.db.prepare('SELECT * FROM library_loans WHERE id = ?').get(Number(res.lastInsertRowid));
  }

  bookRoom({ roomName, userId, slotDate, slotHour }) {
    const res = this.db
      .prepare('INSERT INTO study_room_bookings (room_name, user_id, slot_date, slot_hour) VALUES (?, ?, ?, ?)')
      .run(roomName, userId, slotDate, slotHour);
    return this.db.prepare('SELECT * FROM study_room_bookings WHERE id = ?').get(Number(res.lastInsertRowid));
  }
}
