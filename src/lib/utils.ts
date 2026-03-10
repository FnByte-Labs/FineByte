import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge Tailwind CSS classes with proper precedence
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format currency to Indonesian Rupiah
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format number with thousands separator
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('id-ID').format(num);
}

/**
 * Calculate occupancy percentage
 */
export function calculateOccupancy(occupied: number, capacity: number): number {
  return Math.min(100, Math.max(0, Math.round((occupied / capacity) * 100)));
}

/**
 * Get capacity status color
 */
export function getCapacityStatus(occupancy: number): string {
  if (occupancy >= 90) return 'text-[#C62828]'; // error
  if (occupancy >= 70) return 'text-[#F57C00]'; // warning
  return 'text-[#2E7D32]'; // success
}

/**
 * Get capacity background color
 */
export function getCapacityBg(occupancy: number): string {
  if (occupancy >= 90) return 'bg-[#C62828]';
  if (occupancy >= 70) return 'bg-[#F57C00]';
  return 'bg-[#2E7D32]';
}

/**
 * Truncate text with ellipsis
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

/**
 * Debounce function
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null;
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}
