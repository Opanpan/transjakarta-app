import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type {
  MBTAVehicleResponse,
  MBTAVehicleDetailResponse,
  MBTARouteData,
  MBTATripData,
  MBTAStopData,
  VehicleQueryArgs,
  VehicleListResponse,
  VehicleDetail,
  Vehicle,
  RouteQueryArgs,
  RouteListResponse,
  MBTARouteListResponse,
  TripQueryArgs,
  TripListResponse,
  MBTATripListResponse,
} from '../types/vehicle';
import { parsePaginationUrl } from '@/shared/utils/parsePaginationUrl';

// Transform MBTA API response to app format
function transformVehicleResponse(
  response: MBTAVehicleResponse,
  offset: number,
  limit: number,
): VehicleListResponse {
  const vehicles: Vehicle[] = response.data.map((item) => ({
    id: item.id,
    label: item.attributes.label,
    latitude: item.attributes.latitude,
    longitude: item.attributes.longitude,
    status: item.attributes.current_status,
    occupancyStatus: item.attributes.occupancy_status,
    updatedAt: item.attributes.updated_at,
    routeId: item.relationships?.route?.data?.id,
    stopId: item.relationships?.stop?.data?.id,
  }));

  // Calculate total from the 'last' link if available
  let total = vehicles.length; // Fallback
  const lastLinkData = parsePaginationUrl(response.links?.last);
  if (lastLinkData) {
    // If we have the last link, total = last_offset + last_limit
    total = lastLinkData.offset + lastLinkData.limit;
  } else if (response.links?.next) {
    // If we don't have last link but have next, total is at least current + limit
    total = offset + limit + 1; // At least one more page
  } else {
    // No next link means this is the last page
    total = offset + vehicles.length;
  }

  return {
    vehicles,
    total,
    offset,
    limit,
    hasNext: !!response.links?.next,
    hasPrev: !!response.links?.prev,
  };
}

// Transform single vehicle detail response with included data
function transformVehicleDetailResponse(
  response: MBTAVehicleDetailResponse,
): VehicleDetail {
  const item = response.data;
  const included = response.included || [];

  // Find related data from included array
  const route = included.find((i) => i.type === 'route') as MBTARouteData | undefined;
  const trip = included.find((i) => i.type === 'trip') as MBTATripData | undefined;
  const stop = included.find((i) => i.type === 'stop') as MBTAStopData | undefined;

  return {
    // Base Vehicle fields
    id: item.id,
    label: item.attributes.label,
    latitude: item.attributes.latitude,
    longitude: item.attributes.longitude,
    status: item.attributes.current_status,
    occupancyStatus: item.attributes.occupancy_status,
    updatedAt: item.attributes.updated_at,
    routeId: item.relationships?.route?.data?.id,
    stopId: item.relationships?.stop?.data?.id,

    // Extended fields
    bearing: item.attributes.bearing,
    speed: item.attributes.speed,
    directionId: item.attributes.direction_id,
    currentStopSequence: item.attributes.current_stop_sequence,
    tripId: item.relationships?.trip?.data?.id,

    // Included data (transformed)
    route: route
      ? {
          id: route.id,
          longName: route.attributes.long_name,
          shortName: route.attributes.short_name,
          color: route.attributes.color,
          textColor: route.attributes.text_color,
        }
      : undefined,
    trip: trip
      ? {
          id: trip.id,
          headsign: trip.attributes.headsign,
          directionId: trip.attributes.direction_id,
        }
      : undefined,
    stop: stop
      ? {
          id: stop.id,
          name: stop.attributes.name,
          latitude: stop.attributes.latitude,
          longitude: stop.attributes.longitude,
        }
      : undefined,
  };
}

export const vehicleApi = createApi({
  reducerPath: 'vehicleApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api-v3.mbta.com',
  }),
  tagTypes: ['Vehicles'],
  endpoints: (builder) => ({
    getVehicles: builder.query<VehicleListResponse, VehicleQueryArgs>({
      query: ({ offset, limit, filters }) => {
        const params = new URLSearchParams({
          'page[offset]': offset.toString(),
          'page[limit]': limit.toString(),
        });

        // Add filters if provided
        if (filters?.route) {
          params.append('filter[route]', filters.route);
        }
        if (filters?.trip) {
          params.append('filter[trip]', filters.trip);
        }
        if (filters?.stop) {
          params.append('filter[stop]', filters.stop);
        }

        return {
          url: '/vehicles',
          params,
        };
      },
      transformResponse: (response: MBTAVehicleResponse, _meta, arg) => {
        return transformVehicleResponse(response, arg.offset, arg.limit);
      },
      providesTags: ['Vehicles'],
    }),

    getVehicleById: builder.query<VehicleDetail, string>({
      query: (id) => ({
        url: `/vehicles/${id}`,
        params: {
          include: 'route,trip,stop',
        },
      }),
      keepUnusedDataFor: 0, // Discard cache immediately when component unmounts
      transformResponse: transformVehicleDetailResponse,
      providesTags: (_result, _error, id) => [{ type: 'Vehicles', id }],
    }),

    getRoutes: builder.query<RouteListResponse, RouteQueryArgs>({
      query: ({ offset, limit, search }) => {
        const params = new URLSearchParams({
          'page[offset]': offset.toString(),
          'page[limit]': limit.toString(),
          'fields[route]': 'id,short_name,long_name,color,text_color',
        });

        // Search by route ID
        if (search) {
          params.append('filter[id]', search);
        }

        return {
          url: '/routes',
          params,
        };
      },
      transformResponse: (response: MBTARouteListResponse) => {
        return {
          routes: response.data.map((item) => ({
            id: item.id,
            shortName: item.attributes.short_name,
            longName: item.attributes.long_name,
            color: item.attributes.color,
            textColor: item.attributes.text_color,
          })),
          hasNext: !!response.links?.next,
        };
      },
      serializeQueryArgs: ({ queryArgs }) => {
        // Only use search term for cache key, not offset
        return { search: queryArgs.search || '' };
      },
      merge: (currentCache, newItems, { arg }) => {
        // Append new items for infinite scroll
        if (arg.offset === 0) {
          return newItems;
        }
        return {
          ...newItems,
          routes: [...currentCache.routes, ...newItems.routes],
        };
      },
      forceRefetch: ({ currentArg, previousArg }) => {
        return currentArg?.offset !== previousArg?.offset;
      },
    }),

    getTrips: builder.query<TripListResponse, TripQueryArgs>({
      query: ({ offset, limit, search, routeIds }) => {
        const params = new URLSearchParams({
          'page[offset]': offset.toString(),
          'page[limit]': limit.toString(),
          'fields[trip]': 'id,headsign,direction_id',
        });

        // Filter by routes (cascading)
        if (routeIds && routeIds.length > 0) {
          params.append('filter[route]', routeIds.join(','));
        }

        // Search by trip name
        if (search) {
          params.append('filter[name]', search);
        }

        return {
          url: '/trips',
          params,
        };
      },
      transformResponse: (response: MBTATripListResponse) => {
        return {
          trips: response.data.map((item) => ({
            id: item.id,
            headsign: item.attributes.headsign,
            directionId: item.attributes.direction_id,
          })),
          hasNext: !!response.links?.next,
        };
      },
      serializeQueryArgs: ({ queryArgs }) => {
        return {
          search: queryArgs.search || '',
          routeIds: queryArgs.routeIds?.join(',') || '',
        };
      },
      merge: (currentCache, newItems, { arg }) => {
        if (arg.offset === 0) {
          return newItems;
        }
        return {
          ...newItems,
          trips: [...currentCache.trips, ...newItems.trips],
        };
      },
      forceRefetch: ({ currentArg, previousArg }) => {
        return currentArg?.offset !== previousArg?.offset;
      },
    }),
  }),
});

export const {
  useGetVehiclesQuery,
  useGetVehicleByIdQuery,
  useGetRoutesQuery,
  useGetTripsQuery,
} = vehicleApi;
