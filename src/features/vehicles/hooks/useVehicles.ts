import { useMemo } from 'react';
import { useGetVehiclesQuery } from '../api/vehicleApi';
import type { VehicleFilters } from '../types/vehicle';

const PAGE_SIZE = 6;

interface UseVehiclesOptions {
  page: number; // 1-based page number
  pageSize?: number;
  filters?: VehicleFilters;
}

export function useVehicles({
  page,
  pageSize = PAGE_SIZE,
  filters = {},
}: UseVehiclesOptions) {
  // Convert 1-based page to 0-based offset
  const offset = (page - 1) * pageSize;

  const queryArgs = useMemo(
    () => ({
      offset,
      limit: pageSize,
      filters: {
        route: filters.route,
        stop: filters.stop,
        trip: filters.trip,
      },
    }),
    [offset, pageSize, filters.route, filters.stop, filters.trip],
  );

  const { data, isLoading, isFetching, error } = useGetVehiclesQuery(queryArgs);

  return {
    vehicles: data?.vehicles ?? [],
    total: data?.total ?? 0,
    isLoading,
    isFetching,
    error,
    hasNext: data?.hasNext ?? false,
    hasPrev: data?.hasPrev ?? false,
  };
}
