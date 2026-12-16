export class HousingRepository {
  constructor(db) {
    this.db = db;
  }

  createRoom({ building, roomNumber, bedCapacity = 2 }) {
    const res = this.db
      .prepare('INSERT INTO dorm_rooms (building, room_number, bed_capacity) VALUES (?, ?, ?)')
      .run(building, roomNumber, bedCapacity);
    return this.db.prepare('SELECT * FROM dorm_rooms WHERE id = ?').get(Number(res.lastInsertRowid));
  }

  listRooms() {
    return this.db.prepare('SELECT * FROM dorm_rooms ORDER BY building, room_number').all();
  }

  assignStudent({ roomId, studentUserId, mealPlanTier = 'standard', mealBalanceCents = 150000 }) {
    this.db.prepare('UPDATE dorm_rooms SET occupied_beds = occupied_beds + 1 WHERE id = ?').run(roomId);
    const res = this.db
      .prepare('INSERT INTO housing_assignments (room_id, student_user_id, meal_plan_tier, meal_balance_cents) VALUES (?, ?, ?, ?)')
      .run(roomId, studentUserId, mealPlanTier, mealBalanceCents);
    return this.db.prepare('SELECT * FROM housing_assignments WHERE id = ?').get(Number(res.lastInsertRowid));
  }

  createTicket({ roomId, reporterUserId, issue }) {
    const res = this.db
      .prepare('INSERT INTO maintenance_tickets (room_id, reporter_user_id, issue) VALUES (?, ?, ?)')
      .run(roomId, reporterUserId, issue);
    return this.db.prepare('SELECT * FROM maintenance_tickets WHERE id = ?').get(Number(res.lastInsertRowid));
  }
}
