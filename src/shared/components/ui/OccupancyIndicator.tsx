import { motion } from 'motion/react';
import { Users } from 'lucide-react';
import { cn } from '@/shared/utils/cn';
import type { OccupancyStatus } from '@/features/vehicles/types/vehicle';

interface OccupancyIndicatorProps {
  status: OccupancyStatus | null;
  variant?: 'bar' | 'minimal';
  showLabel?: boolean;
  className?: string;
}

// Map occupancy status to percentage and color
const getOccupancyData = (
  status: OccupancyStatus | null
): { percentage: number; color: string; label: string } => {
  if (!status) {
    return { percentage: 0, color: 'text-white/40', label: 'No data' };
  }

  switch (status) {
    case 'EMPTY':
      return { percentage: 5, color: 'text-green-400', label: 'Empty' };
    case 'MANY_SEATS_AVAILABLE':
      return { percentage: 25, color: 'text-green-400', label: 'Many seats' };
    case 'FEW_SEATS_AVAILABLE':
      return { percentage: 50, color: 'text-amber-400', label: 'Few seats' };
    case 'STANDING_ROOM_ONLY':
      return { percentage: 70, color: 'text-amber-400', label: 'Standing room' };
    case 'CRUSHED_STANDING_ROOM_ONLY':
      return { percentage: 90, color: 'text-red-400', label: 'Crushed' };
    case 'FULL':
      return { percentage: 100, color: 'text-red-400', label: 'Full' };
    case 'NOT_ACCEPTING_PASSENGERS':
      return {
        percentage: 0,
        color: 'text-white/40',
        label: 'Not accepting',
      };
    default:
      return { percentage: 0, color: 'text-white/40', label: 'Unknown' };
  }
};

// Get bar color based on percentage
const getBarColor = (percentage: number): string => {
  if (percentage === 0) return 'bg-white/10';
  if (percentage <= 30) return 'bg-green-500';
  if (percentage <= 70) return 'bg-amber-500';
  return 'bg-red-500';
};

export function OccupancyIndicator({
  status,
  variant = 'bar',
  showLabel = true,
  className,
}: OccupancyIndicatorProps) {
  const { percentage, color, label } = getOccupancyData(status);

  if (variant === 'minimal') {
    return (
      <div className={cn('flex items-center gap-1.5', className)}>
        <Users className={cn('h-3.5 w-3.5', color)} />
        <span className={cn('text-xs font-medium', color)}>{percentage}%</span>
      </div>
    );
  }

  return (
    <div className={cn('space-y-1', className)}>
      {showLabel && (
        <div className="flex items-center justify-between">
          <span className="text-xs text-white/60">Occupancy</span>
          <span className={cn('text-xs font-medium', color)}>{label}</span>
        </div>
      )}
      <div className="relative h-2 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className={cn('h-full rounded-full', getBarColor(percentage))}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{
            type: 'spring',
            stiffness: 100,
            damping: 15,
            duration: 0.6,
          }}
        />
      </div>
    </div>
  );
}
