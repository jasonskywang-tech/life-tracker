import type { LifeRecord } from '../types';
import { TYPE_CONFIG } from '../types';
import { formatTime } from '../utils/date';

interface Props {
  record: LifeRecord;
  onDelete?: (id: number) => void;
}

export default function TimelineItem({ record, onDelete }: Props) {
  const config = TYPE_CONFIG[record.type];
  const detail = record.type === 'exercise'
    ? `${record.subtype ? TYPE_CONFIG[record.type].emoji + ' ' : ''}${record.duration || 0}分钟`
    : `1${config.unit}`;

  return (
    <div className="flex items-center gap-4 py-3 group">
      <span className="text-[16px] text-text-secondary w-12 shrink-0">
        {formatTime(new Date(record.timestamp))}
      </span>
      <div
        className="w-2 h-2 rounded-full shrink-0"
        style={{ backgroundColor: config.color }}
      />
      <div className="flex-1 flex items-center justify-between min-w-0">
        <span className="text-[18px]">
          <span className="mr-2">{config.emoji}</span>
          {config.label}
          {record.type === 'exercise' && record.subtype && (
            <span className="text-[16px] text-text-secondary ml-2">
              {record.subtype}
            </span>
          )}
        </span>
        <span className="text-[16px] text-text-secondary">{detail}</span>
      </div>
      {onDelete && (
        <button
          onClick={() => record.id != null && onDelete(record.id)}
          className="text-[14px] text-text-secondary opacity-0 group-hover:opacity-100
                     hover:text-primary transition-all shrink-0 touch-target px-2"
        >
          删除
        </button>
      )}
    </div>
  );
}
