import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: {
    value: string;
    isPositive?: boolean;
    label?: string;
  };
  highlightColor?: 'blue' | 'amber' | 'rose' | 'emerald' | 'indigo';
  onClick?: () => void;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  trend,
  highlightColor = 'blue',
  onClick,
}) => {
  const colorMap = {
    blue: {
      bg: 'bg-blue-50',
      text: 'text-blue-700',
      border: 'border-blue-100',
      accent: 'bg-blue-600',
    },
    amber: {
      bg: 'bg-amber-50',
      text: 'text-amber-700',
      border: 'border-amber-100',
      accent: 'bg-amber-500',
    },
    rose: {
      bg: 'bg-rose-50',
      text: 'text-rose-700',
      border: 'border-rose-100',
      accent: 'bg-rose-500',
    },
    emerald: {
      bg: 'bg-emerald-50',
      text: 'text-emerald-700',
      border: 'border-emerald-100',
      accent: 'bg-emerald-600',
    },
    indigo: {
      bg: 'bg-indigo-50',
      text: 'text-indigo-700',
      border: 'border-indigo-100',
      accent: 'bg-indigo-600',
    },
  };

  const style = colorMap[highlightColor];

  return (
    <div 
      onClick={onClick}
      className={`relative bg-white rounded-xl p-5 border border-slate-200/80 shadow-card hover:shadow-card-hover transition-all duration-200 ${onClick ? 'cursor-pointer group' : ''}`}
    >
      <div className="flex items-start justify-between">
        <div>
          <span className="text-xs font-medium uppercase tracking-wider text-slate-500">{title}</span>
          <div className="text-3xl font-bold text-slate-900 mt-2 tracking-tight">{value}</div>
          
          {trend && (
            <div className="flex items-center gap-1.5 mt-2">
              <span className={`inline-flex items-center text-xs font-semibold px-1.5 py-0.5 rounded ${trend.isPositive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                {trend.isPositive ? '↑' : '↓'} {trend.value}
              </span>
              {trend.label && (
                <span className="text-xs text-slate-500">{trend.label}</span>
              )}
            </div>
          )}
        </div>

        <div className={`p-3 rounded-xl ${style.bg} ${style.text} ${style.border} border`}>
          {icon}
        </div>
      </div>
      
      {/* Accent top border strip */}
      <div className={`absolute top-0 left-6 right-6 h-0.5 rounded-t-full ${style.accent}`} />
    </div>
  );
};
