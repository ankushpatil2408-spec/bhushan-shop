import { Utensils, Flame, ArrowUp } from 'lucide-react';
import { RESTAURANT_INFO } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-dark border-t border-white/10 pt-16 pb-8 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
        
        {/* Top footer row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Logo & Narrative */}
          <div className="md:col-span-5 space-y-4">
            <a href="#home" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-none bg-brand-red flex items-center justify-center border border-white/10">
                <Utensils className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-xl leading-tight tracking-tight text-white group-hover:text-brand-orange transition-colors uppercase">
                  BHUSHAN
                </span>
                <span className="font-mono text-[9px] text-brand-orange font-black uppercase tracking-widest leading-none">
                  Chainees
                </span>
              </div>
            </a>
            
            <p className="font-mono text-xs text-gray-400 max-w-sm leading-relaxed pt-2 uppercase tracking-wider">
              Serving the absolute finest, fire-tossed street-style Indo-Chinese masterpieces in Kalyan West since 2012. 
              Taste the difference of our hand-cooked spices and sizzling wok hei!
            </p>

            <div className="flex items-center gap-2 text-brand-red text-[10px] font-mono font-black uppercase tracking-widest">
              <Flame className="w-3.5 h-3.5 fill-brand-red" />
              <span>FEEL THE HEAT • TASTE THE PASSION</span>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display font-black text-sm uppercase tracking-wider text-white">Explore</h4>
            <div className="flex flex-col gap-2.5 font-mono text-[10px] uppercase tracking-widest text-gray-400">
              <a href="#about" className="hover:text-brand-orange transition-colors">About Our Legacy</a>
              <a href="#menu" className="hover:text-brand-orange transition-colors">Official Chinese Menu</a>
              <a href="#offers" className="hover:text-brand-orange transition-colors">Hot Deals & Combos</a>
              <a href="#gallery" className="hover:text-brand-orange transition-colors">Wok Frame Gallery</a>
              <a href="#reviews" className="hover:text-brand-orange transition-colors">Customer Reviews</a>
            </div>
          </div>

          {/* Location info */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display font-black text-sm uppercase tracking-wider text-white">Location & Contact</h4>
            <div className="font-mono text-[10px] text-gray-400 space-y-3 uppercase tracking-widest leading-relaxed">
              <p>
                {RESTAURANT_INFO.address}
              </p>
              <div className="pt-2">
                <p className="font-mono text-[9px] text-gray-500 font-bold uppercase tracking-widest leading-none">Call direct</p>
                <a href={`tel:${RESTAURANT_INFO.phone}`} className="font-mono text-xs font-black text-white hover:text-brand-orange transition-colors mt-1.5 block">
                  {RESTAURANT_INFO.phone}
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] text-gray-500 uppercase tracking-wider">
          <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
            <span>© {currentYear} BHUSHAN CHINESE RESTAURANT. ALL RIGHTS RESERVED.</span>
            <span className="hidden sm:inline">•</span>
            <span>KALYAN WEST INDO-CHINESE.</span>
          </div>

          {/* Scroll to Top */}
          <button
            onClick={handleScrollToTop}
            className="flex items-center gap-1.5 hover:text-brand-orange transition-colors font-mono font-black uppercase tracking-widest cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
