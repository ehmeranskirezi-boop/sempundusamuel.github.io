
import React, { useState, useRef, useEffect } from 'react';
import { Send, Terminal, User, Loader2, Sparkles, Trash2 } from 'lucide-react';
import { getGeminiResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

export const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Systems online. I'm Samuel's virtual assistant. Ask me anything about his Java projects, system architecture studies, or technical skills." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));

    const response = await getGeminiResponse(userMsg, history);
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  const clearChat = () => {
    setMessages([{ role: 'model', text: "Chat history cleared. How can I help you next?" }]);
  };

  return (
    <div className="max-w-4xl mx-auto glass rounded-3xl overflow-hidden shadow-2xl border border-white/5">
      <div className="bg-slate-900/80 p-6 flex justify-between items-center border-b border-white/5 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <div className="bg-blue-600/20 p-2.5 rounded-xl border border-blue-500/20">
            <Terminal size={22} className="text-blue-400" />
          </div>
          <div>
            <h3 className="font-black text-white text-lg leading-none flex items-center gap-2">
              Virtual Assistant
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></span>
            </h3>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-2 flex items-center gap-1">
              <Sparkles size={10} /> Powered by Gemini AI
            </p>
          </div>
        </div>
        <button 
          onClick={clearChat}
          className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
          title="Clear History"
        >
          <Trash2 size={20} />
        </button>
      </div>

      <div ref={scrollRef} className="h-[450px] overflow-y-auto p-8 space-y-6 bg-slate-950/40">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-4 max-w-[85%] ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${m.role === 'user' ? 'bg-slate-800 text-slate-400' : 'bg-blue-600/20 text-blue-400 border border-blue-500/20'}`}>
                {m.role === 'user' ? <User size={16} /> : <Terminal size={16} />}
              </div>
              <div className={`p-5 rounded-2xl text-sm leading-relaxed shadow-lg ${m.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-slate-900/90 text-slate-200 rounded-tl-none border border-white/5'}`}>
                {m.text}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex gap-4 max-w-[85%]">
               <div className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center bg-blue-600/20 text-blue-400 border border-blue-500/20">
                <Terminal size={16} />
              </div>
              <div className="bg-slate-900/90 p-5 rounded-2xl rounded-tl-none flex items-center gap-3 border border-white/5">
                <Loader2 size={18} className="animate-spin text-blue-500" />
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest italic">Synthesizing response...</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 bg-slate-900/80 border-t border-white/5 backdrop-blur-md">
        <div className="flex gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="How does Samuel handle memory in C++?"
            className="flex-1 bg-slate-950 text-white px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 border border-white/5 transition-all shadow-inner"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 rounded-2xl transition-all shadow-lg active:scale-95"
          >
            <Send size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};
