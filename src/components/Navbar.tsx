import { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, MessageSquare, Utensils, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RESTAURANT_INFO } from '../data';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onAssistantClick: () => void;
  activeSection: string;
}

export default function Navbar({ cartCount, onCartClick, onAssistantClick, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Our Menu', href: '#menu' },
    { name: 'Offers', href: '#offers' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-brand-dark border-b border-white/10 py-3 shadow-none'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-none bg-brand-red flex items-center justify-center group-hover:scale-105 transition-transform">
                <Utensils className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-xl leading-tight tracking-tight text-white group-hover:text-brand-orange transition-colors uppercase">
                  BHUSHAN
                </span>
                <span className="font-mono text-[9px] text-brand-orange font-bold uppercase tracking-[0.25em] leading-none">
                  CHAINEES
                </span>
              </div>
            </a>
 
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`font-display text-xs font-black uppercase tracking-wider transition-colors hover:text-brand-orange relative py-1 ${
                    activeSection === link.href.slice(1)
                      ? 'text-brand-orange'
                      : 'text-gray-300'
                  }`}
                >
                  {link.name}
                  {activeSection === link.href.slice(1) && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute bottom-0 left-0 w-full h-[3px] bg-brand-orange"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              ))}
            </div>
 
            {/* Icons & Actions */}
            <div className="flex items-center gap-3">
              {/* Phone Quick Call */}
              <a
                href={`tel:${RESTAURANT_INFO.phone}`}
                className="hidden lg:flex items-center gap-2 px-3 py-2 rounded-none border border-brand-orange/30 bg-brand-orange/5 text-[10px] text-brand-orange font-mono font-bold uppercase tracking-wider hover:bg-brand-orange hover:text-white transition-all"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>+91 98205</span>
              </a>
 
              {/* AI Assistant Badge */}
              <button
                onClick={onAssistantClick}
                id="btn-ai-assistant-nav"
                className="p-2.5 rounded-none border border-brand-orange/30 bg-brand-orange/5 hover:bg-brand-orange/10 text-brand-orange transition-all relative flex items-center gap-2 group cursor-pointer"
                title="Chat with Chef AI"
              >
                <MessageSquare className="w-4 h-4 text-brand-orange" />
                <span className="hidden sm:inline font-display text-[11px] font-black uppercase tracking-wider">CHEF AI</span>
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-none bg-brand-red animate-pulse" />
              </button>
 
              {/* Shopping Cart Button */}
              <button
                onClick={onCartClick}
                id="btn-cart-nav"
                className="p-2.5 rounded-none border border-brand-red/30 bg-brand-red/5 hover:bg-brand-red/10 text-white transition-all relative flex items-center gap-2 group cursor-pointer"
                title="View Order"
              >
                <ShoppingBag className="w-4 h-4 text-brand-red" />
                <span className="hidden sm:inline font-display text-[11px] font-black uppercase tracking-wider">MY PLATE</span>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1.5 -right-1.5 w-4.5 h-4.5 bg-brand-red text-[9px] text-white font-mono font-bold flex items-center justify-center border border-white/20"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </button>
 
              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                id="btn-mobile-menu"
                className="md:hidden p-2.5 rounded-none bg-brand-gray border border-white/10 text-gray-300 hover:text-white transition-all cursor-pointer"
              >
                {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
 
        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-brand-dark border-b border-white/10"
            >
              <div className="px-4 pt-2 pb-6 space-y-1">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={handleLinkClick}
                    className={`block px-4 py-3 rounded-none font-display text-xs font-black uppercase tracking-wider transition-colors ${
                      activeSection === link.href.slice(1)
                        ? 'bg-brand-gray text-brand-orange border-l-4 border-brand-orange'
                        : 'text-gray-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
                
                <div className="pt-4 flex flex-col gap-2">
                  <a
                    href={`tel:${RESTAURANT_INFO.phone}`}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-none bg-brand-gray border border-brand-orange/30 text-brand-orange font-mono text-xs font-bold hover:bg-brand-orange/10 uppercase tracking-widest"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Call: {RESTAURANT_INFO.phone}</span>
                  </a>
                  
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      onAssistantClick();
                    }}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-none bg-brand-orange text-white font-display text-xs font-black uppercase tracking-widest hover:bg-brand-orange/95 cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Chat with Chef AI</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
