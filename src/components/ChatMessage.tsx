'use client';

import { Message } from '@/lib/types';

interface ChatMessageProps {
  message: Message;
  userName: string;
}

export default function ChatMessage({ message, userName }: ChatMessageProps) {
  const isCoach = message.role === 'coach';

  return (
    <div className={`flex flex-col animate-fade-in ${isCoach ? 'items-start' : 'items-end'}`}>
      {/* Label */}
      <span
        className="text-xs font-medium text-gray-400 mb-1 px-1"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        {isCoach ? 'Coach' : userName}
      </span>

      {/* Bubble */}
      {isCoach ? (
        <div
          className="
            max-w-[70%] px-5 py-3.5 text-sm leading-relaxed text-white
            bg-[#3730a3] rounded-2xl rounded-tl-sm
            shadow-[4px_4px_0px_rgba(55,48,163,0.2)]
          "
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {message.content}
        </div>
      ) : (
        <div
          className="
            max-w-[70%] px-5 py-3.5 text-sm leading-relaxed text-[#1e1b4b]
            bg-white rounded-2xl rounded-tr-sm
            border-2 border-[#3730a3]
            shadow-[4px_4px_0px_rgba(55,48,163,0.15)]
          "
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {message.content}
        </div>
      )}
    </div>
  );
}
