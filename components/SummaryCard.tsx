
import React from 'react';

interface SummaryCardProps {
  title: string;
  value: string;
  color?: string;
}

export const SummaryCard: React.FC<SummaryCardProps> = ({ title, value, color = 'text-gray-900' }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h3 className="text-sm font-medium text-gray-500 truncate">{title}</h3>
      <p className={`mt-1 text-3xl font-semibold ${color}`}>{value}</p>
    </div>
  );
};
