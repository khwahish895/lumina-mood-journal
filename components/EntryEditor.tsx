
import React, { useState, useEffect } from 'react';
import { 
  Smile, 
  Send, 
  Tag as TagIcon, 
  Sparkles, 
  Mic, 
  Loader2, 
  CheckCircle2, 
  Calendar,
  X
} from 'lucide-react';
import { MoodEntry, MoodScore } from '../types';
import { analyzeSentiment, generateDailyPrompt } from '../services/gemini';

interface EntryEditorProps {
  onSave: (entry: MoodEntry) => void;
  recentEntries: MoodEntry[];
}

const MOODS: { score: MoodScore; emoji: string; label: string; color: string }[] = [
  { score: 1, emoji: '😢', label: 'Very Low', color: 'bg-rose-100 text-rose-600' },
  { score: 2, emoji: '😔', label: 'Low', color: 'bg-orange-100 text-orange-600' },
  { score: 3, emoji: '😐', label: 'Neutral', color: 'bg-amber-100 text-amber-600' },
  { score: 4, emoji: '😊', label: 'Good', color: 'bg-emerald-100 text-emerald-600' },
  { score: 5, emoji: '🤩', label: 'Excellent', color: 'bg-cyan-100 text-cyan-600' },
];

const EntryEditor: React.FC<EntryEditorProps> = ({ onSave, recentEntries }) => {
  const [mood, setMood] = useState<MoodScore | null>(null);
  const [note, setNote] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [currentTag, setCurrentTag] = useState('');
  const [loading, setLoading] = useState(false);
  const [prompt, setPrompt] = useState('How are you feeling right now?');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    const fetchPrompt = async () => {
      try {
        const newPrompt = await generateDailyPrompt(recentEntries);
        setPrompt(newPrompt);
      } catch (e) {
        console.error("Failed to load prompt", e);
      }
    };
    fetchPrompt();
  }, []);

  const handleSave = async () => {
    if (!mood) return;
    setLoading(true);
    setIsAnalyzing(true);
    
    try {
      const sentiment = await analyzeSentiment(note);
      
      const newEntry: MoodEntry = {
        id: crypto.randomUUID(),
        timestamp: new Date().toISOString(),
        mood,
        note,
        tags,
        aiSentiment: sentiment
      };

      onSave(newEntry);
      // Reset
      setMood(null);
      setNote('');
      setTags([]);
    } catch (error) {
      console.error("Error saving entry:", error);
      // Fallback save without sentiment if API fails
      onSave({
        id: crypto.randomUUID(),
        timestamp: new Date().toISOString(),
        mood,
        note,
        tags
      });
    } finally {
      setLoading(false);
      setIsAnalyzing(false);
    }
  };

  const addTag = () => {
    if (currentTag && !tags.includes(currentTag)) {
      setTags([...tags, currentTag]);
      setCurrentTag('');
    }
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter(t => t !== tag));
  };

  return (
    <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm space-y-8 animate-in slide-in-from-left-4 duration-500">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-heading font-bold text-slate-800">New Entry</h2>
          <p className="text-slate-500 flex items-center gap-1.5 mt-1">
             <Sparkles size={14} className="text-indigo-500" />
             {prompt}
          </p>
        </div>
      </div>

      {/* Mood Selector */}
      <div className="space-y-4">
        <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Select Mood</label>
        <div className="grid grid-cols-5 gap-3">
          {MOODS.map((m) => (
            <button
              key={m.score}
              onClick={() => setMood(m.score)}
              className={`flex flex-col items-center gap-2 p-4 rounded-2xl transition-all duration-300 transform ${
                mood === m.score 
                ? `${m.color} ring-2 ring-offset-2 ring-slate-100 scale-105 shadow-md` 
                : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
              }`}
            >
              <span className="text-3xl">{m.emoji}</span>
              <span className="text-[10px] font-bold uppercase">{m.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Note Area */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">The Journal</label>
          <button className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-xl transition-all flex items-center gap-2 text-sm font-semibold">
            <Mic size={16} />
            Voice Input
          </button>
        </div>
        <div className="relative">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Write your heart out..."
            className="w-full h-48 p-6 bg-slate-50 rounded-3xl border-transparent focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all resize-none text-slate-700"
          />
          {isAnalyzing && (
            <div className="absolute inset-0 bg-white/60 backdrop-blur-sm rounded-3xl flex flex-col items-center justify-center space-y-3 z-10">
              <Loader2 className="animate-spin text-indigo-600" size={32} />
              <p className="font-heading font-bold text-indigo-900">AI Analysis in progress...</p>
            </div>
          )}
        </div>
      </div>

      {/* Tags Input */}
      <div className="space-y-4">
        <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Context Tags</label>
        <div className="flex flex-wrap gap-2 mb-3">
          {tags.map((tag) => (
            <span key={tag} className="bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-xl text-sm font-medium flex items-center gap-2">
              #{tag}
              <button onClick={() => removeTag(tag)} className="hover:text-indigo-900"><X size={14} /></button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <TagIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              value={currentTag}
              onChange={(e) => setCurrentTag(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addTag()}
              placeholder="Work, family, stress..."
              className="w-full pl-12 pr-4 py-3.5 bg-slate-50 rounded-2xl border-transparent focus:border-indigo-500 focus:ring-0 transition-all"
            />
          </div>
          <button 
            onClick={addTag}
            className="bg-slate-800 text-white px-6 rounded-2xl font-bold text-sm hover:bg-slate-900 transition-all"
          >
            Add
          </button>
        </div>
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSave}
        disabled={!mood || loading}
        className={`w-full py-5 rounded-[1.5rem] font-bold text-lg flex items-center justify-center gap-3 transition-all transform active:scale-[0.98] ${
          !mood || loading 
          ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
          : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-xl shadow-indigo-100'
        }`}
      >
        {loading ? (
          <Loader2 className="animate-spin" />
        ) : (
          <>
            <Send size={20} />
            Complete Journal
          </>
        )}
      </button>
    </div>
  );
};

export default EntryEditor;
