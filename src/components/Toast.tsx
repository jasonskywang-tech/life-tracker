import { useEffect, useState } from 'react';

interface Props {
  message: string;
  show: boolean;
  onDone: () => void;
}

export default function Toast({ message, show, onDone }: Props) {
  const [phase, setPhase] = useState<'in' | 'out' | 'hidden'>('hidden');

  useEffect(() => {
    if (show) {
      setPhase('in');
      const t1 = setTimeout(() => setPhase('out'), 1200);
      const t2 = setTimeout(() => {
        setPhase('hidden');
        onDone();
      }, 1500);
      return () => { clearTimeout(t1); clearTimeout(t2); };
    }
  }, [show, onDone]);

  if (phase === 'hidden') return null;

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
      <div
        className={`bg-text text-white px-6 py-3 rounded-2xl text-[20px] font-medium shadow-lg
                    ${phase === 'in' ? 'animate-toast-in' : 'animate-toast-out'}`}
      >
        {message}
      </div>
    </div>
  );
}
