import { useEffect, useCallback, useState, useMemo } from 'react';
import { useVehicles } from '@/features/vehicles/hooks/useVehicles';
import { usePagination } from '@/shared/hooks/usePagination';
import { VehicleFilterBar } from '@/features/vehicles/components/VehicleFilterBar';
import { VehicleGrid } from '@/features/vehicles/components/VehicleGrid';
import { VehicleDetailModal } from '@/features/vehicles/components/VehicleDetailModal';
import Pagination from '@/shared/components/composite/Pagination';
import { PAGE_SIZE } from '@/shared/constants/theme';
import type { RouteOption, TripOption } from '@/features/vehicles/types/vehicle';

export default function DashboardPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRoutes, setSelectedRoutes] = useState<RouteOption[]>([]);
  const [selectedTrips, setSelectedTrips] = useState<TripOption[]>([]);
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(null);

  // Convert selections to API format (comma-separated IDs)
  const vehicleFilters = useMemo(() => ({
    route: selectedRoutes.length > 0
      ? selectedRoutes.map((r) => r.id).join(',')
      : undefined,
    trip: selectedTrips.length > 0
      ? selectedTrips.map((t) => t.id).join(',')
      : undefined,
  }), [selectedRoutes, selectedTrips]);

  const { vehicles, total, isLoading, isFetching } = useVehicles({
    page: currentPage,
    filters: vehicleFilters,
  });

  const pagination = usePagination({
    totalItems: total,
    pageSize: PAGE_SIZE,
  });

  // Sync external page state with pagination
  useEffect(() => {
    pagination.goToPage(currentPage);
  }, [currentPage, pagination.goToPage]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
    pagination.resetPage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedRoutes, selectedTrips]);

  // Clear trip selections when routes change (cascading behavior)
  useEffect(() => {
    if (selectedTrips.length > 0) {
      setSelectedTrips([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedRoutes]);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleClearFilters = useCallback(() => {
    setSelectedRoutes([]);
    setSelectedTrips([]);
  }, []);

  const hasActiveFilters = selectedRoutes.length > 0 || selectedTrips.length > 0;

  const handleVehicleClick = useCallback((id: string) => {
    setSelectedVehicleId(id);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedVehicleId(null);
  }, []);

  // Data range display helper
  const getDataRange = () => {
    if (total === 0) return null;
    const start = Math.min((currentPage - 1) * PAGE_SIZE + 1, total);
    const end = Math.min(currentPage * PAGE_SIZE, total);
    return { start, end };
  };

  const dataRange = getDataRange();

  return (
    <div>
      <VehicleFilterBar
        selectedRoutes={selectedRoutes}
        onRoutesChange={setSelectedRoutes}
        selectedTrips={selectedTrips}
        onTripsChange={setSelectedTrips}
        onClearFilters={handleClearFilters}
        hasActiveFilters={hasActiveFilters}
      />
      {dataRange && (
        <div className="mb-4 text-center text-sm text-slate-400">
          Showing {dataRange.start}-{dataRange.end} of {total} vehicles
        </div>
      )}
      <VehicleGrid
        vehicles={vehicles}
        isLoading={isLoading}
        isFetching={isFetching}
        page={currentPage}
        onVehicleClick={handleVehicleClick}
      />
      <Pagination
        currentPage={pagination.currentPage}
        totalPages={pagination.totalPages}
        pageRange={pagination.pageRange}
        onPageChange={handlePageChange}
        hasNext={pagination.hasNext}
        hasPrev={pagination.hasPrev}
      />
      <VehicleDetailModal
        vehicleId={selectedVehicleId}
        isOpen={!!selectedVehicleId}
        onClose={handleCloseModal}
      />
    </div>
  );
}
