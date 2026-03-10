'use client';

import { useState, useEffect } from 'react';
import { Clock, TrendingDown } from 'lucide-react';

export default function WaitTimeWidget() {
  const [waitTime, setWaitTime] = useState(15);

  useEffect(() => {
    // Simulate wait time updates
    const interval = setInterval(() => {
      const change = Math.floor(Math.random() * 5) - 2;
      setWaitTime(prev => Math.max(0, Math.min(45, prev + change)));
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = () => {
    if (waitTime <= 10) return 'text-success';
    if (waitTime <= 20) return 'text-gold-primary';
    return 'text-error';
  };

  const getStatusBg = () => {
    if (waitTime <= 10) return 'bg-success/10 border-success/30';
    if (waitTime <= 20) return 'bg-gold-primary/10 border-gold-primary/30';
    return 'bg-error/10 border-error/30';
  };

  return (
    <div className={`border rounded-[2px] p-6 ${getStatusBg()}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-4">
          <div className={`p-3 rounded-[2px] ${waitTime <= 10 ? 'bg-success/20' : waitTime <= 20 ? 'bg-gold-primary/20' : 'bg-error/20'}`}>
            <Clock className={`w-6 h-6 ${getStatusColor()}`} />
          </div>
          <div>
            <h3 className="text-lg font-display font-medium text-black mb-1">Live Wait Time</h3>
            <p className="text-sm text-dark-gray">
              Current estimated wait for a table
            </p>
          </div>
        </div>

        <div className="text-right">
          <div className={`text-4xl font-display font-light tabular-nums ${getStatusColor()}`}>
            {waitTime}m
          </div>
          <div className="flex items-center justify-end text-xs text-success mt-1">
            <TrendingDown className="w-3 h-3 mr-1" />
            <span>Decreasing</span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-4">
        <div className="h-2 bg-white/50 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-1000 ${
              waitTime <= 10 ? 'bg-success' : waitTime <= 20 ? 'bg-gold-primary' : 'bg-error'
            }`}
            style={{ width: `${Math.min(100, (waitTime / 45) * 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
