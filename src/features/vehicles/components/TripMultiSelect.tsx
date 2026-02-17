import { memo, useCallback, useMemo } from 'react';
import { X, ArrowDown, ArrowUp } from 'lucide-react';
import MultiSelect from '@/shared/components/composite/MultiSelect';
import Badge from '@/shared/components/ui/Badge';
import { useInfiniteSelect } from '@/shared/hooks/useInfiniteSelect';
import { useGetTripsQuery } from '../api/vehicleApi';
import type { TripOption, RouteOption } from '../types/vehicle';

interface TripMultiSelectProps {
  value: TripOption[];
  onChange: (trips: TripOption[]) => void;
  selectedRoutes: RouteOption[];
  placeholder?: string;
  className?: string;
}

const TripMultiSelect = memo(function TripMultiSelect({
  value,
  onChange,
  selectedRoutes,
  placeholder = 'Select trips...',
  className,
}: TripMultiSelectProps) {
  // Extract route IDs for filtering
  const routeIds = useMemo(
    () => selectedRoutes.map((route) => route.id),
    [selectedRoutes]
  );

  const {
    options,
    isLoading,
    isLoadingMore,
    hasMore,
    loadMore,
    setSearchQuery,
  } = useInfiniteSelect(
    useGetTripsQuery,
    (data) => data?.trips ?? [],
    { routeIds },
    { limit: 20, debounceDelay: 300 }
  );

  const getOptionLabel = useCallback((option: TripOption) => {
    return option.headsign;
  }, []);

  const getOptionValue = useCallback((option: TripOption) => {
    return option.id;
  }, []);

  const renderChip = useCallback((option: TripOption, onRemove: () => void) => {
    const directionIcon =
      option.directionId === 0 ? (
        <ArrowUp className="h-3 w-3" />
      ) : (
        <ArrowDown className="h-3 w-3" />
      );

    return (
      <Badge className="bg-primary-500/20 text-primary-400 max-w-[150px] gap-1.5">
        {directionIcon}
        <span className="truncate">{option.headsign}</span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="hover:opacity-70 transition-opacity shrink-0"
        >
          <X className="h-3 w-3" />
        </button>
      </Badge>
    );
  }, []);

  const renderOption = useCallback((option: TripOption, _isSelected: boolean) => {
    const directionLabel = option.directionId === 0 ? 'Outbound' : 'Inbound';
    const directionIcon =
      option.directionId === 0 ? (
        <ArrowUp className="h-4 w-4" />
      ) : (
        <ArrowDown className="h-4 w-4" />
      );

    return (
      <div className="flex items-center gap-3 overflow-hidden text-white">
        {/* Direction icon */}
        <div className="shrink-0 text-primary-400">{directionIcon}</div>
        {/* Trip info */}
        <div className="flex-1 overflow-hidden">
          <div className="truncate text-white">{option.headsign}</div>
          <div className="text-xs text-slate-400">{directionLabel}</div>
        </div>
      </div>
    );
  }, []);

  // Show disabled state when no routes selected
  const isDisabled = selectedRoutes.length === 0;
  const effectivePlaceholder = isDisabled
    ? 'Select routes first...'
    : placeholder;

  return (
    <MultiSelect<TripOption>
      value={value}
      onChange={onChange}
      options={options}
      isLoading={isLoading}
      isLoadingMore={isLoadingMore}
      hasMore={hasMore}
      onLoadMore={loadMore}
      onSearch={setSearchQuery}
      getOptionLabel={getOptionLabel}
      getOptionValue={getOptionValue}
      placeholder={effectivePlaceholder}
      searchPlaceholder="Search trips..."
      renderChip={renderChip}
      renderOption={renderOption}
      disabled={isDisabled}
      className={className}
    />
  );
});

export default TripMultiSelect;
