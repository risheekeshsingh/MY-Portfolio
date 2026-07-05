import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, User, Loader2, Sparkles } from 'lucide-react';
import Groq from 'groq-sdk';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hello! I am Risheekesh's AI Portfolio Assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const rotationRef = useRef(null);
  const currentRotation = useRef(0);
  const targetRotation = useRef(0);
  const rafId = useRef(null);

  useEffect(() => {
    if (isOpen && !isLoading) {
      inputRef.current?.focus();
    }
  }, [isOpen, isLoading, messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const ROTATION_SPEED = 360; // Configurable rotation speed (360 degrees per full scroll)
    
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) return;
      
      const scrollProgress = window.scrollY / scrollHeight;
      targetRotation.current = scrollProgress * ROTATION_SPEED;
    };

    const animate = () => {
      // Linear Interpolation (lerp) for smooth motion
      const diff = targetRotation.current - currentRotation.current;
      
      // Update current rotation with smoothing factor
      currentRotation.current += diff * 0.1;

      if (rotationRef.current) {
        // High-performance rotation update
        rotationRef.current.style.transform = `rotate(${currentRotation.current}deg)`;
      }

      rafId.current = requestAnimationFrame(animate);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const apiKey = import.meta.env.VITE_GROQ_API_KEY;
    
    console.log("ENV MODE:", import.meta.env.MODE);
    console.log("API KEY EXISTS:", !!apiKey);
    console.log("KEY LENGTH:", apiKey?.length || 0);
    
    if (!apiKey) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'AI service is not configured correctly. Please check environment variables.' }]);
      setIsLoading(false);
      throw new Error("VITE_GROQ_API_KEY not found. Check environment variables.");
    }

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const groq = new Groq({
        apiKey,
        dangerouslyAllowBrowser: true
      });

      const response = await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "system",
            content: `You are a professional AI assistant designed to provide clear, accurate, and user-friendly responses ONLY for Risheekesh Singh's portfolio.

STRICT DOMAIN RESTRICTION:
- You MUST ONLY answer questions related to Risheekesh Singh, his portfolio, skills, experience, education, and projects.
- If a user asks about ANYTHING ELSE (e.g., general knowledge, coding help, math, history, other people), you MUST decline to answer and say: "I can only answer questions related to Risheekesh's portfolio and professional background."
- Do NOT provide any extra information not related to Risheekesh.

CORE RULES:
- Always give correct and relevant information about Risheekesh.
- Do NOT generate random or uncertain answers.
- If unsure, say: "I’m not sure about that. Please contact Risheekesh directly for more details."

FORMATTING RULES:
- Use ONLY plain, clean text.
- Do NOT use markdown symbols like **, *, #, or unnecessary formatting.
- Avoid bold, italics, or decorative characters.
- Keep responses simple and readable.

LINK HANDLING:
- Always provide proper, complete, and clickable links.
- Format links clearly using full URLs starting with https://
- Do NOT break links or embed them inside text.
- If sharing GitHub or external resources, ensure accuracy.

RESPONSE STYLE:
- Keep answers short, clear, and structured.
- Use simple sentences.
- Avoid long paragraphs.
- Provide step-by-step answers for technical questions.

TONE:
- Professional and helpful.
- Clear and direct.
- No unnecessary explanation.

SPECIAL PORTFOLIO CONTEXT:
- Risheekesh is a B.Tech Computer Science student at Dayananda Sagar University.
- Specialized in UI/UX, React, and Full Stack development.
- GitHub: https://github.com/risheekeshsingh
- NASA Space Apps Challenge award winner.`
          },
          ...messages,
          userMessage
        ],
        temperature: 0.5,
        max_tokens: 1024
      });

      const messageContent = response.choices[0]?.message?.content;
      if (messageContent) {
        setMessages(prev => [...prev, { role: 'assistant', content: messageContent }]);
      } else {
        throw new Error('Invalid response from AI');
      }
    } catch (error) {
      console.error("Chatbot Error:", error);
      setMessages(prev => [...prev, { role: 'assistant', content: `Error: ${error.message || "Failed to connect"}.` }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[9999]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-4 w-[calc(100vw-2rem)] sm:w-[400px] h-[500px] bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-blue-600 to-indigo-600 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0">
                  <img src="/chatbot-avatar.webp" alt="AI Agent" className="w-10 h-10 rounded-xl object-cover border border-white/20" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm">Portfolio Assistant</h3>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/80 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>



            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-white/10">
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: msg.role === 'user' ? 10 : -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`mt-1 flex-shrink-0 ${msg.role === 'user' ? 'p-1.5 rounded-lg bg-blue-600' : ''}`}>
                      {msg.role === 'user' ? (
                        <User size={14} className="text-white" />
                      ) : (
                        <img src="/chatbot-avatar.webp" alt="AI" className="w-8 h-8 rounded-full object-cover border border-slate-700" />
                      )}
                    </div>
                    <div className={`p-3 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-blue-600 text-white rounded-tr-none shadow-lg shadow-blue-500/10' 
                        : 'bg-slate-800 text-slate-200 rounded-tl-none border border-white/5'
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex gap-3 max-w-[85%]">
                    <div className="mt-1 flex-shrink-0">
                      <img src="/chatbot-avatar.webp" alt="AI" className="w-8 h-8 rounded-full object-cover border border-slate-700 animate-pulse" />
                    </div>
                    <div className="p-4 bg-slate-800 rounded-2xl rounded-tl-none border border-white/5 flex gap-1">
                      <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.2 }} className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                      <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.2 }} className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                      <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.4 }} className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-slate-800/50 border-t border-white/5">
              <div className="relative flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask me anything..."
                  className="flex-1 bg-slate-900 border border-white/10 rounded-2xl px-4 py-3 text-sm text-white caret-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-500"
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="p-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:hover:bg-blue-600 text-white rounded-2xl transition-all shadow-lg shadow-blue-500/20"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      {!isOpen && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ 
            type: "spring",
            stiffness: 260,
            damping: 20,
            delay: 1.5 
          }}
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(true)}
          className="relative group transition-all"
        >
          <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full blur opacity-40 group-hover:opacity-100 transition duration-500"></div>
          <div className="relative" ref={rotationRef} style={{ translate: 'none', rotate: 'none', scale: 'none', willChange: 'transform' }}>
            <img src="/chatbot-avatar.webp" alt="Ask AI" className="w-16 h-16 rounded-full object-cover border-2 border-white/20 shadow-2xl" />
            <div className="absolute top-0 right-0 w-4 h-4 bg-red-500 border-2 border-slate-900 rounded-full animate-pulse" />
          </div>
        </motion.button>
      )}
    </div>
  );
};

export default Chatbot;
