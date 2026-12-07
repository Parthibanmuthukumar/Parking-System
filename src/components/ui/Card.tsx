import React from 'react';
import type { CardProps } from '@/types';

/**
 * Card component with subtle hairline hover state
 */
export function Card({
  hoverable = false,
  className = '',
  children,
  ...props
}: CardProps) {
  const baseStyles = 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl transition-all';

  const hoverStyles = hoverable
    ? 'cursor-pointer hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-md'
    : '';

  return (
    <div className={`${baseStyles} ${hoverStyles} ${className}`} {...props}>
      {children}
    </div>
  );
}
