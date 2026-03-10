'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ShieldAlert, Coins, EyeOff } from 'lucide-react';
import Card from '@/components/ui/Card';
import { problems } from '@/lib/constants';

const iconMap = {
  ShieldAlert,
  Coins,
  EyeOff,
};

export default function ProblemSolution() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.4, 0.25, 1] },
    },
  };

  return (
    <section ref={ref} className="section-padding bg-white">
      <div className="container">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-display font-light mb-4">
            Jakarta Faces <span className="text-gold-primary">Three Crises</span>
          </h2>
          <p className="text-lg text-dark-gray">
            The dining ecosystem in Greater Jakarta is broken. Diners lack trust, loyalty is fragmented,
            and restaurants operate blind.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {problems.map((problem, _index) => {
            const Icon = iconMap[problem.icon as keyof typeof iconMap];
            return (
              <motion.div key={problem.title} variants={itemVariants}>
                <Card hover className="h-full">
                  <div className="w-12 h-12 bg-gold-primary/10 rounded-[2px] flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-gold-primary" />
                  </div>
                  <h3 className="text-xl font-display font-medium mb-3">{problem.title}</h3>
                  <p className="text-dark-gray leading-relaxed">{problem.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Solution Banner */}
        <motion.div
          className="mt-16 bg-deep-navy rounded-[2px] p-8 md:p-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl md:text-3xl font-display font-light text-white mb-4">
            One Platform, <span className="text-gold-primary">Complete Visibility</span>
          </h3>
          <p className="text-medium-gray max-w-2xl mx-auto mb-0">
            FineByte connects venues, diners, and data in a transparent, trusted ecosystem.
            Verified by IoT. Secured by design.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
