import React from 'react';
import LiquidEther from '../effects/LiquidEther';

interface PageLayoutProps {
  children: React.ReactNode;
}

const PageLayout: React.FC<PageLayoutProps> = ({ children }) => {
  return (
    <div className="relative min-h-screen w-full">
      {children}
    </div>
  );
};

export default PageLayout;