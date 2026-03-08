
export type MoodScore = 1 | 2 | 3 | 4 | 5;

export interface MoodEntry {
  id: string;
  timestamp: string;
  mood: MoodScore;
  note: string;
  tags: string[];
  aiSentiment?: {
    label: string;
    score: number;
    insight: string;
  };
}

export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  avatar?: string;
}

export enum AppView {
  DASHBOARD = 'dashboard',
  JOURNAL = 'journal',
  STATS = 'stats',
  SETTINGS = 'settings',
  AUTH = 'auth'
}

export interface InsightReport {
  overallMood: string;
  topTriggers: string[];
  suggestedAction: string;
  weeklySummary: string;
}
