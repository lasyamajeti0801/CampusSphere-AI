import { HousingRepository } from './housing.repo.mjs';
import { withTransaction } from '../../db/connection.mjs';
import { BadRequestError, ConflictError, NotFoundError } from '../../http/errors.mjs';

export class HousingService {
  constructor(db) {
    this.repo = new HousingRepository(db);
    this.db = db;
  }

  createRoom(payload) {
    if (!payload.building || !payload.roomNumber) throw new BadRequestError('building and roomNumber are required');
    return this.repo.createRoom({ ...payload, bedCapacity: Number(payload.bedCapacity ?? 2) });
  }

  listRooms() {
    return this.repo.listRooms();
  }

  assignStudent({ roomId, studentUserId, mealPlanTier = 'standard' }) {
    return withTransaction(this.db, () => {
      const room = this.db.prepare('SELECT * FROM dorm_rooms WHERE id = ?').get(Number(roomId));
      if (!room) throw new NotFoundError('Dorm room not found');
      if (room.occupied_beds >= room.bed_capacity) throw new ConflictError('Dorm room is at full bed capacity');
      return this.repo.assignStudent({ roomId: room.id, studentUserId: Number(studentUserId), mealPlanTier });
    });
  }

  createTicket({ roomId, reporterUserId, issue }) {
    if (!roomId || !reporterUserId || !issue) throw new BadRequestError('roomId, reporterUserId, and issue are required');
    return this.repo.createTicket({ roomId: Number(roomId), reporterUserId: Number(reporterUserId), issue });
  }
}
