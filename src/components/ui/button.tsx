import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'outline' | 'ghost';
  className?: string;
  children?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  size = 'md',
  variant = 'default',
  className = '',
  children,
  ...props
}) => {
  const sizeClasses = {
    sm: 'px-1 py-0.5 text-xs sm:px-1.5 sm:py-0.5 sm:text-xs md:px-2 md:py-1 md:text-sm lg:px-2.5 lg:py-1 lg:text-sm',
    md: 'px-1.5 py-0.5 text-xs sm:px-2 sm:py-1 sm:text-sm md:px-2.5 md:py-1 md:text-sm lg:px-3 lg:py-1.5 lg:text-base',
    lg: 'px-2 py-1 text-sm sm:px-2.5 sm:py-1.5 sm:text-base md:px-3 md:py-1.5 md:text-base lg:px-4 lg:py-2 lg:text-lg',
  };

  const variantClasses = {
    default: 'bg-blue-600 text-white hover:bg-blue-700',
    outline: 'border border-blue-600 text-blue-600 bg-transparent hover:bg-blue-50',
    ghost: 'bg-transparent text-blue-600 hover:bg-blue-100',
  };

  const combinedClasses = `rounded-full transition-all duration-200 ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
};