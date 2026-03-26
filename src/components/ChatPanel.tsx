'use client';

import { useRef, useEffect, useState } from 'react';
import { Message } from '@/lib/types';
import ChatMessage from './ChatMessage';

interface ChatPanelProps {
  messages: Message[];
  isLoading: boolean;
  onSend: (text: string) => void;
  userName: string;
}

function TypingIndicator() {
  return (
    <div className="flex flex-col items-start animate-fade-in">
      <span
        className="text-xs font-medium text-gray-400 mb-1 px-1"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        Coach
      </span>
      <div className="px-5 py-4 bg-[#3730a3] rounded-2xl rounded-tl-sm shadow-[4px_4px_0px_rgba(55,48,163,0.2)]">
        <div className="flex gap-1.5 items-center h-4">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-white/70"
              style={{
                animation: 'dotBounce 1.4s infinite ease-in-out both',
                animationDelay: `${i * 0.16}s`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-6 py-16 px-8">
      {/* Decorative icon */}
      <div className="relative">
        <div className="w-20 h-20 rounded-2xl bg-[#3730a3]/8 flex items-center justify-center border-2 border-[#3730a3]/10">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <path d="M6 18C6 11.373 11.373 6 18 6s12 5.373 12 12-5.373 12-12 12S6 24.627 6 18z" stroke="#3730a3" strokeWidth="2" fill="none"/>
            <path d="M12 18h12M18 12v12" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
        <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#f97316] border-2 border-white" />
      </div>

      <div className="text-center max-w-xs">
        <p
          className="text-base font-semibold text-[#3730a3] mb-2"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Your coach is ready.
        </p>
        <p className="text-sm text-gray-400 leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
          Ask anything about fitness, nutrition, or movement.
        </p>
      </div>

      {/* Suggestion chips */}
      <div className="flex flex-wrap gap-2 justify-center">
        {['Build a weekly plan', 'Improve my squat', 'Post-workout nutrition'].map((s) => (
          <span
            key={s}
            className="px-3 py-1.5 rounded-full text-xs font-medium bg-[#3730a3]/8 text-[#3730a3] border border-[#3730a3]/15"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function ChatPanel({ messages, isLoading, onSend, userName }: ChatPanelProps) {
  const [text, setText] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Auto-resize textarea
  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = 'auto';
    const maxH = 96; // ~3 lines
    ta.style.height = Math.min(ta.scrollHeight, maxH) + 'px';
  }, [text]);

  function handleKey(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  }

  function submit() {
    if (!text.trim() || isLoading) return;
    onSend(text.trim());
    setText('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
  }

  const canSend = text.trim().length > 0 && !isLoading;

  return (
    <>
      <style>{`
        @keyframes dotBounce {
          0%, 80%, 100% { transform: scale(0); opacity: 0.4; }
          40% { transform: scale(1); opacity: 1; }
        }
      `}</style>

      <div className="flex flex-col flex-1 min-h-0 bg-[#fafafa]">
        {/* Messages area */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {messages.length === 0 && !isLoading ? (
            <EmptyState />
          ) : (
            <div className="flex flex-col gap-5 max-w-2xl mx-auto">
              {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} userName={userName} />
              ))}
              {isLoading && <TypingIndicator />}
              <div ref={bottomRef} />
            </div>
          )}
          {messages.length > 0 && <div ref={bottomRef} />}
        </div>

        {/* Input area */}
        <div className="border-t-2 border-[#3730a3]/8 bg-white px-6 py-4">
          <div className="max-w-2xl mx-auto flex items-end gap-3">
            <div className="flex-1 relative">
              <textarea
                ref={textareaRef}
                value={text}
                onChange={e => setText(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Ask your coach anything..."
                rows={1}
                disabled={isLoading}
                className="
                  w-full resize-none px-4 py-3.5 rounded-xl text-sm text-[#1e1b4b]
                  border-2 border-gray-200 bg-[#fafafa] placeholder-gray-300
                  outline-none transition-all duration-200 leading-relaxed
                  focus:border-[#3730a3] focus:bg-white focus:shadow-[0_0_0_4px_rgba(55,48,163,0.08)]
                  disabled:opacity-50 disabled:cursor-not-allowed
                "
                style={{ fontFamily: "'Inter', sans-serif", maxHeight: '96px' }}
              />
            </div>

            <button
              onClick={submit}
              disabled={!canSend}
              className="
                flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center
                bg-[#7c3aed] text-white font-bold text-lg
                transition-all duration-150
                hover:bg-[#6d28d9] hover:scale-105 active:scale-95
                disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100
                shadow-[0_4px_12px_rgba(124,58,237,0.35)]
              "
              aria-label="Send message"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
