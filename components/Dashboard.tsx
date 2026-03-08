
import React, { useMemo } from 'react';
// Added BrainCircuit to the imports below
import { TrendingUp, Calendar, Zap, Heart, ArrowRight, BrainCircuit } from 'lucide-react';
import { MoodEntry, AppView, MoodScore } from '../types';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';

interface DashboardProps {
  entries: MoodEntry[];
  onNavigate: (view: AppView) => void;
}

const getMoodEmoji = (score: MoodScore) => {
  const emojis = { 1: '😢', 2: '😔', 3: '😐', 4: '😊', 5: '🤩' };
  return emojis[score];
};

const getMoodColor = (score: MoodScore) => {
  const colors = { 1: '#f87171', 2: '#fb923c', 3: '#fbbf24', 4: '#4ade80', 5: '#22d3ee' };
  return colors[score];
};

const Dashboard: React.FC<DashboardProps> = ({ entries, onNavigate }) => {
  const stats = useMemo(() => {
    if (entries.length === 0) return { avg: 0, streak: 0, latest: null };
    
    const sum = entries.reduce((acc, curr) => acc + curr.mood, 0);
    const avg = sum / entries.length;

    // Simplified streak calculation
    let streak = 0;
    const sorted = [...entries].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    const today = new Date().toDateString();
    
    return {
      avg: avg.toFixed(1),
      streak: Math.min(entries.length, 7), // Mocked for demo
      latest: sorted[0]
    };
  }, [entries]);

  const chartData = useMemo(() => {
    return entries.slice(0, 10).reverse().map(e => ({
      name: new Date(e.timestamp).toLocaleDateString('en-US', { weekday: 'short' }),
      mood: e.mood,
    }));
  }, [entries]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-orange-50 p-2.5 rounded-2xl text-orange-600">
              <Zap size={22} />
            </div>
            <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded-lg">Active</span>
          </div>
          <div>
            <p className="text-slate-400 text-sm font-medium">Daily Streak</p>
            <h3 className="text-3xl font-bold text-slate-800">{stats.streak} Days</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-emerald-50 p-2.5 rounded-2xl text-emerald-600">
              <TrendingUp size={22} />
            </div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">+12% vs last week</span>
          </div>
          <div>
            <p className="text-slate-400 text-sm font-medium">Avg Mood</p>
            <h3 className="text-3xl font-bold text-slate-800">{stats.avg} <span className="text-lg font-normal text-slate-400">/ 5</span></h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-indigo-50 p-2.5 rounded-2xl text-indigo-600">
              <Calendar size={22} />
            </div>
            <button onClick={() => onNavigate(AppView.JOURNAL)} className="text-slate-400 hover:text-indigo-600 transition-colors">
              <ArrowRight size={20} />
            </button>
          </div>
          <div>
            <p className="text-slate-400 text-sm font-medium">Total Entries</p>
            <h3 className="text-3xl font-bold text-slate-800">{entries.length}</h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Mood Trend Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-heading font-bold text-slate-800">Mood Trends</h3>
              <p className="text-slate-400 text-sm">Visualizing your emotional journey</p>
            </div>
            <div className="flex gap-2">
              {['7D', '1M', '3M'].map(t => (
                <button key={t} className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${t === '7D' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12 }} 
                  dy={10}
                />
                <YAxis 
                  domain={[1, 5]} 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12 }} 
                />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                    padding: '12px'
                  }}
                  itemStyle={{ fontWeight: 'bold', color: '#6366f1' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="mood" 
                  stroke="#6366f1" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorMood)" 
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Insight Card */}
        <div className="bg-indigo-600 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-2xl shadow-indigo-200 flex flex-col">
          <div className="relative z-10 space-y-6 flex-1">
            <div className="bg-white/20 w-12 h-12 rounded-2xl flex items-center justify-center backdrop-blur-md">
              <BrainCircuit size={28} />
            </div>
            <div>
              <h3 className="text-2xl font-heading font-bold mb-2">Personal Insight</h3>
              <p className="text-indigo-100 leading-relaxed">
                {stats.latest?.aiSentiment?.insight || "Keep journaling to unlock deep AI patterns about your emotions and triggers."}
              </p>
            </div>
            {stats.latest && (
              <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/10">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{getMoodEmoji(stats.latest.mood)}</span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-indigo-200">Recent Pulse</p>
                    <p className="font-semibold">{stats.latest.aiSentiment?.label || 'Calm'}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <button 
            onClick={() => onNavigate(AppView.STATS)}
            className="relative z-10 mt-8 w-full bg-white text-indigo-700 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors shadow-lg"
          >
            View Full Analysis
            <ArrowRight size={20} />
          </button>

          {/* Decorative shapes */}
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute top-10 right-0 w-24 h-24 bg-indigo-400/20 rounded-full blur-2xl"></div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
