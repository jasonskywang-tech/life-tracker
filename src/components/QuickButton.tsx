import { useState } from 'react';

interface Props {
  emoji: string;
  label: string;
  color: string;
  onClick: () => void;
}

export default function QuickButton({ emoji, label, color, onClick }: Props) {
  const [popping, setPopping] = useState(false);

  const handleClick = () => {
    setPopping(true);
    onClick();
    setTimeout(() => setPopping(false), 300);
  };

  return (
    <button
      onClick={handleClick}
      className="flex flex-col items-center justify-center gap-2 rounded-2xl py-5 px-6
                 active:scale-95 transition-transform touch-target w-full"
      style={{ backgroundColor: `${color}18`, minHeight: 100 }}
    >
      <span className={`text-[40px] ${popping ? 'animate-pop-in' : ''}`}>{emoji}</span>
      <span className="text-[20px] font-bold" style={{ color }}>{label}</span>
    </button>
  );
}
