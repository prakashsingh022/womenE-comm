import React from 'react';

/**
 * Reusable Card Component with sub-components (Header, Body, Footer)
 */
export const Card = ({
  children,
  variant = 'default',
  hoverable = false,
  className = '',
  ...props
}) => {
  const variants = {
    default: 'bg-white border border-gray-100 shadow-sm',
    bordered: 'bg-white border border-gray-200',
    flat: 'bg-gray-50 border border-transparent',
    glass: 'bg-white/80 backdrop-blur-md border border-white/20 shadow-lg',
  };

  const hoverStyle = hoverable ? 'transition-all duration-300 hover:shadow-xl hover:-translate-y-1' : '';

  return (
    <div className={`rounded-2xl overflow-hidden ${variants[variant]} ${hoverStyle} ${className}`} {...props}>
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = '' }) => (
  <div className={`p-5 border-b border-gray-100 ${className}`}>
    {children}
  </div>
);

export const CardTitle = ({ children, className = '' }) => (
  <h3 className={`text-lg font-bold text-gray-900 ${className}`}>
    {children}
  </h3>
);

export const CardDescription = ({ children, className = '' }) => (
  <p className={`text-xs text-gray-500 mt-1 ${className}`}>
    {children}
  </p>
);

export const CardContent = ({ children, className = '' }) => (
  <div className={`p-5 ${className}`}>
    {children}
  </div>
);

export const CardFooter = ({ children, className = '' }) => (
  <div className={`p-4 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between ${className}`}>
    {children}
  </div>
);

export default Card;
