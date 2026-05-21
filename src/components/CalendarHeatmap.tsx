import { useMemo } from 'react';
import type { DailyStat } from '../types';


interface Props {
  data: DailyStat[];
  onDayClick?: (date: string) => void;
}

export default function CalendarHeatmap({ data }: Props) {
  const grid = useMemo(() => {
    // Build a 7-row grid: Sun-Sat, columns = weeks
    if (data.length === 0) return { weeks: [], monthLabels: [] as { col: number; label: string }[] };

    const firstDate = new Date(data[0].date + 'T00:00:00');
    const startDay = firstDate.getDay(); // 0=Sun

    // Pad with nulls at start
    const padded: (DailyStat | null)[] = [];
    for (let i = 0; i < startDay; i++) padded.push(null);
    for (const d of data) padded.push(d);
    while (padded.length % 7 !== 0) padded.push(null);

    const weeks: (DailyStat | null)[][] = [];
    for (let i = 0; i < padded.length; i += 7) {
      weeks.push(padded.slice(i, i + 7));
    }

    // Month labels
    const monthLabels: { col: number; label: string }[] = [];
    let lastMonth = -1;
    weeks.forEach((week, col) => {
      const firstNonNull = week.find(d => d !== null);
      if (firstNonNull) {
        const m = parseInt(firstNonNull.date.slice(5, 7));
        if (m !== lastMonth) {
          monthLabels.push({ col, label: `${m}月` });
          lastMonth = m;
        }
      }
    });

    return { weeks, monthLabels };
  }, [data]);

  const getColor = (stat: DailyStat | null) => {
    if (!stat) return '#F5F0F0';
    const total = stat.waterCount + stat.coffeeCount + stat.exerciseMinutes;
    if (total === 0) return '#F5F0F0';
    if (total <= 2) return '#FFD4CC';
    if (total <= 5) return '#FF9E8A';
    if (total <= 10) return '#F07050';
    return '#E8634A';
  };

  const now = new Date();
  const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

  return (
    <div>
      {/* Month labels */}
      <div className="flex mb-2 ml-8">
        {grid.monthLabels.map((m, i) => (
          <span
            key={i}
            className="text-[14px] text-text-secondary"
            style={{ marginLeft: m.col === 0 ? 0 : `${m.col * 36 - (i > 0 ? grid.monthLabels[i - 1].col * 36 : 0)}px`, width: 36 }}
          >
            {m.label}
          </span>
        ))}
      </div>

      <div className="flex">
        {/* Day-of-week labels */}
        <div className="flex flex-col gap-[3px] mr-2 pt-[2px]">
          {['日', '一', '二', '三', '四', '五', '六'].map((d, i) => (
            <span key={i} className="text-[12px] text-text-secondary w-6 h-[26px] flex items-center justify-end pr-1">
              {d}
            </span>
          ))}
        </div>

        {/* Grid */}
        <div className="flex gap-[3px]">
          {grid.weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {week.map((stat, di) => (
                <div
                  key={di}
                  className="rounded-md"
                  style={{
                    width: 26,
                    height: 26,
                    backgroundColor: getColor(stat),
                    border: stat && stat.date === todayStr ? '2px solid #E8634A' : '2px solid transparent',
                  }}
                  title={stat ? `${stat.date}: 💧${stat.waterCount} ☕${stat.coffeeCount} 🏃${stat.exerciseMinutes}min` : ''}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-2 mt-3 justify-end">
        <span className="text-[14px] text-text-secondary">少</span>
        {['#F5F0F0', '#FFD4CC', '#FF9E8A', '#F07050', '#E8634A'].map((c, i) => (
          <div key={i} className="w-4 h-4 rounded-md" style={{ backgroundColor: c }} />
        ))}
        <span className="text-[14px] text-text-secondary">多</span>
      </div>
    </div>
  );
}
