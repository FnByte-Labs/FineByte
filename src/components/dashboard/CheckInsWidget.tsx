'use client';

import Card, { CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { checkInData } from '@/lib/mock-data';

export default function CheckInsWidget() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Today&apos;s Check-ins</CardTitle>
        <CardDescription>Hourly arrival tracking</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={checkInData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E3" vertical={false} />
            <XAxis
              dataKey="time"
              tick={{ fill: '#9B9B9A', fontSize: 12 }}
              axisLine={{ stroke: '#E5E5E3' }}
            />
            <YAxis
              tick={{ fill: '#9B9B9A', fontSize: 12 }}
              axisLine={{ stroke: '#E5E5E3' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0B1929',
                border: 'none',
                borderRadius: '2px',
                color: '#fff',
              }}
            />
            <Bar dataKey="count" fill="#D4AF37" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>

        <div className="mt-4 pt-4 border-t border-light-gray">
          <div className="flex items-center justify-between text-sm">
            <span className="text-medium-gray">Peak hour</span>
            <span className="font-medium text-black">19:00 (22 check-ins)</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
