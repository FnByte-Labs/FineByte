import { Venue } from '@/types';
import { calculateOccupancy, getCapacityStatus } from '@/lib/utils';
import Badge from '@/components/ui/Badge';
import { MapPin, ShieldCheck, Award } from 'lucide-react';

interface VenuePopupProps {
  venue: Venue;
}

export default function VenuePopup({ venue }: VenuePopupProps) {
  const occupancy = calculateOccupancy(venue.occupied, venue.capacity);

  return (
    <div className="p-2">
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-display font-medium text-black text-sm">{venue.name}</h3>
        {venue.verified && (
          <Badge variant="success" className="text-xs">Verified</Badge>
        )}
      </div>

      <p className="text-xs text-medium-gray mb-3 flex items-center">
        <MapPin className="w-3 h-3 mr-1" />
        {venue.address}
      </p>

      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="bg-off-white rounded-[2px] p-2">
          <div className="text-xs text-medium-gray mb-1">Occupancy</div>
          <div className={`text-lg font-display font-light tabular-nums ${getCapacityStatus(occupancy)}`}>
            {occupancy}%
          </div>
        </div>
        <div className="bg-off-white rounded-[2px] p-2">
          <div className="text-xs text-medium-gray mb-1">Wait Time</div>
          <div className="text-lg font-display font-light text-black tabular-nums">
            {venue.waitTime}m
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center space-x-3">
          <span className="flex items-center text-medium-gray">
            <ShieldCheck className="w-3 h-3 mr-1 text-success" />
            {venue.hygieneScore}
          </span>
          <span className="flex items-center text-medium-gray">
            <Award className="w-3 h-3 mr-1 text-gold-primary" />
            {venue.priceRange}
          </span>
          {venue.halalCertified && (
            <span className="text-success text-xs font-medium">Halal</span>
          )}
        </div>
        <span className="text-gold-primary font-medium">{venue.cuisine}</span>
      </div>

      <a
        href="#"
        className="block mt-3 text-center text-sm font-medium text-gold-primary hover:underline"
      >
        View Details →
      </a>
    </div>
  );
}
