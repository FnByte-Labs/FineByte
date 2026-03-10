// Venue Types
export interface Venue {
  id: string;
  name: string;
  cuisine: string;
  capacity: number;
  occupied: number;
  waitTime: number;
  hygieneScore: number;
  priceRange: '$' | '$$' | '$$$' | '$$$$';
  halalCertified: boolean;
  coordinates: {
    lat: number;
    lng: number;
  };
  address: string;
  verified: boolean;
}

// Dashboard Types
export interface DashboardData {
  todayCheckIns: number;
  weeklyChange: number;
  fnByteDistributed: number;
  avgSentiment: number;
  currentCapacity: number;
  waitTime: number;
}

export interface CheckInData {
  time: string;
  count: number;
}

export interface RewardsData {
  date: string;
  amount: number;
}

export interface ReviewSentiment {
  rating: number;
  count: number;
}

// Filter Types
export interface VenueFilters {
  cuisine?: string;
  priceRange?: string;
  halalOnly?: boolean;
  minCapacity?: number;
}

// UI Component Types
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'gold';
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
}
