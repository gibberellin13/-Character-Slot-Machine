
import React, { useState, useEffect, useRef } from 'react';

interface SlotReelProps {
  options: string[];
  spinning: boolean;
  onFinish: (result: string) => void;
  delay: number;
}

const SlotReel: React.FC<SlotReelProps> = ({ options, spinning, onFinish, delay }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [offset, setOffset] = useState(0);
  const animationRef = useRef<number>();

  useEffect(() => {
    if (spinning) {
      const startTime = performance.now();
      const duration = 1500 + delay; // Slightly faster for snappier feel
      let speed = 25;

      const animate = (time: number) => {
        const elapsed = time - startTime;
        
        if (elapsed > duration - 500) {
          speed = Math.max(1.5, speed * 0.92);
        }

        setOffset((prev) => (prev + speed) % (options.length * 40));

        if (elapsed < duration) {
          animationRef.current = requestAnimationFrame(animate);
        } else {
          const finalIndex = Math.floor(Math.random() * options.length);
          setCurrentIndex(finalIndex);
          setOffset(0);
          onFinish(options[finalIndex]);
        }
      };

      animationRef.current = requestAnimationFrame(animate);
    }
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [spinning, options, delay, onFinish]);

  const displayIndex = spinning ? Math.floor(offset / 40) % options.length : currentIndex;

  return (
    <div className="w-12 md:w-20 h-16 md:h-24 bg-white/5 border-r border-white/10 last:border-r-0 relative flex items-center justify-center overflow-hidden">
      <div 
        className={`text-xs md:text-base font-light transition-opacity duration-300 ${spinning ? 'opacity-70 blur-[0.5px]' : 'opacity-100'}`}
        style={{ 
          transform: spinning ? `translateY(${(offset % 40) - 20}px)` : 'none',
          writingMode: 'vertical-rl'
        }}
      >
        {spinning ? options[(displayIndex + 1) % options.length] : options[currentIndex]}
      </div>
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/60 via-transparent to-black/60"></div>
    </div>
  );
};

export default SlotReel;
