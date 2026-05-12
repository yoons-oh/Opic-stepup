import React from 'react';
import type { OPIcLevel } from '../types';

const levelColors: Record<OPIcLevel, string> = {
  IL:  'bg-gray-100 text-gray-600',
  IM1: 'bg-green-100 text-green-700',
  IM2: 'bg-blue-100 text-blue-700',
  IM3: 'bg-indigo-100 text-indigo-700',
  IH:  'bg-purple-100 text-purple-700',
  AL:  'bg-orange-100 text-orange-700',
};

interface LevelBadgeProps {
  level: OPIcLevel;
  size?: 'sm' | 'md' | 'lg';
}

export const LevelBadge: React.FC<LevelBadgeProps> = ({ level, size = 'md' }) => {
  const sizeClass =
    size === 'sm' ? 'text-xs px-2 py-0.5' :
    size === 'lg' ? 'text-base px-4 py-1.5' :
    'text-sm px-3 py-1';
  return (
    <span className={`level-badge font-bold ${levelColors[level]} ${sizeClass}`}>
      {level}
    </span>
  );
};
