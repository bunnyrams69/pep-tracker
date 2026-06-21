import React, { useState } from 'react';
import type { AppState, TimeLog } from '../types/store';
import {
  Clock,
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  BarChart2,
  Calendar
} from 'lucide-react';

interface TimeLogTabProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export const TimeLogTab: React.FC<TimeLogTabProps> = ({ state, setState }) => {
  // Form State
  const [weekEnding, setWeekEnding] = useState('');
  const [dsaHours, setDsaHours] = useState('');
  const [projectHours, setProjectHours] = useState('');
  const [freelanceHours, setFreelanceHours] = useState('');

  // Editing state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editWeekEnding, setEditWeekEnding] = useState('');
  const [editDsaHours, setEditDsaHours] = useState('');
  const [editProjectHours, setEditProjectHours] = useState('');
  const [editFreelanceHours, setEditFreelanceHours] = useState('');

  // Targets
  const dsaTarget = 9; // 8-10 hours
  const projectTarget = 5.5; // 5-6 hours
  const freelanceTarget = 5.0; // business/freelance target

  // Autofill Sunday Helper
  React.useEffect(() => {
    // Default weekEnding to the coming Sunday
    const today = new Date();
    const day = today.getDay();
    const diff = day === 0 ? 0 : 7 - day;
    const sunday = new Date(today);
    sunday.setDate(today.getDate() + diff);
    setWeekEnding(sunday.toISOString().split('T')[0]);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!weekEnding) return;

    const newLog: TimeLog = {
      id: `time_${Date.now()}`,
      weekEnding,
      dsaHours: Number(dsaHours) || 0,
      projectHours: Number(projectHours) || 0,
      freelanceHours: Number(freelanceHours) || 0
    };

    setState((prev) => {
      // Avoid duplicate logs for the same weekEnding; if it exists, overwrite it or ask user.
      // Let's replace if already exists to keep it simple and clean, or just append.
      const filtered = prev.timeLogs.filter((log) => log.weekEnding !== weekEnding);
      return {
        ...prev,
        timeLogs: [newLog, ...filtered].sort(
          (a, b) => new Date(b.weekEnding).getTime() - new Date(a.weekEnding).getTime()
        )
      };
    });

    // Clear hours inputs, keep weekEnding
    setDsaHours('');
    setProjectHours('');
    setFreelanceHours('');
  };

  const startEdit = (log: TimeLog) => {
    setEditingId(log.id);
    setEditWeekEnding(log.weekEnding);
    setEditDsaHours(log.dsaHours.toString());
    setEditProjectHours(log.projectHours.toString());
    setEditFreelanceHours(log.freelanceHours.toString());
  };

  const saveEdit = (id: string) => {
    if (!editWeekEnding) return;

    setState((prev) => {
      const updated = prev.timeLogs.map((log) => {
        if (log.id === id) {
          return {
            ...log,
            weekEnding: editWeekEnding,
            dsaHours: Number(editDsaHours) || 0,
            projectHours: Number(editProjectHours) || 0,
            freelanceHours: Number(editFreelanceHours) || 0
          };
        }
        return log;
      });
      return {
        ...prev,
        timeLogs: updated.sort((a, b) => new Date(b.weekEnding).getTime() - new Date(a.weekEnding).getTime())
      };
    });

    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    setState((prev) => ({
      ...prev,
      timeLogs: prev.timeLogs.filter((log) => log.id !== id)
    }));
  };

  // Get last 6 logs for charting, sort chronologically
  const chartLogs = [...state.timeLogs]
    .sort((a, b) => new Date(a.weekEnding).getTime() - new Date(b.weekEnding).getTime())
    .slice(-6);

  const renderBarChart = () => {
    if (chartLogs.length === 0) {
      return (
        <div className="h-48 flex items-center justify-center border border-dashed border-slate-800 rounded-xl">
          <p className="text-xs text-slate-500 italic">No time logs logged yet. Track a week on the right.</p>
        </div>
      );
    }

    const width = 500;
    const height = 200;
    const padding = 30;

    const xMax = width - padding * 2;
    const yMax = height - padding * 2;

    const maxHours = Math.max(
      ...chartLogs.map((l) => l.dsaHours + l.projectHours + l.freelanceHours),
      dsaTarget + projectTarget + freelanceTarget
    );

    const barWidth = Math.min(30, xMax / (chartLogs.length * 1.5));
    const step = chartLogs.length > 1 ? xMax / (chartLogs.length - 1) : xMax;

    return (
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible select-none">
        {/* Y Axis Grid lines */}
        <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="#1e293b" strokeDasharray="3" />
        <line x1={padding} y1={padding + yMax / 2} x2={width - padding} y2={padding + yMax / 2} stroke="#1e293b" strokeDasharray="3" />
        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#1e293b" />

        {/* Stacked bars */}
        {chartLogs.map((log, index) => {
          const x = padding + index * step - barWidth / 2;
          const scale = yMax / maxHours;

          const hDSA = log.dsaHours * scale;
          const hProj = log.projectHours * scale;
          const hFree = log.freelanceHours * scale;

          // Coordinates
          const yBase = height - padding;
          const yDSA = yBase - hDSA;
          const yProj = yDSA - hProj;
          const yFree = yProj - hFree;

          // Formatting date (MM-DD)
          const formattedDate = log.weekEnding.slice(5); // e.g. "07-06"

          return (
            <g key={log.id} className="group/bar cursor-pointer">
              {/* DSA Bar Segment */}
              {hDSA > 0 && (
                <rect
                  x={x}
                  y={yDSA}
                  width={barWidth}
                  height={hDSA}
                  fill="#6366f1" // indigo
                  className="hover:opacity-90 transition-opacity"
                  rx="1.5"
                />
              )}
              {/* Project Bar Segment */}
              {hProj > 0 && (
                <rect
                  x={x}
                  y={yProj}
                  width={barWidth}
                  height={hProj}
                  fill="#a855f7" // purple
                  className="hover:opacity-90 transition-opacity"
                  rx="1.5"
                />
              )}
              {/* Freelance Bar Segment */}
              {hFree > 0 && (
                <rect
                  x={x}
                  y={yFree}
                  width={barWidth}
                  height={hFree}
                  fill="#14b8a6" // teal
                  className="hover:opacity-90 transition-opacity"
                  rx="1.5"
                />
              )}

              {/* Labels below */}
              <text
                x={x + barWidth / 2}
                y={height - padding + 15}
                fill="#64748b"
                className="text-[9px] font-bold"
                textAnchor="middle"
              >
                {formattedDate}
              </text>

              {/* Tooltip on hover */}
              <title>{`Week ending: ${log.weekEnding}\nDSA: ${log.dsaHours}h\nProject: ${log.projectHours}h\nFreelance: ${log.freelanceHours}h\nTotal: ${(log.dsaHours + log.projectHours + log.freelanceHours).toFixed(1)}h`}</title>
            </g>
          );
        })}

        {/* Y Axis ticks */}
        <text x={padding - 8} y={padding + 4} fill="#64748b" className="text-[8px] font-bold" textAnchor="end">{Math.round(maxHours)}h</text>
        <text x={padding - 8} y={height - padding + 3} fill="#64748b" className="text-[8px] font-bold" textAnchor="end">0h</text>
      </svg>
    );
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold font-sans text-white tracking-tight flex items-center gap-2">
            <Clock className="h-6 w-6 text-indigo-400" />
            Weekly Time Logger
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Log time targets across study streams. Maintain targets: DSA (8-10h) | Projects (5-6h) | Professional.
          </p>
        </div>

        {/* Time targets info */}
        <div className="flex flex-wrap gap-3">
          <div className="bg-indigo-950/20 border border-indigo-500/20 px-3 py-1.5 rounded-xl text-xs flex items-center gap-2">
            <div className="h-2.5 w-2.5 bg-indigo-500 rounded-full" />
            <span className="text-slate-300 font-semibold">DSA: {dsaTarget}h Target</span>
          </div>
          <div className="bg-purple-950/20 border border-purple-500/20 px-3 py-1.5 rounded-xl text-xs flex items-center gap-2">
            <div className="h-2.5 w-2.5 bg-purple-500 rounded-full" />
            <span className="text-slate-300 font-semibold">Projects: {projectTarget}h Target</span>
          </div>
          <div className="bg-teal-950/20 border border-teal-500/20 px-3 py-1.5 rounded-xl text-xs flex items-center gap-2">
            <div className="h-2.5 w-2.5 bg-teal-500 rounded-full" />
            <span className="text-slate-300 font-semibold">Freelance: {freelanceTarget}h Target</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Time Chart and List */}
        <div className="lg:col-span-2 space-y-6">
          {/* Bar Chart Panel */}
          <div className="glass-panel p-6 rounded-2xl space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <BarChart2 className="h-4 w-4 text-indigo-400" />
              Hours Stack Comparison (Last 6 Weeks)
            </h3>
            {renderBarChart()}
          </div>

          {/* Time logs history list */}
          <div className="glass-panel p-6 rounded-2xl space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-indigo-400" />
              Historical Time Logs
            </h3>

            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {state.timeLogs.length === 0 ? (
                <p className="text-xs text-slate-500 italic p-6 text-center border border-dashed border-slate-800 rounded-2xl">
                  No weekly hours logged yet. Submit a weekly breakdown on the right to start tracking.
                </p>
              ) : (
                state.timeLogs.map((log) => {
                  const isEditing = editingId === log.id;
                  const total = log.dsaHours + log.projectHours + log.freelanceHours;

                  return (
                    <div
                      key={log.id}
                      className="p-4 rounded-xl bg-slate-905/60 border border-slate-850 hover:border-slate-800 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      {isEditing ? (
                        <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                          <div className="col-span-2 md:col-span-1 space-y-1">
                            <label className="text-[10px] text-slate-400">Week Ending</label>
                            <input
                              type="date"
                              value={editWeekEnding}
                              onChange={(e) => setEditWeekEnding(e.target.value)}
                              className="w-full py-1 px-2 bg-slate-950 border border-slate-700 rounded text-slate-100"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] text-slate-400">DSA Hours</label>
                            <input
                              type="number"
                              step="0.5"
                              value={editDsaHours}
                              onChange={(e) => setEditDsaHours(e.target.value)}
                              className="w-full py-1 px-2 bg-slate-950 border border-slate-700 rounded text-slate-100"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] text-slate-400">Project Hours</label>
                            <input
                              type="number"
                              step="0.5"
                              value={editProjectHours}
                              onChange={(e) => setEditProjectHours(e.target.value)}
                              className="w-full py-1 px-2 bg-slate-950 border border-slate-700 rounded text-slate-100"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] text-slate-400">Freelance Hours</label>
                            <input
                              type="number"
                              step="0.5"
                              value={editFreelanceHours}
                              onChange={(e) => setEditFreelanceHours(e.target.value)}
                              className="w-full py-1 px-2 bg-slate-950 border border-slate-700 rounded text-slate-100"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="flex-1 flex flex-col md:flex-row md:items-center justify-between gap-4">
                          {/* Date and total */}
                          <div>
                            <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                              Week ending: {log.weekEnding}
                            </h4>
                            <span className="text-xs text-slate-400 font-medium mt-0.5 block">
                              Total Hours: <span className="text-indigo-400 font-bold">{total.toFixed(1)}h</span>
                            </span>
                          </div>

                          {/* Individual Category stats */}
                          <div className="flex flex-wrap gap-4 text-xs font-semibold">
                            <span className="text-indigo-300">
                              DSA: <span className="text-white">{log.dsaHours}h</span>
                            </span>
                            <span className="text-purple-300">
                              Coding Depth: <span className="text-white">{log.projectHours}h</span>
                            </span>
                            <span className="text-teal-300">
                              Freelance: <span className="text-white">{log.freelanceHours}h</span>
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Controls */}
                      <div className="flex items-center gap-1 shrink-0 justify-end">
                        {isEditing ? (
                          <>
                            <button
                              onClick={() => saveEdit(log.id)}
                              className="p-1.5 text-emerald-400 hover:bg-slate-800 rounded-lg"
                            >
                              <Check className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              className="p-1.5 text-slate-400 hover:bg-slate-800 rounded-lg"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => startEdit(log)}
                              className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-colors"
                              title="Edit time entry"
                            >
                              <Edit2 className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => handleDelete(log.id)}
                              className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-955/20 rounded-lg transition-colors"
                              title="Delete time entry"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Log form */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between">
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2 pb-2 border-b border-slate-800">
              <Plus className="h-5 w-5 text-indigo-400" />
              Log Current Week
            </h3>

            {/* Week ending sunday */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Week Ending (Sunday)</label>
              <input
                type="date"
                required
                value={weekEnding}
                onChange={(e) => setWeekEnding(e.target.value)}
                className="w-full py-2 px-3 text-xs rounded-xl glass-input text-slate-200"
              />
            </div>

            {/* DSA Hours */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">DSA Preparation Hours</label>
              <input
                type="number"
                step="0.5"
                min="0"
                max="168"
                required
                placeholder="e.g. 9.5"
                value={dsaHours}
                onChange={(e) => setDsaHours(e.target.value)}
                className="w-full py-2 px-3 text-xs rounded-xl glass-input placeholder-slate-500 text-slate-200"
              />
              <span className="text-[10px] text-indigo-400">Target: 8 - 10 hours/week</span>
            </div>

            {/* Coding Depth Hours */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Coding Depth & Projects</label>
              <input
                type="number"
                step="0.5"
                min="0"
                max="168"
                required
                placeholder="e.g. 6.0"
                value={projectHours}
                onChange={(e) => setProjectHours(e.target.value)}
                className="w-full py-2 px-3 text-xs rounded-xl glass-input placeholder-slate-500 text-slate-200"
              />
              <span className="text-[10px] text-purple-400">Target: 5 - 6 hours/week (diabetes chatbot/AI projects)</span>
            </div>

            {/* Business / Freelance Hours */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Business & Freelance</label>
              <input
                type="number"
                step="0.5"
                min="0"
                max="168"
                required
                placeholder="e.g. 5.0"
                value={freelanceHours}
                onChange={(e) => setFreelanceHours(e.target.value)}
                className="w-full py-2 px-3 text-xs rounded-xl glass-input placeholder-slate-500 text-slate-200"
              />
              <span className="text-[10px] text-teal-400">Target: Remainder focus (cold email pipelines,TTS)</span>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] text-white font-semibold rounded-xl text-xs shadow-lg shadow-indigo-900/10 transition-all flex items-center justify-center gap-1.5 pt-3"
            >
              <Plus className="h-4 w-4" />
              Save Time Log
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
