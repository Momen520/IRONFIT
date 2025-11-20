import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send, Minimize2, Loader2 } from 'lucide-react';
import { ChatMessage } from '../types';
import { sendMessageToGemini } from '../services/geminiService';
import { useLanguage } from '../contexts/LanguageContext';

export const Advisor: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t, language, dir } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Update welcome message when language changes if chat is empty
  useEffect(() => {
    if (messages.length === 0) {
        setMessages([
            { role: 'model', text: t('advisor.welcome'), timestamp: Date.now() }
        ]);
    }
  }, [t, language, messages.length]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const responseText = await sendMessageToGemini(
      messages.map(m => ({ role: m.role, text: m.text })),
      userMsg.text,
      language
    );

    const modelMsg: ChatMessage = { role: 'model', text: responseText, timestamp: Date.now() };
    setMessages(prev => [...prev, modelMsg]);
    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-6 end-6 z-40 flex flex-col items-end pointer-events-none">
      {/* Chat Window */}
      <div className={`pointer-events-auto bg-zinc-900 border border-yellow-600/30 rounded-2xl shadow-2xl w-full max-w-[350px] sm:w-[380px] overflow-hidden transition-all duration-300 origin-bottom-right ${isOpen ? 'opacity-100 scale-100 mb-4' : 'opacity-0 scale-90 mb-0 h-0'}`}>
        
        {/* Header */}
        <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 p-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-black p-1.5 rounded-full">
              <MessageSquare className="w-4 h-4 text-yellow-500" />
            </div>
            <div>
              <h3 className="font-bold text-black text-lg leading-none font-['Teko']">{t('advisor.title')}</h3>
              <p className="text-black/70 text-xs font-semibold">{t('advisor.subtitle')}</p>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-black/60 hover:text-black">
            <Minimize2 className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="h-[350px] overflow-y-auto p-4 bg-zinc-950 space-y-4 text-start">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-lg p-3 text-sm ${
                msg.role === 'user' 
                  ? 'bg-yellow-500 text-black font-medium rounded-be-none' 
                  : 'bg-zinc-800 text-zinc-100 rounded-bs-none border border-zinc-700'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-zinc-800 rounded-lg p-3 rounded-bs-none border border-zinc-700 flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-yellow-500" />
                <span className="text-xs text-zinc-400">{t('advisor.thinking')}</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-3 bg-zinc-900 border-t border-zinc-800 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder={t('advisor.placeholder')}
            className="flex-1 bg-black text-white text-sm rounded-lg px-4 py-2 border border-zinc-700 focus:border-yellow-500 focus:outline-none placeholder-zinc-600"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="bg-yellow-500 hover:bg-yellow-400 text-black p-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed rtl:rotate-180"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`pointer-events-auto bg-yellow-500 hover:bg-yellow-400 text-black p-4 rounded-full shadow-lg shadow-yellow-500/20 transition-all duration-300 hover:scale-110 flex items-center justify-center group ${isOpen ? 'rotate-90 opacity-0 pointer-events-none absolute' : 'rotate-0'}`}
      >
        <MessageSquare className="w-8 h-8 fill-black/10" />
        <span className="absolute -top-2 -right-2 rtl:right-auto rtl:-left-2 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full animate-pulse">1</span>
      </button>
    </div>
  );
};
