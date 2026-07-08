import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import MenuSection from './components/MenuSection';
import SpecialOffers from './components/SpecialOffers';
import Gallery from './components/Gallery';
import ReviewsSection from './components/ReviewsSection';
import ContactSection from './components/ContactSection';
import CartDrawer from './components/CartDrawer';
import AIChefAssistant from './components/AIChefAssistant';
import Footer from './components/Footer';
import { MenuItem, OrderItem } from './types';

export default function App() {
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Load cart from localStorage on init
  useEffect(() => {
    const savedCart = localStorage.getItem('bhushan_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse saved cart:', e);
      }
    }
  }, []);

  // Save cart to localStorage on updates
  const saveCart = (newCart: OrderItem[]) => {
    setCart(newCart);
    localStorage.setItem('bhushan_cart', JSON.stringify(newCart));
  };

  // Add item to shopping cart
  const handleAddToCart = (item: MenuItem) => {
    const existingIndex = cart.findIndex((i) => i.menuItem.id === item.id);
    if (existingIndex > -1) {
      const updatedCart = [...cart];
      updatedCart[existingIndex].quantity += 1;
      saveCart(updatedCart);
    } else {
      saveCart([...cart, { menuItem: item, quantity: 1 }]);
    }
  };

  // Update item quantity
  const handleUpdateQty = (itemId: string, newQty: number) => {
    if (newQty <= 0) {
      // Remove item
      const updatedCart = cart.filter((i) => i.menuItem.id !== itemId);
      saveCart(updatedCart);
    } else {
      const updatedCart = cart.map((i) => 
        i.menuItem.id === itemId ? { ...i, quantity: newQty } : i
      );
      saveCart(updatedCart);
    }
  };

  // Clear cart
  const handleClearCart = () => {
    saveCart([]);
  };

  // Helper mapping item IDs to quantities for fast badge lookups
  const cartItemsMap = cart.reduce<{ [id: string]: number }>((acc, item) => {
    acc[item.menuItem.id] = item.quantity;
    return acc;
  }, {});

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Monitor Scroll for Active Section Indicator
  useEffect(() => {
    const sections = ['home', 'about', 'menu', 'offers', 'gallery', 'reviews', 'contact'];
    
    const handleScrollActiveSection = () => {
      const scrollPos = window.scrollY + 200;
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollActiveSection);
    return () => window.removeEventListener('scroll', handleScrollActiveSection);
  }, []);

  return (
    <div className="bg-brand-dark min-h-screen text-gray-300 font-sans smooth-scroll antialiased selection:bg-brand-orange selection:text-white">
      {/* Navbar header */}
      <Navbar
        cartCount={totalCartCount}
        onCartClick={() => setIsCartOpen(true)}
        onAssistantClick={() => setIsAssistantOpen(true)}
        activeSection={activeSection}
      />

      {/* Main sections */}
      <main>
        {/* Hero Banner */}
        <Hero
          onOrderNowClick={() => {
            const el = document.getElementById('menu');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          onAssistantClick={() => setIsAssistantOpen(true)}
        />

        {/* About Us Narrative */}
        <About />

        {/* Sizzling Menu */}
        <MenuSection
          onAddToCart={handleAddToCart}
          cartItemsMap={cartItemsMap}
        />

        {/* Special Offers Coupons */}
        <SpecialOffers />

        {/* Interactive Food Gallery with Lightbox */}
        <Gallery />

        {/* Guest Reviews aggregated star score */}
        <ReviewsSection />

        {/* Contact Form Details and Google Map */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Sliding shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQty}
        onClearCart={handleClearCart}
      />

      {/* Sizzling AI Dining Assistant Chatbot */}
      <AIChefAssistant
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
        onAddSpecialItemToCart={(itemName) => {
          // Fallback support if chatbot suggests adding directly
          console.log('Chef suggested adding item to cart:', itemName);
        }}
      />
    </div>
  );
}
