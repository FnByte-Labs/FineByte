import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Users, Award, Clock, Activity } from 'lucide-react';
import CapacityWidget from '@/components/dashboard/CapacityWidget';
import CheckInsWidget from '@/components/dashboard/CheckInsWidget';
import RewardsWidget from '@/components/dashboard/RewardsWidget';
import ReviewsWidget from '@/components/dashboard/ReviewsWidget';
import WaitTimeWidget from '@/components/dashboard/WaitTimeWidget';

export default function DashboardHome() {
  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-display font-light text-black mb-1">
          Good <span className="text-gold-primary">Morning</span>
        </h1>
        <p className="text-dark-gray">Here&apos;s what&apos;s happening at your restaurant today.</p>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <div className="bg-white border border-light-gray rounded-[2px] p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-medium-gray">Today&apos;s Check-ins</span>
            <Users className="w-4 h-4 text-gold-primary" />
          </div>
          <div className="text-2xl font-display font-light text-black tabular-nums">47</div>
          <div className="flex items-center text-xs text-success mt-1">
            <TrendingUp className="w-3 h-3 mr-1" />
            <span>+12% from last week</span>
          </div>
        </div>

        <div className="bg-white border border-light-gray rounded-[2px] p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-medium-gray">Avg. Rating</span>
            <Award className="w-4 h-4 text-gold-primary" />
          </div>
          <div className="text-2xl font-display font-light text-black tabular-nums">4.3</div>
          <div className="flex items-center text-xs text-success mt-1">
            <TrendingUp className="w-3 h-3 mr-1" />
            <span>+0.2 from last month</span>
          </div>
        </div>

        <div className="bg-white border border-light-gray rounded-[2px] p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-medium-gray">Rewards Given</span>
            <Activity className="w-4 h-4 text-gold-primary" />
          </div>
          <div className="text-2xl font-display font-light text-black tabular-nums">2,350</div>
          <div className="flex items-center text-xs text-success mt-1">
            <TrendingUp className="w-3 h-3 mr-1" />
            <span>+18% from last week</span>
          </div>
        </div>

        <div className="bg-white border border-light-gray rounded-[2px] p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-medium-gray">Avg. Wait Time</span>
            <Clock className="w-4 h-4 text-gold-primary" />
          </div>
          <div className="text-2xl font-display font-light text-black tabular-nums">15m</div>
          <div className="flex items-center text-xs text-success mt-1">
            <TrendingDown className="w-3 h-3 mr-1" />
            <span>-5min from yesterday</span>
          </div>
        </div>
      </motion.div>

      {/* Main Widgets */}
      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <CapacityWidget />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          <CheckInsWidget />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <RewardsWidget />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          <ReviewsWidget />
        </motion.div>
      </div>

      {/* Wait Time Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <WaitTimeWidget />
      </motion.div>
    </div>
  );
}
