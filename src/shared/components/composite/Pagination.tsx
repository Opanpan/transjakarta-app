import { memo, useCallback } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/shared/utils/cn';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  pageRange: number[];
  onPageChange: (page: number) => void;
  hasNext: boolean;
  hasPrev: boolean;
}

const Pagination = memo(function Pagination({
  currentPage,
  totalPages,
  pageRange,
  onPageChange,
  hasNext,
  hasPrev,
}: PaginationProps) {
  const handlePrev = useCallback(() => {
    onPageChange(currentPage - 1);
  }, [currentPage, onPageChange]);

  const handleNext = useCallback(() => {
    onPageChange(currentPage + 1);
  }, [currentPage, onPageChange]);

  if (totalPages <= 1) return null;

  return (
    <nav className="mt-8 flex items-center justify-center gap-2">
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={handlePrev}
        disabled={!hasPrev}
        className={cn(
          'glass flex h-10 w-10 items-center justify-center rounded-xl transition-all',
          hasPrev
            ? 'cursor-pointer text-white hover:bg-white/10'
            : 'cursor-not-allowed text-slate-600',
        )}
      >
        <ChevronLeft className="h-4 w-4" />
      </motion.button>

      {pageRange.map((page) => (
        <motion.button
          key={page}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onPageChange(page)}
          className={cn(
            'flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-sm font-medium transition-all',
            page === currentPage
              ? 'bg-primary-500 text-white shadow-glow'
              : 'glass text-slate-300 hover:bg-white/10 hover:text-white',
          )}
        >
          {page}
        </motion.button>
      ))}

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleNext}
        disabled={!hasNext}
        className={cn(
          'glass flex h-10 w-10 items-center justify-center rounded-xl transition-all',
          hasNext
            ? 'cursor-pointer text-white hover:bg-white/10'
            : 'cursor-not-allowed text-slate-600',
        )}
      >
        <ChevronRight className="h-4 w-4" />
      </motion.button>
    </nav>
  );
});

export default Pagination;
