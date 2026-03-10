'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { howItWorksSteps } from '@/lib/constants';

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="section-padding bg-white">
      <div className="container">
        {/* Header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-sm font-medium text-gold-primary tracking-wider uppercase mb-4">
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-light mb-4">
            Go Live in <span className="text-gold-primary">Four Steps</span>
          </h2>
          <p className="text-lg text-dark-gray">
            From signup to real-time insights in under 48 hours. Our team handles everything.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-light-gray transform md:-translate-x-1/2" />

            {/* Steps */}
            {howItWorksSteps.map((step, index) => (
              <motion.div
                key={step.step}
                className={`relative flex flex-col md:flex-row items-start md:items-center gap-8 mb-12 last:mb-0 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                {/* Step Number Circle */}
                <div className="relative z-10 flex-shrink-0">
                  <div className="w-16 h-16 bg-gold-gradient rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white font-display font-light text-xl">
                      {index + 1}
                    </span>
                  </div>
                </div>

                {/* Step Content */}
                <div className="flex-1 bg-off-white border border-light-gray rounded-[2px] p-6 md:p-8">
                  <h3 className="text-xl font-display font-medium mb-2">{step.title}</h3>
                  <p className="text-dark-gray">{step.description}</p>
                </div>

                {/* Arrow for desktop */}
                {index < howItWorksSteps.length - 1 && (
                  <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 top-24">
                    <ArrowRight className="w-6 h-6 text-gold-primary" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <a href="#contact" className="inline-flex items-center text-gold-primary font-medium hover:underline">
            Ready to get started?
            <ArrowRight className="ml-2 w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
