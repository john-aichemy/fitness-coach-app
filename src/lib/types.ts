export interface Message {
  id: string;
  role: "user" | "coach";
  content: string;
  timestamp: number;
}

export interface UserProfile {
  name: string;
  sessionId: string;
  totalMessages: number;
  createdAt: number;
}

export interface Level {
  level: number;
  name: string;
  minMessages: number;
  maxMessages: number | null;
}
