
import React from 'react';
// Added Sparkles to the imports below
import { Trash2, Calendar, Hash, Smile, Search, Sparkles } from 'lucide-react';
import { MoodEntry, MoodScore } from '../types';

interface JournalListProps {
  entries: MoodEntry[];
  onDelete: (id: string) => void;
}

const getMoodColor = (score: MoodScore) => {
  const colors = { 
    1: 'bg-rose-50 text-rose-600 border-rose-100', 
    2: 'bg-orange-50 text-orange-600 border-orange-100', 
    3: 'bg-amber-50 text-amber-600 border-amber-100', 
    4: 'bg-emerald-50 text-emerald-600 border-emerald-100', 
    5: 'bg-cyan-50 text-cyan-600 border-cyan-100' 
  };
  return colors[score];
};

const getMoodEmoji = (score: MoodScore) => {
  const emojis = { 1: '😢', 2: '😔', 3: '😐', 4: '😊', 5: '🤩' };
  return emojis[score];
};

const JournalList: React.FC<JournalListProps> = ({ entries, onDelete }) => {
  const [searchTerm, setSearchTerm] = React.useState('');

  const filtered = entries.filter(e => 
    e.note.toLowerCase().includes(searchTerm.toLowerCase()) || 
    e.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (entries.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-12 border border-slate-100 flex flex-col items-center justify-center text-center space-y-4">
        <div className="bg-slate-50 p-6 rounded-full text-slate-300">
          <Smile size={64} />
        </div>
        <h3 className="text-xl font-heading font-bold text-slate-800">Your journal is empty</h3>
        <p className="text-slate-500 max-w-xs">Start logging your moods to see your emotional history and AI insights here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search notes or tags..."
          className="w-full pl-12 pr-4 py-3 bg-white border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all shadow-sm"
        />
      </div>

      <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
        {filtered.map((entry) => (
          <div 
            key={entry.id} 
            className="group bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 animate-in slide-in-from-right-4"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl border ${getMoodColor(entry.mood)}`}>
                  {getMoodEmoji(entry.mood)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 capitalize">
                    {entry.aiSentiment?.label || 'Balanced'} Day
                  </h4>
                  <p className="text-xs text-slate-400 font-medium flex items-center gap-1">
                    <Calendar size={12} />
                    {new Date(entry.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => onDelete(entry.id)}
                className="text-slate-300 hover:text-rose-500 p-2 rounded-xl hover:bg-rose-50 transition-all opacity-0 group-hover:opacity-100"
              >
                <Trash2 size={18} />
              </button>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed line-clamp-3 mb-4 italic">
              "{entry.note || 'No reflections recorded.'}"
            </p>

            <div className="flex flex-wrap gap-1.5">
              {entry.tags.map(tag => (
                <span key={tag} className="text-[10px] font-bold uppercase tracking-wider bg-slate-50 text-slate-500 px-2.5 py-1 rounded-lg border border-slate-100">
                  #{tag}
                </span>
              ))}
              {entry.aiSentiment && (
                <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-lg border border-indigo-100 flex items-center gap-1">
                  <Sparkles size={8} /> AI Insight
                </span>
              )}
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-10">
            <p className="text-slate-400">No entries match your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default JournalList;
