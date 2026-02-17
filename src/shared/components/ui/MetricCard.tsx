import { type ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';

interface MetricCardProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  accentColor?: string;
  isLoading?: boolean;
  className?: string;
}

export function MetricCard({
  icon,
  label,
  value,
  accentColor = 'text-blue-400',
  isLoading = false,
  className,
}: MetricCardProps) {
  return (
    <div
      className={cn(
        'metric-card flex flex-col gap-2',
        'bg-white/5 border border-white/8 rounded-lg p-3',
        'transition-colors hover:bg-white/8',
        className
      )}
    >
      <div className="flex items-center gap-2">
        <div className={cn('flex-shrink-0', accentColor)}>{icon}</div>
        <span className="text-xs text-white/60 truncate">{label}</span>
      </div>
      {isLoading ? (
        <div className="h-5 w-16 rounded bg-white/10 animate-pulse" />
      ) : (
        <div className="text-sm font-semibold text-white truncate">{value}</div>
      )}
    </div>
  );
}
