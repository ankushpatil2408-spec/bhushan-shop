import { useState } from 'react';
import { Tag, Copy, Check, Gift, Sparkles, Percent } from 'lucide-react';
import { motion } from 'motion/react';
import { SPECIAL_OFFERS } from '../data';

export default function SpecialOffers() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  return (
    <section id="offers" className="py-24 bg-brand-gray relative overflow-hidden border-t border-b border-white/10">
      {/* Decorative blurred backgrounds removed for cleaner minimalist layout if required, but let's keep clean high contrast */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="font-mono text-xs font-black uppercase tracking-[0.2em] text-brand-orange mb-3">LIMITED DEALS</p>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight mb-6 uppercase leading-none">
            SPECIAL <span className="stroke-text text-transparent">COMBOS & OFFERS</span>
          </h2>
          <div className="w-20 h-1 bg-brand-red mx-auto mb-6" />
          <p className="font-mono text-xs text-gray-400 uppercase tracking-wider leading-relaxed">
            SIZZLE UP YOUR SAVINGS WITH OUR EXCLUSIVE COUPONS AND COMBOS. USE THESE CODES ON CHECKOUT OR MENTION THEM WHEN CALLING TO ORDER!
          </p>
        </div>

        {/* Offers Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SPECIAL_OFFERS.map((offer, index) => (
            <motion.div
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              key={offer.id}
              className="bg-brand-dark rounded-none p-6 border border-white/10 flex flex-col justify-between hover:border-brand-orange/40 transition-all duration-300 relative group"
            >
              <div>
                {/* Badge Row */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-none bg-brand-orange/10 border border-brand-orange/30 flex items-center justify-center text-brand-orange">
                    {offer.id === 'o1' ? <Percent className="w-5 h-5" /> : offer.id === 'o2' ? <Sparkles className="w-5 h-5" /> : <Gift className="w-5 h-5" />}
                  </div>
                  <span className="font-mono text-[9px] font-black tracking-widest uppercase bg-brand-red/10 border border-brand-red/30 text-brand-red px-3 py-1 rounded-none">
                    {offer.badge}
                  </span>
                </div>

                {/* Offer Title */}
                <h3 className="font-display font-black text-xl text-white group-hover:text-brand-orange transition-colors uppercase tracking-tight">
                  {offer.title}
                </h3>

                {/* Description */}
                <p className="font-sans text-xs text-gray-400 leading-relaxed mt-3">
                  {offer.description}
                </p>
              </div>

              {/* Bottom Row */}
              <div className="mt-8 pt-5 border-t border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] text-gray-500 font-bold uppercase tracking-widest">Validity</span>
                  <span className="font-mono text-[10px] text-gray-300 uppercase font-medium">{offer.validity}</span>
                </div>

                {/* Promo Code Copy Bar */}
                <div className="flex items-center justify-between bg-brand-gray border border-white/10 rounded-none p-2.5">
                  <div className="flex items-center gap-2">
                    <Tag className="w-3.5 h-3.5 text-brand-orange" />
                    <span className="font-mono text-xs font-black text-white tracking-widest uppercase">{offer.code}</span>
                  </div>

                  <button
                    onClick={() => handleCopyCode(offer.id, offer.code)}
                    className="p-2 rounded-none bg-brand-dark border border-white/10 hover:bg-brand-orange hover:text-white transition-all cursor-pointer"
                    title="Copy Promo Code"
                  >
                    {copiedId === offer.id ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4 text-gray-400" />
                    )}
                  </button>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
