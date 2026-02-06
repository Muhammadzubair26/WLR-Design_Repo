import React, { useState } from 'react';
import { Resource } from '../types';
import { Badge } from './ui/badge';
import { Youtube, Book, Lightbulb, PenTool, GraduationCap, Users, Download, FileText, ImageOff } from 'lucide-react';

interface ResourceCardProps {
  resource: Resource;
}

const CategoryIcon = ({ category, className }: { category: string, className?: string }) => {
  switch (category) {
    case 'Youtube': return <Youtube className={className} />;
    case 'Books': return <Book className={className} />;
    case 'Inspiration': return <Lightbulb className={className} />;
    case 'Tools': return <PenTool className={className} />;
    case 'Learning': return <GraduationCap className={className} />;
    case 'Community': return <Users className={className} />;
    case 'Freebies': return <Download className={className} />;
    case 'Blogs': return <FileText className={className} />;
    default: return <ImageOff className={className} />;
  }
};

export const ResourceCard: React.FC<ResourceCardProps> = ({ resource }) => {
  const [imageError, setImageError] = useState(false);
  
  // Apply specific sizing for Tools category to prevent logos from looking too large
  const isTool = resource.category === 'Tools';

  return (
    <a 
      href={resource.url} 
      target="_blank" 
      rel="noopener noreferrer"
      className="group block h-full focus:outline-none"
    >
      <div className="flex flex-col sm:flex-row h-full rounded-2xl border border-zinc-800 bg-card hover:bg-zinc-800/40 p-6 gap-6 hover:border-zinc-600 transition-all duration-300 hover:shadow-lg hover:shadow-black/20">
        {/* Image Container */}
        <div className={`shrink-0 w-full sm:w-40 sm:h-40 h-48 bg-zinc-950 rounded-xl border border-zinc-800/50 flex items-center justify-center overflow-hidden relative ${isTool ? 'p-6' : 'p-0'}`}>
           {!imageError ? (
             <img 
               src={resource.image} 
               alt={`${resource.title} logo`} 
               className={`w-full h-full transition-transform duration-500 group-hover:scale-110 ${isTool ? 'object-contain' : 'object-cover'}`}
               loading="lazy"
               onError={() => setImageError(true)}
             />
           ) : (
             <div className="flex flex-col items-center justify-center text-zinc-700 gap-2">
               <CategoryIcon category={resource.category} className="w-12 h-12 opacity-50" />
             </div>
           )}
           
           {/* Subtle corner accent */}
           <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none" />
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 min-w-0 py-1">
          <div className="flex justify-between items-start mb-2">
             <div className="text-xs font-bold tracking-widest text-zinc-500 uppercase">
               {resource.category}
             </div>
          </div>
          
          <h3 className="text-2xl font-bold text-zinc-100 group-hover:text-white transition-colors truncate pr-2">
            {resource.title}
          </h3>
          
          <p className="text-zinc-400 text-base mt-3 leading-relaxed line-clamp-2">
            {resource.description}
          </p>
          
          <div className="mt-auto pt-5 flex flex-wrap gap-2.5">
             {resource.tags.map((tag) => (
                <Badge 
                  key={tag} 
                  variant="secondary" 
                  className="bg-zinc-800/50 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200 border-0 text-sm font-medium px-3 py-1.5"
                >
                  {tag}
                </Badge>
             ))}
          </div>
        </div>
      </div>
    </a>
  );
};