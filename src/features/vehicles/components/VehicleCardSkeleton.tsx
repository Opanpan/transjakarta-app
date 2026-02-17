import { motion } from 'motion/react';
import { cn } from '@/shared/utils/cn';

interface VehicleCardSkeletonProps {
  delay?: number;
  className?: string;
}

export function VehicleCardSkeleton({
  delay = 0,
  className,
}: VehicleCardSkeletonProps) {
  return (
    <motion.div
      className={cn(
        'glass relative overflow-hidden rounded-[--radius-card] p-4',
        'border border-white/10',
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
    >
      {/* Zone 1: Status Header - Top gradient bar */}
      <div className="absolute top-0 left-0 right-0 h-[3px] skeleton-shimmer" />

      {/* Zone 1: Status Header - Route & Status badges */}
      <div className="mb-4 flex items-center justify-between">
        <div className="h-6 w-20 rounded-md bg-white/10 skeleton-shimmer" />
        <div className="h-6 w-24 rounded-full bg-white/10 skeleton-shimmer" />
      </div>

      {/* Zone 2: Vehicle Identity */}
      <div className="mb-4 flex items-start gap-3">
        {/* Icon badge skeleton */}
        <div className="h-14 w-14 flex-shrink-0 rounded-xl bg-white/10 skeleton-shimmer" />
        <div className="flex-1 space-y-2">
          {/* Vehicle label */}
          <div className="h-6 w-32 rounded bg-white/10 skeleton-shimmer" />
          {/* Secondary line (ID + timestamp) */}
          <div className="h-4 w-48 rounded bg-white/10 skeleton-shimmer" />
        </div>
      </div>

      {/* Zone 3: Live Data Metrics - 3-column grid */}
      <div className="mb-4 grid grid-cols-3 gap-2">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="space-y-2 rounded-lg border border-white/8 bg-white/5 p-3"
          >
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded bg-white/10 skeleton-shimmer" />
              <div className="h-3 w-12 rounded bg-white/10 skeleton-shimmer" />
            </div>
            <div className="h-5 w-16 rounded bg-white/10 skeleton-shimmer" />
          </div>
        ))}
      </div>

      {/* Zone 4: Footer */}
      <div className="flex items-center gap-2">
        <div className="h-4 w-4 rounded bg-white/10 skeleton-shimmer" />
        <div className="h-4 w-32 rounded bg-white/10 skeleton-shimmer" />
      </div>
    </motion.div>
  );
}
