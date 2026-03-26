'use client';

import { UserProfile, Level } from '@/lib/types';

interface SidebarProps {
  profile: UserProfile;
  currentLevel: Level;
  progress: { current: number; needed: number; percent: number };
  levels: Level[];
}

const LEVEL_ICONS = ['①', '②', '③', '④', '⑤'];

export default function Sidebar({ profile, currentLevel, progress, levels }: SidebarProps) {
  const isMaxLevel = currentLevel.maxMessages === null;

  return (
    <aside
      className="w-72 flex-shrink-0 flex flex-col bg-[#1e1b4b] text-white overflow-y-auto"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Top accent stripe */}
      <div className="h-1 w-full bg-gradient-to-r from-[#7c3aed] via-[#f97316] to-[#7c3aed]" />

      <div className="flex flex-col gap-6 p-6 flex-1">

        {/* Greeting */}
        <div>
          <p
            className="text-xs font-medium text-white/40 uppercase tracking-widest mb-0.5"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Training with
          </p>
          <p
            className="text-lg font-bold text-white"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Hey, {profile.name} 👋
          </p>
        </div>

        {/* Level badge */}
        <div className="flex flex-col items-center py-4 px-4 rounded-2xl bg-white/5 border border-white/10">
          <p
            className="text-[72px] font-bold leading-none"
            style={{ color: '#f97316', fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {currentLevel.level}
          </p>
          <p
            className="text-xl font-bold tracking-[0.2em] uppercase text-white mt-1"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {currentLevel.name}
          </p>

          {/* Progress bar */}
          <div className="w-full mt-4">
            {isMaxLevel ? (
              <p
                className="text-center text-xs font-bold tracking-widest text-[#f97316] uppercase"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                ⚡ Max Level
              </p>
            ) : (
              <>
                <div className="flex justify-between text-[11px] text-white/40 mb-1.5">
                  <span>{progress.current} / {progress.needed} to next level</span>
                  <span>{progress.percent}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#7c3aed]"
                    style={{
                      width: `${progress.percent}%`,
                      transition: 'width 0.6s ease',
                    }}
                  />
                </div>
              </>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10" />

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col items-center p-3 rounded-xl bg-white/5 border border-white/8">
            <span
              className="text-2xl font-bold"
              style={{ color: '#f97316', fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {profile.totalMessages}
            </span>
            <span className="text-[10px] text-white/40 uppercase tracking-wide mt-0.5 text-center">
              Total msgs
            </span>
          </div>
          <div className="flex flex-col items-center p-3 rounded-xl bg-white/5 border border-white/8">
            <span
              className="text-2xl font-bold"
              style={{ color: '#f97316', fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {currentLevel.level}
            </span>
            <span className="text-[10px] text-white/40 uppercase tracking-wide mt-0.5 text-center">
              Current lvl
            </span>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10" />

        {/* Level ladder */}
        <div>
          <p
            className="text-[10px] font-bold tracking-widest text-white/30 uppercase mb-3"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Your Journey
          </p>

          <div className="flex flex-col gap-1.5">
            {levels.map((lvl) => {
              const isCurrent = lvl.level === currentLevel.level;
              const isPast = lvl.level < currentLevel.level;
              const isFuture = lvl.level > currentLevel.level;

              return (
                <div
                  key={lvl.level}
                  className={`
                    flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all
                    ${isCurrent ? 'bg-white/10 border-l-4 border-[#7c3aed]' : 'border-l-4 border-transparent'}
                    ${isFuture ? 'opacity-30' : ''}
                  `}
                >
                  <span
                    className="text-base w-5 text-center flex-shrink-0"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {isPast ? (
                      <span style={{ color: '#f97316' }}>✓</span>
                    ) : (
                      <span className={isCurrent ? 'text-white' : 'text-white/50'}>
                        {LEVEL_ICONS[lvl.level - 1]}
                      </span>
                    )}
                  </span>

                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-sm font-semibold ${isCurrent ? 'text-white' : isPast ? 'text-white/60' : 'text-white/30'}`}
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {lvl.name}
                    </p>
                    <p className="text-[10px] text-white/30">
                      {lvl.minMessages} msgs
                    </p>
                  </div>

                  {isCurrent && (
                    <div className="w-1.5 h-1.5 rounded-full bg-[#7c3aed] flex-shrink-0" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Bottom footer */}
      <div className="px-6 pb-5 pt-2 border-t border-white/10">
        <p className="text-[10px] text-white/20 text-center" style={{ fontFamily: "'Inter', sans-serif" }}>
          Progress saved locally · Keep going 🔥
        </p>
      </div>
    </aside>
  );
}
