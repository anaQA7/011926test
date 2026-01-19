import React from 'react';
import { cn } from '@/lib/utils';

interface DeepDiveProps {
  title?: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
  variant?: 'default' | 'editorial' | 'soft';
  size?: 'sm' | 'md' | 'lg';
}

export const DeepDive: React.FC<DeepDiveProps> = ({
  title,
  description,
  children,
  className,
  variant = 'default',
  size = 'md',
}) => {
  const sizeClasses = {
    sm: 'p-4 gap-2',
    md: 'p-6 gap-4',
    lg: 'p-8 gap-6',
  };

  const variantClasses = {
    default: 'bg-white shadow-md',
    editorial: 'bg-[#FAF8F5] shadow-[0_4px_12px_rgba(0,0,0,0.08)]',
    soft: 'bg-gradient-to-br from-white to-gray-50 shadow-lg',
  };

  return (
    <div
      className={cn(
        'rounded-2xl transition-all duration-200',
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
    >
      {title && (
        <h3 className="text-2xl font-bold text-[#2D3142] mb-2">
          {title}
        </h3>
      )}
      {description && (
        <p className="text-gray-600 mb-4">
          {description}
        </p>
      )}
      {children}
    </div>
  );
};

export default DeepDive;
