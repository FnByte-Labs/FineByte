'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Wifi, Users, CheckCircle2, BadgeCheck, Award, TrendingUp, Coins } from 'lucide-react';
import { features } from '@/lib/constants';

const iconMap = {
  Wifi,
  Users,
  CheckCircle2,
  BadgeCheck,
  Award,
  Coins,
  TrendingUp,
};

export default function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="features" ref={ref} className="section-padding bg-off-white">
      <div className="container">
        {/* Header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-sm font-medium text-gold-primary tracking-wider uppercase mb-4">
            Features
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-light mb-4">
            Built for <span className="text-gold-primary">Jakarta&apos;s Restaurants</span>
          </h2>
          <p className="text-lg text-dark-gray">
            A comprehensive platform designed for the unique challenges of Greater Jakarta&apos;s
            dining ecosystem.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white border border-light-gray rounded-[2px] p-6 hover:border-gold-primary/30 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-gold-primary/10 rounded-[2px] flex items-center justify-center mb-4 group-hover:bg-gold-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-gold-primary" />
                </div>
                <h3 className="text-lg font-display font-medium mb-2">{feature.title}</h3>
                <p className="text-dark-gray text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Platform Stats */}
        <motion.div
          className="mt-16 bg-white border border-light-gray rounded-[2px] p-8"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-display font-light text-gold-primary tabular-nums mb-1">
                99.9%
              </div>
              <div className="text-sm text-medium-gray">System Uptime</div>
            </div>
            <div>
              <div className="text-3xl font-display font-light text-gold-primary tabular-nums mb-1">
                &lt;100ms
              </div>
              <div className="text-sm text-medium-gray">Sensor Response</div>
            </div>
            <div>
              <div className="text-3xl font-display font-light text-gold-primary tabular-nums mb-1">
                256-bit
              </div>
              <div className="text-sm text-medium-gray">Data Encryption</div>
            </div>
            <div>
              <div className="text-3xl font-display font-light text-gold-primary tabular-nums mb-1">
                24/7
              </div>
              <div className="text-sm text-medium-gray">Monitoring</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
