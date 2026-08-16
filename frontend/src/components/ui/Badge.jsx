import React from 'react';

/**
 * Reusable Badge / Tag Component
 * Perfect for Product Sale Tags, Stock Badges, Status Indicators, and Categories.
 */
const Badge = ({
  children,
  variant = 'neutral',
  size = 'md',
  dot = false,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center gap-1.5 font-semibold rounded-full uppercase tracking-wider select-none';

  const variants = {
    neutral: 'bg-gray-100 text-gray-700 border border-gray-200',
    success: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    danger: 'bg-rose-50 text-rose-700 border border-rose-200',
    warning: 'bg-amber-50 text-amber-700 border border-amber-200',
    info: 'bg-sky-50 text-sky-700 border border-sky-200',
    gold: 'bg-amber-500 text-white font-bold shadow-sm',
    black: 'bg-black text-white font-bold',
  };

  const dotColors = {
    neutral: 'bg-gray-400',
    success: 'bg-emerald-500',
    danger: 'bg-rose-500',
    warning: 'bg-amber-500',
    info: 'bg-sky-500',
    gold: 'bg-white',
    black: 'bg-white',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-3 py-1 text-xs',
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]}`} />}
      {children}
    </span>
  );
};

export default Badge;
