export type RecordType = 'water' | 'coffee' | 'exercise';

export type ExerciseSubtype = 'swimming' | 'walking' | 'running' | 'cycling' | 'other';

export interface LifeRecord {
  id?: number;
  type: RecordType;
  subtype?: ExerciseSubtype;
  duration?: number;
  timestamp: Date;
  note?: string;
}

export interface DailyStat {
  date: string;
  waterCount: number;
  coffeeCount: number;
  exerciseMinutes: number;
  exerciseCount: number;
}

export type TimeRange = 'day' | 'week' | 'month';

export const EXERCISE_TYPES: { value: ExerciseSubtype; label: string; emoji: string }[] = [
  { value: 'swimming', label: '游泳', emoji: '🏊' },
  { value: 'walking', label: '散步', emoji: '🚶' },
  { value: 'running', label: '跑步', emoji: '🏃' },
  { value: 'cycling', label: '骑行', emoji: '🚴' },
  { value: 'other', label: '其他', emoji: '💪' },
];

export const TYPE_CONFIG: Record<RecordType, { label: string; emoji: string; color: string; unit: string }> = {
  water: { label: '饮水', emoji: '💧', color: '#5B9BD5', unit: '杯' },
  coffee: { label: '咖啡', emoji: '☕', color: '#C49A6C', unit: '杯' },
  exercise: { label: '运动', emoji: '🏃', color: '#6DBE6E', unit: '分钟' },
};
