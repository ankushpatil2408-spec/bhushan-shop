import { useState, useMemo } from 'react';
import { Camera, X, ZoomIn } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | string>('All');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const categories = ['All', 'Starters', 'Wok Magic', 'Momos', 'Beverages'];

  const filteredGallery = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter(item => item.category === selectedCategory);
  }, [selectedCategory]);

  const openLightbox = (index: number) => {
    // Find the original index from full list or match item ID
    const selectedItem = filteredGallery[index];
    const originalIndex = GALLERY_ITEMS.findIndex(item => item.id === selectedItem.id);
    setActiveLightboxIndex(originalIndex);
  };

  const closeLightbox = () => {
    setActiveLightboxIndex(null);
  };

  const nextPhoto = () => {
    if (activeLightboxIndex === null) return;
    setActiveLightboxIndex((activeLightboxIndex + 1) % GALLERY_ITEMS.length);
  };

  const prevPhoto = () => {
    if (activeLightboxIndex === null) return;
    setActiveLightboxIndex((activeLightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  };

  return (
    <section id="gallery" className="py-24 bg-brand-gray relative border-t border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="font-mono text-xs font-black uppercase tracking-[0.2em] text-brand-orange mb-3">VISUAL FEAST</p>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight mb-6 uppercase leading-none">
            OUR KITCHEN <span className="stroke-text text-transparent">IN FRAMES</span>
          </h2>
          <div className="w-20 h-1 bg-brand-red mx-auto mb-6" />
          <p className="font-mono text-xs text-gray-400 uppercase tracking-wider leading-relaxed">
            FEAST YOUR EYES ON THE SIZZLING ART OF CHINESE GASTRONOMY. WITNESS RAW, HIGH-HEAT WOK MAGIC, BEAUTIFUL INGREDIENTS, AND DELICATE, GOLDEN PLATING.
          </p>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-3 rounded-none font-display text-[11px] font-black uppercase tracking-wider transition-all border cursor-pointer ${
                selectedCategory === category
                  ? 'bg-brand-red border-brand-red text-white'
                  : 'bg-brand-dark border-white/10 text-gray-400 hover:text-white hover:bg-brand-dark/80'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                key={item.id}
                onClick={() => openLightbox(index)}
                className="group relative h-72 rounded-none overflow-hidden border border-white/10 cursor-pointer bg-brand-dark"
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-500"
                />

                {/* Shading Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30 opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

                {/* Search glass / icon zoom on hover */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-none bg-brand-orange flex items-center justify-center text-white scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 border border-white/10">
                  <ZoomIn className="w-5 h-5" />
                </div>

                {/* Details Section */}
                <div className="absolute bottom-0 left-0 w-full p-5 text-left leading-none flex flex-col justify-end">
                  <span className="font-mono text-[9px] font-extrabold text-brand-orange uppercase tracking-widest">{item.category}</span>
                  <h4 className="font-display font-black text-base text-white mt-2 uppercase tracking-tight">{item.title}</h4>
                  <p className="font-sans text-[10px] text-gray-400 mt-2 leading-normal line-clamp-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 uppercase tracking-wider">
                    {item.description}
                  </p>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {activeLightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-brand-dark/98 backdrop-blur-md z-50 flex items-center justify-center p-4"
            >
              <button
                onClick={closeLightbox}
                className="absolute top-6 right-6 p-3 rounded-none bg-brand-gray border border-white/10 text-gray-300 hover:text-white hover:border-brand-orange transition-all cursor-pointer font-display font-black text-xs uppercase tracking-wider"
                title="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="max-w-4xl w-full flex flex-col items-center">
                
                {/* Main Lightbox Frame */}
                <motion.div
                  initial={{ scale: 0.95 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0.95 }}
                  className="bg-brand-gray rounded-none overflow-hidden border border-white/10 shadow-none relative w-full max-h-[80vh] flex flex-col lg:flex-row"
                >
                  
                  {/* Photo area */}
                  <div className="flex-1 max-h-[55vh] lg:max-h-[80vh] relative bg-black flex items-center justify-center">
                    <img
                      src={GALLERY_ITEMS[activeLightboxIndex].image}
                      alt={GALLERY_ITEMS[activeLightboxIndex].title}
                      className="max-w-full max-h-[55vh] lg:max-h-[80vh] object-contain"
                    />

                    {/* Navigation Buttons inside photo container */}
                    <button
                      onClick={(e) => { e.stopPropagation(); prevPhoto(); }}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-none bg-brand-dark/80 text-white flex items-center justify-center hover:bg-brand-orange transition-all font-mono font-black text-lg border border-white/10"
                    >
                      ‹
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); nextPhoto(); }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-none bg-brand-dark/80 text-white flex items-center justify-center hover:bg-brand-orange transition-all font-mono font-black text-lg border border-white/10"
                    >
                      ›
                    </button>
                  </div>

                  {/* Descriptive Details panel */}
                  <div className="w-full lg:w-80 p-8 text-left bg-brand-gray flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10">
                    <div>
                      <div className="flex items-center gap-2 text-brand-orange mb-3">
                        <Camera className="w-4 h-4" />
                        <span className="font-mono text-[10px] font-bold uppercase tracking-widest">
                          {GALLERY_ITEMS[activeLightboxIndex].category}
                        </span>
                      </div>

                      <h3 className="font-display font-black text-xl text-white uppercase tracking-tight">
                        {GALLERY_ITEMS[activeLightboxIndex].title}
                      </h3>

                      <p className="font-sans text-xs text-gray-400 leading-relaxed mt-4 uppercase tracking-wider">
                        {GALLERY_ITEMS[activeLightboxIndex].description}
                      </p>
                    </div>

                    <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-[10px] text-gray-500 font-bold font-mono uppercase tracking-widest">
                      <span>Shot on Location</span>
                      <span>Kalyan West</span>
                    </div>

                  </div>

                </motion.div>
                
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
