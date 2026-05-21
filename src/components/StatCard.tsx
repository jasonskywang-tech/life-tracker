interface Props {
  emoji: string;
  label: string;
  value: number | string;
  unit: string;
  color: string;
}

export default function StatCard({ emoji, label, value, unit, color }: Props) {
  return (
    <div
      className="flex flex-col gap-2 bg-white rounded-2xl p-5 flex-1"
      style={{ borderLeft: `4px solid ${color}` }}
    >
      <span className="text-[28px]">{emoji}</span>
      <div className="flex items-baseline gap-1">
        <span className="text-[32px] font-bold" style={{ color }}>{value}</span>
        <span className="text-[16px] text-text-secondary">{unit}</span>
      </div>
      <span className="text-[16px] text-text-secondary">{label}</span>
    </div>
  );
}
