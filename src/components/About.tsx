import { ShieldCheck, Zap, Heart, UtensilsCrossed } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const features = [
    {
      icon: <Zap className="w-5 h-5 text-brand-orange" />,
      title: "High-Heat Wok Hei",
      description: "Our cast-iron woks are fired up to 1000°F to infuse that authentic, slightly smoky, charred umami flavor in every grain of rice and strand of noodle."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-brand-red" />,
      title: "Hygiene Certified",
      description: "We source our vegetables and poultry daily from handpicked local markets, washing, cleaning, and cooking everything under strict sanitary control."
    },
    {
      icon: <Heart className="w-5 h-5 text-yellow-500" />,
      title: "Made from Scratch",
      description: "No store-bought pastes. We make our signature fiery Schezwan, thick sweet & sour, and savory garlic dipping sauces completely from scratch in our kitchen."
    },
  ];

  return (
    <section id="about" className="py-24 bg-brand-gray relative overflow-hidden">
      {/* Decorative blurry spot */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-brand-red/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Visual Story / Image Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">            <div className="space-y-4">
              <motion.div
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 30 }}
                viewport={{ once: true }}
                className="rounded-none overflow-hidden h-64 shadow-none border border-white/10 bg-brand-dark"
              >
                <img
                  src="https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=400"
                  alt="Stir-fried Noodles Sizzler"
                  className="w-full h-full object-cover scale-100 hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
              <motion.div
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 30 }}
                viewport={{ once: true, delay: 0.1 }}
                className="rounded-none overflow-hidden h-48 bg-brand-red p-6 flex flex-col justify-end text-white shadow-none"
              >
                <UtensilsCrossed className="w-8 h-8 mb-4 text-white" />
                <h4 className="font-display font-black text-2xl leading-none uppercase tracking-tight">14+ YEARS</h4>
                <p className="font-sans text-xs text-white/80 mt-2 uppercase tracking-wider font-semibold">STIRRING CULINARY MAGIC IN KALYAN.</p>
              </motion.div>
            </div>

            <div className="space-y-4 pt-8">
              <motion.div
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 30 }}
                viewport={{ once: true, delay: 0.2 }}
                className="rounded-none overflow-hidden h-40 bg-brand-dark border border-white/10 p-6 flex flex-col justify-center text-left"
              >
                <p className="font-display font-black text-4xl text-brand-orange leading-none uppercase tracking-tight">100% FRESH</p>
                <p className="font-sans text-xs text-gray-400 mt-2 font-bold uppercase tracking-wider">Premium Chicken & Hand-cut Paneer daily</p>
              </motion.div>
              <motion.div
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 30 }}
                viewport={{ once: true, delay: 0.3 }}
                className="rounded-none overflow-hidden h-72 shadow-none border border-white/10 bg-brand-dark"
              >
                <img
                  src="https://images.unsplash.com/photo-1626509653591-1ca02720d2b6?auto=format&fit=crop&q=80&w=400"
                  alt="Delicious Manchurian Plate"
                  className="w-full h-full object-cover scale-100 hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
            </div>
          </div>

          {/* Right Column: Text Information & Core Values */}
          <div className="lg:col-span-7 text-left">
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 30 }}
              viewport={{ once: true }}
            >
              <p className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-brand-orange mb-3">OUR FLAVOR STORY</p>
              <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tighter leading-[0.9] mb-8 uppercase">
                Where Indian Soul <br /> Meets <span className="stroke-text">Chinese Wok-Magic</span>
              </h2>
              
              <div className="font-sans text-gray-400 text-sm space-y-4 mb-10 leading-relaxed max-w-2xl">
                <p>
                  Started as a humble roadside wok stall in 2012 near Kalyan West, <span className="text-white font-semibold">Bhushan Chainees</span> was born out of a simple dream: to serve the most robust, unapologetically flavor-packed Indo-Chinese delicacies to our local community.
                </p>
                <p>
                  We took the legendary techniques of Chinese stir-frying—extreme high heat, lightning-fast tossing, and aromatic seasoning—and infused them with the rich garlic, punchy ginger, and spicy chili-heat of Indian street food. Today, we stand proud as Kalyan's ultimate culinary landmark near Khadakpada Circle.
                </p>
              </div>

              {/* Grid of core features */}
              <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-8">
                {features.map((item, index) => (
                  <div key={index} className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-none bg-brand-dark border border-white/10 flex-shrink-0 flex items-center justify-center shadow-none">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-display font-black text-xs uppercase tracking-wider text-white mt-1">{item.title}</h4>
                      <p className="font-sans text-sm text-gray-400 mt-1 leading-relaxed max-w-xl">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
