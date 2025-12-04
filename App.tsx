
import React, { useState, useEffect, useCallback } from 'react';
import { WaterCycleStage } from './types';
import WaterCycleDiagram from './components/WaterCycleDiagram';
import Controls from './components/Controls';
import InfoPanel from './components/InfoPanel';
import { STAGE_DESCRIPTIONS } from './constants';

const App: React.FC = () => {
  const [stage, setStage] = useState<WaterCycleStage>(WaterCycleStage.IDLE);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const STAGE_ORDER: WaterCycleStage[] = [
    WaterCycleStage.EVAPORATION,
    WaterCycleStage.CONDENSATION,
    WaterCycleStage.PRECIPITATION,
    WaterCycleStage.COLLECTION,
  ];

  const advanceStage = useCallback(() => {
    setStage(prevStage => {
      if (prevStage === WaterCycleStage.IDLE) {
        return STAGE_ORDER[0];
      }
      const currentIndex = STAGE_ORDER.indexOf(prevStage);
      const nextIndex = (currentIndex + 1) % STAGE_ORDER.length;
      return STAGE_ORDER[nextIndex];
    });
  }, [STAGE_ORDER]);

  // FIX: Replaced `NodeJS.Timeout` with an inferred timer type suitable for browser environments.
  // This resolves the "Cannot find namespace 'NodeJS'" error and improves type safety.
  useEffect(() => {
    if (isRunning) {
      const duration = STAGE_DESCRIPTIONS[stage]?.duration || 5000;
      const timer = setTimeout(advanceStage, duration);
      return () => clearTimeout(timer);
    }
  }, [isRunning, stage, advanceStage]);

  const handleStart = () => {
    setIsRunning(true);
    if (stage === WaterCycleStage.IDLE) {
      advanceStage();
    }
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setStage(WaterCycleStage.IDLE);
  };

  return (
    <div className="bg-gradient-to-b from-sky-400 to-sky-600 min-h-screen w-full flex flex-col items-center justify-center p-4 font-sans text-white overflow-hidden">
      <header className="text-center mb-4">
        <h1 className="text-4xl md:text-5xl font-bold tracking-wide text-shadow">محاكاة دورة المياه في الطبيعة</h1>
        <p className="text-lg md:text-xl text-sky-100 mt-2">شاهد كيف تعمل دورة المياه بشكل تفاعلي</p>
      </header>
      <main className="w-full max-w-5xl aspect-video bg-sky-100/20 rounded-2xl shadow-2xl backdrop-blur-sm border border-white/20 flex flex-col md:flex-row overflow-hidden">
        <div className="w-full md:w-2/3 h-full relative p-4">
          <WaterCycleDiagram currentStage={stage} />
        </div>
        <div className="w-full md:w-1/3 h-full bg-black/20 p-4 flex flex-col justify-between">
          <InfoPanel stage={stage} />
          <Controls 
            isRunning={isRunning}
            onStart={handleStart}
            onPause={handlePause}
            onReset={handleReset}
          />
        </div>
      </main>
      <footer className="mt-4 text-sm text-sky-200">
        <p>تم التطوير بواسطة مهندس React خبير بواجهة برمجة تطبيقات Gemini</p>
      </footer>
    </div>
  );
};

export default App;
