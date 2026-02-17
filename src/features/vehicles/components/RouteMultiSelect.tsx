import { memo, useCallback } from 'react';
import { X } from 'lucide-react';
import MultiSelect from '@/shared/components/composite/MultiSelect';
import Badge from '@/shared/components/ui/Badge';
import { useInfiniteSelect } from '@/shared/hooks/useInfiniteSelect';
import { useGetRoutesQuery } from '../api/vehicleApi';
import type { RouteOption } from '../types/vehicle';

interface RouteMultiSelectProps {
  value: RouteOption[];
  onChange: (routes: RouteOption[]) => void;
  placeholder?: string;
  className?: string;
}

const RouteMultiSelect = memo(function RouteMultiSelect({
  value,
  onChange,
  placeholder = 'Select routes...',
  className,
}: RouteMultiSelectProps) {
  const {
    options,
    isLoading,
    isLoadingMore,
    hasMore,
    loadMore,
    setSearchQuery,
  } = useInfiniteSelect(
    useGetRoutesQuery,
    (data) => data?.routes ?? [],
    {},
    { limit: 20, debounceDelay: 300 }
  );

  const getOptionLabel = useCallback((option: RouteOption) => {
    return option.shortName || option.longName;
  }, []);

  const getOptionValue = useCallback((option: RouteOption) => {
    return option.id;
  }, []);

  const renderChip = useCallback((option: RouteOption, onRemove: () => void) => {
    return (
      <Badge
        className="bg-primary-500/20 text-primary-400 max-w-[120px] gap-1.5"
        style={{
          backgroundColor: option.color ? `#${option.color}30` : undefined,
          color: option.color ? `#${option.color}` : undefined,
        }}
      >
        {/* Route color indicator */}
        {option.color && (
          <div
            className="h-2 w-2 rounded-full shrink-0"
            style={{ backgroundColor: `#${option.color}` }}
          />
        )}
        <span className="truncate">{option.shortName}</span>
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

  const renderOption = useCallback((option: RouteOption, _isSelected: boolean) => {
    return (
      <div className="flex items-center gap-3 overflow-hidden text-white">
        {/* Route color indicator */}
        {option.color && (
          <div
            className="h-3 w-3 rounded-full shrink-0"
            style={{ backgroundColor: `#${option.color}` }}
          />
        )}
        {/* Route name */}
        <div className="flex-1 overflow-hidden">
          <div className="flex items-baseline gap-2">
            <span className="font-semibold text-white">{option.shortName}</span>
            <span className="text-xs text-slate-400 truncate">
              {option.longName}
            </span>
          </div>
        </div>
      </div>
    );
  }, []);

  return (
    <MultiSelect<RouteOption>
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
      placeholder={placeholder}
      searchPlaceholder="Search routes..."
      renderChip={renderChip}
      renderOption={renderOption}
      className={className}
    />
  );
});

export default RouteMultiSelect;
