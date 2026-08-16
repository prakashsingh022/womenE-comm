import React from 'react';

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
