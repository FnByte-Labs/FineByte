'use client';

import { motion } from 'framer-motion';
import {
  Settings as SettingsIcon,
  User,
  Building2,
  Bell,
  Lock,
  Trash2,
  Mail,
  Phone,
  MapPin,
  Clock,
  Check,
  X
} from 'lucide-react';
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { useState } from 'react';

export default function Settings() {
  const [notifications, setNotifications] = useState({
    newOrders: true,
    reviews: true,
    loyalty: true,
    promotions: false,
    weeklyReport: true,
    lowStock: true,
  });

  const [accountSettings, setAccountSettings] = useState({
    name: 'Restoran Nusantara',
    email: 'contact@nusantara.id',
    phone: '+62 21 1234 5678',
  });

  const [restaurantProfile, setRestaurantProfile] = useState({
    cuisine: 'Indonesian, Asian Fusion',
    priceRange: '$$',
    capacity: '80',
    openingHours: '11:00 AM - 10:00 PM',
  });

  const toggleNotification = (key: string) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key as keyof typeof notifications] }));
  };

  const updateAccountSetting = (key: string, value: string) => {
    setAccountSettings(prev => ({ ...prev, [key]: value }));
  };

  const updateRestaurantSetting = (key: string, value: string) => {
    setRestaurantProfile(prev => ({ ...prev, [key]: value }));
  };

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
            <SettingsIcon className="w-5 h-5 text-gold-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-display font-light text-black">Settings</h1>
            <p className="text-sm text-medium-gray">Manage your account and preferences</p>
          </div>
        </div>
      </motion.div>

      {/* Account Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <User className="w-5 h-5 text-gold-primary" />
              <CardTitle>Account Settings</CardTitle>
            </div>
            <CardDescription>Update your account information</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-medium-gray mb-1">Restaurant Name</label>
                <input
                  type="text"
                  value={accountSettings.name}
                  onChange={(e) => updateAccountSetting('name', e.target.value)}
                  className="w-full px-3 py-2 border border-light-gray rounded-[2px] text-sm text-black focus:outline-none focus:border-gold-primary transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm text-medium-gray mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-medium-gray" />
                  <input
                    type="email"
                    value={accountSettings.email}
                    onChange={(e) => updateAccountSetting('email', e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-light-gray rounded-[2px] text-sm text-black focus:outline-none focus:border-gold-primary transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-medium-gray mb-1">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-medium-gray" />
                  <input
                    type="tel"
                    value={accountSettings.phone}
                    onChange={(e) => updateAccountSetting('phone', e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-light-gray rounded-[2px] text-sm text-black focus:outline-none focus:border-gold-primary transition-colors"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <Lock className="w-4 h-4 text-medium-gray" />
                <button className="text-sm text-gold-primary hover:underline">
                  Change password
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Restaurant Profile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-gold-primary" />
                <CardTitle>Restaurant Profile</CardTitle>
              </div>
              <CardDescription>Public information displayed to customers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-medium-gray mb-1">Cuisine Type</label>
                  <input
                    type="text"
                    value={restaurantProfile.cuisine}
                    onChange={(e) => updateRestaurantSetting('cuisine', e.target.value)}
                    className="w-full px-3 py-2 border border-light-gray rounded-[2px] text-sm text-black focus:outline-none focus:border-gold-primary transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm text-medium-gray mb-1">Price Range</label>
                  <select
                    value={restaurantProfile.priceRange}
                    onChange={(e) => updateRestaurantSetting('priceRange', e.target.value)}
                    className="w-full px-3 py-2 border border-light-gray rounded-[2px] text-sm text-black focus:outline-none focus:border-gold-primary transition-colors bg-white"
                  >
                    <option value="$">$ - Budget Friendly</option>
                    <option value="$$">$$ - Moderate</option>
                    <option value="$$$">$$$ - Upscale</option>
                    <option value="$$$$">$$$$ - Fine Dining</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-medium-gray mb-1">Seating Capacity</label>
                  <input
                    type="number"
                    value={restaurantProfile.capacity}
                    onChange={(e) => updateRestaurantSetting('capacity', e.target.value)}
                    className="w-full px-3 py-2 border border-light-gray rounded-[2px] text-sm text-black focus:outline-none focus:border-gold-primary transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm text-medium-gray mb-1">Opening Hours</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-medium-gray" />
                    <input
                      type="text"
                      value={restaurantProfile.openingHours}
                      onChange={(e) => updateRestaurantSetting('openingHours', e.target.value)}
                      className="w-full pl-10 pr-3 py-2 border border-light-gray rounded-[2px] text-sm text-black focus:outline-none focus:border-gold-primary transition-colors"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <div className="flex items-center gap-2 text-sm text-medium-gray">
                    <MapPin className="w-4 h-4" />
                    <span>Jl. Sudirman No. 123, Jakarta Selatan</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Notification Preferences */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-gold-primary" />
                <CardTitle>Notifications</CardTitle>
              </div>
              <CardDescription>Manage your notification preferences</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { key: 'newOrders', label: 'New order alerts', description: 'Get notified for new orders' },
                  { key: 'reviews', label: 'Customer reviews', description: 'New reviews and ratings' },
                  { key: 'loyalty', label: 'Loyalty activity', description: 'Points redemptions and signups' },
                  { key: 'promotions', label: 'Promotional tips', description: 'Marketing suggestions' },
                  { key: 'weeklyReport', label: 'Weekly reports', description: 'Performance summary' },
                  { key: 'lowStock', label: 'Low inventory alerts', description: 'Stock level warnings' },
                ].map((item, index) => (
                  <motion.div
                    key={item.key}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                    className="flex items-center justify-between py-2"
                  >
                    <div>
                      <div className="text-sm text-black">{item.label}</div>
                      <div className="text-xs text-medium-gray">{item.description}</div>
                    </div>
                    <button
                      onClick={() => toggleNotification(item.key)}
                      className={`relative w-12 h-6 rounded-[2px] transition-colors ${
                        notifications[item.key as keyof typeof notifications]
                          ? 'bg-gold-primary'
                          : 'bg-light-gray'
                      }`}
                    >
                      <span
                        className={`absolute top-1 w-4 h-4 bg-white rounded-[2px] transition-transform ${
                          notifications[item.key as keyof typeof notifications]
                            ? 'translate-x-7'
                            : 'translate-x-1'
                        }`}
                      >
                        {notifications[item.key as keyof typeof notifications] ? (
                          <Check className="w-3 h-3 text-gold-primary" />
                        ) : (
                          <X className="w-3 h-3 text-medium-gray" />
                        )}
                      </span>
                    </button>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Danger Zone */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Card className="border-error/30">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-error/10 rounded-[2px] flex items-center justify-center">
                  <Trash2 className="w-5 h-5 text-error" />
                </div>
                <div>
                  <h3 className="font-display font-medium text-black">Danger Zone</h3>
                  <p className="text-sm text-medium-gray">Permanently delete your account and all data</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-error text-white text-sm rounded-[2px] hover:bg-error/90 transition-colors">
                Delete Account
              </button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
