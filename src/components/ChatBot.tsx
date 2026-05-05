import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Cpu, Zap, Activity } from 'lucide-react';
import { chatStream } from '../services/aiService';
import { ScrollArea } from './ui/scroll-area';

interface Message {
  role: 'user' | 'model';
  text: string;
}

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Neural Assistant online. How can I facilitate your procurement today?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const stream = await chatStream(userMessage, history);
      
      let fullResponse = '';
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      for await (const chunk of stream) {
        if (chunk.text) {
          fullResponse += chunk.text;
          setMessages(prev => {
            const next = [...prev];
            next[next.length - 1] = { role: 'model', text: fullResponse };
            return next;
          });
        }
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: 'Error in neural link. Please refresh connection.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Trigger */}
      <motion.button
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 w-14 h-14 bg-brand-accent rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.3)] z-[999] group text-black"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="message"
              initial={{ opacity: 0, rotate: 90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: -90 }}
            >
              <MessageSquare className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
        {!isOpen && <div className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full animate-ping opacity-75" />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 right-8 w-[380px] sm:w-[420px] h-[600px] bg-[#0A0A0A] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-[999] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-white/5 p-6 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 border border-brand-accent/30 rounded-full flex items-center justify-center relative">
                  <Cpu className="w-5 h-5 text-brand-accent animate-pulse" />
                  <div className="absolute inset-0 bg-brand-accent/5 blur-md rounded-full" />
                </div>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-[0.3em] text-white">Neural Assistant</h3>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-brand-accent rounded-full animate-pulse" />
                    <span className="text-[8px] font-black uppercase tracking-widest text-white/30">System v4.0.1 // Active</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white/20 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-6" ref={scrollRef}>
              <div className="space-y-6">
                {messages.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: m.role === 'user' ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[85%] p-4 text-[11px] leading-relaxed uppercase tracking-wider font-medium ${
                      m.role === 'user' 
                        ? 'bg-brand-accent text-black font-black' 
                        : 'bg-white/5 text-white/70 border border-white/5'
                    }`}>
                      {m.text}
                    </div>
                  </motion.div>
                ))}
                {isLoading && messages[messages.length - 1].role === 'user' && (
                  <div className="flex justify-start">
                    <div className="bg-white/5 p-4 border border-white/5">
                      <div className="flex gap-1">
                        <div className="w-1 h-1 bg-brand-accent animate-bounce" />
                        <div className="w-1 h-1 bg-brand-accent animate-bounce [animation-delay:0.2s]" />
                        <div className="w-1 h-1 bg-brand-accent animate-bounce [animation-delay:0.4s]" />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            {/* Input */}
            <form onSubmit={handleSend} className="p-6 bg-white/5 border-t border-white/5">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="EXECUTE QUERY..."
                  className="w-full bg-transparent border border-white/10 h-14 px-5 pr-14 text-[10px] font-black uppercase tracking-widest placeholder:text-white/10 focus:border-brand-accent transition-colors outline-none"
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-accent disabled:opacity-30 disabled:grayscale transition-all"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </form>

            <div className="px-6 pb-4 flex items-center justify-between opacity-20">
              <div className="flex items-center gap-2">
                <Zap className="w-3 h-3" />
                <span className="text-[7px] font-black tracking-widest uppercase">ENCRYPTED_STREAM</span>
              </div>
              <div className="flex items-center gap-2">
                <Activity className="w-3 h-3" />
                <span className="text-[7px] font-black tracking-widest uppercase">LATENCY: 0.04MS</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
