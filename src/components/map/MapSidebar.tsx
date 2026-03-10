'use client';

import { useState } from 'react';
import { X, SlidersHorizontal } from 'lucide-react';
import { VenueFilters } from '@/types';
import { cuisineTypes } from '@/lib/constants';

interface MapSidebarProps {
  filters: VenueFilters;
  onFiltersChange: (filters: VenueFilters) => void;
  venueCount: number;
  isOpen: boolean;
  onClose: () => void;
}

export default function MapSidebar({
  filters,
  onFiltersChange,
  venueCount,
  isOpen,
  onClose,
}: MapSidebarProps) {
  const [_isExpanded, _setIsExpanded] = useState(false);

  const handleCuisineChange = (cuisine: string) => {
    onFiltersChange({
      ...filters,
      cuisine: filters.cuisine === cuisine ? undefined : cuisine,
    });
  };

  const handlePriceChange = (priceRange: string) => {
    onFiltersChange({
      ...filters,
      priceRange: filters.priceRange === priceRange ? undefined : priceRange,
    });
  };

  const handleHalalToggle = () => {
    onFiltersChange({
      ...filters,
      halalOnly: !filters.halalOnly,
    });
  };

  const clearFilters = () => {
    onFiltersChange({});
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-white border-r border-light-gray z-50 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 w-80 flex flex-col`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-light-gray">
          <div className="flex items-center space-x-2">
            <SlidersHorizontal className="w-5 h-5 text-gold-primary" />
            <h2 className="font-display font-medium">Filters</h2>
          </div>
          <div className="flex items-center space-x-2">
            {Object.keys(filters).length > 0 && (
              <button
                onClick={clearFilters}
                className="text-sm text-medium-gray hover:text-black transition-colors lg:mr-2"
              >
                Clear
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1 text-medium-gray hover:text-black lg:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* Results Count */}
          <div className="bg-off-white rounded-[2px] p-3">
            <span className="text-sm text-medium-gray">Showing </span>
            <span className="font-medium text-gold-primary tabular-nums">{venueCount}</span>
            <span className="text-sm text-medium-gray"> venues</span>
          </div>

          {/* Cuisine Type */}
          <div>
            <h3 className="text-sm font-medium text-black mb-3">Cuisine Type</h3>
            <div className="space-y-2">
              {cuisineTypes.map((cuisine) => (
                <label
                  key={cuisine}
                  className="flex items-center p-2 rounded-[2px] cursor-pointer hover:bg-off-white transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={filters.cuisine === cuisine}
                    onChange={() => handleCuisineChange(cuisine)}
                    className="w-4 h-4 rounded-[2px] border-light-gray text-gold-primary focus:ring-gold-primary focus:ring-offset-0"
                  />
                  <span className="ml-3 text-sm text-dark-gray">{cuisine}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <h3 className="text-sm font-medium text-black mb-3">Price Range</h3>
            <div className="flex space-x-2">
              {['$', '$$', '$$$', '$$$$'].map((price) => (
                <button
                  key={price}
                  onClick={() => handlePriceChange(price)}
                  className={`flex-1 py-2 text-sm rounded-[2px] transition-colors ${
                    filters.priceRange === price
                      ? 'bg-gold-primary text-white'
                      : 'bg-off-white text-dark-gray hover:bg-light-gray'
                  }`}
                >
                  {price}
                </button>
              ))}
            </div>
          </div>

          {/* Halal Certified */}
          <div>
            <label className="flex items-center p-3 bg-off-white rounded-[2px] cursor-pointer">
              <input
                type="checkbox"
                checked={filters.halalOnly || false}
                onChange={handleHalalToggle}
                className="w-4 h-4 rounded-[2px] border-light-gray text-gold-primary focus:ring-gold-primary focus:ring-offset-0"
              />
              <div className="ml-3">
                <span className="block text-sm font-medium text-black">Halal Certified</span>
                <span className="block text-xs text-medium-gray">Show only halal venues</span>
              </div>
            </label>
          </div>
        </div>

        {/* Mobile CTA */}
        <div className="p-4 border-t border-light-gray lg:hidden">
          <button
            onClick={onClose}
            className="w-full py-3 bg-gold-primary text-white font-medium rounded-[2px]"
          >
            Show Results
          </button>
        </div>
      </aside>
    </>
  );
}
