'use client';

import { UserProfile, Level } from '@/lib/types';
import Sidebar from './Sidebar';
import ChatPanel from './ChatPanel';
import { Message } from '@/lib/types';

interface ChatLayoutProps {
  profile: UserProfile;
  currentLevel: Level;
  progress: { current: number; needed: number; percent: number };
  levels: Level[];
  messages: Message[];
  isLoading: boolean;
  onSend: (text: string) => void;
}

export default function ChatLayout({
  profile,
  currentLevel,
  progress,
  levels,
  messages,
  isLoading,
  onSend,
}: ChatLayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* Main chat area */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Header */}
        <header
          className="flex items-center gap-3 px-6 py-4 bg-white border-b-2 border-[#3730a3]/8 flex-shrink-0"
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#3730a3] flex items-center justify-center">
              <span className="text-white text-sm font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>C</span>
            </div>
            <div>
              <h1
                className="text-base font-bold text-[#3730a3] leading-none"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Coach
              </h1>
              <p className="text-[10px] text-gray-400 mt-0.5" style={{ fontFamily: "'Inter', sans-serif" }}>
                Your AI fitness coach
              </p>
            </div>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-gray-400" style={{ fontFamily: "'Inter', sans-serif" }}>Online</span>
          </div>
        </header>

        <ChatPanel
          messages={messages}
          isLoading={isLoading}
          onSend={onSend}
          userName={profile.name}
        />
      </div>

      {/* Sidebar */}
      <Sidebar
        profile={profile}
        currentLevel={currentLevel}
        progress={progress}
        levels={levels}
      />
    </div>
  );
}
