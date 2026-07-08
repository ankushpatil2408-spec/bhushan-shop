import { Star, Phone, ArrowRight, Flame, Award, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { RESTAURANT_INFO } from '../data';

interface HeroProps {
  onOrderNowClick: () => void;
  onAssistantClick: () => void;
}

export default function Hero({ onOrderNowClick, onAssistantClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-brand-dark pt-20 overflow-hidden"
    >
      {/* Visual background pattern */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(223,32,32,0.12),transparent_45%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(255,85,0,0.08),transparent_40%)]" />
        {/* Subtle repeating grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />
        {/* Cinematic blurry image background */}
        <div 
          className="absolute inset-0 opacity-15 bg-cover bg-center mix-blend-luminosity scale-105"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=1600")' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content Column */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* Rating and Local Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-6 bg-brand-gray border border-white/10 px-5 py-2.5 rounded-none shadow-none text-xs font-mono uppercase tracking-wider"
            >
              <div className="flex items-center gap-1.5 text-brand-orange font-bold">
                <Star className="w-4 h-4 fill-brand-orange text-brand-orange" />
                <span>{RESTAURANT_INFO.rating}</span>
              </div>
              <span className="text-white/25">|</span>
              <span className="text-gray-400 font-medium">
                {RESTAURANT_INFO.reviewsCount}+ REVIEWS
              </span>
              <span className="text-white/25">|</span>
              <div className="flex items-center gap-1.5 text-brand-red font-bold">
                <Flame className="w-3.5 h-3.5 fill-brand-red" />
                <span>KALYAN'S BEST</span>
              </div>
            </motion.div>

            {/* Subtitle Tag */}
            <span className="text-xs sm:text-sm uppercase tracking-[0.3em] text-brand-orange mb-3 font-black italic block text-left">
              EST. 2012 • AUTHENTIC SEARING WOK HEI
            </span>

            {/* Title / Brand Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-black text-5xl sm:text-7xl md:text-8xl lg:text-[105px] leading-[0.82] text-white tracking-tighter mb-8 uppercase text-left w-full"
            >
              <span className="block">BHUSHAN</span>
              <span className="block stroke-text">CHAINEES</span>
            </motion.h1>            {/* Description Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-sans text-sm sm:text-base text-gray-400 max-w-md leading-relaxed mb-10 text-left"
            >
              Experience the legendary wok-hei of Kalyan West. From our signature Triple Schezwan Rice to artisanal fried Momos, we bring the heat, spice, and soul of authentic Chinese street food to your plate.
            </motion.p>
 
            {/* Call to Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <button
                onClick={onOrderNowClick}
                id="btn-hero-order"
                className="flex items-center justify-center gap-2.5 px-8 py-4.5 bg-brand-red hover:bg-brand-red/90 text-white font-display font-black text-xs uppercase tracking-widest transition-colors rounded-none cursor-pointer"
              >
                <span>ORDER NOW</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
 
              <button
                onClick={onAssistantClick}
                id="btn-hero-ai"
                className="flex items-center justify-center gap-2.5 px-8 py-4.5 border border-white/20 hover:border-white/40 text-white font-display font-black text-xs uppercase tracking-widest transition-colors bg-transparent rounded-none cursor-pointer"
              >
                <Flame className="w-3.5 h-3.5 text-brand-orange" />
                <span>ASK CHEF AI</span>
              </button>
 
              <a
                href={`tel:${RESTAURANT_INFO.phone}`}
                id="btn-hero-call"
                className="flex items-center justify-center gap-2.5 px-8 py-4.5 border border-white/10 bg-brand-gray/50 hover:bg-brand-gray text-gray-300 hover:text-white font-mono font-bold text-xs uppercase tracking-widest transition-colors rounded-none"
              >
                <Phone className="w-3.5 h-3.5 text-brand-red" />
                <span>CALL DIRECT</span>
              </a>
            </motion.div>
 
            {/* Quick trust bullet indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="grid grid-cols-3 gap-6 border-t border-white/10 pt-8 mt-12 w-full"
            >
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-brand-orange" />
                <div className="text-left">
                  <p className="text-[10px] text-gray-500 font-mono font-bold uppercase tracking-widest leading-none">OPEN UNTIL</p>
                  <p className="text-xs text-gray-300 font-bold mt-1">11:30 PM (DAILY)</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Award className="w-4 h-4 text-brand-red" />
                <div className="text-left">
                  <p className="text-[10px] text-gray-500 font-mono font-bold uppercase tracking-widest leading-none">FRESH PREP</p>
                  <p className="text-xs text-gray-300 font-bold mt-1">100% SEARING WOKS</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Star className="w-4 h-4 text-brand-orange" />
                <div className="text-left">
                  <p className="text-[10px] text-gray-500 font-mono font-bold uppercase tracking-widest leading-none">HYGIENE</p>
                  <p className="text-xs text-gray-300 font-bold mt-1">CERTIFIED KITCHEN</p>
                </div>
              </div>
            </motion.div>

          </div>          {/* Right Image/Plate Showcase Column */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.2 }}
              className="relative w-72 h-72 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px]"
            >
              {/* Outer decorative square borders for Bold Typography */}
              <div className="absolute inset-0 border border-white/10 scale-105" />
              <div className="absolute inset-0 border border-brand-orange/20 scale-110" />
              <div className="absolute inset-0 border border-dashed border-brand-red/25 scale-115" />
              
              {/* Glowing backdrops */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-red to-brand-orange opacity-15 blur-3xl scale-95" />

              {/* Main Dish Plate Mockup (using beautiful stock image from data list - Chicken Triple Rice) */}
              <div className="absolute inset-0 overflow-hidden border-4 border-brand-gray shadow-none bg-brand-gray">
                <img
                  src="https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80&w=600"
                  alt="Bhushan Signature Triple Schezwan"
                  className="w-full h-full object-cover scale-100 hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Floating micro badges (sharp corners!) */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 bg-brand-gray border border-white/10 p-3 flex items-center gap-2.5"
              >
                <div className="w-8 h-8 bg-brand-red/10 flex items-center justify-center text-brand-red font-bold text-xs">
                  🌶️
                </div>
                <div className="text-left leading-none">
                  <p className="text-[9px] text-gray-500 font-mono font-bold uppercase tracking-widest">WOK STYLE</p>
                  <p className="text-xs text-white font-black mt-1 uppercase">EXTRA SPICY</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-4 -left-4 bg-brand-gray border border-white/10 p-3.5 flex items-center gap-2.5"
              >
                <div className="w-8 h-8 bg-brand-orange/10 flex items-center justify-center text-brand-orange font-bold text-xs">
                  🍗
                </div>
                <div className="text-left leading-none">
                  <p className="text-[9px] text-gray-500 font-mono font-bold uppercase tracking-widest">BESTSELLER</p>
                  <p className="text-xs text-white font-black mt-1 uppercase">LOLLIPOP dry</p>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
