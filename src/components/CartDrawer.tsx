import React, { useState, useMemo } from 'react';
import { X, Trash2, ShoppingBag, Plus, Minus, Receipt, CheckCircle, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MenuItem, OrderItem } from '../types';
import { RESTAURANT_INFO } from '../data';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: OrderItem[];
  onUpdateQuantity: (itemId: string, newQty: number) => void;
  onClearCart: () => void;
}

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onClearCart }: CartDrawerProps) {
  const [deliveryType, setDeliveryType] = useState<'Delivery' | 'Pickup'>('Delivery');
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discount: number } | null>(null);
  const [promoError, setPromoError] = useState('');
  
  // Customer details
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [checkoutNotes, setCheckoutNotes] = useState('');
  
  // Checkout progress
  const [isPlacing, setIsPlacing] = useState(false);
  const [placedOrderInfo, setPlacedOrderInfo] = useState<{ orderId: string; estimatedTime: string } | null>(null);

  // Financial Calculations
  const subtotal = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + (item.menuItem.price * item.quantity), 0);
  }, [cartItems]);

  const discountAmount = useMemo(() => {
    if (!appliedPromo) return 0;
    return Math.floor(subtotal * (appliedPromo.discount / 100));
  }, [subtotal, appliedPromo]);

  const deliveryCharge = deliveryType === 'Delivery' ? 30 : 0;
  const gstTax = Math.floor((subtotal - discountAmount) * 0.05); // 5% GST for food
  const total = subtotal > 0 ? (subtotal - discountAmount + deliveryCharge + gstTax) : 0;

  const handleApplyPromo = () => {
    setPromoError('');
    const code = promoCode.trim().toUpperCase();
    
    if (code === 'BHUSHANMID') {
      setAppliedPromo({ code: 'BHUSHANMID', discount: 25 });
    } else if (code === 'BHUSHANPARTY') {
      setAppliedPromo({ code: 'BHUSHANPARTY', discount: 15 });
    } else if (code === 'WELCOMECHEF') {
      setAppliedPromo({ code: 'WELCOMECHEF', discount: 10 });
    } else {
      setPromoError('Invalid promo code. Try BHUSHANMID (25%) or WELCOMECHEF (10%)!');
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoCode('');
    setPromoError('');
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || (deliveryType === 'Delivery' && !customerAddress)) {
      return;
    }

    setIsPlacing(true);

    try {
      const response = await fetch('/api/order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          items: cartItems.map(item => ({ id: item.menuItem.id, name: item.menuItem.name, quantity: item.quantity, price: item.menuItem.price })),
          customer: { name: customerName, phone: customerPhone, address: customerAddress },
          deliveryType,
          notes: checkoutNotes,
          promoCode: appliedPromo?.code || null,
          total
        })
      });
      const data = await response.json();
      
      if (response.ok && data.success) {
        setPlacedOrderInfo({
          orderId: data.orderId,
          estimatedTime: data.estimatedTime
        });
      } else {
        alert(data.error || 'Failed to place order. Please try again.');
      }
    } catch (error) {
      console.error('Order submission error:', error);
      alert('Network error. Unable to connect to kitchen.');
    } finally {
      setIsPlacing(false);
    }
  };

  const handleResetOrderFlow = () => {
    onClearCart();
    setPlacedOrderInfo(null);
    setCustomerName('');
    setCustomerPhone('');
    setCustomerAddress('');
    setCheckoutNotes('');
    setAppliedPromo(null);
    setPromoCode('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 cursor-pointer"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed top-0 right-0 w-full max-w-md h-full bg-brand-dark border-l border-white/5 shadow-2xl z-50 flex flex-col justify-between overflow-hidden"
          >
            {/* 1. Header Row */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between bg-brand-gray/50">
              <div className="flex items-center gap-2.5 text-white">
                <ShoppingBag className="w-5 h-5 text-brand-red" />
                <h2 className="font-display font-black text-xl">My Selected Plate</h2>
              </div>
              
              <button
                onClick={onClose}
                className="p-2 rounded-lg bg-brand-gray border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 2. Main Content Scroll View */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              
              {/* ORDER PLACED SUCCESSFULLY (RECEIPT VIEW) */}
              {placedOrderInfo ? (
                <div className="space-y-6 text-center py-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto animate-bounce">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  
                  <div>
                    <h3 className="font-display font-black text-2xl text-white">Wok order firing up!</h3>
                    <p className="font-sans text-sm text-gray-400 mt-2 leading-relaxed">
                      Your order has been safely placed with our kitchen crew. Get ready for some high-heat sizzle!
                    </p>
                  </div>

                  {/* Aesthetic Physical Invoice Receipt */}
                  <div className="bg-brand-gray border border-white/10 rounded-2xl p-6 text-left relative overflow-hidden font-mono text-xs text-gray-300 space-y-4 shadow-xl">
                    
                    {/* Decorative serrated top line */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-[linear-gradient(45deg,#121212_25%,transparent_25%),linear-gradient(-45deg,#121212_25%,transparent_25%)] bg-[size:8px_8px] opacity-70" />
                    
                    <div className="text-center pb-4 border-b border-dashed border-white/15">
                      <p className="font-black text-white text-base tracking-widest">BHUSHAN CHAINEES</p>
                      <p className="text-[10px] text-gray-500 mt-1 uppercase">Khadakpada, Kalyan West</p>
                      <p className="text-[10px] text-gray-500 mt-0.5">Phone: {RESTAURANT_INFO.phone}</p>
                    </div>

                    <div className="space-y-1.5 py-2 border-b border-dashed border-white/15">
                      <div className="flex justify-between">
                        <span>ORDER ID:</span>
                        <span className="font-bold text-white">{placedOrderInfo.orderId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>EST. TIME:</span>
                        <span className="font-bold text-brand-orange">{placedOrderInfo.estimatedTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>TYPE:</span>
                        <span className="font-bold text-white">{deliveryType}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>GUEST:</span>
                        <span className="font-bold text-white uppercase">{customerName}</span>
                      </div>
                    </div>

                    {/* Items List */}
                    <div className="py-2 space-y-2 border-b border-dashed border-white/15">
                      <p className="font-bold text-white text-[10px] tracking-wider mb-2">ORDERED ITEMS:</p>
                      {cartItems.map(item => (
                        <div key={item.menuItem.id} className="flex justify-between text-[11px]">
                          <span className="max-w-[200px] truncate">{item.quantity}x {item.menuItem.name}</span>
                          <span>₹{item.menuItem.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>

                    {/* Financial details */}
                    <div className="space-y-1.5 py-2">
                      <div className="flex justify-between text-[11px]">
                        <span>SUBTOTAL:</span>
                        <span>₹{subtotal}</span>
                      </div>
                      {discountAmount > 0 && (
                        <div className="flex justify-between text-[11px] text-brand-orange">
                          <span>PROMO DISCOUNT ({appliedPromo?.discount}%):</span>
                          <span>-₹{discountAmount}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-[11px]">
                        <span>DELIVERY:</span>
                        <span>₹{deliveryCharge}</span>
                      </div>
                      <div className="flex justify-between text-[11px]">
                        <span>TAXES & GST (5%):</span>
                        <span>₹{gstTax}</span>
                      </div>
                      <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-dashed border-white/15">
                        <span>NET PAYABLE:</span>
                        <span className="text-brand-orange">₹{total}</span>
                      </div>
                    </div>

                    <div className="text-center pt-4 text-[9px] text-gray-500 uppercase tracking-widest leading-normal">
                      *** Thank You for Dining with us! *** <br />
                      Visit again for more sizzling Chinese!
                    </div>

                  </div>

                  <button
                    onClick={handleResetOrderFlow}
                    className="w-full py-4 rounded-xl bg-brand-orange text-white font-sans font-bold text-sm hover:bg-brand-orange/90 transition-all cursor-pointer"
                  >
                    Return to Restaurant
                  </button>
                </div>
              ) : cartItems.length === 0 ? (
                
                // EMPTY CART STATE
                <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-brand-gray border border-white/5 flex items-center justify-center text-gray-500">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-white">Your plate is empty!</h3>
                    <p className="font-sans text-sm text-gray-500 max-w-xs mx-auto mt-1 leading-normal">
                      Explore our official menu and add sizzling Chinese items to get started.
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="mt-2 px-5 py-2.5 rounded-xl bg-brand-red hover:bg-brand-orange text-white font-sans text-xs font-bold transition-all cursor-pointer"
                  >
                    Explore Menu Now
                  </button>
                </div>
              ) : (
                
                // CART ITEMS SCROLL VIEW & CHECKOUT FORM
                <div className="space-y-8 text-left">
                  
                  {/* Cart Items List */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <p className="font-sans text-xs text-gray-500 font-bold uppercase tracking-wider">Items in Plate</p>
                      <button
                        onClick={onClearCart}
                        className="font-sans text-xs text-brand-red hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Clear All</span>
                      </button>
                    </div>

                    <div className="space-y-3.5">
                      {cartItems.map((item) => (
                        <div
                          key={item.menuItem.id}
                          className="flex items-center justify-between gap-4 bg-brand-gray/60 p-3.5 rounded-xl border border-white/5"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={item.menuItem.image}
                              alt={item.menuItem.name}
                              className="w-11 h-11 rounded-lg object-cover bg-brand-dark flex-shrink-0"
                            />
                            <div className="min-w-0">
                              <h4 className="font-display font-semibold text-sm text-white truncate">{item.menuItem.name}</h4>
                              <p className="font-sans text-xs text-gray-500 mt-1">₹{item.menuItem.price} each</p>
                            </div>
                          </div>

                          {/* Qty controller */}
                          <div className="flex items-center gap-2.5 flex-shrink-0">
                            <button
                              onClick={() => onUpdateQuantity(item.menuItem.id, item.quantity - 1)}
                              className="w-7 h-7 rounded-lg bg-brand-dark hover:bg-brand-orange/20 hover:text-brand-orange text-gray-400 border border-white/5 flex items-center justify-center transition-all cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="font-mono text-sm font-bold text-white w-4 text-center">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(item.menuItem.id, item.quantity + 1)}
                              className="w-7 h-7 rounded-lg bg-brand-dark hover:bg-brand-orange/20 hover:text-brand-orange text-gray-400 border border-white/5 flex items-center justify-center transition-all cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Delivery Type choices */}
                  <div className="space-y-3">
                    <label className="font-sans text-xs text-gray-400 font-bold uppercase tracking-wider">Order Type</label>
                    <div className="grid grid-cols-2 gap-3 bg-brand-gray/50 p-1.5 rounded-xl border border-white/5">
                      <button
                        type="button"
                        onClick={() => setDeliveryType('Delivery')}
                        className={`py-2.5 rounded-lg text-xs font-sans font-bold transition-all cursor-pointer ${
                          deliveryType === 'Delivery'
                            ? 'bg-gradient-to-r from-brand-red to-brand-orange text-white shadow-md'
                            : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        Delivery (+₹30)
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeliveryType('Pickup')}
                        className={`py-2.5 rounded-lg text-xs font-sans font-bold transition-all cursor-pointer ${
                          deliveryType === 'Pickup'
                            ? 'bg-gradient-to-r from-brand-red to-brand-orange text-white shadow-md'
                            : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        Self Pickup (Free)
                      </button>
                    </div>
                  </div>

                  {/* Promo Coupons */}
                  <div className="space-y-3">
                    <label className="font-sans text-xs text-gray-400 font-bold uppercase tracking-wider">Promo Code</label>
                    
                    {appliedPromo ? (
                      <div className="flex items-center justify-between bg-brand-orange/10 border border-brand-orange/30 p-3 rounded-xl text-xs">
                        <div className="flex items-center gap-2 text-brand-orange font-bold font-mono">
                          <Tag className="w-3.5 h-3.5" />
                          <span>{appliedPromo.code} APPLIED! ({appliedPromo.discount}% OFF)</span>
                        </div>
                        <button
                          onClick={handleRemovePromo}
                          className="text-[10px] font-mono text-gray-400 hover:text-brand-red uppercase tracking-widest cursor-pointer font-extrabold"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="flex gap-2 bg-brand-gray border border-white/5 rounded-xl p-1.5">
                          <input
                            type="text"
                            placeholder="e.g. BHUSHANMID, WELCOMECHEF"
                            value={promoCode}
                            onChange={(e) => setPromoCode(e.target.value)}
                            className="flex-1 bg-transparent border-0 outline-none font-mono text-sm text-white px-2.5 py-1 uppercase placeholder-gray-600"
                          />
                          <button
                            type="button"
                            onClick={handleApplyPromo}
                            className="px-4 py-2 bg-brand-orange text-white rounded-lg text-xs font-sans font-bold hover:bg-brand-orange/90 transition-all cursor-pointer"
                          >
                            Apply
                          </button>
                        </div>
                        {promoError && (
                          <p className="font-mono text-[10px] text-brand-red leading-normal">{promoError}</p>
                        )}
                        <p className="font-mono text-[9px] text-gray-600 tracking-wider">
                          Hint: Try coupon <span className="text-brand-orange font-bold">BHUSHANMID</span> for 25% off!
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Check out Form details */}
                  <div className="border-t border-white/5 pt-6 space-y-4">
                    <p className="font-sans text-xs text-gray-500 font-bold uppercase tracking-wider">Guest Checkout Details</p>
                    
                    <form onSubmit={handleCheckoutSubmit} className="space-y-4.5">
                      {/* Name */}
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-xs text-gray-400 font-semibold uppercase tracking-wider">Your Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="Chef Bhushan wants to know your name"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="w-full px-4 py-3 bg-brand-gray text-white placeholder-gray-600 rounded-xl border border-white/5 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 font-sans text-sm outline-none transition-all"
                        />
                      </div>

                      {/* Phone */}
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-xs text-gray-400 font-semibold uppercase tracking-wider">Phone Number *</label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. +91 98205 XXXXX"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          className="w-full px-4 py-3 bg-brand-gray text-white placeholder-gray-600 rounded-xl border border-white/5 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 font-sans text-sm outline-none transition-all"
                        />
                      </div>

                      {/* Delivery Address (if selected) */}
                      {deliveryType === 'Delivery' && (
                        <div className="flex flex-col gap-2">
                          <label className="font-sans text-xs text-gray-400 font-semibold uppercase tracking-wider">Delivery Address in Kalyan *</label>
                          <input
                            type="text"
                            required
                            placeholder="Flat, building, area in Kalyan West..."
                            value={customerAddress}
                            onChange={(e) => setCustomerAddress(e.target.value)}
                            className="w-full px-4 py-3 bg-brand-gray text-white placeholder-gray-600 rounded-xl border border-white/5 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 font-sans text-sm outline-none transition-all"
                          />
                        </div>
                      )}

                      {/* Chef Cooking notes */}
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-xs text-gray-400 font-semibold uppercase tracking-wider">Cooking Notes for the Chef</label>
                        <input
                          type="text"
                          placeholder="e.g. make it extra spicy, no onion, etc."
                          value={checkoutNotes}
                          onChange={(e) => setCheckoutNotes(e.target.value)}
                          className="w-full px-4 py-3 bg-brand-gray text-white placeholder-gray-600 rounded-xl border border-white/5 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 font-sans text-sm outline-none transition-all"
                        />
                      </div>

                      {/* Calculation Summaries */}
                      <div className="bg-brand-gray/40 border border-white/5 p-4 rounded-xl space-y-2.5 text-sm">
                        <div className="flex justify-between text-gray-400">
                          <span>Plate Subtotal:</span>
                          <span className="font-mono text-white">₹{subtotal}</span>
                        </div>
                        {discountAmount > 0 && (
                          <div className="flex justify-between text-brand-orange">
                            <span>Promo Discount:</span>
                            <span className="font-mono">-₹{discountAmount}</span>
                          </div>
                        )}
                        <div className="flex justify-between text-gray-400">
                          <span>{deliveryType} Charge:</span>
                          <span className="font-mono text-white">₹{deliveryCharge}</span>
                        </div>
                        <div className="flex justify-between text-gray-400">
                          <span>GST / Food Tax (5%):</span>
                          <span className="font-mono text-white">₹{gstTax}</span>
                        </div>
                        <div className="flex justify-between font-bold text-base text-white pt-2.5 border-t border-white/5">
                          <span>Net Payable Total:</span>
                          <span className="font-mono text-brand-orange">₹{total}</span>
                        </div>
                      </div>

                      {/* Place Order button */}
                      <button
                        type="submit"
                        disabled={isPlacing}
                        id="btn-place-order"
                        className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-red to-brand-orange hover:from-brand-red hover:to-brand-red text-white font-sans font-black text-sm uppercase tracking-wider transition-all hover:scale-[1.01] shadow-lg shadow-brand-red/25 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Receipt className="w-4 h-4" />
                        {isPlacing ? <span>Transmitting to Kitchen...</span> : <span>Confirm & Fire Wok (₹{total})</span>}
                      </button>

                    </form>
                  </div>

                </div>
              )}

            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
