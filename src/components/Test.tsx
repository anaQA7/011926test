import React from 'react';
import { cn } from '@/lib/utils';

interface TestProps {
  children?: React.ReactNode;
  className?: string;
}

export const Test: React.FC<TestProps> = ({
  children,
  className,
}) => {
  return (
    <div className={cn(className)}>
      {children}
    </div>
  );
};

export default Test;
