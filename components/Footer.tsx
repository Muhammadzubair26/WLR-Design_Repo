import React from 'react';
import { Separator } from './ui/separator';

export const Footer: React.FC = () => {
  return (
    <footer className="py-10 text-center text-zinc-500 text-sm">
      <div className="container mx-auto px-4 max-w-[1140px]">
        <Separator className="mb-8" />
        <div className="flex flex-col md:flex-row justify-center items-center gap-4">
          <p>© {new Date().getFullYear()} Whitelabel resell</p>
        </div>
      </div>
    </footer>
  );
};