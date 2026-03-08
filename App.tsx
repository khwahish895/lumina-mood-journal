
import React, { useState, useEffect, useMemo } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  BarChart2, 
  Settings as SettingsIcon, 
  Plus, 
  LogOut, 
  User,
  Zap,
  ChevronRight,
  TrendingUp,
  BrainCircuit
} from 'lucide-react';
import { AppView, MoodEntry, UserProfile, MoodScore } from './types';
import Dashboard from './components/Dashboard';
import EntryEditor from './components/EntryEditor';
import JournalList from './components/JournalList';
import Stats from './components/Stats';
import Auth from './components/Auth';
import Settings from './components/Settings';

const STORAGE_KEY = 'lumina_mood_entries';
const USER_KEY = 'lumina_user';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.AUTH);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Load data
  useEffect(() => {
    const savedUser = localStorage.getItem(USER_KEY);
    const savedEntries = localStorage.getItem(STORAGE_KEY);
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setView(AppView.DASHBOARD);
    }
    if (savedEntries) {
      setEntries(JSON.parse(savedEntries));
    }
  }, []);

  // Save data
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  const handleAuthSuccess = (profile: UserProfile) => {
    setUser(profile);
    localStorage.setItem(USER_KEY, JSON.stringify(profile));
    setView(AppView.DASHBOARD);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem(USER_KEY);
    setView(AppView.AUTH);
  };

  const addEntry = (entry: MoodEntry) => {
    setEntries([entry, ...entries]);
    setView(AppView.DASHBOARD);
  };

  const deleteEntry = (id: string) => {
    setEntries(entries.filter(e => e.id !== id));
  };

  if (view === AppView.AUTH) {
    return <Auth onAuthSuccess={handleAuthSuccess} />;
  }

  const navItems = [
    { id: AppView.DASHBOARD, label: 'Overview', icon: LayoutDashboard },
    { id: AppView.JOURNAL, label: 'Journal', icon: BookOpen },
    { id: AppView.STATS, label: 'Insights', icon: BarChart2 },
    { id: AppView.SETTINGS, label: 'Settings', icon: SettingsIcon },
  ];

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans text-slate-900">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-white border-r border-slate-200 transition-all duration-300 flex flex-col`}>
        <div className="p-6 flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-lg shadow-indigo-200">
            <BrainCircuit size={24} />
          </div>
          {isSidebarOpen && <span className="font-heading font-bold text-xl tracking-tight text-slate-800">Lumina</span>}
        </div>

        <nav className="flex-1 px-3 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
                view === item.id 
                ? 'bg-indigo-50 text-indigo-700 font-medium' 
                : 'text-slate-500 hover:bg-slate-100'
              }`}
            >
              <item.icon size={20} className={view === item.id ? 'text-indigo-600' : ''} />
              {isSidebarOpen && <span>{item.label}</span>}
              {view === item.id && isSidebarOpen && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-600" />}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-slate-500 hover:bg-rose-50 hover:text-rose-600 transition-all"
          >
            <LogOut size={20} />
            {isSidebarOpen && <span>Logout</span>}
          </button>
          <div className="mt-4 flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold border-2 border-white shadow-sm">
              {user?.displayName?.[0] || 'U'}
            </div>
            {isSidebarOpen && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{user?.displayName}</p>
                <p className="text-xs text-slate-400 truncate">{user?.email}</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-slate-50 relative">
        <header className="sticky top-0 z-10 bg-slate-50/80 backdrop-blur-md px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-heading font-bold text-slate-800 capitalize">
              {view === AppView.DASHBOARD ? `Welcome back, ${user?.displayName?.split(' ')[0]}` : view}
            </h1>
            <p className="text-sm text-slate-500">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <button
            onClick={() => setView(AppView.JOURNAL)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-full font-medium flex items-center gap-2 shadow-lg shadow-indigo-200 transition-all transform active:scale-95"
          >
            <Plus size={18} />
            <span>Add Entry</span>
          </button>
        </header>

        <div className="p-8 max-w-6xl mx-auto">
          {view === AppView.DASHBOARD && <Dashboard entries={entries} onNavigate={setView} />}
          {view === AppView.JOURNAL && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <EntryEditor onSave={addEntry} recentEntries={entries.slice(0, 5)} />
              <div className="space-y-6">
                <h3 className="text-lg font-heading font-semibold text-slate-800 flex items-center gap-2">
                   <BookOpen size={20} className="text-indigo-500" /> Recent entries
                </h3>
                <JournalList entries={entries} onDelete={deleteEntry} />
              </div>
            </div>
          )}
          {view === AppView.STATS && <Stats entries={entries} />}
          {view === AppView.SETTINGS && <Settings user={user} onUpdateUser={setUser} />}
        </div>
      </main>
    </div>
  );
};

export default App;
