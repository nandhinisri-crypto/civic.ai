import React from 'react';

type StatusType = 
  | 'New' 
  | 'Processing' 
  | 'Review Required' 
  | 'Completed' 
  | 'Indexed' 
  | 'Review Needed' 
  | 'Redacted' 
  | 'High' 
  | 'Medium' 
  | 'Low' 
  | 'Pending' 
  | 'Approved' 
  | 'Kept'
  | 'Draft';

interface StatusBadgeProps {
  status: StatusType | string;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const getBadgeStyle = (st: string) => {
    switch (st) {
      case 'New':
        return 'bg-blue-50 text-blue-700 border-blue-200 ring-blue-500/10';
      case 'Processing':
        return 'bg-amber-50 text-amber-700 border-amber-200 ring-amber-500/10';
      case 'Review Required':
      case 'Review Needed':
        return 'bg-rose-50 text-rose-700 border-rose-200 ring-rose-500/10 font-semibold';
      case 'Completed':
      case 'Approved':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-500/10';
      case 'Indexed':
        return 'bg-slate-100 text-slate-700 border-slate-200 ring-slate-500/10';
      case 'Redacted':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200 ring-indigo-500/10';
      case 'High':
        return 'bg-rose-100 text-rose-800 border-rose-300 font-bold';
      case 'Medium':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Low':
        return 'bg-slate-100 text-slate-700 border-slate-200';
      case 'Pending':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'Kept':
        return 'bg-slate-100 text-slate-600 border-slate-300';
      case 'Draft':
        return 'bg-slate-100 text-slate-700 border-slate-300';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getDotStyle = (st: string) => {
    switch (st) {
      case 'New':
        return 'bg-blue-500';
      case 'Processing':
        return 'bg-amber-500 animate-pulse';
      case 'Review Required':
      case 'Review Needed':
        return 'bg-rose-500 animate-ping';
      case 'Completed':
      case 'Approved':
        return 'bg-emerald-500';
      case 'Indexed':
        return 'bg-slate-400';
      case 'Redacted':
        return 'bg-indigo-500';
      default:
        return 'bg-slate-400';
    }
  };

  const sizeClass = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs';

  return (
    <span className={`inline-flex items-center gap-1.5 font-medium rounded-full border shadow-2xs ${sizeClass} ${getBadgeStyle(status)}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${getDotStyle(status)}`} />
      <span>{status}</span>
    </span>
  );
};
