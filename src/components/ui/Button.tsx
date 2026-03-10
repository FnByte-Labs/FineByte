'use client';

import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  href?: string;
  to?: string;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', fullWidth = false, href, to, children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium rounded-[2px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';

    const variants = {
      primary: 'bg-gold-primary text-white hover:bg-gold-dark focus-visible:ring-gold-primary',
      secondary: 'bg-deep-navy text-white hover:bg-[#1a2d3f] focus-visible:ring-gold-primary',
      outline: 'border border-gold-primary text-gold-primary hover:bg-gold-primary hover:text-white focus-visible:ring-gold-primary',
      ghost: 'text-dark-gray hover:text-gold-primary hover:bg-off-white focus-visible:ring-gold-primary',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-6 py-2.5 text-base',
      lg: 'px-8 py-3 text-lg',
    };

    const buttonClassName = cn(
      baseStyles,
      variants[variant],
      sizes[size],
      fullWidth && 'w-full',
      className
    );

    const linkProps = {
      className: buttonClassName,
      to: to || href,
      ...(props as any),
    };

    // If href or to is provided, render as a Link
    if (to || href) {
      return <Link {...linkProps}>{children}</Link>;
    }

    return (
      <button
        ref={ref}
        className={buttonClassName}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
