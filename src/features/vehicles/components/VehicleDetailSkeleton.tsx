import { MapPin, Clock } from 'lucide-react';

export function VehicleDetailSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 overflow-y-auto p-8 lg:grid-cols-2">
      {/* Left Column: Vehicle Details Skeleton */}
      <div className="space-y-6">
        {/* Header skeleton */}
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              {/* Avatar skeleton */}
              <div className="size-16 animate-pulse rounded-xl bg-white/10" />
              <div className="space-y-2">
                {/* Label skeleton */}
                <div className="h-7 w-32 animate-pulse rounded bg-white/10" />
                {/* ID skeleton */}
                <div className="h-4 w-24 animate-pulse rounded bg-white/10" />
              </div>
            </div>
            {/* Badge skeleton */}
            <div className="h-6 w-20 animate-pulse rounded-[var(--radius-badge)] bg-white/10" />
          </div>
        </div>

        {/* Location Section Skeleton */}
        <div className="glass space-y-3 rounded-xl p-4">
          {/* Section header */}
          <div className="flex items-center gap-2">
            <MapPin className="size-4 text-slate-400" />
            <div className="h-4 w-20 animate-pulse rounded bg-white/10" />
          </div>
          <div className="space-y-2">
            {/* 3 coordinate rows */}
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex justify-between">
                <div className="h-4 w-16 animate-pulse rounded bg-white/10" />
                <div className="h-4 w-24 animate-pulse rounded bg-white/10" />
              </div>
            ))}
          </div>
        </div>

        {/* Route Section Skeleton */}
        <div className="glass space-y-3 rounded-xl p-4">
          <div className="h-4 w-16 animate-pulse rounded bg-white/10" />
          <div className="flex items-center gap-3">
            <div className="h-6 w-12 animate-pulse rounded-[var(--radius-badge)] bg-white/10" />
            <div className="h-4 w-40 animate-pulse rounded bg-white/10" />
          </div>
        </div>

        {/* Trip Section Skeleton */}
        <div className="glass space-y-3 rounded-xl p-4">
          <div className="h-4 w-12 animate-pulse rounded bg-white/10" />
          <div className="space-y-2">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex justify-between">
                <div className="h-4 w-20 animate-pulse rounded bg-white/10" />
                <div className="h-4 w-28 animate-pulse rounded bg-white/10" />
              </div>
            ))}
          </div>
        </div>

        {/* Technical Data Section Skeleton */}
        <div className="glass space-y-3 rounded-xl p-4">
          <div className="h-4 w-28 animate-pulse rounded bg-white/10" />
          <div className="grid grid-cols-2 gap-4">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <div className="h-4 w-16 animate-pulse rounded bg-white/10" />
                <div className="h-5 w-20 animate-pulse rounded bg-white/10" />
              </div>
            ))}
          </div>
        </div>

        {/* Last Updated Skeleton */}
        <div className="flex items-center gap-2">
          <Clock className="size-4 text-slate-400" />
          <div className="h-4 w-48 animate-pulse rounded bg-white/10" />
        </div>
      </div>

      {/* Right Column: Map Skeleton */}
      <div className="h-[600px] overflow-hidden rounded-xl lg:sticky lg:top-0">
        <div className="flex h-full items-center justify-center rounded-xl bg-slate-900/50">
          <div className="space-y-3 text-center">
            {/* Map icon skeleton */}
            <div className="mx-auto size-12 animate-pulse rounded-full bg-white/10" />
            {/* Loading text skeleton */}
            <div className="mx-auto h-4 w-32 animate-pulse rounded bg-white/10" />
          </div>
        </div>
      </div>
    </div>
  );
}
