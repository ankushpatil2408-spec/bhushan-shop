import { useState, useMemo } from 'react';
import { Search, Flame, Leaf, Plus, Star, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MenuItem } from '../types';
import { MENU_ITEMS } from '../data';

interface MenuSectionProps {
  onAddToCart: (item: MenuItem) => void;
  cartItemsMap: { [id: string]: number };
}

type CategoryType = 'All' | MenuItem['category'];

export default function MenuSection({ onAddToCart, cartItemsMap }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showVegOnly, setShowVegOnly] = useState(false);
  const [showSpicyOnly, setShowSpicyOnly] = useState(false);
  const [addedAnimationId, setAddedAnimationId] = useState<string | null>(null);

  const categories: CategoryType[] = [
    'All',
    'Starters',
    'Noodles',
    'Fried Rice',
    'Manchurian',
    'Momos',
    'Soups',
    'Beverages'
  ];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesVeg = !showVegOnly || item.isVegetarian;
      const matchesSpicy = !showSpicyOnly || item.isSpicy;
      
      return matchesCategory && matchesSearch && matchesVeg && matchesSpicy;
    });
  }, [selectedCategory, searchQuery, showVegOnly, showSpicyOnly]);

  const handleAddClick = (item: MenuItem) => {
    onAddToCart(item);
    setAddedAnimationId(item.id);
    setTimeout(() => {
      setAddedAnimationId(null);
    }, 1000);
  };

  return (
    <section id="menu" className="py-24 bg-brand-dark relative">
      {/* Glow backgrounds */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl z-0" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-red/5 rounded-full blur-3xl z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-brand-orange mb-3">EXPLORE OUR WOKS</p>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tighter mb-4 uppercase">
            The Official <span className="stroke-text">Wok Menu</span>
          </h2>
          <p className="font-sans text-gray-400 text-sm leading-relaxed max-w-xl mx-auto">
            Delve into the vibrant world of authentic Indo-Chinese flavors. Fresh ingredients, blazing woks, and handcrafted recipes cooked fresh in Kalyan West.
          </p>
        </div>

        {/* Controls Layout: Search, Category Tabs & Toggle Filters */}
        <div className="space-y-6 mb-12">
          
          {/* Row 1: Search and Filter Toggles */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-brand-gray p-4 rounded-none border border-white/10 shadow-none">
            
            {/* Search Input */}
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="SEARCH NOODLES, APPETIZERS, MOMOS..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-brand-dark text-white placeholder-gray-500 rounded-none border border-white/10 focus:border-brand-orange focus:ring-0 font-mono text-xs uppercase tracking-wider outline-none transition-all"
              />
            </div>

            {/* Quick Toggle Filters (Veg and Spicy) */}
            <div className="flex items-center gap-4 w-full md:w-auto justify-end">
              
              {/* Veg Toggle */}
              <button
                onClick={() => setShowVegOnly(!showVegOnly)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-none border font-display text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                  showVegOnly
                    ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
                    : 'border-white/10 bg-brand-dark/40 text-gray-400 hover:text-white hover:bg-brand-dark/70'
                }`}
              >
                <Leaf className="w-3.5 h-3.5" />
                <span>Veg Only</span>
              </button>

              {/* Spicy Toggle */}
              <button
                onClick={() => setShowSpicyOnly(!showSpicyOnly)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-none border font-display text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                  showSpicyOnly
                    ? 'border-brand-red bg-brand-red/10 text-brand-red'
                    : 'border-white/10 bg-brand-dark/40 text-gray-400 hover:text-white hover:bg-brand-dark/70'
                }`}
              >
                <Flame className="w-3.5 h-3.5" />
                <span>Spicy Only</span>
              </button>
            </div>
          </div>

          {/* Row 2: Category Scrollable Tabs */}
          <div className="flex items-center overflow-x-auto py-1 scrollbar-none gap-2 no-scrollbar">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-3 rounded-none font-display text-[11px] font-black uppercase tracking-wider whitespace-nowrap transition-all border cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-brand-red border-brand-red text-white'
                    : 'bg-brand-gray border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

        </div>

        {/* Menu Grid */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => {
              const inCartCount = cartItemsMap[item.id] || 0;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  key={item.id}
                  className="group bg-brand-gray rounded-none overflow-hidden border border-white/10 flex flex-col justify-between hover:border-brand-orange/30 transition-all duration-300"
                >
                  
                  {/* Top Image Section */}
                  <div className="relative h-48 overflow-hidden bg-brand-dark">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Dark gradient shadow overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-gray via-transparent to-transparent opacity-85" />

                    {/* Floating Badges */}
                    <div className="absolute top-4 left-4 flex gap-2">
                      {item.isVegetarian ? (
                        <div className="flex items-center gap-1 bg-emerald-950/90 border border-emerald-500/30 text-emerald-400 px-2.5 py-1 rounded-none text-[9px] font-mono font-bold uppercase tracking-wider backdrop-blur-sm">
                          <Leaf className="w-2.5 h-2.5" />
                          <span>VEG</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 bg-rose-950/90 border border-rose-500/30 text-rose-400 px-2.5 py-1 rounded-none text-[9px] font-mono font-bold uppercase tracking-wider backdrop-blur-sm">
                          <span className="w-1.5 h-1.5 bg-rose-500" />
                          <span>NON-VEG</span>
                        </div>
                      )}

                      {item.isSpicy && (
                        <div className="flex items-center gap-1 bg-red-950/90 border border-red-500/30 text-brand-red px-2.5 py-1 rounded-none text-[9px] font-mono font-bold uppercase tracking-wider backdrop-blur-sm">
                          <Flame className="w-2.5 h-2.5" />
                          <span>SPICY</span>
                        </div>
                      )}
                    </div>

                    {item.isPopular && (
                      <div className="absolute top-4 right-4 bg-brand-orange border border-white/10 text-white px-2.5 py-1 rounded-none text-[8px] font-mono font-black uppercase tracking-widest">
                        MUST TRY
                      </div>
                    )}
                  </div>

                  {/* Details Section */}
                  <div className="p-6 flex-1 flex flex-col justify-between text-left">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display font-black text-base text-white group-hover:text-brand-orange transition-colors uppercase tracking-tight">
                          {item.name}
                        </h3>
                        <div className="flex items-center gap-1 text-amber-500 flex-shrink-0 bg-brand-dark border border-white/10 px-2 py-0.5 rounded-none text-[10px] font-mono">
                          <Star className="w-2.5 h-2.5 fill-amber-500" />
                          <span className="font-bold">{item.rating}</span>
                        </div>
                      </div>
                      
                      <p className="font-mono text-[10px] text-brand-orange font-bold uppercase tracking-widest">
                        {item.category} • {item.reviewsCount} reviews
                      </p>

                      <p className="font-sans text-xs text-gray-400 leading-relaxed pt-1.5 line-clamp-3">
                        {item.description}
                      </p>
                    </div>

                    {/* Bottom Price & Purchase Row */}
                    <div className="flex items-center justify-between pt-6 border-t border-white/10 mt-5">
                      <div className="flex flex-col">
                        <span className="text-[9px] text-gray-500 font-mono font-bold uppercase tracking-widest leading-none">Price</span>
                        <span className="font-mono text-lg font-black text-white mt-1">₹{item.price}</span>
                      </div>

                      <button
                        onClick={() => handleAddClick(item)}
                        className={`px-4 py-2.5 rounded-none text-[10px] font-display font-black uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer border ${
                          addedAnimationId === item.id
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'bg-brand-red border-brand-red hover:bg-brand-orange hover:border-brand-orange text-white'
                        }`}
                      >
                        {addedAnimationId === item.id ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>ADDED</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>ADD TO PLATE</span>
                          </>
                        )}
                        {inCartCount > 0 && (
                          <span className="ml-1 px-1.5 py-0.5 bg-white text-brand-dark text-[9px] font-mono font-black">
                            {inCartCount}
                          </span>
                        )}
                      </button>
                    </div>

                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-16 bg-brand-gray/50 rounded-none border border-white/10 max-w-md mx-auto mt-8">
            <p className="font-sans text-gray-400 text-sm">No woks match your selection. Try adjusting your filters!</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
                setShowVegOnly(false);
                setShowSpicyOnly(false);
              }}
              className="mt-4 px-4 py-2.5 rounded-none bg-brand-dark border border-white/10 text-white font-display text-[10px] font-black uppercase tracking-wider hover:bg-white/5 transition-all cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
