
import React, { useState } from 'react';
import SlotMachine from './components/SlotMachine';

const App: React.FC = () => {
  const [resultLeft, setResultLeft] = useState<string | null>(null);
  const [resultRight, setResultRight] = useState<string | null>(null);

  return (
    <div className="h-screen flex flex-col items-center justify-between py-6 px-4 md:py-12 overflow-hidden">
      {/* Brand/Header - Compact for Mobile */}
      <div className="text-center">
        <h1 className="text-[10px] md:text-sm tracking-[0.5em] text-white/30 font-light mb-1 uppercase">Character Synthesis</h1>
        <div className="h-[1px] w-8 bg-white/20 mx-auto"></div>
      </div>

      {/* Main Results Display - Scaled for Mobile Viewport */}
      <div className="w-full max-w-2xl flex-grow flex flex-col items-center justify-center relative py-4">
        <div className="absolute inset-0 bg-white/[0.01] blur-3xl rounded-full"></div>
        <div className="relative z-10 flex flex-col items-center justify-center text-center w-full">
          {!resultLeft && !resultRight ? (
            <div className="space-y-3 animate-pulse">
              <div className="h-6 w-32 bg-white/5 mx-auto rounded"></div>
              <div className="h-2 w-2 bg-white/10 mx-auto rounded-full"></div>
              <div className="h-6 w-40 bg-white/5 mx-auto rounded"></div>
            </div>
          ) : (
            <div className="flex flex-col items-center space-y-4 md:space-y-8">
              {resultLeft && (
                <h2 className="text-3xl md:text-5xl lg:text-6xl chinese-font text-white transition-all duration-700 animate-in fade-in slide-in-from-bottom-2">
                  {resultLeft}
                </h2>
              )}
              
              {resultLeft && resultRight && (
                <div className="text-white/20 text-xs tracking-widest font-thin">VERSUS</div>
              )}

              {resultRight && (
                <h2 className="text-3xl md:text-5xl lg:text-6xl chinese-font text-white/80 transition-all duration-700 animate-in fade-in slide-in-from-bottom-2">
                  {resultRight}
                </h2>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Interaction Layer - Optimized Grid/Flex for Mobile */}
      <div className="flex flex-col sm:flex-row gap-6 md:gap-16 items-center justify-center w-full max-w-5xl mb-4">
        <div className="scale-90 md:scale-100 origin-center">
          <SlotMachine 
            label="Subject 01" 
            onResult={(res) => setResultLeft(res)} 
            accentClass="from-indigo-500/20 to-transparent"
          />
        </div>
        
        <div className="scale-90 md:scale-100 origin-center">
          <SlotMachine 
            label="Subject 02" 
            onResult={(res) => setResultRight(res)} 
            accentClass="from-rose-500/20 to-transparent"
          />
        </div>
      </div>

      <footer className="pb-2">
        <p className="text-[9px] tracking-widest text-white/10 uppercase font-light">
          Minimalist System • v2.1 Mobile
        </p>
      </footer>
    </div>
  );
};

export default App;
