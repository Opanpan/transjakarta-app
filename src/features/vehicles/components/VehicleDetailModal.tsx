import { lazy, Suspense } from 'react';
import { AlertCircle, MapPin, Route, Navigation, Gauge, Users, Clock, Compass } from 'lucide-react';
import { Modal } from '@/shared/components/ui/Modal';
import Badge from '@/shared/components/ui/Badge';
import Spinner from '@/shared/components/ui/Spinner';
import { useGetVehicleByIdQuery } from '../api/vehicleApi';
import { VehicleDetailSkeleton } from './VehicleDetailSkeleton';

// Lazy load the map component to reduce initial bundle size
const VehicleMap = lazy(() =>
  import('./VehicleMap').then((module) => ({ default: module.VehicleMap }))
);

interface VehicleDetailModalProps {
  vehicleId: string | null;
  isOpen: boolean;
  onClose: () => void;
}

const statusConfig = {
  INCOMING_AT: {
    label: 'Incoming',
    className: 'bg-green-400/15 text-green-400',
    dotColor: 'bg-green-400',
  },
  STOPPED_AT: {
    label: 'Stopped',
    className: 'bg-red-500/15 text-red-500',
    dotColor: 'bg-red-500',
  },
  IN_TRANSIT_TO: {
    label: 'In Transit',
    className: 'bg-yellow-300/15 text-yellow-300',
    dotColor: 'bg-yellow-300',
  },
} as const;

export function VehicleDetailModal({ vehicleId, isOpen, onClose }: VehicleDetailModalProps) {
  const { data: vehicle, error, isLoading } = useGetVehicleByIdQuery(vehicleId ?? '', {
    skip: !vehicleId,
    refetchOnMountOrArgChange: true, // Always fetch fresh data
  });

  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-7xl">
      <div className="flex max-h-[90vh] flex-col">
        {/* Loading State */}
        {(isLoading || (vehicle && vehicle.id !== vehicleId)) && <VehicleDetailSkeleton />}

        {/* Error State */}
        {error && !isLoading && (
          <div className="p-8 text-center">
            <AlertCircle className="mx-auto mb-4 size-12 text-red-400" />
            <h3 className="mb-2 text-xl font-semibold">Failed to Load Vehicle</h3>
            <p className="text-slate-400">
              {'status' in error ? `Error ${error.status}` : 'Network error'}
            </p>
          </div>
        )}

        {/* Content */}
        {vehicle && vehicle.id === vehicleId && !isLoading && (
          <div className="grid grid-cols-1 gap-6 overflow-y-auto p-8 lg:grid-cols-2">
            {/* Left Column: Vehicle Details */}
            <div className="space-y-6">
              {/* Header */}
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex size-16 items-center justify-center rounded-xl bg-primary-500/20 text-2xl font-bold text-primary-400">
                      {vehicle.label.substring(0, 3)}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">{vehicle.label}</h2>
                      <p className="text-sm text-slate-400">ID: {vehicle.id}</p>
                    </div>
                  </div>
                  <Badge className={statusConfig[vehicle.status ?? 'IN_TRANSIT_TO']?.className}>
                    <span
                      className={`mr-1.5 size-1.5 rounded-full ${
                        statusConfig[vehicle.status ?? 'IN_TRANSIT_TO']?.dotColor
                      }`}
                    />
                    {statusConfig[vehicle.status ?? 'IN_TRANSIT_TO']?.label ?? 'Unknown'}
                  </Badge>
                </div>
              </div>

              {/* Coordinates Section */}
              <div className="glass space-y-3 rounded-xl p-4">
                <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-400">
                  <MapPin className="size-4" />
                  Location
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Latitude:</span>
                    <span className="font-mono text-slate-200">
                      {vehicle.latitude?.toFixed(6) ?? 'N/A'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Longitude:</span>
                    <span className="font-mono text-slate-200">
                      {vehicle.longitude?.toFixed(6) ?? 'N/A'}
                    </span>
                  </div>
                  {vehicle.bearing !== null && vehicle.bearing !== undefined && (
                    <div className="flex justify-between">
                      <span className="text-slate-400">Bearing:</span>
                      <span className="font-mono text-slate-200">{vehicle.bearing}°</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Route Section */}
              {vehicle.route && (
                <div className="glass space-y-3 rounded-xl p-4">
                  <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-400">
                    <Route className="size-4" />
                    Route
                  </h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span
                        className="inline-flex items-center gap-1 rounded-[var(--radius-badge)] px-2.5 py-1 text-xs font-bold"
                        style={{
                          backgroundColor: `#${vehicle.route.color}30`,
                          color: `#${vehicle.route.textColor}`,
                        }}
                      >
                        {vehicle.route.shortName}
                      </span>
                      <span className="text-slate-200">{vehicle.route.longName}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Trip Section */}
              {vehicle.trip && (
                <div className="glass space-y-3 rounded-xl p-4">
                  <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-400">
                    <Navigation className="size-4" />
                    Trip
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Headsign:</span>
                      <span className="text-slate-200">{vehicle.trip.headsign}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Direction:</span>
                      <span className="text-slate-200">
                        {vehicle.trip.directionId === 0 ? 'Outbound' : 'Inbound'}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Stop Section */}
              {vehicle.stop && (
                <div className="glass space-y-3 rounded-xl p-4">
                  <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-400">
                    <MapPin className="size-4" />
                    Current Stop
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      <p className="font-semibold text-slate-200">{vehicle.stop.name}</p>
                      <p className="text-slate-400">
                        {vehicle.stop.latitude.toFixed(6)}, {vehicle.stop.longitude.toFixed(6)}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Technical Data Section */}
              <div className="glass space-y-3 rounded-xl p-4">
                <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-400">
                  <Gauge className="size-4" />
                  Technical Data
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  {vehicle.speed !== null && vehicle.speed !== undefined && (
                    <div>
                      <p className="text-slate-400">Speed</p>
                      <p className="font-semibold text-slate-200">{vehicle.speed} mph</p>
                    </div>
                  )}
                  {vehicle.bearing !== null && vehicle.bearing !== undefined && (
                    <div>
                      <p className="text-slate-400">Bearing</p>
                      <p className="flex items-center gap-1 font-semibold text-slate-200">
                        <Compass className="size-4" />
                        {vehicle.bearing}°
                      </p>
                    </div>
                  )}
                  {vehicle.occupancyStatus && (
                    <div className="col-span-2">
                      <p className="text-slate-400">Occupancy Status</p>
                      <p className="flex items-center gap-2 font-semibold text-slate-200">
                        <Users className="size-4" />
                        {vehicle.occupancyStatus.replace(/_/g, ' ')}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Last Updated */}
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Clock className="size-4" />
                <span>
                  Last updated:{' '}
                  {new Date(vehicle.updatedAt).toLocaleString('en-US', {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}
                </span>
              </div>
            </div>

            {/* Right Column: Map */}
            <div className="h-[600px] overflow-hidden rounded-xl lg:sticky lg:top-0">
              <Suspense
                fallback={
                  <div className="flex h-full items-center justify-center rounded-xl bg-slate-900/50">
                    <Spinner size="lg" />
                  </div>
                }
              >
                {vehicle.latitude && vehicle.longitude ? (
                  <VehicleMap
                    latitude={vehicle.latitude}
                    longitude={vehicle.longitude}
                    bearing={vehicle.bearing}
                    label={vehicle.label}
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center rounded-xl bg-slate-900/50">
                    <MapPin className="mb-2 size-12 text-slate-600" />
                    <p className="text-sm text-slate-400">Location unavailable</p>
                  </div>
                )}
              </Suspense>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
