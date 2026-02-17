import { useState, useRef, useEffect, useCallback, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Search, X } from 'lucide-react';
import { cn } from '@/shared/utils/cn';
import Badge from '@/shared/components/ui/Badge';
import Spinner from '@/shared/components/ui/Spinner';
import { useElementPosition } from '@/shared/hooks/useElementPosition';

export interface MultiSelectProps<T> {
  value: T[];
  onChange: (value: T[]) => void;
  options: T[];
  isLoading: boolean;
  isLoadingMore: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
  onSearch: (query: string) => void;
  getOptionLabel: (option: T) => string;
  getOptionValue: (option: T) => string;
  placeholder?: string;
  searchPlaceholder?: string;
  renderChip?: (option: T, onRemove: () => void) => ReactNode;
  renderOption?: (option: T, isSelected: boolean) => ReactNode;
  disabled?: boolean;
  className?: string;
}

export default function MultiSelect<T>({
  value,
  onChange,
  options,
  isLoading,
  isLoadingMore,
  hasMore,
  onLoadMore,
  onSearch,
  getOptionLabel,
  getOptionValue,
  placeholder = 'Select items...',
  searchPlaceholder = 'Search...',
  renderChip,
  renderOption,
  disabled = false,
  className,
}: MultiSelectProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadMoreTriggerRef = useRef<HTMLDivElement>(null);

  // Track trigger button position for portal
  const position = useElementPosition(triggerRef, isOpen);

  // Handle click outside
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        triggerRef.current &&
        dropdownRef.current &&
        !triggerRef.current.contains(event.target as Node) &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  // Infinite scroll observer
  useEffect(() => {
    if (!isOpen || !hasMore || isLoadingMore) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          onLoadMore();
        }
      },
      { threshold: 0.1 }
    );

    if (loadMoreTriggerRef.current) {
      observerRef.current.observe(loadMoreTriggerRef.current);
    }

    return () => {
      observerRef.current?.disconnect();
    };
  }, [isOpen, hasMore, isLoadingMore, onLoadMore]);

  // Handle search
  const handleSearchChange = useCallback(
    (query: string) => {
      setSearchQuery(query);
      onSearch(query);
      setFocusedIndex(-1);
    },
    [onSearch]
  );

  // Toggle selection
  const toggleOption = useCallback(
    (option: T) => {
      const optionValue = getOptionValue(option);
      const isSelected = value.some((v) => getOptionValue(v) === optionValue);

      if (isSelected) {
        onChange(value.filter((v) => getOptionValue(v) !== optionValue));
      } else {
        onChange([...value, option]);
      }
    },
    [value, onChange, getOptionValue]
  );

  // Remove selection
  const removeOption = useCallback(
    (option: T) => {
      const optionValue = getOptionValue(option);
      onChange(value.filter((v) => getOptionValue(v) !== optionValue));
    },
    [value, onChange, getOptionValue]
  );

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (!isOpen) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          setIsOpen(true);
        }
        return;
      }

      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault();
          setFocusedIndex((prev) =>
            prev < options.length - 1 ? prev + 1 : prev
          );
          break;
        case 'ArrowUp':
          event.preventDefault();
          setFocusedIndex((prev) => (prev > 0 ? prev - 1 : -1));
          break;
        case 'Enter':
          event.preventDefault();
          if (focusedIndex >= 0 && focusedIndex < options.length) {
            toggleOption(options[focusedIndex]!);
          }
          break;
      }
    },
    [isOpen, options, focusedIndex, toggleOption]
  );

  // Check if option is selected
  const isOptionSelected = useCallback(
    (option: T) => {
      const optionValue = getOptionValue(option);
      return value.some((v) => getOptionValue(v) === optionValue);
    },
    [value, getOptionValue]
  );

  // Render trigger content
  const renderTriggerContent = () => {
    if (value.length === 0) {
      return <span className="text-slate-400">{placeholder}</span>;
    }

    const displayedChips = value.slice(0, 3);
    const remainingCount = value.length - 3;

    return (
      <div className="flex flex-1 items-center gap-1.5 overflow-hidden">
        <AnimatePresence mode="popLayout">
          {displayedChips.map((option) => {
            const optionValue = getOptionValue(option);
            return (
              <motion.div
                key={optionValue}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.15 }}
              >
                {renderChip ? (
                  renderChip(option, () => removeOption(option))
                ) : (
                  <Badge className="bg-primary-500/20 text-primary-400 max-w-[120px]">
                    <span className="truncate">{getOptionLabel(option)}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeOption(option);
                      }}
                      className="hover:text-primary-300 transition-colors"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
        {remainingCount > 0 && (
          <Badge className="bg-white/10 text-slate-300 shrink-0">
            +{remainingCount} more
          </Badge>
        )}
      </div>
    );
  };

  // Calculate dropdown position for portal
  const dropdownStyle: React.CSSProperties = {
    position: 'fixed',
    top: `${position.top + position.height + 8}px`, // 8px = mt-2 (0.5rem)
    left: `${position.left}px`,
    width: `${position.width}px`,
    zIndex: 9999,
  };

  // Handle viewport overflow - flip to top if dropdown would overflow bottom
  const maxDropdownHeight = 300 + 32; // max-h-[300px] + padding
  const wouldOverflowBottom = position.top + position.height + maxDropdownHeight > window.innerHeight;

  if (wouldOverflowBottom && position.top > maxDropdownHeight) {
    dropdownStyle.top = `${position.top - maxDropdownHeight - 8}px`;
  }
  return (
    <>
      {/* Trigger Button */}
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        onClick={(e) => {
          if (!disabled) {
            e.stopPropagation();
            setIsOpen(!isOpen);
          }
        }}
        onKeyDown={handleKeyDown}
        className={cn(
          'glass h-10 w-full justify-between rounded-xl px-3 py-2 text-sm transition-all',
          'flex items-center gap-2',
          'hover:bg-white/10',
          'focus:outline-none focus:ring-1 focus:ring-primary-500/50',
          disabled && 'cursor-not-allowed opacity-50',
          className
        )}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        {renderTriggerContent()}
        <ChevronDown
          className={cn(
            'h-4 w-4 text-slate-400 transition-transform shrink-0',
            isOpen && 'rotate-180'
          )}
        />
      </button>

      {/* Dropdown Portal */}
      {createPortal(
        <AnimatePresence>
          {isOpen && (
            <motion.div
              ref={dropdownRef}
              style={dropdownStyle}
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="glass-strong rounded-xl border border-white/10 shadow-2xl"
              role="listbox"
              aria-multiselectable="true"
            >
              {/* Search Input */}
              <div className="border-b border-white/10 p-3">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    placeholder={searchPlaceholder}
                    className="h-9 w-full rounded-lg bg-white/5 pl-10 pr-3 text-sm text-white placeholder-slate-400 outline-none transition-all focus:bg-white/10 focus:ring-1 focus:ring-primary-500/50"
                    autoFocus
                  />
                </div>
              </div>

              {/* Options List */}
              <div
                ref={scrollContainerRef}
                className="max-h-[300px] overflow-y-auto overscroll-contain p-2"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Spinner size="md" />
                    <span className="ml-3 text-sm text-slate-400">Loading...</span>
                  </div>
                ) : options.length === 0 ? (
                  <div className="py-8 text-center">
                    <p className="text-sm text-slate-400">No results found</p>
                    {searchQuery && (
                      <button
                        onClick={() => handleSearchChange('')}
                        className="mt-2 text-xs text-primary-400 hover:text-primary-300"
                      >
                        Clear search
                      </button>
                    )}
                  </div>
                ) : (
                  <>
                    <motion.div
                      initial="hidden"
                      animate="visible"
                      variants={{
                        hidden: {
                          transition: {
                            staggerChildren: 0.03,
                            staggerDirection: -1,
                          },
                        },
                        visible: {
                          transition: {
                            staggerChildren: 0.03,
                          },
                        },
                      }}
                    >
                      {options.map((option, index) => {
                        const optionValue = getOptionValue(option);
                        const isSelected = isOptionSelected(option);
                        const isFocused = index === focusedIndex;

                        return (
                          <motion.div
                            key={optionValue}
                            initial="hidden"
                            animate="visible"
                            variants={{
                              hidden: { opacity: 0, x: -10 },
                              visible: { opacity: 1, x: 0 },
                            }}
                            role="option"
                            aria-selected={isSelected}
                            className={cn(
                              'flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm text-white transition-all',
                              'hover:bg-white/10 hover:translate-x-1',
                              isSelected && 'bg-primary-500/20',
                              isFocused && 'bg-white/5'
                            )}
                            onClick={() => toggleOption(option)}
                          >
                            {/* Checkbox */}
                            <div
                              className={cn(
                                'flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-all',
                                isSelected
                                  ? 'border-primary-500 bg-primary-500'
                                  : 'border-slate-500 bg-transparent'
                              )}
                            >
                              {isSelected && (
                                <svg
                                  className="h-3 w-3 text-white"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                  strokeWidth={3}
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M5 13l4 4L19 7"
                                  />
                                </svg>
                              )}
                            </div>

                            {/* Option Content */}
                            <div className="flex-1 overflow-hidden text-white">
                              {renderOption ? (
                                renderOption(option, isSelected)
                              ) : (
                                <span className="truncate text-white">
                                  {getOptionLabel(option)}
                                </span>
                              )}
                            </div>
                          </motion.div>
                        );
                      })}
                    </motion.div>

                    {/* Load More Trigger */}
                    {hasMore && (
                      <div ref={loadMoreTriggerRef} className="py-2">
                        {isLoadingMore && (
                          <div className="flex items-center justify-center">
                            <Spinner size="sm" />
                            <span className="ml-2 text-xs text-slate-400">
                              Loading more...
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
