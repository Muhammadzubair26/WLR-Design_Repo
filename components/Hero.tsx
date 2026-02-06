import React from 'react';
import { Badge } from './ui/badge';
import { ChevronRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="pt-24 pb-8 md:pt-32 md:pb-12 relative overflow-hidden isolate">
      {/* Grid/Mesh Pattern Background */}
      <div className="absolute inset-0 -z-10 h-full w-full">
        <div className="absolute h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>
      
      <div className="container mx-auto px-4 max-w-4xl text-center space-y-8 relative z-10">
        <div className="flex justify-center">
          <Badge variant="secondary" className="rounded-full px-4 py-1.5 gap-1 hover:bg-zinc-800 transition-colors cursor-default text-sm">
            v1.0 Public Beta <ChevronRight size={14} />
          </Badge>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.1]">
          The Missing Handbook <br className="hidden md:block" />
          for <span className="text-transparent bg-clip-text bg-gradient-to-br from-white via-zinc-300 to-zinc-600">
            Newbie Designers
          </span>
        </h1>
        
        <p className="text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          A curated collection of resources, tools, and wisdom to help you kickstart your design journey. No fluff, just the essentials.
        </p>
      </div>
    </section>
  );
};