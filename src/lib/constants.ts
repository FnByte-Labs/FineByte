// Types
export interface PricingTier {
  name: string;
  price: string;
  period: string;
  features: readonly string[];
  popular?: boolean;
}

// Brand Colors
export const colors = {
  goldPrimary: '#D4AF37',
  goldLight: '#E8C869',
  goldDark: '#B8962E',
  white: '#FFFFFF',
  offWhite: '#F8F8F6',
  lightGray: '#E5E5E3',
  mediumGray: '#9B9B9A',
  darkGray: '#4A4A4A',
  black: '#0B1929',
  success: '#2E7D32',
  warning: '#F57C00',
  error: '#C62828',
} as const;

// Spacing System (8px baseline)
export const spacing = {
  xs: '0.5rem',
  sm: '1rem',
  md: '2rem',
  lg: '4rem',
  xl: '8rem',
} as const;

// Navigation Items
export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
] as const;

// Dashboard Navigation
export const dashboardNavItems = [
  { label: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard' },
  { label: 'Analytics', href: '/dashboard/analytics', icon: 'BarChart3' },
  { label: 'Loyalty', href: '/dashboard/loyalty', icon: 'Award' },
  { label: 'Reviews', href: '/dashboard/reviews', icon: 'MessageSquare' },
  { label: 'Settings', href: '/dashboard/settings', icon: 'Settings' },
] as const;

// Pricing Tiers
export const pricingTiers: PricingTier[] = [
  {
    name: 'Basic',
    price: 'Rp 150.000',
    period: '/month',
    features: [
      'Real-time capacity tracking',
      'Basic analytics dashboard',
      'Up to 50 daily check-ins',
      'Email support',
    ],
  },
  {
    name: 'Standard',
    price: 'Rp 350.000',
    period: '/month',
    features: [
      'Everything in Basic',
      'IoT sensor integration',
      'Up to 200 daily check-ins',
      'Food safety monitoring',
      'Priority support',
    ],
    popular: true,
  },
  {
    name: 'Premium',
    price: 'Rp 750.000',
    period: '/month',
    features: [
      'Everything in Standard',
      'Unlimited check-ins',
      'AI-powered insights',
      'API access',
      'Dedicated account manager',
      'Custom integrations',
    ],
  },
];

// Problem Cards (Three Crises)
export const problems = [
  {
    title: 'Trust Vacuum',
    description: 'Diners navigate Jakarta\'s food scene with no verified hygiene or safety information.',
    icon: 'ShieldAlert',
  },
  {
    title: 'Loyalty Fragmentation',
    description: 'Scattered rewards programs force customers to choose between convenience and benefits.',
    icon: 'Coins',
  },
  {
    title: 'Operational Blindness',
    description: 'Restaurant owners lack real-time visibility into capacity, wait times, and diner sentiment.',
    icon: 'EyeOff',
  },
] as const;

// Feature Cards
export const features = [
  {
    title: 'IoT Check-In System',
    description: 'Seamless, verified arrivals using smart sensor technology. No apps required for diners.',
    icon: 'Wifi',
  },
  {
    title: 'Real-Time Capacity',
    description: 'Live occupancy tracking helps diners find available tables and reduces no-shows.',
    icon: 'Users',
  },
  {
    title: 'Food Safety Dashboard',
    description: 'Transparent hygiene scores based on verified sensor data and health inspections.',
    icon: 'CheckCircle2',
  },
  {
    title: 'Verified Reviews',
    description: 'Only customers who actually dined can review. No fake ratings, no bots.',
    icon: 'BadgeCheck',
  },
  {
    title: 'FnByte Rewards',
    description: 'Universal loyalty currency that works across all partner venues.',
    icon: 'Coins',
  },
  {
    title: 'Analytics Suite',
    description: 'Deep insights into diner behavior, peak hours, and revenue optimization.',
    icon: 'TrendingUp',
  },
] as const;

// How It Works Steps
export const howItWorksSteps = [
  {
    step: '01',
    title: 'Sign Up',
    description: 'Create your vendor account in under 5 minutes with basic restaurant information.',
  },
  {
    step: '02',
    title: 'Install Sensors',
    description: 'Our team installs unobtrusive IoT sensors at key entry points.',
  },
  {
    step: '03',
    title: 'Go Live',
    description: 'Start tracking capacity, check-ins, and earning FnByte rewards.',
  },
  {
    step: '04',
    title: 'Grow',
    description: 'Use analytics to optimize operations and attract more diners.',
  },
] as const;

// Cuisine Types for Map Filter
export const cuisineTypes = [
  'Indonesian',
  'Chinese',
  'Japanese',
  'Korean',
  'Thai',
  'Indian',
  'Western',
  'Middle Eastern',
  'Fusion',
] as const;
