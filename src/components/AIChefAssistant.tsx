import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, MessageCircle, AlertCircle, ArrowDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ChatMessage } from '../types';

interface AIChefAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  onAddSpecialItemToCart: (itemName: string) => void;
}

export default function AIChefAssistant({ isOpen, onClose, onAddSpecialItemToCart }: AIChefAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: "Namaste! Aaiye, swagat hai! 🙏 I am **Chef Bhushan**, the master of woks here at Bhushan Chainees near Khadakpada Circle! \n\nI live for the searing flame, clashing steel woks, and the spicy aroma of fresh garlic and house Schezwan! What are we cooking today? Ask me anything about our menu, special offers, or let me recommend the perfect sizzling dish for your cravings! Haan ji!",
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState('');
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestionPills = [
    "Recommend your spiciest dish! 🔥",
    "Show me vegetarian favorites 🌱",
    "Best starters to pair with beer? 🍗",
    "What is the legendary Triple Schezwan? 🍜",
    "What are your opening hours? ⏰"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(scrollToBottom, 200);
    }
  }, [isOpen, messages, isTyping]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;
    setError('');

    const newMessages: ChatMessage[] = [
      ...messages,
      { role: 'user', content: text, timestamp: new Date().toLocaleTimeString() }
    ];

    setMessages(newMessages);
    setUserInput('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ messages: newMessages })
      });
      
      const data = await response.json();
      
      if (response.ok && data.content) {
        setMessages(prev => [
          ...prev,
          { role: 'assistant', content: data.content, timestamp: data.timestamp || new Date().toLocaleTimeString() }
        ]);
      } else {
        setError(data.error || 'Chef Bhushan is busy tossing noodles in the wok. Try sending your message again!');
      }
    } catch (err) {
      console.error('Chat error:', err);
      setError('Connection to the kitchen was lost. Please check your internet and try again!');
    } finally {
      setIsTyping(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 cursor-pointer"
          />

          {/* Assistant Sidebar Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed top-0 right-0 w-full max-w-md h-full bg-brand-dark border-l border-white/5 shadow-2xl z-50 flex flex-col justify-between overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 bg-brand-gray/50 flex items-center justify-between">
              <div className="flex items-center gap-3 text-left">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-brand-red to-brand-orange flex items-center justify-center text-white shadow-md shadow-brand-red/20 relative">
                  👨‍🍳
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-brand-dark" />
                </div>
                <div>
                  <h3 className="font-display font-black text-lg text-white leading-tight">Chef Bhushan</h3>
                  <p className="font-mono text-[9px] text-brand-orange font-bold uppercase tracking-widest mt-0.5">
                    AI Kitchen Butler • Online
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-lg bg-brand-gray border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Chat Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5 bg-[radial-gradient(circle_at_50%_0%,rgba(223,32,32,0.03),transparent_60%)]">
              
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex flex-col max-w-[85%] ${
                    msg.role === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
                  }`}
                >
                  {/* Bubble */}
                  <div
                    className={`rounded-2xl p-4 text-sm font-sans text-left leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-brand-red text-white rounded-br-none shadow-md shadow-brand-red/10'
                        : 'bg-brand-gray border border-white/5 text-gray-200 rounded-bl-none shadow-md'
                    }`}
                  >
                    {/* Basic Markdown Parser for Bold/Lists/Bullets */}
                    <div className="space-y-2 whitespace-pre-wrap">
                      {msg.content.split('\n').map((line, lIdx) => {
                        let parsedLine: React.ReactNode = line;
                        
                        // Bold parsing: **text**
                        if (line.includes('**')) {
                          const parts = line.split('**');
                          parsedLine = parts.map((part, pIdx) => 
                            pIdx % 2 === 1 ? <strong key={pIdx} className="text-brand-orange font-bold">{part}</strong> : part
                          );
                        }

                        // Bullet parser
                        if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
                          return (
                            <ul key={lIdx} className="list-disc pl-5 my-1">
                              <li>{parsedLine}</li>
                            </ul>
                          );
                        }

                        return <p key={lIdx}>{parsedLine}</p>;
                      })}
                    </div>
                  </div>

                  {/* Timestamp */}
                  <span className="font-mono text-[9px] text-gray-600 mt-1 uppercase">
                    {msg.timestamp}
                  </span>
                </div>
              ))}

              {/* Chat typing animation */}
              {isTyping && (
                <div className="flex flex-col items-start max-w-[80%] mr-auto">
                  <div className="rounded-2xl p-4 bg-brand-gray border border-white/5 text-gray-400 rounded-bl-none shadow-md flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-bounce" style={{ animationDelay: '300ms' }} />
                    <span className="font-sans text-xs text-gray-500 ml-1.5 italic font-medium">Chef is tossing ingredients...</span>
                  </div>
                </div>
              )}

              {/* Chat error state */}
              {error && (
                <div className="flex items-start gap-2 bg-red-950/80 border border-red-500/30 text-brand-red p-3 rounded-xl text-xs font-sans text-left">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input & suggestions area */}
            <div className="p-6 border-t border-white/5 bg-brand-gray/50 space-y-4">
              
              {/* suggestion pills */}
              <div className="flex items-center overflow-x-auto py-0.5 scrollbar-none gap-2 no-scrollbar">
                {suggestionPills.map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="px-3.5 py-1.5 rounded-xl border border-white/5 bg-brand-dark/50 hover:bg-brand-orange/10 hover:border-brand-orange/20 text-gray-400 hover:text-brand-orange font-sans text-xs font-medium whitespace-nowrap transition-all cursor-pointer"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>

              {/* Input field */}
              <div className="flex gap-2.5">
                <input
                  type="text"
                  placeholder="Ask about spicy rice, veg dishes, lollipops..."
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(userInput)}
                  className="flex-1 px-4 py-3.5 bg-brand-dark text-white placeholder-gray-500 rounded-xl border border-white/5 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 font-sans text-sm outline-none transition-all"
                />
                
                <button
                  onClick={() => handleSendMessage(userInput)}
                  className="p-3.5 rounded-xl bg-gradient-to-tr from-brand-red to-brand-orange hover:from-brand-red hover:to-brand-red text-white shadow-lg shadow-brand-red/10 cursor-pointer flex items-center justify-center transition-all hover:scale-[1.02]"
                >
                  <Send className="w-4.5 h-4.5" />
                </button>
              </div>

              <div className="flex items-center justify-center gap-1 font-mono text-[9px] text-gray-500">
                <Sparkles className="w-3 h-3 text-brand-orange" />
                <span>POWERED BY GEMINI AI • INTENT-SENSITIVE CONTEXT</span>
              </div>
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
