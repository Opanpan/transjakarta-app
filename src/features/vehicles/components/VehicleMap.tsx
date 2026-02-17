import { useJsApiLoader, GoogleMap, Marker } from '@react-google-maps/api';
import { MapPin, AlertCircle } from 'lucide-react';
import Spinner from '@/shared/components/ui/Spinner';

interface VehicleMapProps {
  latitude: number;
  longitude: number;
  bearing?: number | null;
  label: string;
}

const mapContainerStyle = {
  width: '100%',
  height: '100%',
};

const defaultMapOptions: google.maps.MapOptions = {
  disableDefaultUI: false,
  zoomControl: true,
  mapTypeControl: false,
  streetViewControl: false,
  fullscreenControl: true,
  clickableIcons: false,
};

export function VehicleMap({ latitude, longitude, bearing, label }: VehicleMapProps) {
  const { isLoaded, loadError } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '',
  });

  // Handle missing coordinates
  if (!latitude || !longitude) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-xl bg-slate-900/50">
        <MapPin className="mb-2 size-12 text-slate-600" />
        <p className="text-sm text-slate-400">Location unavailable</p>
      </div>
    );
  }

  // Handle Google Maps load error
  if (loadError) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-xl bg-slate-900/50 p-6">
        <AlertCircle className="mb-2 size-12 text-red-400" />
        <p className="text-center text-sm text-slate-400">
          Failed to load Google Maps
          <br />
          <span className="text-xs text-slate-500">Check your API key configuration</span>
        </p>
      </div>
    );
  }

  // Loading state
  if (!isLoaded) {
    return (
      <div className="flex h-full items-center justify-center rounded-xl bg-slate-900/50">
        <Spinner size="lg" />
      </div>
    );
  }

  const center = {
    lat: latitude,
    lng: longitude,
  };

  // Create custom marker icon with rotation if bearing is available
  const markerIcon: google.maps.Symbol | google.maps.Icon | undefined = bearing !== null && bearing !== undefined
    ? {
        path: google.maps.SymbolPath.FORWARD_CLOSED_ARROW,
        scale: 6,
        fillColor: '#3b82f6',
        fillOpacity: 1,
        strokeColor: '#ffffff',
        strokeWeight: 2,
        rotation: bearing,
      }
    : undefined;

  return (
    <GoogleMap
      mapContainerStyle={mapContainerStyle}
      center={center}
      zoom={15}
      options={defaultMapOptions}
    >
      <Marker
        position={center}
        title={`Vehicle ${label}`}
        icon={markerIcon}
      />
    </GoogleMap>
  );
}
