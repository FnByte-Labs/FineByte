'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, Phone, MapPin, Calendar } from 'lucide-react';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const [formData, setFormData] = useState({
    restaurantName: '',
    contactName: '',
    email: '',
    phone: '',
    preferredTier: 'standard',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" ref={ref} className="section-padding bg-white">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-sm font-medium text-gold-primary tracking-wider uppercase mb-4">
              Contact
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-light mb-6">
              Ready to <span className="text-gold-primary">Transform</span> Your Restaurant?
            </h2>
            <p className="text-lg text-dark-gray mb-8">
              Join the growing network of Jakarta restaurants using FineByte to drive more diners,
              reduce wait times, and build lasting loyalty.
            </p>

            {/* Contact Options */}
            <div className="space-y-6">
              <a
                href="mailto:hello@finebyte.id"
                className="flex items-center text-dark-gray hover:text-gold-primary transition-colors group"
              >
                <div className="w-12 h-12 bg-gold-primary/10 rounded-[2px] flex items-center justify-center mr-4 group-hover:bg-gold-primary/20 transition-colors">
                  <Mail className="w-5 h-5 text-gold-primary" />
                </div>
                <div>
                  <div className="text-sm font-medium text-black">Email</div>
                  <div className="text-sm">hello@finebyte.id</div>
                </div>
              </a>

              <a
                href="tel:+62215555555"
                className="flex items-center text-dark-gray hover:text-gold-primary transition-colors group"
              >
                <div className="w-12 h-12 bg-gold-primary/10 rounded-[2px] flex items-center justify-center mr-4 group-hover:bg-gold-primary/20 transition-colors">
                  <Phone className="w-5 h-5 text-gold-primary" />
                </div>
                <div>
                  <div className="text-sm font-medium text-black">Phone</div>
                  <div className="text-sm">+62 21 5555 5555</div>
                </div>
              </a>

              <div className="flex items-center text-dark-gray">
                <div className="w-12 h-12 bg-gold-primary/10 rounded-[2px] flex items-center justify-center mr-4">
                  <MapPin className="w-5 h-5 text-gold-primary" />
                </div>
                <div>
                  <div className="text-sm font-medium text-black">Office</div>
                  <div className="text-sm">Sudirman Central Business District, Jakarta</div>
                </div>
              </div>
            </div>

            {/* Schedule Demo CTA */}
            <div className="mt-8 p-6 bg-off-white border border-light-gray rounded-[2px]">
              <div className="flex items-start">
                <Calendar className="w-6 h-6 text-gold-primary mr-4 flex-shrink-0" />
                <div>
                  <h4 className="font-display font-medium mb-1">Schedule a Demo</h4>
                  <p className="text-sm text-dark-gray mb-3">
                    See FineByte in action with a personalized walkthrough.
                  </p>
                  <a
                    href="#"
                    className="text-sm font-medium text-gold-primary hover:underline inline-flex items-center"
                  >
                    Book a time
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="bg-off-white border border-light-gray rounded-[2px] p-8">
              <h3 className="text-xl font-display font-medium mb-6">Get Started</h3>

              <div className="space-y-4">
                <Input
                  label="Restaurant Name"
                  name="restaurantName"
                  value={formData.restaurantName}
                  onChange={handleChange}
                  required
                  placeholder="e.g., Nasi Goreng Kambing Kebon Sirih"
                />

                <Input
                  label="Contact Name"
                  name="contactName"
                  value={formData.contactName}
                  onChange={handleChange}
                  required
                  placeholder="Your full name"
                />

                <Input
                  label="Email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="you@restaurant.com"
                />

                <Input
                  label="Phone (WhatsApp)"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+62 812 3456 7890"
                />

                <div>
                  <label className="block text-sm font-medium text-dark-gray mb-1.5">
                    Preferred Tier
                  </label>
                  <select
                    name="preferredTier"
                    value={formData.preferredTier}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-white border border-light-gray rounded-[2px] text-black focus:outline-none focus:border-gold-primary focus:ring-1 focus:ring-gold-primary"
                  >
                    <option value="basic">Basic (Rp 150.000/month)</option>
                    <option value="standard">Standard (Rp 350.000/month)</option>
                    <option value="premium">Premium (Rp 750.000/month)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-dark-gray mb-1.5">
                    Message (Optional)
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell us about your restaurant..."
                    className="w-full px-3 py-2 bg-white border border-light-gray rounded-[2px] text-black placeholder:text-medium-gray focus:outline-none focus:border-gold-primary focus:ring-1 focus:ring-gold-primary resize-none"
                  />
                </div>

                <Button type="submit" size="lg" fullWidth className="mt-2">
                  Submit Inquiry
                </Button>
              </div>

              <p className="text-xs text-medium-gray text-center mt-4">
                By submitting, you agree to our Terms of Service and Privacy Policy.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
