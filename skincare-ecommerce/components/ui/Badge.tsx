'use client';

import React from 'react';

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'new' | 'sale' | 'bestseller' | 'skintype';
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'new',
  className = '',
  children,
  ...props
}) => {
  const variantClass = {
    new: 'bg-primary text-white',
    sale: 'bg-accent text-white',
    bestseller: 'bg-accent text-white',
    skintype: 'bg-neutral-200 text-primary',
  }[variant];

  return (
    <div
      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${variantClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
