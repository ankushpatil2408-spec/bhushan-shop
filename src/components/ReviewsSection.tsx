import React, { useState } from 'react';
import { Star, MessageCircle, User, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Review } from '../types';
import { REVIEWS, RESTAURANT_INFO } from '../data';

export default function ReviewsSection() {
  const [reviewsList, setReviewsList] = useState<Review[]>(REVIEWS);
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);
  const [validationError, setValidationError] = useState('');

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewComment.trim()) {
      setValidationError("Please fill out both your Name and your Review Comment.");
      return;
    }
    
    setValidationError('');
    
    const userReview: Review = {
      id: "rev-user-" + Date.now(),
      name: newReviewName,
      rating: newReviewRating,
      comment: newReviewComment,
      date: "Today",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150"
    };

    setReviewsList([userReview, ...reviewsList]);
    setIsSubmitSuccess(true);
    setNewReviewName('');
    setNewReviewRating(5);
    setNewReviewComment('');

    setTimeout(() => {
      setIsSubmitSuccess(false);
    }, 4000);
  };

  return (
    <section id="reviews" className="py-24 bg-brand-dark relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="font-mono text-xs font-black uppercase tracking-[0.2em] text-brand-orange mb-3">LOCAL PRAISES</p>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight mb-6 uppercase leading-none">
            GUEST <span className="stroke-text text-transparent">REVIEWS & RATINGS</span>
          </h2>
          <div className="w-20 h-1 bg-brand-red mx-auto mb-6" />
          <p className="font-mono text-xs text-gray-400 uppercase tracking-wider leading-relaxed">
            DON'T JUST TAKE OUR WORD FOR IT. HERE IS WHAT CHINESE LOVERS IN KALYAN WEST HAVE TO SAY ABOUT OUR SIZZLING PLATES!
          </p>
        </div>

        {/* Aggregate Ratings Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          
          {/* Left Summary Block */}
          <div className="lg:col-span-4 bg-brand-gray border border-white/10 p-8 rounded-none text-center shadow-none">
            <h3 className="font-display font-black text-lg uppercase tracking-wider text-white mb-2">OVERALL RATING</h3>
            
            {/* Massive Stars */}
            <div className="flex flex-col items-center justify-center py-6">
              <span className="font-mono text-6xl sm:text-7xl font-black text-white leading-none">{RESTAURANT_INFO.rating}</span>
              <div className="flex items-center gap-1.5 mt-5">
                {[1, 2, 3, 4].map((star) => (
                  <Star key={star} className="w-5 h-5 text-amber-500 fill-amber-500" />
                ))}
                {/* 5th partial star representation */}
                <div className="relative">
                  <Star className="w-5 h-5 text-neutral-800" />
                  <div className="absolute top-0 left-0 overflow-hidden w-[10%]">
                    <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                  </div>
                </div>
              </div>
              <span className="font-mono text-[10px] text-gray-500 font-bold mt-4 tracking-widest uppercase">
                BASED ON {RESTAURANT_INFO.reviewsCount} LOCAL REVIEWS
              </span>
            </div>

            {/* Rating breakdown details */}
            <div className="space-y-2.5 mt-2 text-left">
              {[
                { stars: 5, pct: 75, count: 261 },
                { stars: 4, pct: 18, count: 62 },
                { stars: 3, pct: 5, count: 18 },
                { stars: 2, pct: 1, count: 5 },
                { stars: 1, pct: 1, count: 2 },
              ].map((row) => (
                <div key={row.stars} className="flex items-center gap-3 text-xs font-mono text-gray-400">
                  <span className="w-4 text-right font-bold text-gray-500">{row.stars}★</span>
                  <div className="flex-1 bg-brand-dark h-2 rounded-none overflow-hidden border border-white/5">
                    <div className="bg-brand-orange h-full rounded-none" style={{ width: `${row.pct}%` }} />
                  </div>
                  <span className="w-8 text-right font-bold text-gray-500">{row.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Reviews Grid */}
          <div className="lg:col-span-8 space-y-6 max-h-[500px] overflow-y-auto pr-2 scrollbar-none">
            <AnimatePresence mode="popLayout">
              {reviewsList.map((review) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  key={review.id}
                  className="bg-brand-gray/40 border border-white/10 p-6 rounded-none hover:border-brand-orange/30 transition-all text-left"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-none overflow-hidden border border-brand-orange/30 flex-shrink-0 bg-brand-dark">
                        <img src={review.avatar} alt={review.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="font-display font-black text-sm text-white uppercase tracking-wider">{review.name}</h4>
                        <p className="font-mono text-[9px] text-gray-500 font-bold mt-1 tracking-widest uppercase">{review.date}</p>
                      </div>
                    </div>

                    {/* Star Rating display */}
                    <div className="flex items-center gap-0.5 text-amber-500 bg-brand-dark px-2.5 py-1 rounded-none border border-white/10 text-[10px] font-mono">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < review.rating ? 'fill-amber-500 text-amber-500' : 'text-neutral-800'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="font-sans text-xs text-gray-300 mt-4 leading-relaxed uppercase tracking-wider">
                    "{review.comment}"
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>

        {/* Guest Review form section */}
        <div className="bg-brand-gray rounded-none border border-white/10 p-8 max-w-2xl mx-auto text-left shadow-none">
          <div className="flex items-center gap-2 mb-6">
            <MessageCircle className="w-5 h-5 text-brand-orange" />
            <h3 className="font-display font-black text-xl uppercase tracking-wider text-white">SHARE YOUR EXPERIENCE</h3>
          </div>

          <form onSubmit={handleReviewSubmit} className="space-y-5">
            {validationError && (
              <div className="flex items-center gap-2 bg-red-950 border border-brand-red text-brand-red p-3.5 rounded-none text-xs font-mono">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{validationError}</span>
              </div>
            )}

            {isSubmitSuccess && (
              <div className="flex items-center gap-2 bg-emerald-950 border border-emerald-500 text-emerald-400 p-3.5 rounded-none text-xs font-mono">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>YOUR REVIEW HAS BEEN SUCCESSFULLY SUBMITTED AND ADDED BELOW! THANK YOU.</span>
              </div>
            )}            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
              {/* Name */}
              <div className="sm:col-span-7 flex flex-col gap-2">
                <label className="font-mono text-[10px] text-gray-500 font-bold uppercase tracking-widest">Your Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    required
                    placeholder="ENTER YOUR NAME"
                    value={newReviewName}
                    onChange={(e) => setNewReviewName(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-brand-dark text-white rounded-none border border-white/10 focus:border-brand-orange focus:ring-0 font-mono text-xs uppercase tracking-wider outline-none transition-all"
                  />
                </div>
              </div>

              {/* Rating Choice */}
              <div className="sm:col-span-5 flex flex-col gap-2">
                <label className="font-mono text-[10px] text-gray-500 font-bold uppercase tracking-widest">Your Rating</label>
                <select
                  value={newReviewRating}
                  onChange={(e) => setNewReviewRating(Number(e.target.value))}
                  className="w-full px-4 py-3 bg-brand-dark text-white rounded-none border border-white/10 focus:border-brand-orange focus:ring-0 font-mono text-xs uppercase tracking-wider outline-none transition-all cursor-pointer"
                >
                  <option value="5">⭐⭐⭐⭐⭐ EXCELLENT (5/5)</option>
                  <option value="4">⭐⭐⭐⭐ VERY GOOD (4/5)</option>
                  <option value="3">⭐⭐⭐ AVERAGE (3/5)</option>
                  <option value="2">⭐⭐ POOR (2/5)</option>
                  <option value="1">⭐ TERRIBLE (1/5)</option>
                </select>
              </div>
            </div>

            {/* Comment */}
            <div className="flex flex-col gap-2">
              <label className="font-mono text-[10px] text-gray-500 font-bold uppercase tracking-widest">Review Comment</label>
              <textarea
                rows={3}
                required
                placeholder="TELL US ABOUT THE FOOD QUALITY, TASTE, SERVICE, OR YOUR FAVORITE DISH..."
                value={newReviewComment}
                onChange={(e) => setNewReviewComment(e.target.value)}
                className="w-full px-4 py-3 bg-brand-dark text-white rounded-none border border-white/10 focus:border-brand-orange focus:ring-0 font-sans text-xs outline-none resize-none transition-all uppercase tracking-wider placeholder-gray-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-none bg-brand-red hover:bg-brand-orange border border-transparent hover:border-white/10 text-white font-display font-black text-xs uppercase tracking-widest transition-all cursor-pointer"
            >
              POST MY REVIEW
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
