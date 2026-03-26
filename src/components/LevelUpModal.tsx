'use client';

import { useEffect } from 'react';
import { Level } from '@/lib/types';

interface LevelUpModalProps {
  level: Level;
  onDismiss: () => void;
}

const CONFETTI = [
  { color: '#f97316', x: '-60px', y: '-80px', delay: '0s',   size: '10px' },
  { color: '#7c3aed', x: '60px',  y: '-70px', delay: '0.05s', size: '8px'  },
  { color: '#3730a3', x: '-80px', y: '-20px', delay: '0.1s',  size: '12px' },
  { color: '#fbbf24', x: '80px',  y: '-30px', delay: '0.08s', size: '8px'  },
  { color: '#f97316', x: '30px',  y: '-90px', delay: '0.12s', size: '10px' },
  { color: '#7c3aed', x: '-40px', y: '-100px', delay: '0.04s', size: '6px' },
  { color: '#fbbf24', x: '-90px', y: '-50px', delay: '0.15s', size: '9px'  },
  { color: '#3730a3', x: '90px',  y: '-60px', delay: '0.07s', size: '11px' },
  { color: '#f97316', x: '10px',  y: '-110px', delay: '0.06s', size: '7px' },
  { color: '#7c3aed', x: '-70px', y: '-85px',  delay: '0.11s', size: '8px' },
];

export default function LevelUpModal({ level, onDismiss }: LevelUpModalProps) {
  useEffect(() => {
    const t = setTimeout(onDismiss, 3000);
    return () => clearTimeout(t);
  }, [onDismiss]);

  return (
    <>
      <style>{`
        @keyframes confettiBurst {
          0%   { transform: translate(0, 0) scale(1) rotate(0deg); opacity: 1; }
          100% { transform: translate(var(--cx), var(--cy)) scale(0.3) rotate(720deg); opacity: 0; }
        }
        @keyframes modalBurst {
          0%   { transform: scale(0.4); opacity: 0; }
          60%  { transform: scale(1.08); opacity: 1; }
          100% { transform: scale(1);   opacity: 1; }
        }
      `}</style>

      {/* Overlay */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center px-4"
        style={{ backgroundColor: 'rgba(0,0,0,0.82)' }}
        onClick={onDismiss}
      >
        {/* Card */}
        <div
          className="relative bg-white rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.4)] max-w-sm w-full p-8 text-center"
          style={{ animation: 'modalBurst 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards' }}
          onClick={e => e.stopPropagation()}
        >
          {/* Confetti dots */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden rounded-2xl">
            {CONFETTI.map((c, i) => (
              <div
                key={i}
                className="absolute rounded-full"
                style={{
                  width: c.size,
                  height: c.size,
                  backgroundColor: c.color,
                  '--cx': c.x,
                  '--cy': c.y,
                  animation: `confettiBurst 0.9s ${c.delay} cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards`,
                } as React.CSSProperties}
              />
            ))}
          </div>

          {/* Content */}
          <p
            className="text-4xl font-black mb-4"
            style={{ color: '#f97316', fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '0.02em' }}
          >
            LEVEL UP!
          </p>

          <p
            className="text-[80px] font-black leading-none"
            style={{ color: '#3730a3', fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {level.level}
          </p>

          <p
            className="text-2xl font-bold tracking-[0.18em] uppercase mt-2 mb-3"
            style={{ color: '#7c3aed', fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {level.name}
          </p>

          <p className="text-sm text-gray-400 leading-relaxed mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
            Keep it up. You&apos;re building something great.
          </p>

          <button
            onClick={onDismiss}
            className="
              w-full py-3.5 rounded-xl font-bold text-white text-sm
              bg-[#7c3aed] hover:bg-[#6d28d9]
              transition-all duration-150
              hover:scale-[1.02] active:scale-[0.98]
              shadow-[0_4px_16px_rgba(124,58,237,0.35)]
            "
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Continue →
          </button>
        </div>
      </div>
    </>
  );
}
