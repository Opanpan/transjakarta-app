import { memo } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/shared/utils/cn';

interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
  color?: string;
}

const ProgressBar = memo(function ProgressBar({
  value,
  max = 100,
  className,
  color,
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);

  const getColor = () => {
    if (color) return color;
    if (percentage >= 80) return 'bg-slate-600';
    if (percentage >= 60) return 'bg-slate-500';
    return 'bg-primary-500';
  };

  return (
    <div
      className={cn('h-2 w-full overflow-hidden rounded-full bg-white/10', className)}
    >
      <motion.div
        className={cn('h-full rounded-full', getColor())}
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
      />
    </div>
  );
});

export default ProgressBar;
