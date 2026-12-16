import { FinanceRepository } from './finance.repo.mjs';
import { BadRequestError } from '../../http/errors.mjs';

export class FinanceService {
  constructor(db) {
    this.repo = new FinanceRepository(db);
  }

  postEntry({ studentUserId, entryType, amountCents, description }) {
    const sId = Number(studentUserId);
    const amt = Number(amountCents);
    if (!sId || !['charge', 'scholarship', 'payment'].includes(entryType) || !(amt > 0) || !description) {
      throw new BadRequestError('Valid studentUserId, entryType, positive amountCents, and description are required');
    }
    return this.repo.addEntry({ studentUserId: sId, entryType, amountCents: amt, description: description.trim() });
  }

  getBalance(studentUserId) {
    const entries = this.repo.listEntries(Number(studentUserId));
    let charges = 0;
    let credits = 0;
    for (const e of entries) {
      if (e.entry_type === 'charge') charges += e.amount_cents;
      else credits += e.amount_cents;
    }
    return { studentUserId: Number(studentUserId), chargesCents: charges, creditsCents: credits, balanceDueCents: charges - credits, entries };
  }

  listEntries(studentUserId) {
    return this.repo.listEntries(studentUserId ? Number(studentUserId) : null);
  }
}
