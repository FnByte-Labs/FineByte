'use client';

import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  BarChart3,
  Award,
  MessageSquare,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from 'lucide-react';
import { dashboardNavItems } from '@/lib/constants';

const iconMap = {
  LayoutDashboard,
  BarChart3,
  Award,
  MessageSquare,
  Settings,
};

interface DashboardSidebarProps {
  restaurantName?: string;
}

export default function DashboardSidebar({ restaurantName: _restaurantName = 'Nasi Goreng Kambing' }: DashboardSidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();

  return (
    <aside
      className={`bg-deep-navy text-white transition-all duration-300 flex flex-col ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Logo */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-white/10">
        {!isCollapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gold-gradient rounded-[2px] flex items-center justify-center">
              <span className="text-white font-display font-bold text-lg">F</span>
            </div>
            <span className="font-display text-lg font-medium">FineByte</span>
          </div>
        )}
        {isCollapsed && (
          <div className="w-8 h-8 bg-gold-gradient rounded-[2px] flex items-center justify-center mx-auto">
            <span className="text-white font-display font-bold text-lg">F</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {dashboardNavItems.map((item) => {
          const Icon = iconMap[item.icon as keyof typeof iconMap];
          const isActive = location.pathname === item.href || location.pathname.startsWith(item.href + '/');

          return (
            <Link
              key={item.href}
              to={item.href}
              className={`flex items-center px-3 py-2.5 rounded-[2px] transition-colors ${
                isActive
                  ? 'bg-gold-primary text-white'
                  : 'text-medium-gray hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon className={`w-5 h-5 flex-shrink-0 ${!isCollapsed && 'mr-3'}`} />
              {!isCollapsed && <span className="font-medium">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Collapse Toggle */}
      <div className="p-4 border-t border-white/10">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="flex items-center justify-center w-full px-3 py-2 text-medium-gray hover:text-white hover:bg-white/5 rounded-[2px] transition-colors"
        >
          {isCollapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <>
              <ChevronLeft className="w-5 h-5 mr-2" />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>

      {/* Logout */}
      {!isCollapsed && (
        <div className="p-4 border-t border-white/10">
          <button className="flex items-center w-full px-3 py-2 text-medium-gray hover:text-error hover:bg-error/10 rounded-[2px] transition-colors">
            <LogOut className="w-5 h-5 mr-3" />
            <span>Logout</span>
          </button>
        </div>
      )}
    </aside>
  );
}
