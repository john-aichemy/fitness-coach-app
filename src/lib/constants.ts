import type { Level } from "./types";

export const LEVELS: Level[] = [
  { level: 1, name: "Rookie",     minMessages: 0,  maxMessages: 9  },
  { level: 2, name: "Athlete",    minMessages: 10, maxMessages: 19 },
  { level: 3, name: "Competitor", minMessages: 20, maxMessages: 29 },
  { level: 4, name: "Elite",      minMessages: 30, maxMessages: 49 },
  { level: 5, name: "Legend",     minMessages: 50, maxMessages: null },
];

export function getLevelForCount(totalMessages: number): Level {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (totalMessages >= LEVELS[i].minMessages) {
      return LEVELS[i];
    }
  }
  return LEVELS[0];
}

export function getProgressWithinLevel(totalMessages: number): {
  current: number;
  needed: number;
  percent: number;
} {
  const level = getLevelForCount(totalMessages);
  if (level.maxMessages === null) {
    return { current: 0, needed: 0, percent: 100 };
  }
  const current = totalMessages - level.minMessages;
  const needed = level.maxMessages - level.minMessages + 1;
  return { current, needed, percent: Math.round((current / needed) * 100) };
}
