'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Wifi } from 'lucide-react';
import Button from '@/components/ui/Button';

// IoT Network Dots Animation Component
function IoTNetwork() {
  const dots = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 2,
    size: Math.random() * 3 + 2,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="w-full h-full" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
        {/* Connection Lines */}
        <g className="stroke-gold-primary/10" strokeWidth="0.5">
          {dots.slice(0, 10).map((dot, i) => (
            <line
              key={`line-${i}`}
              x1={`${dot.x * 4}`}
              y1={`${dot.y * 3}`}
              x2={`${dots[(i + 1) % 10].x * 4}`}
              y2={`${dots[(i + 1) % 10].y * 3}`}
            />
          ))}
        </g>
        {/* Dots */}
        {dots.map((dot) => (
          <circle
            key={dot.id}
            cx={`${dot.x * 4}`}
            cy={`${dot.y * 3}`}
            r={dot.size}
            fill="#D4AF37"
            opacity="0.4"
            style={{
              animation: `pulse 2s ease-in-out infinite`,
              animationDelay: `${dot.delay}s`,
            }}
          />
        ))}
      </svg>
    </div>
  );
}

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.4, 0.25, 1] },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* IoT Network Background */}
      <IoTNetwork />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-off-white/50 via-off-white/80 to-off-white" />

      <motion.div
        className="container relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-4xl">
          {/* Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center mb-6">
            <div className="flex items-center space-x-2 bg-gold-primary/10 border border-gold-primary/30 rounded-[2px] px-4 py-2">
              <Wifi className="w-4 h-4 text-gold-primary" />
              <span className="text-sm font-medium text-gold-primary">
                IoT-Powered Dining Intelligence
              </span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-6xl lg:text-7xl font-display font-light leading-tight mb-6"
          >
            Jakarta&apos;s Dining
            <span className="block text-gold-primary">Intelligence Layer</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-dark-gray max-w-2xl mb-8 leading-relaxed"
          >
            Real-time capacity tracking, verified reviews, and universal loyalty rewards.
            The complete operating system for Greater Jakarta&apos;s dining ecosystem.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button href="#contact" size="lg" className="group">
              Partner With Us
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button href="/map" variant="outline" size="lg">
              View Live Map
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-light-gray"
          >
            <div>
              <div className="text-3xl md:text-4xl font-display font-light text-gold-primary tabular-nums">
                500+
              </div>
              <div className="text-sm text-medium-gray mt-1">Venues Connected</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-display font-light text-gold-primary tabular-nums">
                2.5M
              </div>
              <div className="text-sm text-medium-gray mt-1">Check-ins Processed</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-display font-light text-gold-primary tabular-nums">
                98%
              </div>
              <div className="text-sm text-medium-gray mt-1">Review Accuracy</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-display font-light text-gold-primary tabular-nums">
                &lt;5min
              </div>
              <div className="text-sm text-medium-gray mt-1">Avg Wait Time</div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-gold-primary/30 rounded-full flex items-start justify-center p-2">
          <motion.div
            className="w-1 h-2 bg-gold-primary rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  );
}
