'use client';

import { useEffect, useState, lazy, Suspense } from 'react';
import { Venue } from '@/types';

// Dynamically import leaflet to avoid SSR issues
const LeafletMapWrapper = lazy(
  () => import('./LeafletMapWrapper')
);

interface VenueMapProps {
  venues: Venue[];
  selectedVenue?: Venue | null;
  onVenueSelect?: (venue: Venue) => void;
  center?: { lat: number; lng: number };
  zoom?: number;
}

export default function VenueMap(props: VenueMapProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div className="w-full h-full bg-light-gray flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-gold-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-medium-gray">Loading map...</p>
        </div>
      </div>
    );
  }

  return (
    <Suspense
      fallback={
        <div className="w-full h-full bg-light-gray flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-gold-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-medium-gray">Loading map...</p>
          </div>
        </div>
      }
    >
      <LeafletMapWrapper {...props} />
    </Suspense>
  );
}
