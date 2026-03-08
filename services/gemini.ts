
import { GoogleGenAI, Type } from "@google/genai";
import { MoodEntry, InsightReport } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeSentiment = async (note: string): Promise<{ label: string; score: number; insight: string }> => {
  if (!note.trim()) return { label: 'Neutral', score: 0.5, insight: 'No content to analyze.' };

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze the sentiment and emotional tone of this journal entry: "${note}". Provide a brief clinical but empathetic insight.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          label: { type: Type.STRING, description: 'One word emotional label (e.g., Anxious, Joyful, Tired, Frustrated)' },
          score: { type: Type.NUMBER, description: 'Sentiment score from 0 (Negative) to 1 (Positive)' },
          insight: { type: Type.STRING, description: 'A 1-sentence supportive insight.' }
        },
        required: ['label', 'score', 'insight']
      }
    }
  });

  return JSON.parse(response.text);
};

export const generateDailyPrompt = async (recentEntries: MoodEntry[]): Promise<string> => {
  const context = recentEntries.length > 0 
    ? `Based on recent moods like ${recentEntries.map(e => e.aiSentiment?.label || e.mood).slice(-3).join(', ')}, ` 
    : '';
    
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `${context}Generate a unique, thought-provoking journaling prompt for today to help the user reflect. Keep it under 15 words.`,
  });

  return response.text?.trim() || "How are you feeling today?";
};

export const generateWeeklyInsights = async (entries: MoodEntry[]): Promise<InsightReport> => {
  if (entries.length === 0) {
    return {
      overallMood: 'Balanced',
      topTriggers: [],
      suggestedAction: 'Start journaling to see patterns!',
      weeklySummary: 'No entries yet for this period.'
    };
  }

  const entriesSummary = entries.map(e => `[${e.timestamp}] Mood: ${e.mood}/5, Note: ${e.note}`).join('\n');

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Analyze these mood journal entries from the past week and provide insights:\n${entriesSummary}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          overallMood: { type: Type.STRING },
          topTriggers: { type: Type.ARRAY, items: { type: Type.STRING } },
          suggestedAction: { type: Type.STRING },
          weeklySummary: { type: Type.STRING }
        },
        required: ['overallMood', 'topTriggers', 'suggestedAction', 'weeklySummary']
      }
    }
  });

  return JSON.parse(response.text);
};
