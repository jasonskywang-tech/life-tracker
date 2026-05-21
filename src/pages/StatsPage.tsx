import { useState, useMemo } from 'react';
import { useRecords } from '../hooks/useRecords';
import { useStats } from '../hooks/useStats';
import type { TimeRange } from '../types';
import TrendChart from '../components/TrendChart';
import CalendarHeatmap from '../components/CalendarHeatmap';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const RANGE_OPTIONS: { value: TimeRange; label: string }[] = [
  { value: 'week', label: '周' },
  { value: 'month', label: '月' },
];

export default function StatsPage() {
  const { allRecords } = useRecords();
  const { weeklyStats, monthlyStats, hourlyStats, totalStats } = useStats(allRecords);
  const [range, setRange] = useState<TimeRange>('week');

  const hourlyData = useMemo(() => {
    return hourlyStats.map((h, i) => ({
      hour: `${i}时`,
      '饮水': h.water,
      '咖啡': h.coffee,
    }));
  }, [hourlyStats]);

  const chartData = range === 'week' ? weeklyStats : monthlyStats;

  return (
    <div className="flex flex-col gap-5 pt-6 pb-2">
      <h1 className="text-[28px] font-bold text-text">数据统计</h1>

      {/* Total summary */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white rounded-2xl p-4 text-center">
          <p className="text-[14px] text-text-secondary">累计饮水</p>
          <p className="text-[28px] font-bold text-water mt-1">{totalStats.totalWater} <span className="text-[16px]">杯</span></p>
        </div>
        <div className="bg-white rounded-2xl p-4 text-center">
          <p className="text-[14px] text-text-secondary">累计咖啡</p>
          <p className="text-[28px] font-bold text-coffee mt-1">{totalStats.totalCoffee} <span className="text-[16px]">杯</span></p>
        </div>
        <div className="bg-white rounded-2xl p-4 text-center">
          <p className="text-[14px] text-text-secondary">累计运动</p>
          <p className="text-[28px] font-bold text-exercise mt-1">{totalStats.totalExercise} <span className="text-[16px]">分钟</span></p>
        </div>
      </div>

      {/* Time range switch */}
      <div>
        <div className="flex gap-3 mb-4">
          {RANGE_OPTIONS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setRange(value)}
              className="px-6 py-3 rounded-2xl text-[20px] font-bold transition-all touch-target"
              style={{
                backgroundColor: range === value ? '#E8634A' : '#FFFFFF',
                color: range === value ? '#FFFFFF' : '#636E72',
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Trend chart */}
        <div className="bg-white rounded-2xl p-5">
          <h2 className="text-[20px] font-bold mb-2">趋势变化</h2>
          <TrendChart data={chartData} />
        </div>
      </div>

      {/* Today's hourly breakdown */}
      <div className="bg-white rounded-2xl p-5">
        <h2 className="text-[20px] font-bold mb-2">今日分布</h2>
        <div style={{ width: '100%', height: 200 }}>
          <ResponsiveContainer>
            <BarChart data={hourlyData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0E4E4" />
              <XAxis dataKey="hour" tick={{ fontSize: 11, fill: '#636E72' }} interval={2} />
              <YAxis tick={{ fontSize: 12, fill: '#636E72' }} allowDecimals={false} />
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: 'none',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  fontSize: 14,
                }}
              />
              <Bar dataKey="饮水" fill="#5B9BD5" radius={[4, 4, 0, 0]} />
              <Bar dataKey="咖啡" fill="#C49A6C" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Calendar heatmap */}
      <div className="bg-white rounded-2xl p-5">
        <h2 className="text-[20px] font-bold mb-3">月度热力图</h2>
        <CalendarHeatmap data={monthlyStats} />
      </div>
    </div>
  );
}
