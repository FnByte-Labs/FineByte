'use client';

import { motion } from 'framer-motion';
import { Award, Crown, Gem, Sparkles, Gift, TrendingUp, Users, CheckCircle } from 'lucide-react';
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';

export default function Loyalty() {
  const programOverview = [
    { label: 'Active Members', value: '1,247', icon: Users, color: 'text-gold-primary' },
    { label: 'Points Issued', value: '48,350', icon: Sparkles, color: 'text-gold-primary' },
    { label: 'Rewards Redeemed', value: '892', icon: Gift, color: 'text-gold-primary' },
    { label: 'Engagement Rate', value: '68%', icon: TrendingUp, color: 'text-success' },
  ];

  const rewardTiers = [
    {
      name: 'Bronze',
      icon: Sparkles,
      color: 'bg-amber-700/10 text-amber-700',
      borderColor: 'border-amber-700/30',
      points: '0 - 999',
      benefits: ['5% points on orders', 'Birthday reward'],
      members: 452,
    },
    {
      name: 'Silver',
      icon: Award,
      color: 'bg-gray-400/10 text-gray-500',
      borderColor: 'border-gray-400/30',
      points: '1,000 - 4,999',
      benefits: ['10% points on orders', 'Priority seating', 'Monthly bonus'],
      members: 312,
    },
    {
      name: 'Gold',
      icon: Gem,
      color: 'bg-gold-primary/10 text-gold-primary',
      borderColor: 'border-gold-primary/30',
      points: '5,000 - 9,999',
      benefits: ['15% points on orders', 'VIP reservations', 'Exclusive dishes', 'Quarterly gift'],
      members: 284,
    },
    {
      name: 'Platinum',
      icon: Crown,
      color: 'bg-purple-600/10 text-purple-600',
      borderColor: 'border-purple-600/30',
      points: '10,000+',
      benefits: ['20% points on orders', 'Personal concierge', 'Chef\'s table', 'Free dessert always'],
      members: 199,
    },
  ];

  const recentActivity = [
    { customer: 'Budi Santoso', action: 'Redeemed', reward: 'Free Nasi Goreng', time: '2 min ago', points: -500 },
    { customer: 'Siti Rahayu', action: 'Earned', reward: 'Dining points', time: '5 min ago', points: 85 },
    { customer: 'Ahmad Wijaya', action: 'Redeemed', reward: '10% Discount', time: '12 min ago', points: -1000 },
    { customer: 'Dewi Lestari', action: 'Earned', reward: 'Referral bonus', time: '18 min ago', points: 200 },
    { customer: 'Rudi Hartono', action: 'Redeemed', reward: 'Free Drink', time: '25 min ago', points: -250 },
  ];

  const pointsSummary = [
    { category: 'Total Points Pool', value: '2.4M', description: 'Available in customer accounts' },
    { category: 'Points Redeemed (MTD)', value: '156K', description: 'This month' },
    { category: 'Points Expiring', value: '12.5K', description: 'Next 30 days' },
    { category: 'Avg. Points/Customer', value: '1,925', description: 'Per active member' },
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
            <Award className="w-5 h-5 text-gold-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-display font-light text-black">Loyalty Program</h1>
            <p className="text-sm text-medium-gray">Manage rewards and customer loyalty</p>
          </div>
        </div>
      </motion.div>

      {/* Program Overview */}
      <motion.div
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {programOverview.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-medium-gray">{stat.label}</span>
                <Icon className={`w-4 h-4 ${stat.color}`} />
              </div>
              <div className="text-2xl font-display font-light text-black tabular-nums">
                {stat.value}
              </div>
            </Card>
          );
        })}
      </motion.div>

      {/* Reward Tiers */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Rewards Tier Breakdown</CardTitle>
            <CardDescription>Customer loyalty levels and benefits</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {rewardTiers.map((tier, index) => {
                const Icon = tier.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    className={`border ${tier.borderColor} rounded-[2px] p-4 bg-white`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className={`w-10 h-10 ${tier.color} rounded-[2px] flex items-center justify-center`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs text-medium-gray">{tier.points} pts</span>
                    </div>
                    <h3 className="font-display font-medium text-black mb-1">{tier.name}</h3>
                    <p className="text-xs text-medium-gray mb-3">{tier.members} members</p>
                    <ul className="space-y-1">
                      {tier.benefits.map((benefit, idx) => (
                        <li key={idx} className="text-xs text-dark-gray flex items-start gap-1">
                          <CheckCircle className="w-3 h-3 text-gold-primary mt-0.5 flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest points transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between py-2 border-b border-light-gray last:border-0">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-[2px] flex items-center justify-center ${
                        activity.points > 0 ? 'bg-success/10' : 'bg-error/10'
                      }`}>
                        {activity.points > 0 ? (
                          <TrendingUp className="w-4 h-4 text-success" />
                        ) : (
                          <Gift className="w-4 h-4 text-error" />
                        )}
                      </div>
                      <div>
                        <div className="text-sm text-black">{activity.customer}</div>
                        <div className="text-xs text-medium-gray">{activity.action} {activity.reward}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-sm font-medium ${
                        activity.points > 0 ? 'text-success' : 'text-error'
                      }`}>
                        {activity.points > 0 ? '+' : ''}{activity.points}
                      </div>
                      <div className="text-xs text-medium-gray">{activity.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Points Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Points Summary</CardTitle>
              <CardDescription>Program metrics at a glance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pointsSummary.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                    className="flex items-center justify-between p-3 bg-gold-primary/5 rounded-[2px]"
                  >
                    <div>
                      <div className="text-xs text-medium-gray">{item.category}</div>
                      <div className="text-xs text-dark-gray">{item.description}</div>
                    </div>
                    <div className="text-xl font-display font-light text-gold-primary tabular-nums">
                      {item.value}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-light-gray">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-medium-gray">Program health score</span>
                  <span className="font-medium text-success">Excellent</span>
                </div>
                <div className="mt-2 h-2 bg-light-gray rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '85%' }}
                    transition={{ duration: 0.8, delay: 0.9 }}
                    className="h-full bg-success rounded-full"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
