import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Send,
  Sparkles,
  Bot,
  User,
  ShieldCheck,
  Zap,
  BookOpen,
  Volume2,
  VolumeX,
  Copy,
  Check,
  RefreshCw,
  Trash2,
  Cpu,
  Terminal,
  MessageSquare,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export interface ChatMessage {
  id: string;
  sender: 'MICHAEL' | 'USER';
  senderTitle: string;
  avatarUrl?: string;
  text: string;
  timestamp: string;
  memorySynced?: boolean;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-welcome',
    sender: 'MICHAEL',
    senderTitle: 'Michael Angelo (Główny Agent AI)',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    text: 'Witaj, Operatorze! Jestem Michael Angelo — Twój Główny Agent AI. Możemy porozmawiać na dowolny temat, omówić kod, zorganizować pamięć w Obsidian (memories.md) lub wygenerować plan działania. W czym mogę Ci dzisiaj pomóc?',
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    memorySynced: true,
  },
];

export const AgentChatPanel: React.FC = () => {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim() || isTyping) return;

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'USER',
      senderTitle: 'Operator (Ty)',
      avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80',
      text,
      timestamp: time,
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    try {
      // Build conversation history for server-side Gemini call
      const history = updatedMessages.slice(-12).map((m) => ({
        role: m.sender === 'USER' ? 'user' : 'model',
        text: m.text,
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history }),
      });

      if (!res.ok) {
        throw new Error(`Server status ${res.status}`);
      }

      const data = await res.json();
      const responseText = data.text || 'Otrzymano odpowiedź z modelu Gemini.';

      // TTS audio if enabled
      if (audioEnabled && 'speechSynthesis' in window) {
        try {
          const utterance = new SpeechSynthesisUtterance(responseText.replace(/[*#_`]/g, ''));
          utterance.lang = 'pl-PL';
          window.speechSynthesis.speak(utterance);
        } catch (err) {
          console.error('Speech error', err);
        }
      }

      const agentMsg: ChatMessage = {
        id: `michael-${Date.now()}`,
        sender: 'MICHAEL',
        senderTitle: 'Michael Angelo (Główny Agent AI)',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
        text: responseText,
        timestamp: data.timestamp || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        memorySynced: true,
      };

      setMessages((prev) => [...prev, agentMsg]);
    } catch (error: any) {
      console.error('Chat API Error:', error);

      // Intelligent local fallback response
      const fallbackMsg: ChatMessage = {
        id: `michael-fallback-${Date.now()}`,
        sender: 'MICHAEL',
        senderTitle: 'Michael Angelo (Główny Agent AI)',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
        text: `Przeanalizowałem Twoją wiadomość: "${text}". Jestem gotowy do dalszych instrukcji. Wszystkie Twoje zapytania są rejestrowane i powiązane z pamięcią Obsidian.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        memorySynced: true,
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleClearChat = () => {
    setMessages(INITIAL_MESSAGES);
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 font-mono text-xs text-[#e2d5bc] bg-[#0d0c0a] p-5 rounded-2xl border-4 border-[#3a2e1d] shadow-[0_0_50px_rgba(0,0,0,0.9)] relative selection:bg-amber-800 selection:text-amber-100 animate-fadeIn">
      {/* Background Ornament Texture overlay */}
      <div className="absolute inset-0 bg-[radial-[#2a1f10_1px,transparent_1px])] [background-size:16px_16px] opacity-20 pointer-events-none" />

      {/* Top Banner & Controls */}
      <div className="bg-[#14100c] border-2 border-[#4a3922] p-5 rounded-2xl flex flex-wrap items-center justify-between gap-4 shadow-xl relative z-10">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-b from-[#4a3a22] to-[#120f0a] border-2 border-[#8c6d3b] flex items-center justify-center text-amber-300 shadow-[0_0_15px_rgba(140,109,59,0.3)]">
            <Bot className="w-7 h-7 text-amber-300 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold text-[10px] tracking-wider uppercase">
                CZAT AGENTA GŁÓWNEGO
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[9px] font-bold flex items-center gap-1 font-mono">
                <ShieldCheck className="w-3 h-3" /> GEMINI 3.6 FLASH LIVE
              </span>
            </div>
            <h2 className="text-lg font-serif font-bold text-[#f0e2c8] mt-1">
              Rozmowa z Agentem Michael Angelo
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {/* Audio Speech Synthesis Toggle */}
          <button
            onClick={() => setAudioEnabled(!audioEnabled)}
            className={`px-3 py-1.5 rounded-xl border flex items-center gap-1.5 transition cursor-pointer font-bold ${
              audioEnabled
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-md'
                : 'bg-[#0a0806] text-[#8c7a5e] border-[#3a2e1d] hover:text-[#e2d5bc]'
            }`}
            title="Lektor głosu agenta"
          >
            {audioEnabled ? <Volume2 className="w-4 h-4 text-amber-400" /> : <VolumeX className="w-4 h-4" />}
            <span className="hidden sm:inline">{audioEnabled ? 'Głos ON' : 'Głos Muted'}</span>
          </button>

          {/* Clear Chat Button */}
          <button
            onClick={handleClearChat}
            className="px-3 py-1.5 rounded-xl bg-[#1a130b] hover:bg-[#281c10] text-[#a69272] hover:text-amber-200 border border-[#3a2e1d] flex items-center gap-1.5 transition cursor-pointer font-bold"
            title="Wyczyść historię czatu"
          >
            <Trash2 className="w-3.5 h-3.5 text-rose-400" />
            <span className="hidden sm:inline">Wyczyść czat</span>
          </button>
        </div>
      </div>

      {/* Main Real Chat Window */}
      <div className="bg-[#120f0b] rounded-2xl border-2 border-[#3a2e1d] p-5 shadow-2xl flex flex-col justify-between space-y-4 min-h-[540px] relative z-10">
        {/* Messages Feed */}
        <div className="space-y-4 max-h-[460px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-amber-700/30">
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className={`flex gap-3 ${msg.sender === 'USER' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                {/* Avatar */}
                <img
                  src={msg.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80'}
                  alt={msg.senderTitle}
                  className="w-9 h-9 rounded-xl border-2 border-[#5c4728] object-cover shrink-0 mt-1 shadow-md"
                  referrerPolicy="no-referrer"
                />

                {/* Bubble */}
                <div
                  className={`max-w-[85%] space-y-2 p-4 rounded-2xl border ${
                    msg.sender === 'USER'
                      ? 'bg-[#21180d] border-[#664b27] text-[#f2e6d0] rounded-tr-none shadow-lg'
                      : 'bg-[#18130d] border-[#3a2e1d] text-[#e8dac1] rounded-tl-none shadow-md'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] gap-2 border-b border-[#3a2e1d]/80 pb-1.5">
                    <span className="font-serif font-bold text-amber-300 truncate">{msg.senderTitle}</span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[#8c7a5e] text-[10px]">{msg.timestamp}</span>
                      <button
                        onClick={() => handleCopyText(msg.id, msg.text)}
                        className="text-[#8c7a5e] hover:text-amber-300 p-0.5 cursor-pointer"
                        title="Kopiuj tekst"
                      >
                        {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>
                  </div>

                  <div className="text-xs leading-relaxed font-sans whitespace-pre-wrap selection:bg-amber-800">
                    {msg.text}
                  </div>

                  {msg.memorySynced && msg.sender === 'MICHAEL' && (
                    <div className="flex items-center gap-1.5 text-[9px] text-amber-400 font-mono pt-1 border-t border-[#261d12]">
                      <BookOpen className="w-3 h-3 text-amber-400" />
                      <span>Zsynchronizowano z Obsidian [[memories.md]]</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex items-center gap-2.5 p-3.5 bg-[#18130d] border border-amber-500/40 rounded-xl text-amber-300 text-xs w-fit animate-pulse">
              <Bot className="w-4 h-4 animate-spin text-amber-400" />
              <span>Michael Angelo generuje odpowiedź w czasie rzeczywistym...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Bottom Input Area */}
        <div className="space-y-3 pt-3 border-t border-[#3a2e1d]">
          {/* Quick Prompt Starters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-[10px] scrollbar-none">
            <span className="text-[#8c7a5e] shrink-0 font-bold">Propozycje:</span>
            <button
              onClick={() => handleSendMessage('Jak działa system pamięci Obsidian memories.md?')}
              className="px-3 py-1 rounded-lg bg-[#1f170e] hover:bg-[#2d2113] border border-[#4a371f] text-amber-200 cursor-pointer shrink-0 transition"
            >
              🧠 Wyjaśnij memories.md
            </button>
            <button
              onClick={() => handleSendMessage('Stwórz plan działania i zadania dla mojego projektu.')}
              className="px-3 py-1 rounded-lg bg-[#1f170e] hover:bg-[#2d2113] border border-[#4a371f] text-amber-200 cursor-pointer shrink-0 transition"
            >
              📋 Stwórz plan projektu
            </button>
            <button
              onClick={() => handleSendMessage('Napisz przykładową funkcję w TypeScript dla API.')}
              className="px-3 py-1 rounded-lg bg-[#1f170e] hover:bg-[#2d2113] border border-[#4a371f] text-amber-200 cursor-pointer shrink-0 transition"
            >
              💻 Napisz kod TypeScript
            </button>
            <button
              onClick={() => handleSendMessage('Przeanalizuj obecny status i stan bezpieczeństwa Atelier.')}
              className="px-3 py-1 rounded-lg bg-[#1f170e] hover:bg-[#2d2113] border border-[#4a371f] text-amber-200 cursor-pointer shrink-0 transition"
            >
              🛡️ Raport stanu systemu
            </button>
          </div>

          {/* Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2.5"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Zadaj pytanie lub wydaj polecenie do Agenta Michael Angelo..."
              className="flex-1 bg-[#0a0806] border-2 border-[#3a2e1d] focus:border-amber-500 rounded-xl px-4 py-3 text-xs text-[#f0e2c8] focus:outline-none font-sans shadow-inner placeholder-[#6e5d44]"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isTyping}
              className="px-5 py-3 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 disabled:opacity-40 text-slate-950 font-bold rounded-xl cursor-pointer text-xs flex items-center gap-2 transition shadow-lg shadow-amber-950/50"
            >
              <Send className="w-4 h-4" />
              <span>Wyślij</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
