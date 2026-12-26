import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import { answerLocally } from '../services/assistantService';
import { ChatMessage } from '../types';

const suggestions = [
  'What are the key skills?',
  'Tell me about ACLUB.',
  'Summarize the experience.',
  'How do I contact Suchandra?',
];

export const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Hi — this is a local offline Q&A guide reading directly from the portfolio data (no external AI API key is bundled in the browser). Ask about projects, skills, experience, certificates, or email contact.',
      timestamp: new Date(),
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleSend = async (text = input) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const reply = await answerLocally(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: `b-${Date.now()}`, role: 'model', text: reply, timestamp: new Date() },
    ]);
    setLoading(false);
  };

  useEffect(() => {
    const handleOpenChat = (e: Event) => {
      const detail = (e as CustomEvent<{ query?: string }>).detail;
      setIsOpen(true);
      if (detail?.query) {
        void handleSend(detail.query);
      }
    };
    window.addEventListener('open-chat', handleOpenChat);
    return () => window.removeEventListener('open-chat', handleOpenChat);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, loading]);

  return (
    <div className="chat-root">
      {!isOpen ? (
        <button type="button" className="chat-fab" onClick={() => setIsOpen(true)}>
          <MessageSquare size={17} color="#c8f169" aria-hidden="true" />
          <span>Local Q&amp;A</span>
        </button>
      ) : (
        <section className="chat-panel" aria-label="Local portfolio Q&A guide">
          <div className="chat-head">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Bot size={18} color="#c8f169" aria-hidden="true" />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Portfolio Q&amp;A Guide</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', fontFamily: 'var(--font-mono)' }}>
                  Offline · Local data only
                </div>
              </div>
            </div>
            <button
              type="button"
              className="icon-btn"
              style={{ width: 32, height: 32 }}
              onClick={() => setIsOpen(false)}
              aria-label="Close Q&A guide"
            >
              <X size={16} />
            </button>
          </div>

          <div ref={scrollRef} className="chat-body">
            {messages.map((msg) => (
              <div key={msg.id} className={`msg ${msg.role === 'user' ? 'msg-user' : 'msg-bot'}`}>
                {msg.text}
              </div>
            ))}
            {loading && <div className="msg msg-bot" style={{ color: 'var(--ink-muted)' }}>Looking up local data…</div>}
            {messages.length < 3 && !loading && (
              <div className="chat-suggestions">
                {suggestions.map((s) => (
                  <button key={s} type="button" className="chat-suggest-btn" onClick={() => void handleSend(s)}>
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            className="chat-form"
            onSubmit={(e) => {
              e.preventDefault();
              void handleSend();
            }}
          >
            <label htmlFor="chat-q" className="sr-only" style={{ position: 'absolute', left: '-9999px' }}>
              Ask a question about Suchandra
            </label>
            <input
              id="chat-q"
              type="text"
              className="chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills…"
            />
            <button type="submit" className="btn-primary" style={{ padding: '8px 12px' }} disabled={loading || !input.trim()} aria-label="Send question">
              <Send size={15} />
            </button>
          </form>
        </section>
      )}
    </div>
  );
};
