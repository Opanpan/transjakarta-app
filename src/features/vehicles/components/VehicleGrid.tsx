import { memo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Inbox } from 'lucide-react';
import { VehicleCard } from './VehicleCard';
import { VehicleCardSkeleton } from './VehicleCardSkeleton';
import type { Vehicle } from '../types/vehicle';

interface VehicleGridProps {
  vehicles: Vehicle[];
  isLoading: boolean;
  isFetching: boolean;
  page: number;
  onVehicleClick?: (vehicleId: string) => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 300, damping: 24 },
  },
};

export const VehicleGrid = memo(function VehicleGrid({
  vehicles,
  isLoading,
  isFetching,
  page,
  onVehicleClick,
}: VehicleGridProps) {
  // Show skeletons during initial load OR when refetching existing data
  if (isLoading || (isFetching && vehicles.length > 0)) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <VehicleCardSkeleton key={i} delay={i * 0.08} />
        ))}
      </div>
    );
  }

  if (!vehicles.length) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-16 text-center"
      >
        <Inbox className="mb-4 size-16 text-slate-600" />
        <h3 className="mb-2 text-xl font-semibold">No Vehicles Found</h3>
        <p className="text-slate-400">
          Try adjusting your filters or check back later.
        </p>
      </motion.div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={page}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {vehicles.map((vehicle) => (
          <motion.div
            key={vehicle.id}
            variants={itemVariants}
            initial="hidden"
            animate="visible"
          >
            <VehicleCard vehicle={vehicle} onClick={onVehicleClick} />
          </motion.div>
        ))}
      </motion.div>
    </AnimatePresence>
  );
});
