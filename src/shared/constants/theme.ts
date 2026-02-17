export const ANIMATION = {
  stagger: 0.08,
  spring: { stiffness: 300, damping: 24 },
  springHover: { stiffness: 400, damping: 25 },
  duration: { fast: 0.2, normal: 0.3, slow: 0.5 },
} as const;

export const PAGE_SIZE = 6;

export const SORT_OPTIONS = [
  { value: 'corridorNumber', label: 'Corridor Number' },
  { value: 'passengerCountToday', label: 'Passengers' },
  { value: 'occupancyRate', label: 'Occupancy' },
  { value: 'averageWaitTime', label: 'Wait Time' },
] as const;

export const STATUS_OPTIONS = [
  { value: 'all', label: 'All Status' },
  { value: 'active', label: 'Active' },
  { value: 'maintenance', label: 'Maintenance' },
  { value: 'delayed', label: 'Delayed' },
] as const;
