import React from 'react';
import {
  LayoutDashboard,
  Milestone,
  BookOpen,
  Code2,
  Clock,
  FileText,
  Briefcase,
  GraduationCap,
  Sparkles,
  RefreshCw,
  Download,
  Upload
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  overallProgress: number;
  onReset: () => void;
  onExport: () => void;
  onImport: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  overallProgress,
  onReset,
  onExport,
  onImport
}) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'phases', label: 'Phase Tracker', icon: Milestone },
    { id: 'topics', label: 'Topic Checklist', icon: BookOpen },
    { id: 'leetcode', label: 'LeetCode Tracker', icon: Code2 },
    { id: 'time_log', label: 'Weekly Time Log', icon: Clock },
    { id: 'resume', label: 'Resume Checklist', icon: FileText },
    { id: 'applications', label: 'Application Tracker', icon: Briefcase },
  ];

  return (
    <aside className="w-full lg:w-72 flex flex-col shrink-0 glass-panel lg:h-screen lg:sticky lg:top-0 border-r border-slate-800 text-slate-300">
      {/* Header / Brand */}
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <div className="p-2.5 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-xl shadow-lg shadow-indigo-500/20 text-white">
          <GraduationCap className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-xl font-bold font-sans tracking-tight text-white flex items-center gap-1.5">
            Prep Tracker
            <Sparkles className="h-4 w-4 text-purple-400 animate-pulse-subtle" />
          </h1>
          <p className="text-xs text-slate-400 font-medium">Gunda Ganesh • Sathyabama CSE</p>
        </div>
      </div>

      {/* Progress Ring and Summary */}
      <div className="p-5 border-b border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Overall Progress</span>
          <span className="text-sm font-bold text-indigo-400">{Math.round(overallProgress)}%</span>
        </div>
        <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
          <div
            className="bg-gradient-to-r from-purple-500 to-indigo-500 h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${overallProgress}%` }}
          />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-600/90 to-purple-600/90 text-white shadow-md shadow-indigo-900/30'
                  : 'hover:bg-slate-800/60 hover:text-slate-100 text-slate-400'
              }`}
            >
              <Icon className={`h-5 w-5 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Action Footer */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/45 space-y-2">
        <div className="flex items-center gap-2">
          {/* Export JSON Button */}
          <button
            onClick={onExport}
            className="flex-1 flex items-center justify-center gap-2 py-2 px-3 text-xs bg-slate-900 hover:bg-slate-800 text-slate-300 font-medium rounded-lg border border-slate-800 transition-colors"
            title="Export data as backup JSON"
          >
            <Download className="h-3.5 w-3.5" />
            Export Data
          </button>

          {/* Import JSON Button */}
          <label className="flex-1 flex items-center justify-center gap-2 py-2 px-3 text-xs bg-slate-900 hover:bg-slate-800 text-slate-300 font-medium rounded-lg border border-slate-800 transition-colors cursor-pointer" title="Import data from JSON backup">
            <Upload className="h-3.5 w-3.5" />
            <span>Import</span>
            <input
              type="file"
              accept=".json"
              onChange={onImport}
              className="hidden"
            />
          </label>
        </div>

        {/* Reset Button */}
        <button
          onClick={onReset}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 text-xs bg-red-950/40 hover:bg-red-950/70 text-red-300 font-medium rounded-lg border border-red-900/50 transition-colors"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Reset All Data
        </button>
      </div>
    </aside>
  );
};
