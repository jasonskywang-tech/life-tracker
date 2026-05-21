import { useState, useEffect, useCallback } from 'react';
import type { LifeRecord } from '../types';
import {
  addRecord,
  getTodayRecords,
  getRecordsByDateRange,
  getRecordsByType,
  getAllRecords,
  deleteRecord,
} from '../db/database';

export function useRecords() {
  const [todayRecords, setTodayRecords] = useState<LifeRecord[]>([]);
  const [allRecords, setAllRecords] = useState<LifeRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const [today, all] = await Promise.all([
      getTodayRecords(),
      getAllRecords(),
    ]);
    setTodayRecords(today);
    setAllRecords(all);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const add = useCallback(async (record: Omit<LifeRecord, 'id'>) => {
    const id = await addRecord(record);
    await refresh();
    return id;
  }, [refresh]);

  const remove = useCallback(async (id: number) => {
    await deleteRecord(id);
    await refresh();
  }, [refresh]);

  const getByType = useCallback(async (type: LifeRecord['type']) => {
    return getRecordsByType(type);
  }, []);

  const getByRange = useCallback(async (start: Date, end: Date) => {
    return getRecordsByDateRange(start, end);
  }, []);

  return { todayRecords, allRecords, loading, add, remove, getByType, getByRange, refresh };
}
