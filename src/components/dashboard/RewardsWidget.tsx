'use client';

import Card, { CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { rewardsData } from '@/lib/mock-data';
import { formatNumber } from '@/lib/utils';

export default function RewardsWidget() {
  const totalRewards = rewardsData.reduce((sum, item) => sum + item.amount, 0);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>FnByte Rewards</CardTitle>
        <CardDescription>Weekly distribution</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <span className="text-3xl font-display font-light text-gold-primary tabular-nums">
            {formatNumber(totalRewards)}
          </span>
          <span className="text-sm text-medium-gray ml-1">tokens this week</span>
        </div>

        <ResponsiveContainer width="100%" height={160}>
          <LineChart data={rewardsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E3" vertical={false} />
            <XAxis
              dataKey="date"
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
              formatter={(value: number) => [`${value} FnB`, 'Distributed']}
            />
            <Line
              type="monotone"
              dataKey="amount"
              stroke="#D4AF37"
              strokeWidth={2}
              dot={{ fill: '#D4AF37', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>

        <div className="mt-4 pt-4 border-t border-light-gray">
          <div className="flex items-center justify-between text-sm">
            <span className="text-medium-gray">Avg. per day</span>
            <span className="font-medium text-black tabular-nums">
              {formatNumber(Math.round(totalRewards / 7))} FnB
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
