import { useState } from 'react';
import { EXERCISE_TYPES, type ExerciseSubtype } from '../types';
import { X } from 'lucide-react';

interface Props {
  onSave: (data: { subtype: ExerciseSubtype; duration: number; timestamp: Date }) => void;
  onClose: () => void;
}

const DURATION_OPTIONS = [15, 30, 45, 60, 90, 120];

export default function ExerciseForm({ onSave, onClose }: Props) {
  const [subtype, setSubtype] = useState<ExerciseSubtype>('walking');
  const [duration, setDuration] = useState(30);
  const [customDuration, setCustomDuration] = useState('');

  const handleSave = () => {
    const finalDuration = customDuration ? parseInt(customDuration) || duration : duration;
    onSave({ subtype, duration: finalDuration, timestamp: new Date() });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-end justify-center"
         onClick={onClose}>
      <div
        className="bg-white rounded-t-3xl w-full max-w-lg p-6 max-h-[80vh] overflow-y-auto animate-pop-in"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[24px] font-bold">🏃 记录运动</h2>
          <button onClick={onClose} className="p-2 touch-target rounded-xl hover:bg-bg">
            <X size={24} color="#636E72" />
          </button>
        </div>

        {/* Exercise type */}
        <div className="mb-6">
          <span className="text-[18px] font-medium text-text-secondary mb-3 block">运动类型</span>
          <div className="grid grid-cols-3 gap-3">
            {EXERCISE_TYPES.map(({ value, label, emoji }) => (
              <button
                key={value}
                onClick={() => setSubtype(value)}
                className="flex flex-col items-center gap-2 py-4 rounded-2xl transition-all touch-target"
                style={{
                  backgroundColor: subtype === value ? '#E8634A15' : '#F5F0F0',
                  border: subtype === value ? '2px solid #E8634A' : '2px solid transparent',
                }}
              >
                <span className="text-[32px]">{emoji}</span>
                <span className="text-[16px] font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Duration */}
        <div className="mb-6">
          <span className="text-[18px] font-medium text-text-secondary mb-3 block">运动时长</span>
          <div className="flex flex-wrap gap-3 mb-3">
            {DURATION_OPTIONS.map(d => (
              <button
                key={d}
                onClick={() => { setDuration(d); setCustomDuration(''); }}
                className="px-5 py-3 rounded-2xl text-[20px] font-bold transition-all touch-target"
                style={{
                  backgroundColor: duration === d && !customDuration ? '#E8634A' : '#F5F0F0',
                  color: duration === d && !customDuration ? '#FFFFFF' : '#2D3436',
                }}
              >
                {d}分钟
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <input
              type="number"
              inputMode="numeric"
              placeholder="自定义分钟"
              value={customDuration}
              onChange={e => setCustomDuration(e.target.value)}
              className="flex-1 px-4 py-3 rounded-2xl bg-bg border-none text-[20px]
                         outline-none focus:ring-2 focus:ring-primary text-center"
              style={{ fontSize: 20 }}
            />
            {customDuration ? <span className="text-[18px] text-text-secondary">分钟</span> : null}
          </div>
        </div>

        {/* Save */}
        <button
          onClick={handleSave}
          className="w-full py-4 bg-primary text-white text-[22px] font-bold rounded-2xl
                     active:scale-95 transition-transform touch-target"
        >
          保存记录
        </button>
      </div>
    </div>
  );
}
