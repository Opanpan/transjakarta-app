import { memo } from 'react';
import { motion } from 'motion/react';
import { MapPin, Clock, Activity, Route } from 'lucide-react';
import Badge from '@/shared/components/ui/Badge';
import { OccupancyIndicator } from '@/shared/components/ui/OccupancyIndicator';
import { MetricCard } from '@/shared/components/ui/MetricCard';
import { StatusGlow } from '@/shared/components/ui/StatusGlow';
import { cn } from '@/shared/utils/cn';
import type { Vehicle } from '../types/vehicle';

interface VehicleCardProps {
  vehicle: Vehicle;
  onClick?: (vehicleId: string) => void;
}

const statusConfig = {
  INCOMING_AT: {
    label: 'Incoming',
    className: 'bg-green-400/15 text-green-400',
    dotColor: 'bg-green-400',
    gradient: 'var(--gradient-incoming)',
  },
  STOPPED_AT: {
    label: 'Stopped',
    className: 'bg-red-500/15 text-red-500',
    dotColor: 'bg-red-500',
    gradient: 'var(--gradient-stopped)',
  },
  IN_TRANSIT_TO: {
    label: 'In Transit',
    className: 'bg-yellow-300/15 text-yellow-300',
    dotColor: 'bg-yellow-300',
    gradient: 'var(--gradient-transit)',
  },
} as const;

// Helper to format relative time
const getRelativeTime = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);

  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
};

// Check if vehicle was recently updated (< 5 min)
const isRecentlyUpdated = (dateString: string): boolean => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  return diffMins < 5;
};

export const VehicleCard = memo(function VehicleCard({
  vehicle,
  onClick,
}: VehicleCardProps) {
  const status = vehicle.status ?? 'IN_TRANSIT_TO';
  const config = statusConfig[status] ?? statusConfig.IN_TRANSIT_TO;

  // Format timestamp
  const formattedTime = vehicle.updatedAt
    ? new Date(vehicle.updatedAt).toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : 'Unknown';

  const relativeTime = vehicle.updatedAt ? getRelativeTime(vehicle.updatedAt) : '';
  const isRecent = vehicle.updatedAt ? isRecentlyUpdated(vehicle.updatedAt) : false;

  const handleClick = () => {
    onClick?.(vehicle.id);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (onClick && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      onClick(vehicle.id);
    }
  };

  return (
    <motion.div
      className={cn(
        'vehicle-card glass relative overflow-hidden rounded-[--radius-card] p-5',
        onClick && 'cursor-pointer'
      )}
      whileHover={{ y: -12, scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={
        onClick ? `View details for vehicle ${vehicle.label}` : undefined
      }
    >
      {/* Zone 1: Status Header - Gradient border top */}
      <div
        className="absolute left-0 right-0 top-0 h-[3px]"
        style={{ background: config.gradient }}
      />

      {/* Zone 1: Status Header - Route & Status badges */}
      <div className="mb-4 flex items-center justify-between">
        {vehicle.routeId ? (
          <Badge className="bg-blue-500/15 text-blue-400">
            <Route className="mr-1.5 size-3.5" />
            Route: {vehicle.routeId}
          </Badge>
        ) : (
          <div />
        )}
        <StatusGlow status={status} intensity="subtle">
          <Badge className={config.className}>
            <span className={cn('mr-1.5 size-1.5 rounded-full status-pulse', config.dotColor)} />
            {config.label}
          </Badge>
        </StatusGlow>
      </div>

      {/* Zone 2: Vehicle Identity */}
      <div className="mb-4 flex items-start gap-3">
        <div className="flex size-14 flex-shrink-0 items-center justify-center rounded-xl bg-primary-500/20 text-xl font-bold text-primary-400 shadow-lg">
          {vehicle.label.substring(0, 3)}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-white">{vehicle.label}</h3>
          <p className="text-xs text-slate-400">
            ID: {vehicle.id.substring(0, 8)} • {relativeTime}
          </p>
        </div>
      </div>

      {/* Zone 3: Live Data Metrics - 3-column grid */}
      <div className="mb-4 grid grid-cols-3 gap-2">
        <MetricCard
          icon={<MapPin className="size-4" />}
          label="Location"
          value={
            vehicle.latitude && vehicle.longitude
              ? `${vehicle.latitude.toFixed(2)}, ${vehicle.longitude.toFixed(2)}`
              : 'N/A'
          }
          accentColor="text-blue-400"
        />
        <div className="col-span-1 rounded-lg border border-white/8 bg-white/5 p-3 transition-colors hover:bg-white/8">
          <OccupancyIndicator
            status={vehicle.occupancyStatus}
            variant="bar"
            showLabel={false}
          />
          <div className="mt-1 text-xs text-white/60">Occupancy</div>
        </div>
        <MetricCard
          icon={<Activity className="size-4" />}
          label="Status"
          value={config.label}
          accentColor={
            status === 'INCOMING_AT'
              ? 'text-green-400'
              : status === 'STOPPED_AT'
                ? 'text-red-400'
                : 'text-yellow-400'
          }
        />
      </div>

      {/* Zone 4: Footer */}
      <div className="flex items-center justify-between border-t border-white/10 pt-3">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Clock className="size-3.5" />
          <span>Updated: {formattedTime}</span>
        </div>
        {isRecent && (
          <div className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-green-400 status-pulse" />
            <span className="text-xs font-medium text-green-400">Live</span>
          </div>
        )}
      </div>
    </motion.div>
  );
});
