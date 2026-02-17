import { useState, useEffect, useCallback, useMemo } from 'react';
import { useDebounce } from './useDebounce';

interface UseInfiniteSelectOptions {
  limit?: number;
  debounceDelay?: number;
}

interface QueryResult<T> {
  data?: T;
  isLoading: boolean;
  isFetching: boolean;
}

export function useInfiniteSelect<TData extends { hasNext: boolean }, TItem>(
  useQueryHook: (args: any) => QueryResult<TData>,
  extractItems: (data: TData | undefined) => TItem[],
  baseQueryArgs: Record<string, any> = {},
  config: UseInfiniteSelectOptions = {}
) {
  const { limit = 20, debounceDelay = 300 } = config;

  const [searchQuery, setSearchQuery] = useState('');
  const [offset, setOffset] = useState(0);

  const debouncedSearch = useDebounce(searchQuery, debounceDelay);

  // Reset offset when search changes
  useEffect(() => {
    setOffset(0);
  }, [debouncedSearch]);

  // Query with current offset and search
  const queryArgs = useMemo(
    () => ({
      ...baseQueryArgs,
      offset,
      limit,
      search: debouncedSearch || undefined,
    }),
    [baseQueryArgs, offset, limit, debouncedSearch]
  );

  const { data, isLoading, isFetching } = useQueryHook(queryArgs);

  // Extract items directly from RTK Query data (already merged by RTK Query's merge function)
  const options = useMemo(() => extractItems(data), [data, extractItems]);

  const hasMore = data?.hasNext ?? false;
  const isLoadingMore = isFetching && offset > 0;

  const loadMore = useCallback(() => {
    if (!isLoadingMore && hasMore) {
      setOffset((prev) => prev + limit);
    }
  }, [isLoadingMore, hasMore, limit]);

  return {
    options,
    isLoading: isLoading && offset === 0,
    isLoadingMore,
    hasMore,
    loadMore,
    searchQuery,
    setSearchQuery,
  };
}
