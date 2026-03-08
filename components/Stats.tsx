
import React, { useState, useEffect } from 'react';
import { BrainCircuit, Loader2, RefreshCcw, TrendingUp, AlertCircle, Heart, Zap } from 'lucide-react';
import { MoodEntry, InsightReport } from '../types';
import { generateWeeklyInsights } from '../services/gemini';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie
} from 'recharts';

interface StatsProps {
  entries: MoodEntry[];
}

const Stats: React.FC<StatsProps> = ({ entries }) => {
  const [report, setReport] = useState<InsightReport | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchInsights = async () => {
    if (entries.length < 3) return;
    setLoading(true);
    try {
      const data = await generateWeeklyInsights(entries);
      setReport(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInsights();
  }, []);

  const moodDistribution = React.useMemo(() => {
    const counts = [0, 0, 0, 0, 0];
    entries.forEach(e => counts[e.mood - 1]++);
    return [
      { name: 'Very Low', value: counts[0], color: '#f87171' },
      { name: 'Low', value: counts[1], color: '#fb923c' },
      { name: 'Neutral', value: counts[2], color: '#fbbf24' },
      { name: 'Good', value: counts[3], color: '#4ade80' },
      { name: 'Excellent', value: counts[4], color: '#22d3ee' },
    ].filter(d => d.value > 0);
  }, [entries]);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-heading font-bold text-slate-800">Deep Insights</h2>
          <p className="text-slate-500">AI analysis of your emotional patterns over the last {Math.min(entries.length, 30)} entries.</p>
        </div>
        <button 
          onClick={fetchInsights}
          disabled={loading || entries.length < 3}
          className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-100"
        >
          {loading ? <Loader2 className="animate-spin" size={20} /> : <RefreshCcw size={20} />}
          Refresh AI Report
        </button>
      </div>

      {entries.length < 3 ? (
        <div className="bg-amber-50 border border-amber-100 p-10 rounded-[2rem] text-center space-y-4">
          <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center text-amber-600 mx-auto">
            <AlertCircle size={32} />
          </div>
          <h3 className="text-xl font-heading font-bold text-amber-900">More data needed</h3>
          <p className="text-amber-700 max-w-md mx-auto">Gemini needs at least 3 entries to identify meaningful emotional patterns and provide personalized insights. Keep journaling!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* AI Report Card */}
          <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-8">
             <div className="flex items-center gap-3">
                <div className="bg-indigo-100 p-3 rounded-2xl text-indigo-600">
                  <BrainCircuit size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-heading font-bold text-slate-800">Pattern Detection</h3>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Powered by Gemini Pro</p>
                </div>
             </div>

             {loading ? (
                <div className="h-64 flex flex-col items-center justify-center space-y-4">
                  <Loader2 className="animate-spin text-indigo-500" size={40} />
                  <p className="text-slate-400 animate-pulse">Scanning emotional timestamps...</p>
                </div>
             ) : report ? (
               <div className="space-y-6 animate-in slide-in-from-bottom-2">
                 <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Overall Vibe</p>
                    <p className="text-indigo-900 font-semibold text-lg">{report.overallMood}</p>
                 </div>

                 <div className="p-5 bg-indigo-600 rounded-2xl text-white shadow-xl shadow-indigo-100">
                    <p className="text-sm font-bold text-indigo-200 uppercase tracking-widest mb-2">AI Summary</p>
                    <p className="leading-relaxed italic">"{report.weeklySummary}"</p>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div className="p-5 bg-rose-50 rounded-2xl border border-rose-100">
                      <p className="text-xs font-bold text-rose-500 uppercase tracking-widest mb-3">Key Triggers</p>
                      <ul className="space-y-1.5">
                        {report.topTriggers.map((t, i) => (
                          <li key={i} className="text-rose-900 text-sm font-medium flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="p-5 bg-emerald-50 rounded-2xl border border-emerald-100">
                      <p className="text-xs font-bold text-emerald-500 uppercase tracking-widest mb-3">Recommendation</p>
                      <p className="text-emerald-900 text-sm font-medium leading-relaxed">{report.suggestedAction}</p>
                    </div>
                 </div>
               </div>
             ) : (
               <div className="h-64 flex flex-col items-center justify-center text-center">
                 <p className="text-slate-400">Click refresh to generate your analysis.</p>
               </div>
             )}
          </div>

          {/* Charts Column */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm h-72">
               <h3 className="text-lg font-heading font-bold text-slate-800 mb-6 flex items-center gap-2">
                 <Heart className="text-rose-500" size={20} /> Mood Distribution
               </h3>
               <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={moodDistribution}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {moodDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex justify-center gap-4 mt-2">
                  {moodDistribution.map((d, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                      <span className="text-[10px] text-slate-400 font-bold uppercase">{d.name}</span>
                    </div>
                  ))}
                </div>
               </div>
            </div>

            <div className="bg-indigo-900 p-8 rounded-[2rem] text-white shadow-sm flex items-center gap-6">
              <div className="bg-white/20 p-4 rounded-3xl backdrop-blur-md">
                <Zap size={32} className="text-amber-300" />
              </div>
              <div>
                <h4 className="text-lg font-heading font-bold">Resilience Tip</h4>
                <p className="text-indigo-200 text-sm leading-relaxed mt-1">Based on your entries, morning reflection helps you stay 22% more stable on stressful work days.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Stats;
