import React from 'react';

interface DifficultyStarsProps {
  difficulty: number;
  max?: number;
}

export const DifficultyStars: React.FC<DifficultyStarsProps> = ({ difficulty, max = 6 }) => {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }).map((_, i) => (
        <span key={i} className={`text-sm ${i < difficulty ? 'text-yellow-400' : 'text-gray-200'}`}>
          ★
        </span>
      ))}
    </div>
  );
};
