import { type ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';
import type { VehicleStatus } from '@/features/vehicles/types/vehicle';

interface StatusGlowProps {
  status: VehicleStatus;
  children: ReactNode;
  intensity?: 'subtle' | 'normal' | 'strong';
  className?: string;
}

const getGlowStyles = (
  status: VehicleStatus,
  intensity: 'subtle' | 'normal' | 'strong'
): string => {
  if (!status) return '';

  const intensityMap = {
    subtle: { primary: 0.15, secondary: 0.08 },
    normal: { primary: 0.3, secondary: 0.15 },
    strong: { primary: 0.5, secondary: 0.25 },
  };

  const { primary, secondary } = intensityMap[intensity];

  const colorMap = {
    INCOMING_AT: `0 0 20px rgba(34, 197, 94, ${primary}), 0 0 40px rgba(34, 197, 94, ${secondary})`,
    STOPPED_AT: `0 0 20px rgba(239, 68, 68, ${primary}), 0 0 40px rgba(239, 68, 68, ${secondary})`,
    IN_TRANSIT_TO: `0 0 20px rgba(234, 179, 8, ${primary}), 0 0 40px rgba(234, 179, 8, ${secondary})`,
  };

  return colorMap[status] || '';
};

export function StatusGlow({
  status,
  children,
  intensity = 'normal',
  className,
}: StatusGlowProps) {
  const glowStyle = getGlowStyles(status, intensity);

  return (
    <div
      className={cn('transition-shadow duration-300', className)}
      style={{ boxShadow: glowStyle }}
    >
      {children}
    </div>
  );
}
