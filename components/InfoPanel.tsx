
import React from 'react';
import { WaterCycleStage } from '../types';
import { STAGE_DESCRIPTIONS } from '../constants';

interface InfoPanelProps {
  stage: WaterCycleStage;
}

const InfoPanel: React.FC<InfoPanelProps> = ({ stage }) => {
  const { title, description } = STAGE_DESCRIPTIONS[stage];

  return (
    <div className="text-white h-full">
      <h2 className="text-2xl font-bold mb-3 border-b-2 border-white/30 pb-2">{title}</h2>
      <p className="text-base leading-relaxed">{description}</p>
    </div>
  );
};

export default InfoPanel;
