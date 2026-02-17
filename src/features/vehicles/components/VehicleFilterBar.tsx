import { memo } from 'react';
import { X } from 'lucide-react';
import Button from '@/shared/components/ui/Button';
import RouteMultiSelect from './RouteMultiSelect';
import TripMultiSelect from './TripMultiSelect';
import type { RouteOption, TripOption } from '../types/vehicle';

interface VehicleFilterBarProps {
  selectedRoutes: RouteOption[];
  onRoutesChange: (routes: RouteOption[]) => void;
  selectedTrips: TripOption[];
  onTripsChange: (trips: TripOption[]) => void;
  onClearFilters: () => void;
  hasActiveFilters: boolean;
}

export const VehicleFilterBar = memo(function VehicleFilterBar({
  selectedRoutes,
  onRoutesChange,
  selectedTrips,
  onTripsChange,
  onClearFilters,
  hasActiveFilters,
}: VehicleFilterBarProps) {
  return (
    <div className="glass mb-6 rounded-[--radius-card] p-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Route Filter */}
        <RouteMultiSelect
          value={selectedRoutes}
          onChange={onRoutesChange}
          placeholder="Filter by routes..."
        />

        {/* Trip Filter */}
        <TripMultiSelect
          value={selectedTrips}
          onChange={onTripsChange}
          selectedRoutes={selectedRoutes}
          placeholder="Filter by trips..."
        />
      </div>

      {/* Clear Filters Button */}
      {hasActiveFilters && (
        <div className="mt-4 flex justify-end">
          <Button
            onClick={onClearFilters}
            variant="ghost"
            className="flex items-center gap-2"
          >
            <X className="size-4" />
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  );
});
