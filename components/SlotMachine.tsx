
import React, { useState, useCallback } from 'react';
import SlotReel from './SlotReel';
import { PARTS } from '../constants';

interface SlotMachineProps {
  label: string;
  onResult: (result: string) => void;
  accentClass: string;
}

const SlotMachine: React.FC<SlotMachineProps> = ({ label, onResult, accentClass }) => {
  const [spinning, setSpinning] = useState(false);
  const results = React.useRef<string[]>(['', '', '', '']);
  const finishedCount = React.useRef(0);

  const handleFinish = useCallback((index: number, val: string) => {
    results.current[index] = val;
    finishedCount.current += 1;
    if (finishedCount.current === 4) {
      setSpinning(false);
      onResult(results.current.join(''));
    }
  }, [onResult]);

  const spin = () => {
    if (spinning) return;
    finishedCount.current = 0;
    setSpinning(true);
  };

  return (
    <div className="group flex flex-col items-center gap-4 md:gap-8">
      <div className="relative p-[1px] rounded-xl bg-gradient-to-b from-white/10 to-transparent">
        <div className="bg-[#121214] rounded-xl overflow-hidden shadow-xl border border-white/5">
          <div className="px-3 py-1 bg-white/5 border-b border-white/10 flex justify-between items-center">
            <span className="text-[8px] tracking-[0.2em] text-white/30 font-medium uppercase">{label}</span>
            <div className="flex gap-1">
              <div className={`w-1 h-1 rounded-full ${spinning ? 'bg-orange-500 animate-pulse' : 'bg-white/10'}`}></div>
            </div>
          </div>
          
          <div className="flex bg-black/20">
            <SlotReel options={PARTS.A} spinning={spinning} onFinish={(v) => handleFinish(0, v)} delay={0} />
            <SlotReel options={PARTS.B} spinning={spinning} onFinish={(v) => handleFinish(1, v)} delay={100} />
            <SlotReel options={PARTS.C} spinning={spinning} onFinish={(v) => handleFinish(2, v)} delay={200} />
            <SlotReel options={PARTS.D} spinning={spinning} onFinish={(v) => handleFinish(3, v)} delay={300} />
          </div>
        </div>
      </div>

      <button
        onClick={spin}
        disabled={spinning}
        className={`
          relative px-6 py-2 md:px-8 md:py-3 rounded-full text-[10px] tracking-[0.3em] font-medium transition-all duration-500
          ${spinning ? 'opacity-30 cursor-default' : 'hover:bg-white/10 active:scale-95'}
          border border-white/10 bg-white/5 backdrop-blur-md overflow-hidden
        `}
      >
        <span className="relative z-10">{spinning ? '...' : 'SPIN'}</span>
        <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-r ${accentClass}`}></div>
      </button>
    </div>
  );
};

export default SlotMachine;
