import React, { forwardRef } from 'react';

/**
 * Reusable Common Input Component
 * Supports icons, labels, helper text, error messages, and loading states.
 */
const Input = forwardRef(({
  label,
  error,
  helperText,
  icon: Icon,
  rightElement,
  type = 'text',
  className = '',
  containerClassName = '',
  disabled = false,
  required = false,
  id,
  ...props
}, ref) => {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className={`flex flex-col gap-1.5 w-full ${containerClassName}`}>
      {label && (
        <label 
          htmlFor={inputId} 
          className="text-xs font-semibold uppercase tracking-wider text-gray-700 flex items-center justify-between"
        >
          <span>
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </span>
        </label>
      )}

      <div className="relative flex items-center w-full">
        {Icon && (
          <div className="absolute left-3.5 text-gray-400 pointer-events-none flex items-center justify-center">
            <Icon className="w-4 h-4" />
          </div>
        )}

        <input
          ref={ref}
          id={inputId}
          type={type}
          disabled={disabled}
          required={required}
          className={`w-full px-4 py-2.5 text-sm bg-white text-gray-900 border rounded-lg transition-all duration-200 
            placeholder:text-gray-400 focus:outline-none focus:ring-2 
            disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed
            ${Icon ? 'pl-10' : ''} 
            ${rightElement ? 'pr-10' : ''} 
            ${
              error
                ? 'border-red-500 focus:border-red-500 focus:ring-red-100'
                : 'border-gray-300 hover:border-gray-400 focus:border-black focus:ring-gray-100'
            } 
            ${className}`}
          {...props}
        />

        {rightElement && (
          <div className="absolute right-3.5 flex items-center justify-center">
            {rightElement}
          </div>
        )}
      </div>

      {error ? (
        <p className="text-xs text-red-500 font-medium flex items-center gap-1 mt-0.5">
          <span>⚠️</span> {error}
        </p>
      ) : helperText ? (
        <p className="text-xs text-gray-500 mt-0.5">{helperText}</p>
      ) : null}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
