import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  CircleDot, 
  AlertCircle, 
  Loader2 
} from 'lucide-react';
import { ComplaintStatus } from '../types';

interface StatusBadgeProps {
  status: ComplaintStatus | string;
  className?: string;
  showIcon?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ 
  status, 
  className = '',
  showIcon = true 
}) => {
  switch (status.toLowerCase()) {
    case 'resolved':
      return (
        <span 
          id={`status-resolved-${Math.random().toString(36).substring(2, 6)}`}
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wide bg-[#86f898]/25 text-[#006e2c] border border-[#86f898]/50 ${className}`}
        >
          {showIcon && <CheckCircle2 className="w-3.5 h-3.5" />}
          Resolved
        </span>
      );
    case 'in_progress':
    case 'in progress':
      return (
        <span 
          id={`status-progress-${Math.random().toString(36).substring(2, 6)}`}
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wide bg-[#ffba45]/30 text-[#805600] border border-[#ffba45]/60 ${className}`}
        >
          {showIcon && <Clock className="w-3.5 h-3.5" />}
          In Progress
        </span>
      );
    case 'pending':
    case 'submitted':
    default:
      return (
        <span 
          id={`status-pending-${Math.random().toString(36).substring(2, 6)}`}
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wide bg-[#dfe3e8] text-[#414754] border border-[#c1c6d6]/60 ${className}`}
        >
          {showIcon && <CircleDot className="w-3.5 h-3.5" />}
          {status.toLowerCase() === 'submitted' ? 'Submitted' : 'Pending'}
        </span>
      );
  }
};
