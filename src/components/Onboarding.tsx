'use client';

import { useState, useEffect } from 'react';

interface OnboardingProps {
  onComplete: (name: string) => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError('Enter your name to continue');
      return;
    }
    onComplete(name.trim());
  }

  return (
    <div className="min-h-screen bg-[#fafafa] flex items-center justify-center px-4 relative overflow-hidden">

      {/* Background geometric decoration */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large circle top-right */}
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full border-[3px] border-[#7c3aed]/10" />
        <div className="absolute -top-12 -right-12 w-64 h-64 rounded-full border-[3px] border-[#f97316]/10" />
        {/* Dot grid bottom-left */}
        {Array.from({ length: 6 }).map((_, row) =>
          Array.from({ length: 6 }).map((_, col) => (
            <div
              key={`${row}-${col}`}
              className="absolute w-1.5 h-1.5 rounded-full bg-[#3730a3]/10"
              style={{ left: `${40 + col * 28}px`, top: `${340 + row * 28}px` }}
            />
          ))
        )}
        {/* Small accent squares */}
        <div className="absolute top-1/4 left-10 w-6 h-6 bg-[#f97316]/20 rounded-md rotate-12" />
        <div className="absolute bottom-1/3 right-16 w-4 h-4 bg-[#7c3aed]/20 rounded-sm -rotate-6" />
        <div className="absolute top-1/2 right-32 w-3 h-3 bg-[#3730a3]/15 rounded-full" />
      </div>

      {/* Card */}
      <div
        className={`
          relative z-10 w-full max-w-md bg-white rounded-2xl shadow-[0_8px_40px_rgba(55,48,163,0.12)]
          border border-[#3730a3]/10 p-8
          transition-all duration-700
          ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
        `}
        style={{ transitionTimingFunction: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}
      >
        {/* Top accent bar */}
        <div className="h-1.5 w-16 rounded-full bg-gradient-to-r from-[#3730a3] to-[#7c3aed] mb-8" />

        <h1
          className="text-4xl font-bold text-[#3730a3] leading-tight mb-3"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Meet Your<br />Coach.
        </h1>

        <p className="text-gray-500 text-sm leading-relaxed mb-8" style={{ fontFamily: "'Inter', sans-serif" }}>
          Let&apos;s personalize your experience. What should your coach call you?
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              value={name}
              onChange={e => { setName(e.target.value); setError(''); }}
              placeholder="Your first name"
              autoFocus
              className={`
                w-full px-4 py-4 rounded-xl text-base font-medium text-[#1e1b4b]
                border-2 bg-[#fafafa] placeholder-gray-300
                outline-none transition-all duration-200
                focus:bg-white focus:border-[#3730a3] focus:shadow-[0_0_0_4px_rgba(55,48,163,0.08)]
                ${error ? 'border-red-400 bg-red-50' : 'border-gray-200'}
              `}
              style={{ fontFamily: "'Inter', sans-serif" }}
            />
            {error && (
              <p className="mt-2 text-sm text-red-500 font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="
              w-full py-4 px-6 rounded-xl font-bold text-white text-base
              bg-[#7c3aed] hover:bg-[#6d28d9]
              transition-all duration-150
              hover:scale-[1.02] active:scale-[0.98]
              shadow-[0_4px_16px_rgba(124,58,237,0.35)]
              hover:shadow-[0_6px_20px_rgba(124,58,237,0.45)]
            "
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Start Training →
          </button>
        </form>

        {/* Bottom decoration */}
        <div className="mt-8 flex items-center gap-3">
          <div className="flex -space-x-1">
            {['#3730a3', '#7c3aed', '#f97316'].map((c) => (
              <div key={c} className="w-2 h-2 rounded-full border border-white" style={{ backgroundColor: c }} />
            ))}
          </div>
          <p className="text-xs text-gray-400" style={{ fontFamily: "'Inter', sans-serif" }}>
            Your progress is saved locally — pick up where you left off.
          </p>
        </div>
      </div>
    </div>
  );
}
