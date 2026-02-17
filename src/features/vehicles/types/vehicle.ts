// MBTA API JSON:API response structure
export interface MBTAVehicleResponse {
  data: MBTAVehicleData[];
  links?: {
    first?: string;
    last?: string;
    next?: string;
    prev?: string;
  };
}

export interface MBTAVehicleData {
  id: string;
  type: 'vehicle';
  attributes: VehicleAttributes;
  relationships?: {
    route?: { data: { id: string; type: 'route' } };
    stop?: { data: { id: string; type: 'stop' } };
    trip?: { data: { id: string; type: 'trip' } };
  };
}

export interface VehicleAttributes {
  label: string;
  latitude: number | null;
  longitude: number | null;
  bearing: number | null;
  current_status: VehicleStatus;
  current_stop_sequence: number | null;
  direction_id: number | null;
  speed: number | null;
  occupancy_status: OccupancyStatus | null;
  updated_at: string; // ISO 8601 timestamp
}

export type VehicleStatus =
  | 'INCOMING_AT'
  | 'STOPPED_AT'
  | 'IN_TRANSIT_TO'
  | null;

export type OccupancyStatus =
  | 'EMPTY'
  | 'MANY_SEATS_AVAILABLE'
  | 'FEW_SEATS_AVAILABLE'
  | 'STANDING_ROOM_ONLY'
  | 'CRUSHED_STANDING_ROOM_ONLY'
  | 'FULL'
  | 'NOT_ACCEPTING_PASSENGERS';

// App-specific simplified vehicle type
export interface Vehicle {
  id: string;
  label: string;
  latitude: number | null;
  longitude: number | null;
  status: VehicleStatus;
  occupancyStatus: OccupancyStatus | null;
  updatedAt: string;
  routeId?: string;
  stopId?: string;
}

// Query parameters
export interface VehicleQueryArgs {
  offset: number; // page[offset]
  limit: number; // page[limit]
  filters?: VehicleFilters;
}

export interface VehicleFilters {
  route?: string; // Filter by route ID (comma-separated for multiple)
  trip?: string; // Filter by trip ID (comma-separated for multiple)
  stop?: string; // Filter by stop ID
}

// Transformed response for app consumption
export interface VehicleListResponse {
  vehicles: Vehicle[];
  total: number;
  offset: number;
  limit: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// Single vehicle detail API response (JSON:API with included data)
export interface MBTAVehicleDetailResponse {
  data: MBTAVehicleData;
  included?: Array<MBTARouteData | MBTATripData | MBTAStopData>;
}

// Route data from included array
export interface MBTARouteData {
  id: string;
  type: 'route';
  attributes: {
    long_name: string;
    short_name: string;
    color: string;
    text_color: string;
    description: string;
    direction_destinations: string[];
    direction_names: string[];
  };
}

// Trip data from included array
export interface MBTATripData {
  id: string;
  type: 'trip';
  attributes: {
    headsign: string;
    direction_id: number;
    name: string;
  };
}

// Stop data from included array
export interface MBTAStopData {
  id: string;
  type: 'stop';
  attributes: {
    name: string;
    latitude: number;
    longitude: number;
    address: string | null;
    description: string | null;
  };
}

// Extended vehicle detail with related data
export interface VehicleDetail extends Vehicle {
  // Additional vehicle attributes
  bearing: number | null;
  speed: number | null;
  directionId: number | null;
  currentStopSequence: number | null;
  tripId?: string;

  // Related data (from included array)
  route?: {
    id: string;
    longName: string;
    shortName: string;
    color: string;
    textColor: string;
  };
  trip?: {
    id: string;
    headsign: string;
    directionId: number;
  };
  stop?: {
    id: string;
    name: string;
    latitude: number;
    longitude: number;
  };
}

// Route filtering types
export interface RouteQueryArgs {
  offset: number;
  limit: number;
  search?: string;
}

export interface RouteOption {
  id: string;
  shortName: string;
  longName: string;
  color: string;
  textColor: string;
}

export interface RouteListResponse {
  routes: RouteOption[];
  hasNext: boolean;
}

export interface MBTARouteListResponse {
  data: MBTARouteData[];
  links?: {
    next?: string;
    prev?: string;
  };
}

// Trip filtering types
export interface TripQueryArgs {
  offset: number;
  limit: number;
  search?: string;
  routeIds?: string[]; // For cascading filter
}

export interface TripOption {
  id: string;
  headsign: string;
  directionId: number;
}

export interface TripListResponse {
  trips: TripOption[];
  hasNext: boolean;
}

export interface MBTATripListResponse {
  data: MBTATripData[];
  links?: {
    next?: string;
    prev?: string;
  };
}
