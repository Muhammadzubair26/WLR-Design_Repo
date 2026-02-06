import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Footer } from './components/Footer';
import { Input } from './components/ui/input';
import { Tabs, TabsList, TabsTrigger } from './components/ui/tabs';
import { ResourceCard } from './components/ResourceCard';
import { Separator } from './components/ui/separator';
import { RESOURCES, CATEGORIES } from './data/resources';
import { Category, Resource } from './types';
import { Search } from 'lucide-react';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');

  // Filter logic
  const filteredResources = useMemo(() => {
    return RESOURCES.filter(resource => {
      // Search filter
      const matchesSearch = 
        resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      // Category filter
      const matchesCategory = selectedCategory === 'All' || resource.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  // Group by category for 'All' view
  const groupedResources = useMemo<Record<string, Resource[]>>(() => {
    if (selectedCategory !== 'All') {
      return { [selectedCategory]: filteredResources };
    }

    const groups: Record<string, Resource[]> = {};
    
    // Initialize groups based on CategoryMeta order
    CATEGORIES.forEach(cat => {
      groups[cat.id] = [];
    });

    filteredResources.forEach(resource => {
      if (groups[resource.category]) {
        groups[resource.category].push(resource);
      }
    });

    return groups;
  }, [filteredResources, selectedCategory]);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-white selection:text-black">
      <Header />
      
      <main className="container mx-auto px-4 md:px-6 max-w-[1140px] pb-20">
        <Hero />
        
        {/* Search Input - Centered under Hero */}
        <div className="max-w-xl mx-auto mb-16 relative z-20">
          <div className="relative">
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground pointer-events-none" />
            <Input 
              placeholder="Search resources, tags, tools..." 
              className="pl-11 h-12 rounded-xl bg-secondary/50 border-zinc-800 focus:border-zinc-600 focus:bg-secondary transition-all placeholder:text-zinc-500 text-lg w-full shadow-lg shadow-black/20 text-zinc-100"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        
        {/* Filter Section - Sticky */}
        <div className="mb-12 sticky top-16 z-40 bg-background/95 backdrop-blur py-4 -mx-4 px-4 md:static md:bg-transparent md:p-0">
          <div className="overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 scrollbar-hide">
             <Tabs value={selectedCategory} onValueChange={(val) => setSelectedCategory(val as Category | 'All')}>
              <TabsList className="bg-transparent p-0 h-auto gap-3 flex-nowrap md:flex-wrap md:justify-center">
                <TabsTrigger 
                  value="All" 
                  className="rounded-full border border-zinc-800 px-8 py-2.5 text-base font-normal text-zinc-400 transition-all hover:border-zinc-600 hover:text-zinc-200 data-[state=active]:bg-white data-[state=active]:text-black data-[state=active]:border-white data-[state=active]:font-semibold"
                >
                  All
                </TabsTrigger>
                {CATEGORIES.map(cat => (
                  <TabsTrigger 
                    key={cat.id} 
                    value={cat.id} 
                    className="rounded-full border border-zinc-800 px-6 py-2.5 text-base font-normal text-zinc-400 transition-all hover:border-zinc-600 hover:text-zinc-200 gap-2.5 data-[state=active]:bg-white data-[state=active]:text-black data-[state=active]:border-white data-[state=active]:font-semibold"
                  >
                    {cat.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        </div>
        
        <Separator className="mb-12 opacity-50" />

        {/* Results */}
        <div className="space-y-16 animate-in fade-in duration-500 slide-in-from-bottom-4">
          {Object.entries(groupedResources).map(([catId, resources]: [string, Resource[]]) => {
            if (resources.length === 0) return null;
            
            const meta = CATEGORIES.find(c => c.id === catId);
            
            return (
              <section key={catId} id={catId} className="scroll-mt-32">
                <div className="mb-6">
                   <h2 className="text-2xl font-semibold tracking-tight">{meta?.label}</h2>
                   <p className="text-zinc-500 text-base font-medium">{meta?.description}</p>
                </div>
                
                {/* Updated Grid to max 2 columns for horizontal cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {resources.map(resource => (
                    <ResourceCard key={resource.id} resource={resource} />
                  ))}
                </div>
              </section>
            );
          })}
          
          {filteredResources.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              <p className="text-lg">No resources found matching "{searchQuery}"</p>
              <button 
                onClick={() => {setSearchQuery(''); setSelectedCategory('All');}}
                className="mt-4 text-white underline underline-offset-4 hover:text-zinc-300"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
        
      </main>
      
      <Footer />
    </div>
  );
};

export default App;