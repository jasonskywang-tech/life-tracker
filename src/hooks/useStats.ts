import { useMemo } from 'react';
import type { LifeRecord, DailyStat } from '../types';
import { formatDate, startOfDay } from '../utils/date';

export function useStats(records: LifeRecord[]) {
  const todayStat = useMemo(() => {
    const today = formatDate(new Date());
    const todayRecords = records.filter(r => formatDate(new Date(r.timestamp)) === today);
    return computeStat(todayRecords);
  }, [records]);

  const dailyStats = useMemo(() => {
    const map = new Map<string, LifeRecord[]>();
    for (const r of records) {
      const key = formatDate(new Date(r.timestamp));
      const arr = map.get(key) || [];
      arr.push(r);
      map.set(key, arr);
    }
    const stats: DailyStat[] = [];
    map.forEach((recs, date) => {
      stats.push({ date, ...computeStat(recs) });
    });
    stats.sort((a, b) => a.date.localeCompare(b.date));
    return stats;
  }, [records]);

  const weeklyStats = useMemo(() => {
    const now = new Date();
    const sevenDaysAgo = new Date(now);
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const map = new Map<string, LifeRecord[]>();
    for (const r of records) {
      const ts = new Date(r.timestamp);
      if (ts >= startOfDay(sevenDaysAgo)) {
        const key = formatDate(ts);
        const arr = map.get(key) || [];
        arr.push(r);
        map.set(key, arr);
      }
    }
    const result: DailyStat[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const key = formatDate(d);
      const recs = map.get(key) || [];
      result.push({ date: key, ...computeStat(recs) });
    }
    return result;
  }, [records]);

  const monthlyStats = useMemo(() => {
    const now = new Date();
    const thirtyDaysAgo = new Date(now);
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const map = new Map<string, LifeRecord[]>();
    for (const r of records) {
      const ts = new Date(r.timestamp);
      if (ts >= startOfDay(thirtyDaysAgo)) {
        const key = formatDate(ts);
        const arr = map.get(key) || [];
        arr.push(r);
        map.set(key, arr);
      }
    }
    const result: DailyStat[] = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const key = formatDate(d);
      const recs = map.get(key) || [];
      result.push({ date: key, ...computeStat(recs) });
    }
    return result;
  }, [records]);

  const hourlyStats = useMemo(() => {
    const today = formatDate(new Date());
    const todayRecords = records.filter(r => formatDate(new Date(r.timestamp)) === today);
    const hours = new Array(24).fill(0).map(() => ({ water: 0, coffee: 0 }));
    for (const r of todayRecords) {
      const h = new Date(r.timestamp).getHours();
      if (r.type === 'water') hours[h].water++;
      if (r.type === 'coffee') hours[h].coffee++;
    }
    return hours;
  }, [records]);

  const totalStats = useMemo(() => {
    let totalWater = 0;
    let totalCoffee = 0;
    let totalExercise = 0;
    for (const r of records) {
      if (r.type === 'water') totalWater++;
      if (r.type === 'coffee') totalCoffee++;
      if (r.type === 'exercise') totalExercise += r.duration || 0;
    }
    return { totalWater, totalCoffee, totalExercise };
  }, [records]);

  return { todayStat, dailyStats, weeklyStats, monthlyStats, hourlyStats, totalStats };
}

function computeStat(records: LifeRecord[]) {
  let waterCount = 0;
  let coffeeCount = 0;
  let exerciseMinutes = 0;
  let exerciseCount = 0;
  for (const r of records) {
    if (r.type === 'water') waterCount++;
    if (r.type === 'coffee') coffeeCount++;
    if (r.type === 'exercise') {
      exerciseMinutes += r.duration || 0;
      exerciseCount++;
    }
  }
  return { waterCount, coffeeCount, exerciseMinutes, exerciseCount };
}
