'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Check } from 'lucide-react';
import { pricingTiers } from '@/lib/constants';

export default function Pricing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="pricing" ref={ref} className="section-padding bg-off-white">
      <div className="container">
        {/* Header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-sm font-medium text-gold-primary tracking-wider uppercase mb-4">
            Pricing
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-light mb-4">
            Simple, <span className="text-gold-primary">Transparent Pricing</span>
          </h2>
          <p className="text-lg text-dark-gray">
            No hidden fees. No long-term contracts. Cancel anytime.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              className={`relative bg-white rounded-[2px] border ${
                tier.popular
                  ? 'border-gold-primary shadow-lg'
                  : 'border-light-gray'
              } p-8 ${
                tier.popular ? 'md:scale-105' : ''
              }`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Popular Badge */}
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-gold-primary text-white text-xs font-medium px-3 py-1 rounded-[2px] uppercase tracking-wider">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Tier Name */}
              <h3 className="text-xl font-display font-medium mb-2">{tier.name}</h3>

              {/* Price */}
              <div className="mb-6">
                <span className="text-4xl font-display font-light text-black">
                  {tier.price}
                </span>
                <span className="text-medium-gray">{tier.period}</span>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <Check className="w-5 h-5 text-gold-primary mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-dark-gray text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a
                href="#contact"
                className={`block w-full text-center py-3 rounded-[2px] font-medium transition-all duration-200 ${
                  tier.popular
                    ? 'bg-gold-primary text-white hover:bg-gold-dark'
                    : 'bg-off-white text-black border border-light-gray hover:border-gold-primary hover:text-gold-primary'
                }`}
              >
                {tier.popular ? 'Get Started' : 'Contact Sales'}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Enterprise CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-dark-gray">
            Need a custom enterprise solution?{' '}
            <a href="#contact" className="text-gold-primary font-medium hover:underline">
              Contact us
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
