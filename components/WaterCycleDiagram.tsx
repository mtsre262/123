
import React from 'react';
import { WaterCycleStage } from '../types';
import { SunIcon, CloudIcon } from '../constants';

interface WaterCycleDiagramProps {
  currentStage: WaterCycleStage;
}

const RainDrop: React.FC<{ delay: number }> = ({ delay }) => (
    <div
      className="absolute bg-blue-300 w-0.5 h-4 rounded-full"
      style={{
        animation: `fall 1s linear ${delay}s infinite`,
      }}
    />
  );
  
  const VaporParticle: React.FC<{ delay: number; left: string; bottom: string; }> = ({ delay, left, bottom }) => (
    <div
      className="absolute bg-white/50 w-2 h-2 rounded-full opacity-0"
      style={{
        left,
        bottom,
        animation: `rise 4s ease-in ${delay}s infinite`,
      }}
    />
  );

const WaterCycleDiagram: React.FC<WaterCycleDiagramProps> = ({ currentStage }) => {

    const isEvaporating = currentStage === WaterCycleStage.EVAPORATION;
    const isCondensing = currentStage === WaterCycleStage.CONDENSATION;
    const isPrecipitating = currentStage === WaterCycleStage.PRECIPITATION;
    const isCollecting = currentStage === WaterCycleStage.COLLECTION;

  return (
    <div className="w-full h-full relative overflow-hidden bg-gradient-to-b from-sky-300 to-cyan-400 rounded-lg">
      <style>{`
        @keyframes fall {
          from { transform: translateY(0px); opacity: 1; }
          to { transform: translateY(120px); opacity: 0; }
        }
        @keyframes rise {
          0% { transform: translateY(0) scale(0.5); opacity: 0; }
          50% { transform: translateY(-50px) scale(1); opacity: 0.7; }
          100% { transform: translateY(-100px) scale(0.5); opacity: 0; }
        }
        @keyframes flow {
          from { stroke-dashoffset: 200; }
          to { stroke-dashoffset: 0; }
        }
      `}</style>
      {/* Sun */}
      <SunIcon className={`absolute top-4 right-4 w-16 h-16 text-yellow-300 transition-all duration-1000 ${isEvaporating ? 'animate-pulse scale-110' : ''}`} />

      {/* Cloud */}
      <div className="absolute top-10 left-1/4 w-48 h-24">
        <CloudIcon className={`w-full h-full text-white/80 transition-all duration-1000 ease-in-out ${isCondensing ? 'scale-110 text-gray-400' : 'text-white/80'}`} />
         {isPrecipitating && (
            <div className="absolute top-full left-1/2 w-32 -translate-x-1/2 mt-2 h-32">
              {Array.from({ length: 20 }).map((_, i) => (
                <div key={i} className="absolute w-full h-full">
                    <RainDrop delay={Math.random() * 1} />
                </div>
              ))}
            </div>
        )}
      </div>

      {/* Land and Mountain */}
      <div className="absolute bottom-0 left-0 w-full h-1/2">
        <svg viewBox="0 0 500 150" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full h-full">
            <path d="M0,150 L0,120 Q150,0 300,100 T500,80 L500,150 Z" fill="#228B22" />
             <path
              className={`${isCollecting ? 'opacity-100' : 'opacity-0'} transition-opacity duration-1000`}
              d="M 280 100 Q 250 120 200 125 T 100 130"
              stroke="#60a5fa"
              strokeWidth="3"
              fill="none"
              style={{
                strokeDasharray: 200,
                animation: isCollecting ? `flow 3s ease-out forwards` : 'none',
              }}
            />
        </svg>
      </div>

      {/* Ocean */}
      <div className="absolute bottom-0 right-0 w-3/5 h-1/3 bg-blue-500 overflow-hidden">
        <div className="absolute -bottom-2 w-[200%] h-10 bg-blue-400 opacity-50 rounded-full animate-[spin_10s_linear_infinite]" style={{ animationDirection: 'reverse' }}></div>
        <div className="absolute -bottom-2 w-[200%] h-10 bg-blue-600 opacity-50 rounded-full animate-[spin_12s_linear_infinite]"></div>
      </div>
      
       {isEvaporating && (
          <div className="absolute bottom-1/4 right-[10%] w-1/2 h-1/4">
            {Array.from({ length: 15 }).map((_, i) => (
                 <VaporParticle key={i} delay={Math.random() * 4} left={`${Math.random() * 100}%`} bottom={`${Math.random() * 20}%`} />
            ))}
          </div>
        )}

      {/* Stage Labels */}
      <div className={`absolute bottom-1/4 right-1/4 text-white text-lg font-bold p-2 bg-black/30 rounded transition-opacity duration-500 ${isEvaporating ? 'opacity-100' : 'opacity-0'}`}>التبخر</div>
      <div className={`absolute top-1/4 left-1/4 text-white text-lg font-bold p-2 bg-black/30 rounded transition-opacity duration-500 ${isCondensing ? 'opacity-100' : 'opacity-0'}`}>التكثف</div>
      <div className={`absolute top-1/2 left-1/4 text-white text-lg font-bold p-2 bg-black/30 rounded transition-opacity duration-500 ${isPrecipitating ? 'opacity-100' : 'opacity-0'}`}>الهطول</div>
      <div className={`absolute bottom-1/3 left-1/4 text-white text-lg font-bold p-2 bg-black/30 rounded transition-opacity duration-500 ${isCollecting ? 'opacity-100' : 'opacity-0'}`}>التجميع</div>
    </div>
  );
};

export default WaterCycleDiagram;
