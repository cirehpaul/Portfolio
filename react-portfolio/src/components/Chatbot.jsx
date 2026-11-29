import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getPortfolioAnswer } from '../data/portfolioAnswers';

const chatEndpoint = import.meta.env.VITE_PORTFOLIO_CHAT_URL || '/api/portfolio-chat';
const maxMessageLength = 1200;

async function getAnswer(conversation, question) {
  try {
    const messages = conversation.slice(1).slice(-9).map(({ sender, text }) => ({
      role: sender === 'user' ? 'user' : 'model',
      text: text.slice(0, maxMessageLength)
    }));
    const response = await fetch(chatEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages }),
      signal: AbortSignal.timeout(18_000)
    });
    if (response.ok) {
      const result = await response.json();
      if (typeof result.answer === 'string' && result.answer.trim()) return result.answer;
    }
  } catch {
    // The portfolio answers are also available when the model cannot be reached.
  }

  return getPortfolioAnswer(question)
    || 'General chat is unavailable right now. I can still help with Cire’s projects, experience, skills, and contact information.';
}

function formatBotText(text) {
  if (!text) return text;

  const lines = text.split('\n');
  const elements = [];
  let listItems = [];
  let listType = null;

  const flushList = () => {
    if (listItems.length > 0) {
      if (listType === 'ol') {
        elements.push(
          <ol key={`ol-${elements.length}`} className="list-decimal list-inside space-y-1 my-1">
            {listItems}
          </ol>
        );
      } else {
        elements.push(
          <ul key={`ul-${elements.length}`} className="list-disc list-inside space-y-1 my-1">
            {listItems}
          </ul>
        );
      }
      listItems = [];
      listType = null;
    }
  };

  const formatInline = (str, keyPrefix) => {
    const parts = [];
    const regex = /\*\*(.+?)\*\*/g;
    let lastIndex = 0;
    let match;
    let i = 0;

    while ((match = regex.exec(str)) !== null) {
      if (match.index > lastIndex) {
        parts.push(str.slice(lastIndex, match.index));
      }
      parts.push(<strong key={`${keyPrefix}-b-${i}`} className="font-semibold text-white">{match[1]}</strong>);
      lastIndex = regex.lastIndex;
      i++;
    }
    if (lastIndex < str.length) {
      parts.push(str.slice(lastIndex));
    }
    return parts.length > 0 ? parts : str;
  };

  lines.forEach((line, idx) => {
    const trimmed = line.trim();

    const bulletMatch = trimmed.match(/^[•\*\-]\s+(.+)/);
    if (bulletMatch) {
      if (listType !== 'ul') flushList();
      listType = 'ul';
      listItems.push(<li key={`li-${idx}`}>{formatInline(bulletMatch[1], `li-${idx}`)}</li>);
      return;
    }

    const numMatch = trimmed.match(/^\d+\.\s+(.+)/);
    if (numMatch) {
      if (listType !== 'ol') flushList();
      listType = 'ol';
      listItems.push(<li key={`li-${idx}`}>{formatInline(numMatch[1], `li-${idx}`)}</li>);
      return;
    }

    flushList();

    if (trimmed === '') {
      elements.push(<br key={`br-${idx}`} />);
    } else {
      elements.push(
        <p key={`p-${idx}`} className="my-0.5">{formatInline(trimmed, `p-${idx}`)}</p>
      );
    }
  });

  flushList();
  return elements;
}

// ─────────────────────────────────────────────────────────────
// Chatbot Component
// ─────────────────────────────────────────────────────────────

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Hi, I’m Cire AI. Ask me about Cire’s portfolio or try a general question.'
    }
  ]);
  const [input, setInput] = useState('');
  const [isPending, setIsPending] = useState(false);
  const pendingRequest = useRef(false);
  const messageList = useRef(null);
  const inputField = useRef(null);
  const chatToggle = useRef(null);

  useEffect(() => {
    const list = messageList.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, isOpen, isPending]);

  useEffect(() => {
    if (isOpen) inputField.current?.focus({ preventScroll: true });
  }, [isOpen]);

  const askQuestion = async (question) => {
    if (pendingRequest.current) return;
    pendingRequest.current = true;
    setIsPending(true);
    const conversation = [...messages, { sender: 'user', text: question }];
    setMessages(conversation);

    try {
      const reply = await getAnswer(conversation, question);
      setMessages(previous => [...previous, { sender: 'bot', text: reply }]);
    } finally {
      pendingRequest.current = false;
      setIsPending(false);
    }
  };

  const handleSend = (event) => {
    event.preventDefault();
    const question = input.trim();
    if (!question || pendingRequest.current) return;
    void askQuestion(question);
    setInput('');
  };

  const closeChat = () => {
    setIsOpen(false);
    chatToggle.current?.focus();
  };

  const quickQuestions = [
    "What are Cire's skills?",
    "Tell me about his experience",
    "What projects has he built?",
  ];

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="portfolio-chat"
              role="dialog"
              aria-labelledby="portfolio-chat-title"
              onKeyDown={(event) => { if (event.key === 'Escape') closeChat(); }}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="absolute bottom-16 right-0 w-[min(24rem,calc(100vw-3rem))] h-[min(30rem,calc(100dvh-6.5rem))] rounded-2xl border border-white/[0.12] bg-surface-100 shadow-2xl overflow-hidden flex flex-col"
            >
              {/* Header */}
              <div className="bg-accent/[0.04] border-b border-white/[0.06] p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative flex h-9 w-9 shrink-0 overflow-hidden rounded-xl border border-accent/20 bg-accent/[0.06]">
                    <img src="/Portfolio/img/2X2.png" alt="Avatar" className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <h3 id="portfolio-chat-title" className="text-sm font-semibold text-white">Cire AI</h3>
                    <p className="text-[0.65rem] text-accent flex items-center gap-1">
                      <span className="pulse-dot" style={{ width: 4, height: 4 }} />
                      Portfolio Assistant
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeChat}
                  aria-label="Close chat"
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-white/30 hover:text-white/60 hover:bg-white/[0.04] transition"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              {/* Message List */}
              <div ref={messageList} role="log" aria-label="Conversation" className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-3">
                {messages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[85%] break-words rounded-2xl px-4 py-2.5 text-[0.8rem] leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-accent text-surface rounded-br-sm font-medium'
                          : 'bg-white/[0.04] text-white/65 rounded-bl-sm border border-white/[0.06]'
                      }`}
                    >
                      {msg.sender === 'bot' ? formatBotText(msg.text) : msg.text}
                    </div>
                  </div>
                ))}

                {/* Quick questions - show only when just the welcome message */}
                {messages.length === 1 && (
                  <div className="space-y-1.5 mt-2">
                    <p className="text-[0.65rem] text-white/25 font-medium">Quick questions:</p>
                    {quickQuestions.map((q, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => { void askQuestion(q); }}
                        className="block w-full text-left text-[0.75rem] bg-white/[0.02] hover:bg-white/[0.05] border border-white/[0.06] hover:border-accent/15 text-white/45 hover:text-white/65 rounded-xl px-3 py-2 transition-all duration-200"
                      >
                        💬 {q}
                      </button>
                    ))}
                  </div>
                )}

                {isPending && <p className="text-xs text-white/60">Cire AI is replying…</p>}
              </div>

              {/* Input */}
              <form onSubmit={handleSend} className="p-3 border-t border-white/[0.06] bg-surface/50">
                <div className="relative">
                  <input
                    ref={inputField}
                    type="text"
                    aria-label="Ask Cire AI a question"
                    maxLength={maxMessageLength}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask me anything..."
                    className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl pl-4 pr-12 py-2.5 text-[0.8rem] text-white placeholder-white/25 focus:outline-none focus:border-accent/30 transition"
                  />
                  <button
                    type="submit"
                    aria-label="Send question"
                    disabled={!input.trim() || isPending}
                    className="absolute right-1.5 top-1.5 bottom-1.5 aspect-square bg-accent rounded-lg flex items-center justify-center text-surface hover:bg-accent-dim transition disabled:opacity-40"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          ref={chatToggle}
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="h-12 w-12 rounded-xl bg-accent/10 border border-accent/20 text-accent shadow-[0_0_24px_rgba(34,197,94,0.15)] flex items-center justify-center hover:bg-accent/20 hover:shadow-[0_0_32px_rgba(34,197,94,0.25)] transition-all duration-300"
          aria-label="Toggle chat"
          aria-expanded={isOpen}
          aria-controls="portfolio-chat"
        >
          {isOpen ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </svg>
          )}
        </button>
      </div>
    </>
  );
}
