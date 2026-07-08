import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, AlertCircle, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { RESTAURANT_INFO } from '../data';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formResponse, setFormResponse] = useState<{ success: boolean; message: string } | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormResponse(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      
      if (response.ok && data.success) {
        setFormResponse({ success: true, message: data.message });
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        setFormResponse({ success: false, message: data.error || 'Failed to submit form. Please check your details.' });
      }
    } catch (error) {
      console.error('Contact form submission error:', error);
      setFormResponse({ success: false, message: 'Server connection error. Please try again later.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-brand-gray relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="font-mono text-xs font-black uppercase tracking-[0.2em] text-brand-orange mb-3">REACH OUT</p>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight mb-6 uppercase leading-none">
            CONTACT & <span className="stroke-text text-transparent">TABLE BOOKING</span>
          </h2>
          <div className="w-20 h-1 bg-brand-red mx-auto mb-6" />
          <p className="font-mono text-xs text-gray-400 uppercase tracking-wider leading-relaxed">
            HAVE AN EVENT? WANT TO ORDER CUSTOM DISHES OR ENQUIRE ABOUT CATERING? SEND US A MESSAGE OR RING OUR PHONE LINES DIRECTLY!
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Info list & Google Map */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            
            {/* Quick Info Grid */}
            <div className="bg-brand-gray border border-white/10 p-8 rounded-none space-y-6 text-left shadow-none">
              <h3 className="font-display font-black text-lg uppercase tracking-wider text-white mb-4">RESTAURANT DETAILS</h3>

              {/* Address */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-none bg-brand-red/10 border border-brand-red/20 text-brand-red flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-mono text-[9px] text-gray-500 font-bold uppercase tracking-widest">Address</p>
                  <p className="font-sans text-xs text-gray-300 mt-1 leading-relaxed uppercase tracking-wider">
                    {RESTAURANT_INFO.address}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-none bg-brand-orange/10 border border-brand-orange/20 text-brand-orange flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-mono text-[9px] text-gray-500 font-bold uppercase tracking-widest">Phone Call</p>
                  <a
                    href={`tel:${RESTAURANT_INFO.phone}`}
                    className="font-mono text-xs text-gray-300 hover:text-brand-orange transition-colors mt-1 block font-black uppercase tracking-wider"
                  >
                    {RESTAURANT_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-none bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-mono text-[9px] text-gray-500 font-bold uppercase tracking-widest">Email Support</p>
                  <a
                    href={`mailto:${RESTAURANT_INFO.email}`}
                    className="font-mono text-xs text-gray-300 hover:text-brand-orange transition-colors mt-1 block font-black uppercase tracking-wider"
                  >
                    {RESTAURANT_INFO.email}
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-none bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-mono text-[9px] text-gray-500 font-bold uppercase tracking-widest">Opening Hours</p>
                  <p className="font-mono text-xs text-gray-300 mt-1 font-bold uppercase tracking-wider">
                    {RESTAURANT_INFO.openingHours}
                  </p>
                </div>
              </div>

            </div>

            {/* Embedded Google Map */}
            <div className="bg-brand-dark border border-white/10 rounded-none overflow-hidden h-64 shadow-none relative flex-1 min-h-[250px]">
              <iframe
                title="Bhushan Chinese Location Map"
                src={RESTAURANT_INFO.gmapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(100%) invert(92%) contrast(83%)" }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute bottom-4 left-4 bg-brand-dark border border-brand-orange/30 px-3.5 py-1.5 rounded-none font-mono text-[9px] text-brand-orange font-bold uppercase tracking-widest backdrop-blur-none">
                KHADAKPADA, KALYAN
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7 bg-brand-gray border border-white/10 p-8 text-left shadow-none rounded-none">
            <h3 className="font-display font-black text-xl text-white uppercase tracking-wider mb-2">SEND A MESSAGE</h3>
            <p className="font-mono text-xs text-gray-500 uppercase tracking-wider mb-8 leading-relaxed">
              WE LOOK FORWARD TO HEARING FROM YOU. PROVIDE YOUR DETAILS BELOW, AND CHEF BHUSHAN'S SERVICE TEAM WILL CONNECT WITH YOU WITHIN 2-3 BUSINESS HOURS.
            </p>

            <form onSubmit={handleFormSubmit} className="space-y-6">
              
              {/* Alert Feedback Cards */}
              {formResponse && (
                <div
                  className={`flex items-start gap-3 p-4 text-xs font-mono border rounded-none ${
                    formResponse.success
                      ? 'bg-emerald-950 border-emerald-500 text-emerald-400'
                      : 'bg-red-950 border-brand-red text-brand-red'
                  }`}
                >
                  {formResponse.success ? (
                    <CheckCircle2 className="w-4.5 h-4.5 flex-shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="w-4.5 h-4.5 flex-shrink-0 text-brand-red" />
                  )}
                  <span className="uppercase tracking-wider">{formResponse.message}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label className="font-mono text-[10px] text-gray-500 font-bold uppercase tracking-widest">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="ENTER YOUR NAME"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-brand-dark text-white placeholder-gray-600 rounded-none border border-white/10 focus:border-brand-orange focus:ring-0 font-mono text-xs uppercase tracking-wider outline-none transition-all"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label className="font-mono text-[10px] text-gray-500 font-bold uppercase tracking-widest">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="ENTER YOUR EMAIL"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-brand-dark text-white placeholder-gray-600 rounded-none border border-white/10 focus:border-brand-orange focus:ring-0 font-mono text-xs uppercase tracking-wider outline-none transition-all"
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-2">
                <label className="font-mono text-[10px] text-gray-500 font-bold uppercase tracking-widest">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="ENTER MOBILE NUMBER"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-brand-dark text-white placeholder-gray-600 rounded-none border border-white/10 focus:border-brand-orange focus:ring-0 font-mono text-xs uppercase tracking-wider outline-none transition-all"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label className="font-mono text-[10px] text-gray-500 font-bold uppercase tracking-widest">Your Message *</label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="HOW CAN WE ASSIST YOU? TELL US ABOUT TABLE RESERVATIONS, BULK ORDERS, OR FOOD SPECIFICATIONS..."
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-brand-dark text-white placeholder-gray-600 rounded-none border border-white/10 focus:border-brand-orange focus:ring-0 font-sans text-xs uppercase tracking-wider outline-none resize-none transition-all"
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-none bg-brand-red hover:bg-brand-orange text-white font-display font-black text-xs uppercase tracking-widest transition-all border border-transparent hover:border-white/10 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span>DELIVERING...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>SEND MESSAGE</span>
                  </>
                )}
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
