
import React, { useState } from 'react';
import { User, Lock, Mail, ChevronRight, BrainCircuit, Loader2 } from 'lucide-react';
import { UserProfile } from '../types';

interface AuthProps {
  onAuthSuccess: (profile: UserProfile) => void;
}

const Auth: React.FC<AuthProps> = ({ onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: '', password: '', name: 'Soul Journaler' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      onAuthSuccess({
        id: 'user_123',
        email: form.email || 'demo@lumina.ai',
        displayName: form.name || 'Demo User',
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex bg-slate-50 font-sans">
      {/* Visual Side */}
      <div className="hidden lg:flex lg:w-1/2 bg-indigo-600 relative overflow-hidden items-center justify-center p-20">
        <div className="relative z-10 text-white space-y-8 max-w-md">
           <div className="bg-white/10 w-20 h-20 rounded-3xl flex items-center justify-center backdrop-blur-xl border border-white/20 mb-10 shadow-2xl">
              <BrainCircuit size={48} />
           </div>
           <h1 className="text-6xl font-heading font-extrabold leading-tight">Your Emotional Wellness, Reimagined.</h1>
           <p className="text-xl text-indigo-100 leading-relaxed font-light">
             Lumina uses advanced Gemini AI to help you find patterns in your daily life and navigate your moods with clarity.
           </p>
           <div className="flex gap-4 pt-10">
              <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md border border-white/5 flex-1 text-center">
                 <p className="text-2xl font-bold">10k+</p>
                 <p className="text-xs text-indigo-200 uppercase font-bold tracking-widest mt-1">Users</p>
              </div>
              <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md border border-white/5 flex-1 text-center">
                 <p className="text-2xl font-bold">99%</p>
                 <p className="text-xs text-indigo-200 uppercase font-bold tracking-widest mt-1">Privacy</p>
              </div>
           </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
      </div>

      {/* Form Side */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 md:p-20">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left space-y-2">
            <h2 className="text-4xl font-heading font-bold text-slate-800">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-slate-500">
              {isLogin ? 'Enter your details to access your journals.' : 'Join Lumina to start your healing journey.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({...form, name: e.target.value})}
                    placeholder="John Doe"
                    className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all shadow-sm"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({...form, email: e.target.value})}
                  placeholder="name@company.com"
                  className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all shadow-sm"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-400 uppercase tracking-widest ml-1 flex justify-between">
                Password
                {isLogin && <button type="button" className="text-xs text-indigo-600 font-bold hover:underline normal-case">Forgot?</button>}
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="password"
                  required
                  value={form.password}
                  onChange={(e) => setForm({...form, password: e.target.value})}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all shadow-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed mt-4"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>
                  {isLogin ? 'Login' : 'Create Account'}
                  <ChevronRight size={20} />
                </>
              )}
            </button>
          </form>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-slate-50 px-4 text-slate-400 font-medium">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 py-3.5 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all font-semibold text-slate-700 shadow-sm">
              <img src="https://www.google.com/favicon.ico" className="w-4 h-4" alt="G" />
              Google
            </button>
            <button className="flex items-center justify-center gap-2 py-3.5 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all font-semibold text-slate-700 shadow-sm">
              <img src="https://www.apple.com/favicon.ico" className="w-4 h-4" alt="A" />
              Apple
            </button>
          </div>

          <p className="text-center text-slate-500">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-indigo-600 font-bold hover:underline"
            >
              {isLogin ? 'Sign up' : 'Login'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
