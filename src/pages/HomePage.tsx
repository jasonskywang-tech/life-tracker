import { useState, useCallback } from 'react';
import { useRecords } from '../hooks/useRecords';
import { useStats } from '../hooks/useStats';
import type { ExerciseSubtype } from '../types';
import StatCard from '../components/StatCard';
import QuickButton from '../components/QuickButton';
import TimelineItem from '../components/TimelineItem';
import ExerciseForm from '../components/ExerciseForm';
import Toast from '../components/Toast';
import { formatDateDisplay } from '../utils/date';

export default function HomePage() {
  const { todayRecords, allRecords, add, remove } = useRecords();
  const { todayStat } = useStats(allRecords);
  const [showExercise, setShowExercise] = useState(false);
  const [toast, setToast] = useState('');

  const handleQuickAdd = useCallback(async (type: 'water' | 'coffee') => {
    await add({ type, timestamp: new Date() });
    setToast(type === 'water' ? '💧 已记录饮水 ✓' : '☕ 已记录咖啡 ✓');
  }, [add]);

  const handleExerciseSave = useCallback(async (data: { subtype: ExerciseSubtype; duration: number; timestamp: Date }) => {
    await add({ type: 'exercise', ...data });
    setToast('🏃 已记录运动 ✓');
  }, [add]);

  return (
    <div className="flex flex-col gap-5 pt-6 pb-2">
      <Toast message={toast} show={toast !== ''} onDone={() => setToast('')} />

      {/* Header */}
      <div>
        <h1 className="text-[28px] font-bold text-text">
          {formatDateDisplay(new Date())}
        </h1>
        <p className="text-[18px] text-text-secondary mt-1">
          记录每一天，好好生活 🌿
        </p>
      </div>

      {/* Today stats */}
      <div className="flex gap-3">
        <StatCard emoji="💧" label="今日饮水" value={todayStat.waterCount} unit="杯" color="#5B9BD5" />
        <StatCard emoji="☕" label="今日咖啡" value={todayStat.coffeeCount} unit="杯" color="#C49A6C" />
        <StatCard emoji="🏃" label="今日运动" value={todayStat.exerciseMinutes} unit="分钟" color="#6DBE6E" />
      </div>

      {/* Quick record */}
      <div>
        <h2 className="text-[20px] font-bold mb-3">快速记录</h2>
        <div className="grid grid-cols-2 gap-4">
          <QuickButton emoji="💧" label="喝了一杯水" color="#5B9BD5" onClick={() => handleQuickAdd('water')} />
          <QuickButton emoji="☕" label="喝了一杯咖啡" color="#C49A6C" onClick={() => handleQuickAdd('coffee')} />
        </div>
        <button
          onClick={() => setShowExercise(true)}
          className="w-full mt-4 py-4 bg-exercise/15 rounded-2xl text-[20px] font-bold text-exercise
                     active:scale-95 transition-transform touch-target flex items-center justify-center gap-2"
        >
          🏃 记录运动
        </button>
      </div>

      {/* Today's timeline */}
      <div>
        <h2 className="text-[20px] font-bold mb-3">今日记录</h2>
        {todayRecords.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center">
            <span className="text-[40px] block mb-3">📝</span>
            <p className="text-[18px] text-text-secondary">今天还没有记录</p>
            <p className="text-[16px] text-text-secondary mt-1">点击上方按钮开始记录吧</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl px-5 py-2">
            {todayRecords.map(r => (
              <TimelineItem key={r.id} record={r} onDelete={remove} />
            ))}
          </div>
        )}
      </div>

      {showExercise && (
        <ExerciseForm
          onSave={handleExerciseSave}
          onClose={() => setShowExercise(false)}
        />
      )}
    </div>
  );
}
