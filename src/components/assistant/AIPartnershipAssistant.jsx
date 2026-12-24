import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  X,
  Minus,
  Send,
  Trash2,
  ArrowUpRight,
  Globe,
  Headphones,
} from 'lucide-react';
import {
  assistantLanguages,
  assistantWelcome,
  assistantSuggestedQuestions,
  assistantResponses,
  assistantFallback,
} from '../../data/assistantData';

/**
 * Minimal, immediately recognizable Chatbot emblem styled to match
 * LAX360's midnight navy, pearl ivory, and champagne gold aesthetic.
 */
function ChatbotIcon({ className = 'h-5 w-5', inverted = false }) {
  const headFill = inverted ? '#0B1730' : '#FCFBF8';
  const visorFill = inverted ? '#132447' : '#0B1730';
  const accent = '#D4B475';
  const eyeFill = '#E8CFA0';

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Signal antenna */}
      <path d="M16 5.5V9" stroke={accent} strokeWidth="2" strokeLinecap="round" />
      <circle cx="16" cy="4.25" r="1.75" fill={accent} />

      {/* Side audio pods */}
      <rect x="3" y="14.5" width="2.5" height="6" rx="1.25" fill={accent} />
      <rect x="26.5" y="14.5" width="2.5" height="6" rx="1.25" fill={accent} />

      {/* Chat-bubble bot head */}
      <path
        d="M6.5 13C6.5 10.5147 8.51472 8.5 11 8.5H21C23.4853 8.5 25.5 10.5147 25.5 13V20.5C25.5 22.9853 23.4853 25 21 25H13.6L9.4 28.1C8.82 28.53 8 28.11 8 27.39V24.6C7.07 23.79 6.5 22.58 6.5 20.5V13Z"
        fill={headFill}
        stroke={accent}
        strokeWidth="1.2"
      />

      {/* Visor screen */}
      <rect x="9.5" y="12" width="13" height="8" rx="3.5" fill={visorFill} />

      {/* Friendly bot eyes */}
      <circle cx="13.2" cy="15.8" r="1.5" fill={eyeFill} />
      <circle cx="18.8" cy="15.8" r="1.5" fill={eyeFill} />

      {/* Subtle warm smile */}
      <path
        d="M14.1 18.25C14.7 18.85 17.3 18.85 17.9 18.25"
        stroke={eyeFill}
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Floating LAX360 AI Partnership Assistant UI (Frontend Demo Only).
 * Clearly labelled predefined demonstration responses; no live AI API or keys.
 * Architected for future RAG-based knowledge integration.
 */
export function AIPartnershipAssistant() {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [lang, setLang] = useState('en');
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState(() => [
    {
      id: 'welcome-en',
      role: 'assistant',
      text: assistantWelcome.en,
      links: [],
    },
  ]);

  const scrollRef = useRef(null);

  useEffect(() => {
    if (open && !minimized) {
      scrollRef.current?.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, typing, open, minimized]);

  const handleLanguageChange = (newLang) => {
    setLang(newLang);
    setMessages([
      {
        id: `welcome-${newLang}-${Date.now()}`,
        role: 'assistant',
        text: assistantWelcome[newLang],
        links: [],
      },
    ]);
  };

  const resolveDemoReply = (text) => {
    const q = text.toLowerCase();
    const matched = assistantResponses.find((r) => r.keywords.some((k) => q.includes(k)));
    if (matched) {
      return { text: matched[lang] || matched.en, links: matched.links || [] };
    }
    return { text: assistantFallback[lang] || assistantFallback.en, links: assistantFallback.links };
  };

  const sendMessage = (rawText) => {
    const trimmed = rawText.trim();
    if (!trimmed || typing) return;
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', text: trimmed },
    ]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const reply = resolveDemoReply(trimmed);
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: 'assistant', text: reply.text, links: reply.links },
      ]);
      setTyping(false);
    }, 520);
  };

  const handleClear = () => {
    setMessages([
      {
        id: `welcome-${lang}-${Date.now()}`,
        role: 'assistant',
        text: assistantWelcome[lang],
        links: [],
      },
    ]);
  };

  return (
    <div className="no-print">
      {/* Launcher Button */}
      <AnimatePresence>
        {(!open || minimized) && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={() => {
              setOpen(true);
              setMinimized(false);
            }}
            aria-label="Open LAX360 AI Partnership Assistant"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full border border-champagne-400/50 bg-navy-950 p-1.5 pr-1.5 text-ivory-50 shadow-editorial-dark transition-colors hover:border-champagne-300 hover:bg-navy-900 sm:pr-4"
          >
            <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-champagne-400/45 bg-navy-900 shadow-inner transition-transform duration-300 group-hover:scale-105">
              <ChatbotIcon className="h-6 w-6" />
              <span
                aria-hidden="true"
                className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-navy-950 bg-emerald-400"
              />
            </span>
            <span className="hidden text-left leading-tight sm:block">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-ivory-50">
                Partnership Assistant
              </span>
              <span className="block text-[9.5px] font-medium tracking-[0.04em] text-champagne-300/90">
                Ask a quick question
              </span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Panel (full screen mobile, floating window desktop) */}
      <AnimatePresence>
        {open && !minimized && (
          <motion.aside
            role="dialog"
            aria-label="LAX360 AI Partnership Assistant"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[65] flex flex-col overflow-hidden border border-navy-950/15 bg-ivory-50 text-navy-950 shadow-editorial-dark sm:inset-auto sm:bottom-5 sm:right-5 sm:h-[620px] sm:max-h-[calc(100vh-40px)] sm:w-[410px] sm:rounded-sm"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 bg-navy-950 px-4 py-3.5 text-ivory-50">
              <div className="flex min-w-0 items-center gap-3">
                <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-champagne-400/50 bg-navy-900">
                  <ChatbotIcon className="h-6 w-6" />
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-navy-950 bg-emerald-400"
                  />
                </span>
                <div className="min-w-0">
                  <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.1em]">
                    LAX360 AI Assistant
                  </h2>
                  <p className="mt-0.5 text-[10px] tracking-[0.04em] text-ivory-200/70">
                    Guided Assistant · Instant Partnership Answers
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleClear}
                  title="Clear chat"
                  aria-label="Clear chat history"
                  className="rounded-sm p-1.5 text-ivory-200/70 hover:bg-white/10 hover:text-ivory-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setMinimized(true)}
                  title="Minimize"
                  aria-label="Minimize assistant"
                  className="hidden rounded-sm p-1.5 text-ivory-200/70 hover:bg-white/10 hover:text-ivory-50 sm:inline-flex"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  title="Close"
                  aria-label="Close assistant"
                  className="rounded-sm p-1.5 text-ivory-200/70 hover:bg-white/10 hover:text-ivory-50"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Language Bar */}
            <div className="flex items-center justify-between border-b border-navy-950/10 bg-ivory-100 px-4 py-2 text-[11px]">
              <span className="inline-flex items-center gap-1.5 font-medium text-navy-900/70">
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                Demo Language:
              </span>
              <div className="flex gap-1">
                {assistantLanguages.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => handleLanguageChange(l.code)}
                    className={`rounded-sm px-2 py-1 font-medium transition-colors ${
                      lang === l.code
                        ? 'bg-navy-950 text-ivory-50'
                        : 'text-navy-900/70 hover:bg-ivory-200'
                    }`}
                  >
                    {l.code === 'en' ? 'EN' : l.code === 'ta' ? 'தமிழ்' : 'Tanglish'}
                  </button>
                ))}
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 pb-4 pt-5">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`flex max-w-[92%] items-end gap-2 ${
                      msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                    }`}
                  >
                    {msg.role === 'assistant' && (
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-champagne-500/40 bg-navy-950">
                        <ChatbotIcon className="h-[18px] w-[18px]" />
                      </span>
                    )}
                    <div
                      className={`whitespace-pre-line rounded-sm px-3.5 py-2.5 text-xs leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-navy-950 text-ivory-50'
                          : 'border border-navy-950/10 bg-white text-navy-900 shadow-sm'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                  {msg.links && msg.links.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5 pl-9">
                      {msg.links.map((lk) => (
                        <Link
                          key={lk.to}
                          to={lk.to}
                          onClick={() => setMinimized(true)}
                          className="inline-flex items-center gap-1 rounded-sm border border-champagne-600/35 bg-champagne-400/10 px-2.5 py-1 text-[11px] font-semibold text-navy-950 transition-colors hover:bg-champagne-400/25"
                        >
                          <span>{lk.label}</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {typing && (
                <div className="flex items-center gap-2 text-xs text-navy-900/55">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-champagne-500/40 bg-navy-950">
                    <ChatbotIcon className="h-[18px] w-[18px]" />
                  </span>
                  <div className="flex items-center gap-1.5 rounded-sm border border-navy-950/10 bg-white px-3 py-2 shadow-sm">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-champagne-500" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-champagne-500 [animation-delay:150ms]" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-champagne-500 [animation-delay:300ms]" />
                    <span className="ml-1 text-[11px]">Preparing response…</span>
                  </div>
                </div>
              )}

              {/* Suggested prompts */}
              {messages.length <= 2 && (
                <div className="pt-2">
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-navy-900/50">
                    Suggested Questions
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {assistantSuggestedQuestions.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => sendMessage(q)}
                        className="rounded-sm border border-navy-950/15 bg-white px-2.5 py-1.5 text-left text-[11px] text-navy-900 transition-colors hover:border-champagne-500 hover:bg-ivory-100"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Human Handoff Footer + Composer */}
            <div className="border-t border-navy-950/10 bg-white p-3">
              <div className="mb-2 flex items-center justify-between text-[10px] text-navy-900/60">
                <Link
                  to="/consultation"
                  onClick={() => setMinimized(true)}
                  className="inline-flex items-center gap-1 font-semibold text-navy-900 hover:text-champagne-600"
                >
                  <Headphones className="h-3 w-3" aria-hidden="true" />
                  Request Human Consultation
                </Link>
                <span>English · தமிழ் · Tanglish</span>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage(input);
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about partner models, AI, franchise..."
                  aria-label="Ask the demonstration assistant"
                  className="min-w-0 flex-1 rounded-sm border border-navy-950/20 bg-ivory-50 px-3 py-2 text-xs text-navy-950 placeholder:text-navy-900/45 focus:border-champagne-500 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-navy-950 text-ivory-50 transition-colors hover:bg-navy-800 disabled:opacity-40"
                  disabled={!input.trim() || typing}
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
