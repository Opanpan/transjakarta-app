import { memo, type ReactNode, type CSSProperties } from 'react';
import { cn } from '@/shared/utils/cn';

interface BadgeProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

const Badge = memo(function Badge({ children, className, style }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-[var(--radius-badge)] px-2.5 py-1 text-xs font-semibold',
        className,
      )}
      style={style}
    >
      {children}
    </span>
  );
});

export default Badge;
