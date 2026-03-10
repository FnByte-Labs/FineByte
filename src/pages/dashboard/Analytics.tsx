'use client';

import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, TrendingDown, DollarSign, ShoppingCart, Users, Award } from 'lucide-react';
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';

export default function Analytics() {
  const quickStats = [
    { label: 'Total Revenue', value: 'Rp 124.5M', change: '+15%', isPositive: true, icon: DollarSign },
    { label: 'Total Orders', value: '1,284', change: '+8%', isPositive: true, icon: ShoppingCart },
    { label: 'New Customers', value: '156', change: '+22%', isPositive: true, icon: Users },
    { label: 'Avg. Order Value', value: 'Rp 97K', change: '-3%', isPositive: false, icon: Award },
  ];

  const revenueData = [
    { day: 'Mon', value: 65 },
    { day: 'Tue', value: 78 },
    { day: 'Wed', value: 52 },
    { day: 'Thu', value: 91 },
    { day: 'Fri', value: 100 },
    { day: 'Sat', value: 95 },
    { day: 'Sun', value: 85 },
  ];

  const topDishes = [
    { name: 'Nasi Goreng Spesial', orders: 342, revenue: 'Rp 12.4M' },
    { name: 'Rendang Sapi', orders: 287, revenue: 'Rp 10.2M' },
    { name: 'Ayam Bakar Madu', orders: 254, revenue: 'Rp 8.9M' },
    { name: 'Sate Ayam Mix', orders: 198, revenue: 'Rp 6.7M' },
    { name: 'Gado-Gado Premium', orders: 176, revenue: 'Rp 5.2M' },
  ];

  const peakHours = [
    { time: '11:00-12:00', percentage: 45, color: 'bg-gold-primary' },
    { time: '12:00-13:00', percentage: 95, color: 'bg-gold-primary' },
    { time: '13:00-14:00', percentage: 80, color: 'bg-gold-primary' },
    { time: '17:00-18:00', percentage: 55, color: 'bg-gold-primary' },
    { time: '18:00-19:00', percentage: 90, color: 'bg-gold-primary' },
    { time: '19:00-20:00', percentage: 100, color: 'bg-gold-primary' },
    { time: '20:00-21:00', percentage: 70, color: 'bg-gold-primary' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gold-primary/10 rounded-[2px] flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-gold-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-display font-light text-black">Analytics</h1>
            <p className="text-sm text-medium-gray">Detailed insights and performance metrics</p>
          </div>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {quickStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-medium-gray">{stat.label}</span>
                <Icon className="w-4 h-4 text-gold-primary" />
              </div>
              <div className="text-2xl font-display font-light text-black tabular-nums">
                {stat.value}
              </div>
              <div className={`flex items-center text-xs mt-1 ${
                stat.isPositive ? 'text-success' : 'text-error'
              }`}>
                {stat.isPositive ? (
                  <TrendingUp className="w-3 h-3 mr-1" />
                ) : (
                  <TrendingDown className="w-3 h-3 mr-1" />
                )}
                <span>{stat.change} from last month</span>
              </div>
            </Card>
          );
        })}
      </motion.div>

      {/* Revenue Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Weekly Revenue</CardTitle>
            <CardDescription>Revenue breakdown by day</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between gap-2 h-48">
              {revenueData.map((item, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div className="w-full flex flex-col justify-end h-36">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${item.value}%` }}
                      transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
                      className="w-full bg-gold-primary rounded-t-[2px]"
                    />
                  </div>
                  <span className="text-xs text-medium-gray mt-2">{item.day}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Top Dishes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Top Dishes</CardTitle>
              <CardDescription>Most ordered items this week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topDishes.map((dish, index) => (
                  <div key={index} className="flex items-center justify-between py-2 border-b border-light-gray last:border-0">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 bg-gold-primary/10 rounded-[2px] flex items-center justify-center text-sm font-display text-gold-primary">
                        {index + 1}
                      </span>
                      <span className="text-sm text-black">{dish.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-black">{dish.revenue}</div>
                      <div className="text-xs text-medium-gray">{dish.orders} orders</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Peak Hours */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Peak Hours</CardTitle>
              <CardDescription>Busiest times of the day</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {peakHours.map((hour, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <span className="text-sm text-medium-gray w-28">{hour.time}</span>
                    <div className="flex-1 h-6 bg-light-gray/50 rounded-[2px] overflow-hidden flex items-end">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${hour.percentage}%` }}
                        transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
                        className={`h-full ${hour.color} rounded-[2px]`}
                      />
                    </div>
                    <span className="text-sm text-dark-gray w-12 text-right tabular-nums">
                      {hour.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
