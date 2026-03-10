'use client';

import { Bell, Search, ChevronDown } from 'lucide-react';

interface DashboardHeaderProps {
  restaurantName?: string;
}

export default function DashboardHeader({ restaurantName = 'Nasi Goreng Kambing' }: DashboardHeaderProps) {
  return (
    <header className="h-16 bg-white border-b border-light-gray flex items-center justify-between px-6">
      {/* Search */}
      <div className="flex items-center flex-1 max-w-md">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-medium-gray" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-10 pr-4 py-2 bg-off-white border border-light-gray rounded-[2px] text-sm focus:outline-none focus:border-gold-primary focus:ring-1 focus:ring-gold-primary"
          />
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center space-x-4">
        {/* Notifications */}
        <button className="relative p-2 text-dark-gray hover:text-gold-primary transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full" />
        </button>

        {/* Profile */}
        <div className="flex items-center space-x-3 pl-4 border-l border-light-gray">
          <div className="w-8 h-8 bg-gold-gradient rounded-[2px] flex items-center justify-center">
            <span className="text-white font-medium text-sm">NK</span>
          </div>
          <div className="hidden md:block">
            <div className="text-sm font-medium text-black">{restaurantName}</div>
            <div className="text-xs text-medium-gray">Premium Plan</div>
          </div>
          <ChevronDown className="w-4 h-4 text-medium-gray hidden md:block" />
        </div>
      </div>
    </header>
  );
}
