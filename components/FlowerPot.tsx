
import React from 'react';
import { FlowerStage0, FlowerStage1, FlowerStage2, FlowerStage3, FlowerStage4, FlowerStage5, FlowerStage6 } from './icons';

interface FlowerPotProps {
  completion: number;
}

export const FlowerPot: React.FC<FlowerPotProps> = ({ completion }) => {
  const getFlowerStage = () => {
    if (completion >= 100) return <FlowerStage6 />;
    if (completion >= 80) return <FlowerStage5 />;
    if (completion >= 60) return <FlowerStage4 />;
    if (completion >= 40) return <FlowerStage3 />;
    if (completion >= 20) return <FlowerStage2 />;
    if (completion > 0) return <FlowerStage1 />;
    return <FlowerStage0 />;
  };

  return (
    <div className="w-24 h-24 relative transition-all duration-500">
      {getFlowerStage()}
    </div>
  );
};
