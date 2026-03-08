
import React from 'react';
import { User, Shield, Bell, Download, Moon, Sun, Heart } from 'lucide-react';
import { UserProfile } from '../types';

interface SettingsProps {
  user: UserProfile | null;
  onUpdateUser: (user: UserProfile) => void;
}

const Settings: React.FC<SettingsProps> = ({ user, onUpdateUser }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm">
        <h3 className="text-xl font-heading font-bold text-slate-800 mb-8">Profile Settings</h3>
        
        <div className="flex items-center gap-8 mb-10">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 text-3xl font-bold border-4 border-white shadow-lg">
              {user?.displayName?.[0]}
            </div>
            <button className="absolute bottom-0 right-0 bg-slate-900 text-white p-2 rounded-xl shadow-lg hover:bg-slate-800 transition-all">
              <User size={16} />
            </button>
          </div>
          <div className="flex-1 space-y-1">
            <h4 className="text-lg font-bold text-slate-800">{user?.displayName}</h4>
            <p className="text-slate-500">{user?.email}</p>
            <span className="inline-block bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-lg">Premium Member</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Display Name</label>
            <input 
              type="text" 
              defaultValue={user?.displayName}
              className="w-full px-5 py-3.5 bg-slate-50 rounded-2xl border-transparent focus:border-indigo-500 focus:ring-0 outline-none transition-all"
            />
          </div>
          <div className="space-y-4">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Email Address</label>
            <input 
              type="email" 
              defaultValue={user?.email}
              className="w-full px-5 py-3.5 bg-slate-50 rounded-2xl border-transparent focus:border-indigo-500 focus:ring-0 outline-none transition-all"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-slate-50 p-3 rounded-2xl text-slate-600">
                <Shield size={22} />
              </div>
              <div>
                <h4 className="font-bold text-slate-800">Privacy & Security</h4>
                <p className="text-sm text-slate-500">Manage your data and encryption.</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-2">
                <span className="text-slate-700 font-medium">Biometric Unlock</span>
                <div className="w-12 h-6 bg-slate-200 rounded-full relative cursor-pointer">
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                </div>
              </div>
              <div className="flex items-center justify-between py-2 border-t border-slate-50">
                <span className="text-slate-700 font-medium">End-to-end Encryption</span>
                <span className="text-emerald-500 text-xs font-bold uppercase">Active</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-slate-50 p-3 rounded-2xl text-slate-600">
                <Bell size={22} />
              </div>
              <div>
                <h4 className="font-bold text-slate-800">Notifications</h4>
                <p className="text-sm text-slate-500">Configure daily journal reminders.</p>
              </div>
            </div>
            <button className="w-full py-4 bg-indigo-50 text-indigo-700 font-bold rounded-2xl hover:bg-indigo-100 transition-all">
              Manage Reminders
            </button>
          </div>
        </div>

        <div className="bg-slate-900 rounded-[2rem] p-8 text-white space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="bg-indigo-500/20 w-12 h-12 rounded-2xl flex items-center justify-center">
              <Download className="text-indigo-400" />
            </div>
            <h4 className="text-xl font-heading font-bold">Export Data</h4>
            <p className="text-slate-400 text-sm leading-relaxed">Download all your journal entries and AI insights in PDF or CSV format for backup.</p>
          </div>
          <div className="space-y-3">
             <button className="w-full py-3.5 bg-white text-slate-900 rounded-xl font-bold text-sm hover:bg-slate-100 transition-all">
               Export as PDF
             </button>
             <button className="w-full py-3.5 bg-white/10 text-white rounded-xl font-bold text-sm hover:bg-white/20 transition-all border border-white/10">
               Export as CSV
             </button>
          </div>
        </div>
      </div>

      <div className="text-center pt-8">
        <p className="text-slate-400 text-sm flex items-center justify-center gap-1.5 font-medium">
          Built with <Heart size={14} className="text-rose-400 fill-rose-400" /> by Lumina AI • v1.0.4
        </p>
      </div>
    </div>
  );
};

export default Settings;
