'use client';

import { useState, useEffect } from 'react';
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { calculateOccupancy, getCapacityStatus } from '@/lib/utils';

export default function CapacityWidget() {
  const [capacity, setCapacity] = useState(75);
  const [occupied, setOccupied] = useState(18);
  const totalCapacity = 24;

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      const newOccupied = Math.max(10, Math.min(totalCapacity, occupied + Math.floor(Math.random() * 3) - 1));
      setOccupied(newOccupied);
      setCapacity(calculateOccupancy(newOccupied, totalCapacity));
    }, 5000);

    return () => clearInterval(interval);
  }, [occupied]);

  const circumference = 2 * Math.PI * 54; // r = 54
  const strokeDashoffset = circumference - (capacity / 100) * circumference;

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Real-Time Capacity</CardTitle>
        <CardDescription>Live occupancy tracking</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center">
          <div className="relative">
            {/* Donut Chart */}
            <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 120 120">
              {/* Background Circle */}
              <circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke="#E5E5E3"
                strokeWidth="8"
              />
              {/* Progress Circle */}
              <circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke={capacity >= 90 ? '#C62828' : capacity >= 70 ? '#F57C00' : '#D4AF37'}
                strokeWidth="8"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
              />
            </svg>

            {/* Center Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-4xl font-display font-light tabular-nums ${getCapacityStatus(capacity)}`}>
                {capacity}%
              </span>
              <span className="text-sm text-medium-gray">Full</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-6 text-sm">
          <div className="text-center">
            <div className="font-mono text-lg text-black tabular-nums">{occupied}</div>
            <div className="text-medium-gray text-xs">Occupied</div>
          </div>
          <div className="text-center">
            <div className="font-mono text-lg text-black tabular-nums">{totalCapacity - occupied}</div>
            <div className="text-medium-gray text-xs">Available</div>
          </div>
          <div className="text-center">
            <div className="font-mono text-lg text-black tabular-nums">{totalCapacity}</div>
            <div className="text-medium-gray text-xs">Total</div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-light-gray">
          <div className="flex items-center text-xs text-medium-gray">
            <div className="w-2 h-2 rounded-full bg-success mr-2 animate-pulse" />
            <span>Live sensor data • Updated 2s ago</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
