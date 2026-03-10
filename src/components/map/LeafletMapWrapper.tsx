'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Venue } from '@/types';
import VenuePopup from './VenuePopup';

// Custom gold icon for venues
const createGoldIcon = (occupancy: number) => {
  const color = occupancy >= 90 ? '#C62828' : occupancy >= 70 ? '#F57C00' : '#D4AF37';

  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        width: 32px;
        height: 32px;
        background: ${color};
        border: 3px solid white;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <div style="
          transform: rotate(45deg);
          color: white;
          font-size: 10px;
          font-weight: bold;
        ">
          ${occupancy}%
        </div>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
};

interface LeafletMapWrapperProps {
  venues: Venue[];
  selectedVenue?: Venue | null;
  onVenueSelect?: (venue: Venue) => void;
  center?: { lat: number; lng: number };
  zoom?: number;
}

// Initialize Leaflet icons
function LeafletInitializer() {
  useEffect(() => {
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
      iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
    });
  }, []);

  return null;
}

// Map controller component
function MapController({ center, zoom }: { center?: [number, number]; zoom?: number }) {
  const map = useMap();

  useEffect(() => {
    if (center && zoom) {
      map.setView(center, zoom);
    }
  }, [center, zoom, map]);

  return null;
}

export default function LeafletMapWrapper({
  venues,
  selectedVenue,
  onVenueSelect,
  center,
  zoom,
}: LeafletMapWrapperProps) {
  const defaultCenter: [number, number] = [-6.2088, 106.8456]; // Jakarta center
  const defaultZoom = 12;

  return (
    <MapContainer
      center={(center?.lat && center?.lng) ? [center.lat, center.lng] : defaultCenter}
      zoom={zoom ?? defaultZoom}
      className="w-full h-full"
      zoomControl={true}
      scrollWheelZoom={true}
    >
      <LeafletInitializer />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
      />

      {venues.map((venue) => (
        <Marker
          key={venue.id}
          position={[venue.coordinates.lat, venue.coordinates.lng]}
          icon={createGoldIcon(
            Math.round((venue.occupied / venue.capacity) * 100)
          )}
          eventHandlers={{
            click: () => onVenueSelect?.(venue),
          }}
        >
          <Popup
            className="custom-popup"
            maxWidth={300}
          >
            <VenuePopup venue={venue} />
          </Popup>
        </Marker>
      ))}

      <MapController
        center={
          selectedVenue
            ? [selectedVenue.coordinates.lat, selectedVenue.coordinates.lng]
            : defaultCenter
        }
        zoom={selectedVenue ? 15 : undefined}
      />
    </MapContainer>
  );
}
