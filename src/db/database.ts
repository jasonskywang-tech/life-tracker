import Dexie, { type Table } from 'dexie';
import type { LifeRecord } from '../types';

class LifeTrackerDB extends Dexie {
  records!: Table<LifeRecord, number>;

  constructor() {
    super('LifeTrackerDB');
    this.version(1).stores({
      records: '++id, type, timestamp',
    });
  }
}

export const db = new LifeTrackerDB();

export async function addRecord(record: Omit<LifeRecord, 'id'>): Promise<number> {
  return db.records.add(record as LifeRecord);
}

export async function getTodayRecords(): Promise<LifeRecord[]> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return db.records
    .where('timestamp')
    .aboveOrEqual(today)
    .reverse()
    .sortBy('timestamp');
}

export async function getRecordsByDateRange(start: Date, end: Date): Promise<LifeRecord[]> {
  return db.records
    .where('timestamp')
    .between(start, end, true, true)
    .reverse()
    .sortBy('timestamp');
}

export async function getRecordsByType(type: LifeRecord['type']): Promise<LifeRecord[]> {
  return db.records
    .where('type')
    .equals(type)
    .reverse()
    .sortBy('timestamp');
}

export async function getAllRecords(): Promise<LifeRecord[]> {
  return db.records
    .orderBy('timestamp')
    .reverse()
    .toArray();
}

export async function deleteRecord(id: number): Promise<void> {
  return db.records.delete(id);
}

export async function getRecordCount(): Promise<number> {
  return db.records.count();
}
