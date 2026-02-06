import React from 'react';
import { Button } from './ui/button';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between max-w-[1140px]">
        <div className="flex items-center gap-2">
          <img 
            src="https://whitelabelresell.com/wp-content/uploads/2021/06/White-Label-Resell.svg" 
            alt="Design Repository Logo" 
            className="h-8 w-auto brightness-0 invert" 
          />
        </div>
        
        <div>
          <Button size="lg" className="font-semibold">Get Started</Button>
        </div>
      </div>
    </header>
  );
};