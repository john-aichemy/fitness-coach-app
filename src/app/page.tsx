'use client';

import { useState, useEffect, useCallback } from 'react';
import { Message, UserProfile, Level } from '@/lib/types';
import { LEVELS, getLevelForCount, getProgressWithinLevel } from '@/lib/constants';
import { getProfile, createProfile, incrementMessageCount } from '@/lib/storage';
import Onboarding from '@/components/Onboarding';
import ChatLayout from '@/components/ChatLayout';
import LevelUpModal from '@/components/LevelUpModal';

export default function Page() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [levelUpLevel, setLevelUpLevel] = useState<Level | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Load profile from localStorage on mount
  useEffect(() => {
    const saved = getProfile();
    setProfile(saved);
    setHydrated(true);
  }, []);

  const handleOnboardingComplete = useCallback((name: string) => {
    const newProfile = createProfile(name);
    setProfile(newProfile);
  }, []);

  const handleSend = useCallback(async (text: string) => {
    if (!profile || isLoading) return;

    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    // Increment before request so level-up check is accurate
    const prevLevel = getLevelForCount(profile.totalMessages);
    const updatedProfile = incrementMessageCount(profile);
    setProfile(updatedProfile);
    const newLevel = getLevelForCount(updatedProfile.totalMessages);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, sessionId: profile.sessionId }),
      });

      const data = await res.json();
      const coachMsg: Message = {
        id: crypto.randomUUID(),
        role: 'coach',
        content: res.ok ? data.response : 'Sorry, I had trouble connecting. Please try again.',
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, coachMsg]);
    } catch {
      const errorMsg: Message = {
        id: crypto.randomUUID(),
        role: 'coach',
        content: 'Sorry, something went wrong. Check your connection and try again.',
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }

    // Check for level-up after the message
    if (newLevel.level > prevLevel.level) {
      setLevelUpLevel(newLevel);
    }
  }, [profile, isLoading]);

  // Don't render until hydrated (avoids localStorage mismatch)
  if (!hydrated) return null;

  if (!profile) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  const currentLevel = getLevelForCount(profile.totalMessages);
  const progress = getProgressWithinLevel(profile.totalMessages);

  return (
    <>
      <ChatLayout
        profile={profile}
        currentLevel={currentLevel}
        progress={progress}
        levels={LEVELS}
        messages={messages}
        isLoading={isLoading}
        onSend={handleSend}
      />
      {levelUpLevel && (
        <LevelUpModal
          level={levelUpLevel}
          onDismiss={() => setLevelUpLevel(null)}
        />
      )}
    </>
  );
}
