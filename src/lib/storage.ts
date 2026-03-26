import type { UserProfile } from "./types";

const STORAGE_KEY = "fitness_coach_profile";

function generateSessionId(): string {
  return "sess_" + Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function getProfile(): UserProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as UserProfile;
  } catch {
    return null;
  }
}

export function createProfile(name: string): UserProfile {
  const profile: UserProfile = {
    name,
    sessionId: generateSessionId(),
    totalMessages: 0,
    createdAt: Date.now(),
  };
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  }
  return profile;
}

export function incrementMessageCount(profile: UserProfile): UserProfile {
  const updated = { ...profile, totalMessages: profile.totalMessages + 1 };
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }
  return updated;
}
