import { useState, useMemo } from 'react';
import { Menu } from 'lucide-react';
import VenueMap from '@/components/map/VenueMap';
import MapSidebar from '@/components/map/MapSidebar';
import { venues } from '@/lib/mock-data';
import { Venue, VenueFilters } from '@/types';

export default function MapPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedVenue, setSelectedVenue] = useState<Venue | null>(null);
  const [filters, setFilters] = useState<VenueFilters>({});

  // Filter venues based on current filters
  const filteredVenues = useMemo(() => {
    return venues.filter((venue) => {
      if (filters.cuisine && venue.cuisine !== filters.cuisine) return false;
      if (filters.priceRange && venue.priceRange !== filters.priceRange) return false;
      if (filters.halalOnly && !venue.halalCertified) return false;
      return true;
    });
  }, [filters]);

  return (
    <div className="h-screen flex bg-off-white">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsSidebarOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-30 p-3 bg-white rounded-[2px] shadow-lg border border-light-gray"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Sidebar */}
      <MapSidebar
        filters={filters}
        onFiltersChange={setFilters}
        venueCount={filteredVenues.length}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Map */}
      <div className="flex-1 relative">
        {/* Header Overlay */}
        <div className="absolute top-0 left-0 right-0 z-20 p-4 pointer-events-none">
          <div className="bg-white/95 backdrop-blur-sm rounded-[2px] shadow-lg border border-light-gray p-4 max-w-md pointer-events-auto">
            <h1 className="text-xl font-display font-medium text-black mb-1">
              Jakarta <span className="text-gold-primary">Venue Map</span>
            </h1>
            <p className="text-sm text-medium-gray">
              Real-time capacity and availability across {filteredVenues.length} venues
            </p>
          </div>
        </div>

        {/* Legend */}
        <div className="absolute bottom-6 left-6 z-20 bg-white/95 backdrop-blur-sm rounded-[2px] shadow-lg border border-light-gray p-3">
          <div className="text-xs font-medium text-black mb-2">Occupancy</div>
          <div className="space-y-1.5">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-[#2E7D32]" />
              <span className="text-xs text-medium-gray">Available (&lt;70%)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-[#F57C00]" />
              <span className="text-xs text-medium-gray">Busy (70-90%)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-[#C62828]" />
              <span className="text-xs text-medium-gray">Full (&gt;90%)</span>
            </div>
          </div>
        </div>

        {/* Map Container */}
        <VenueMap
          venues={filteredVenues}
          selectedVenue={selectedVenue}
          onVenueSelect={setSelectedVenue}
        />
      </div>
    </div>
  );
}
