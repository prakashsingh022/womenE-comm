import React from 'react';

/**
 * Reusable Skeleton Shimmer Loader Component
 * Replaces plain "Loading..." text with sleek skeleton animations.
 */
const Skeleton = ({
  variant = 'text',
  width,
  height,
  count = 1,
  className = '',
}) => {
  const baseStyles = 'animate-pulse bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] rounded-lg';

  const variants = {
    text: 'h-4 w-full my-1',
    circular: 'rounded-full shrink-0',
    rectangular: 'w-full h-32',
    card: 'w-full h-64 rounded-2xl',
  };

  const skeletons = Array.from({ length: count });

  if (variant === 'product') {
    return (
      <div className={`border border-gray-100 rounded-2xl p-3 bg-white space-y-3 ${className}`}>
        <div className="w-full h-56 bg-gray-200 rounded-xl animate-pulse" />
        <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse" />
        <div className="h-3 bg-gray-200 rounded w-1/2 animate-pulse" />
        <div className="flex justify-between items-center pt-2">
          <div className="h-5 bg-gray-200 rounded w-1/3 animate-pulse" />
          <div className="h-8 bg-gray-200 rounded-lg w-1/4 animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <>
      {skeletons.map((_, index) => (
        <div
          key={index}
          className={`${baseStyles} ${variants[variant] || ''} ${className}`}
          style={{
            width: width ? width : undefined,
            height: height ? height : undefined,
          }}
        />
      ))}
    </>
  );
};

export default Skeleton;
