import { useState, useMemo } from 'react';
import { useRecords } from '../hooks/useRecords';
import type { LifeRecord, RecordType } from '../types';
import TimelineItem from '../components/TimelineItem';
import { formatDate, formatDateDisplay } from '../utils/date';

const FILTER_OPTIONS: { value: RecordType | 'all'; label: string; emoji: string }[] = [
  { value: 'all', label: '全部', emoji: '📋' },
  { value: 'water', label: '饮水', emoji: '💧' },
  { value: 'coffee', label: '咖啡', emoji: '☕' },
  { value: 'exercise', label: '运动', emoji: '🏃' },
];

export default function HistoryPage() {
  const { allRecords, remove } = useRecords();
  const [filter, setFilter] = useState<RecordType | 'all'>('all');

  const filteredRecords = useMemo(() => {
    if (filter === 'all') return allRecords;
    return allRecords.filter(r => r.type === filter);
  }, [allRecords, filter]);

  // Group by date
  const grouped = useMemo(() => {
    const map = new Map<string, LifeRecord[]>();
    for (const r of filteredRecords) {
      const key = formatDate(new Date(r.timestamp));
      const arr = map.get(key) || [];
      arr.push(r);
      map.set(key, arr);
    }
    return Array.from(map.entries());
  }, [filteredRecords]);

  return (
    <div className="flex flex-col gap-4 pt-6 pb-2">
      <h1 className="text-[28px] font-bold text-text">历史记录</h1>

      {/* Filter */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {FILTER_OPTIONS.map(({ value, label, emoji }) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl text-[18px] font-medium
                       transition-all touch-target shrink-0"
            style={{
              backgroundColor: filter === value ? '#E8634A' : '#FFFFFF',
              color: filter === value ? '#FFFFFF' : '#636E72',
            }}
          >
            <span className="text-[20px]">{emoji}</span> {label}
          </button>
        ))}
      </div>

      {/* Grouped records */}
      {grouped.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 text-center">
          <span className="text-[48px] block mb-4">📭</span>
          <p className="text-[20px] text-text-secondary">暂无记录</p>
          <p className="text-[16px] text-text-secondary mt-1">前往首页开始记录生活吧</p>
        </div>
      ) : (
        grouped.map(([date, records]) => (
          <div key={date} className="bg-white rounded-2xl px-5 py-3">
            <div className="flex items-center justify-between py-3 border-b border-divider mb-1">
              <span className="text-[20px] font-bold">
                {formatDateDisplay(new Date(date + 'T00:00:00'))}
              </span>
              <span className="text-[16px] text-text-secondary">
                {records.length} 条记录
              </span>
            </div>
            {records.map(r => (
              <TimelineItem key={r.id} record={r} onDelete={remove} />
            ))}
          </div>
        ))
      )}
    </div>
  );
}
