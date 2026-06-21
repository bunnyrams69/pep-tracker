import React, { useState } from 'react';
import type { AppState, LeetCodeProblem } from '../types/store';
import {
  Code2,
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  Target,
  FileText,
  Calendar,
  BarChart2,
  TrendingUp,
  Tag
} from 'lucide-react';

interface LeetCodeTabProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export const LeetCodeTab: React.FC<LeetCodeTabProps> = ({ state, setState }) => {
  // Form State
  const [title, setTitle] = useState('');
  const [difficulty, setDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Easy');
  const [topicTag, setTopicTag] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [link, setLink] = useState('');

  // Editing state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDifficulty, setEditDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Easy');
  const [editTopicTag, setEditTopicTag] = useState('');
  const [editDate, setEditDate] = useState('');
  const [editLink, setEditLink] = useState('');

  // Target Goal State
  const [targetGoal, setTargetGoal] = useState(state.leetcodeTarget);
  const [isEditingGoal, setIsEditingGoal] = useState(false);

  // Suggested Tags for auto-completion / dropdown
  const suggestedTags = [
    'Arrays', 'Strings', 'Hashmaps', 'Linked Lists', 'Stacks & Queues',
    'Trees', 'Graphs', 'Heaps', 'Two Pointers', 'Sliding Window',
    'Binary Search', 'Recursion & Backtracking', 'Dynamic Programming',
    'Greedy', 'Bit Manipulation', 'Math'
  ];

  // Running totals by difficulty
  const counts = state.leetcodeProblems.reduce(
    (acc, prob) => {
      acc[prob.difficulty] = (acc[prob.difficulty] || 0) + 1;
      acc.Total += 1;
      return acc;
    },
    { Easy: 0, Medium: 0, Hard: 0, Total: 0 }
  );

  // Submit new problem
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    let formattedLink = link.trim();
    if (formattedLink && !/^https?:\/\//i.test(formattedLink)) {
      formattedLink = 'https://' + formattedLink;
    }

    const newProblem: LeetCodeProblem = {
      id: `lc_${Date.now()}`,
      title: title.trim(),
      difficulty,
      topicTag: topicTag.trim() || 'General',
      date,
      link: formattedLink
    };

    setState((prev) => ({
      ...prev,
      leetcodeProblems: [newProblem, ...prev.leetcodeProblems]
    }));

    // Reset Form
    setTitle('');
    setTopicTag('');
    setLink('');
    setDifficulty('Easy');
    setDate(new Date().toISOString().split('T')[0]);
  };

  // Start Editing
  const startEdit = (prob: LeetCodeProblem) => {
    setEditingId(prob.id);
    setEditTitle(prob.title);
    setEditDifficulty(prob.difficulty);
    setEditTopicTag(prob.topicTag);
    setEditDate(prob.date);
    setEditLink(prob.link);
  };

  // Save Edit
  const saveEdit = (id: string) => {
    if (!editTitle.trim()) return;

    let formattedLink = editLink.trim();
    if (formattedLink && !/^https?:\/\//i.test(formattedLink)) {
      formattedLink = 'https://' + formattedLink;
    }

    setState((prev) => {
      const updated = prev.leetcodeProblems.map((prob) => {
        if (prob.id === id) {
          return {
            ...prob,
            title: editTitle.trim(),
            difficulty: editDifficulty,
            topicTag: editTopicTag.trim() || 'General',
            date: editDate,
            link: formattedLink
          };
        }
        return prob;
      });
      return { ...prev, leetcodeProblems: updated };
    });

    setEditingId(null);
  };

  // Delete problem
  const handleDelete = (id: string) => {
    setState((prev) => ({
      ...prev,
      leetcodeProblems: prev.leetcodeProblems.filter((p) => p.id !== id)
    }));
  };

  // Update target goal
  const handleSaveGoal = () => {
    const val = parseInt(targetGoal.toString(), 10);
    if (isNaN(val) || val < 1) return;

    setState((prev) => ({ ...prev, leetcodeTarget: val }));
    setIsEditingGoal(false);
  };

  // Data processing for Topic Tag breakdown
  const tagBreakdown = state.leetcodeProblems.reduce((acc: { [key: string]: number }, p) => {
    acc[p.topicTag] = (acc[p.topicTag] || 0) + 1;
    return acc;
  }, {});

  const sortedTags = Object.entries(tagBreakdown)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6); // Top 6 tags for charts

  // Data processing for Cumulative Line Chart over time
  const getCumulativeData = () => {
    const sortedProblems = [...state.leetcodeProblems].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    const datesMap: { [key: string]: number } = {};
    sortedProblems.forEach((p) => {
      datesMap[p.date] = (datesMap[p.date] || 0) + 1;
    });

    let runningTotal = 0;
    const chartData = Object.entries(datesMap)
      .map(([dateKey, count]) => {
        runningTotal += count;
        return { date: dateKey, val: runningTotal };
      })
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    return chartData;
  };

  const cumulativeData = getCumulativeData();

  // SVG Chart Layout math
  const renderLineChart = () => {
    if (cumulativeData.length === 0) {
      return (
        <div className="h-48 flex items-center justify-center border border-dashed border-slate-800 rounded-xl">
          <p className="text-xs text-slate-500 italic">No historical solve path to plot. Add solved items.</p>
        </div>
      );
    }

    const width = 500;
    const height = 150;
    const padding = 20;

    const xMax = width - padding * 2;
    const yMax = height - padding * 2;

    const values = cumulativeData.map((d) => d.val);
    const maxVal = Math.max(...values, targetGoal);
    const minVal = 0;

    // Convert dates to coordinates
    const points = cumulativeData.map((d, index) => {
      const x = padding + (index / Math.max(cumulativeData.length - 1, 1)) * xMax;
      const y = padding + yMax - ((d.val - minVal) / (maxVal - minVal)) * yMax;
      return { x, y, ...d };
    });

    // Draw lines
    const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
    // Draw fill gradient area
    const fillPath = points.length > 0 
      ? `${linePath} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`
      : '';

    // Draw Target Line
    const targetY = padding + yMax - ((targetGoal - minVal) / (maxVal - minVal)) * yMax;

    return (
      <div className="relative">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible select-none">
          {/* Gradients */}
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="#1e293b" strokeDasharray="3" />
          <line x1={padding} y1={padding + yMax / 2} x2={width - padding} y2={padding + yMax / 2} stroke="#1e293b" strokeDasharray="3" />
          <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#1e293b" />

          {/* Target Line */}
          {targetY >= padding && targetY <= height - padding && (
            <g>
              <line x1={padding} y1={targetY} x2={width - padding} y2={targetY} stroke="#f43f5e" strokeDasharray="4" strokeWidth="1.5" />
              <text x={width - padding - 60} y={targetY - 5} fill="#f43f5e" className="text-[8px] font-bold">Goal Target ({targetGoal})</text>
            </g>
          )}

          {/* Area Fill */}
          {fillPath && <path d={fillPath} fill="url(#chartGradient)" />}

          {/* Path Line */}
          {linePath && <path d={linePath} fill="none" stroke="#818cf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />}

          {/* Interactive circles */}
          {points.map((p, i) => (
            <g key={i} className="group/dot cursor-pointer">
              <circle cx={p.x} cy={p.y} r="3" fill="#6366f1" stroke="#f8fafc" strokeWidth="1" />
              <circle cx={p.x} cy={p.y} r="8" fill="#6366f1" className="opacity-0 group-hover/dot:opacity-20 transition-opacity" />
              <title>{`${p.date}: ${p.val} solved`}</title>
            </g>
          ))}

          {/* Y Axis labels */}
          <text x={padding - 5} y={padding + 4} fill="#64748b" className="text-[8px] text-right font-semibold" textAnchor="end">{Math.round(maxVal)}</text>
          <text x={padding - 5} y={height - padding + 3} fill="#64748b" className="text-[8px] text-right font-semibold" textAnchor="end">0</text>

          {/* X Axis dates (Start, End) */}
          {cumulativeData.length > 0 && (
            <>
              <text x={padding} y={height - padding + 12} fill="#64748b" className="text-[8px] font-semibold">{cumulativeData[0].date}</text>
              <text x={width - padding} y={height - padding + 12} fill="#64748b" className="text-[8px] font-semibold" textAnchor="end">{cumulativeData[cumulativeData.length - 1].date}</text>
            </>
          )}
        </svg>
      </div>
    );
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Panel */}
      <div className="glass-panel p-6 rounded-2xl flex flex-col lg:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold font-sans text-white tracking-tight flex items-center gap-2">
            <Code2 className="h-6 w-6 text-indigo-400" />
            MAANG LeetCode Practice Log
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Build your problem-solving depth. Track Easy, Medium, and Hard milestones toward target recruitment goals.
          </p>
        </div>

        {/* Dynamic Goal Target Setting */}
        <div className="flex items-center gap-3 bg-slate-900/60 p-4 rounded-xl border border-slate-800 shrink-0">
          <Target className="h-5 w-5 text-red-400" />
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Practice Goal</span>
            {isEditingGoal ? (
              <div className="flex items-center gap-1.5 mt-0.5">
                <input
                  type="number"
                  value={targetGoal}
                  onChange={(e) => setTargetGoal(Number(e.target.value))}
                  className="w-20 py-0.5 px-1.5 text-xs bg-slate-950 border border-slate-700 rounded text-slate-100 focus:outline-none focus:border-indigo-500"
                />
                <button onClick={handleSaveGoal} className="p-1 hover:bg-slate-800 text-emerald-400 rounded">
                  <Check className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-base font-extrabold text-white">{state.leetcodeTarget} Problems</span>
                <button
                  onClick={() => setIsEditingGoal(true)}
                  className="p-1 hover:bg-slate-800/80 text-slate-400 hover:text-slate-200 rounded"
                >
                  <Edit2 className="h-3 w-3" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Grid of counters & Charts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Difficulty Breakdowns */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider text-slate-400">Total Solved</h3>
          
          <div className="space-y-4 flex-1 flex flex-col justify-center">
            {/* Easy */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-emerald-400">Easy</span>
                <span className="text-slate-350">{counts.Easy} solved</span>
              </div>
              <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-900">
                <div
                  className="bg-emerald-400 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${counts.Total > 0 ? (counts.Easy / counts.Total) * 100 : 0}%` }}
                />
              </div>
            </div>

            {/* Medium */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-amber-400">Medium</span>
                <span className="text-slate-350">{counts.Medium} solved</span>
              </div>
              <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-900">
                <div
                  className="bg-amber-400 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${counts.Total > 0 ? (counts.Medium / counts.Total) * 100 : 0}%` }}
                />
              </div>
            </div>

            {/* Hard */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-rose-400">Hard</span>
                <span className="text-slate-350">{counts.Hard} solved</span>
              </div>
              <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-900">
                <div
                  className="bg-rose-400 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${counts.Total > 0 ? (counts.Hard / counts.Total) * 100 : 0}%` }}
                />
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 flex justify-between items-center text-xs">
            <span className="text-slate-400 font-medium">Cumulative Total:</span>
            <span className="font-extrabold text-white text-base">
              {counts.Total} <span className="text-xs text-slate-500 font-normal">/ {state.leetcodeTarget}</span>
            </span>
          </div>
        </div>

        {/* Topic Tag Breakdown Card */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <BarChart2 className="h-4 w-4 text-indigo-400" />
            Top Domain Topics
          </h3>

          <div className="space-y-3 flex-1 flex flex-col justify-center">
            {sortedTags.length === 0 ? (
              <p className="text-xs text-slate-500 italic text-center py-6">No topics parsed yet.</p>
            ) : (
              sortedTags.map(([tag, val]) => (
                <div key={tag} className="space-y-1">
                  <div className="flex justify-between text-[11px] font-medium text-slate-300">
                    <span className="truncate">{tag}</span>
                    <span className="font-bold text-indigo-400 shrink-0">{val} problems</span>
                  </div>
                  <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-900">
                    <div
                      className="bg-gradient-to-r from-indigo-500 to-indigo-400 h-1.5 rounded-full transition-all duration-300"
                      style={{ width: `${(val / counts.Total) * 100}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Historical Solve Path Line Chart */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <TrendingUp className="h-4 w-4 text-indigo-400" />
            Practice Path Over Time
          </h3>
          <div className="flex-1 flex flex-col justify-center">
            {renderLineChart()}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Solved Problems Log (List) */}
        <div className="glass-panel p-6 rounded-2xl xl:col-span-2 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <FileText className="h-5 w-5 text-indigo-400" />
            Solved Problem History
          </h3>

          <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
            {state.leetcodeProblems.length === 0 ? (
              <p className="text-xs text-slate-500 italic p-6 text-center border border-dashed border-slate-800 rounded-2xl">
                You haven't logged any solved problems yet. Get started by typing on the right!
              </p>
            ) : (
              state.leetcodeProblems.map((prob) => {
                const isEditing = editingId === prob.id;
                const badgeColor =
                  prob.difficulty === 'Easy'
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                    : prob.difficulty === 'Medium'
                    ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                    : 'bg-rose-500/10 text-rose-400 border-rose-500/20';

                return (
                  <div
                    key={prob.id}
                    className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-850 hover:border-slate-800/80 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    {isEditing ? (
                      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          placeholder="Problem Title"
                          className="py-1 px-2 bg-slate-950 border border-slate-700 rounded text-slate-100"
                        />
                        <select
                          value={editDifficulty}
                          onChange={(e) => setEditDifficulty(e.target.value as any)}
                          className="py-1 px-2 bg-slate-950 border border-slate-700 rounded text-slate-100"
                        >
                          <option value="Easy">Easy</option>
                          <option value="Medium">Medium</option>
                          <option value="Hard">Hard</option>
                        </select>
                        <input
                          type="text"
                          value={editTopicTag}
                          onChange={(e) => setEditTopicTag(e.target.value)}
                          placeholder="Topic Tag"
                          className="py-1 px-2 bg-slate-950 border border-slate-700 rounded text-slate-100"
                        />
                        <input
                          type="date"
                          value={editDate}
                          onChange={(e) => setEditDate(e.target.value)}
                          className="py-1 px-2 bg-slate-950 border border-slate-700 rounded text-slate-100"
                        />
                        <input
                          type="text"
                          value={editLink}
                          onChange={(e) => setEditLink(e.target.value)}
                          placeholder="LeetCode Link"
                          className="sm:col-span-2 py-1 px-2 bg-slate-950 border border-slate-700 rounded text-slate-100"
                        />
                      </div>
                    ) : (
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex items-center flex-wrap gap-2.5">
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${badgeColor}`}>
                            {prob.difficulty}
                          </span>
                          <h4 className="text-sm font-bold text-white truncate max-w-xs">{prob.title}</h4>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-slate-400">
                          <span className="flex items-center gap-1 text-[11px] bg-slate-950 px-2 py-0.5 rounded border border-slate-800 text-slate-350">
                            <Tag className="h-3 w-3 text-indigo-400" />
                            {prob.topicTag}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5 text-slate-500" />
                            {prob.date}
                          </span>
                          {prob.link && (
                            <a
                              href={prob.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-indigo-400 hover:text-indigo-350 underline"
                            >
                              LeetCode Link
                            </a>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-1.5 shrink-0 justify-end">
                      {isEditing ? (
                        <>
                          <button
                            onClick={() => saveEdit(prob.id)}
                            className="p-2 text-emerald-400 hover:bg-slate-850 rounded-lg"
                          >
                            <Check className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="p-2 text-slate-450 hover:bg-slate-850 rounded-lg"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => startEdit(prob)}
                            className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-all"
                            title="Edit entry"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(prob.id)}
                            className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-950/20 rounded-lg transition-all"
                            title="Delete entry"
                          >
                            <Trash2 className="h-4 w-4" />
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

        {/* Add Solved Problem Form Card */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between">
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2 pb-2 border-b border-slate-800">
              <Plus className="h-5 w-5 text-indigo-400" />
              Log Solved Problem
            </h3>

            {/* Title */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Problem Title</label>
              <input
                type="text"
                required
                placeholder="e.g. Two Sum"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full py-2 px-3 text-xs rounded-xl glass-input placeholder-slate-500 text-slate-200"
              />
            </div>

            {/* Difficulty Toggle */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Difficulty</label>
              <div className="grid grid-cols-3 gap-2">
                {(['Easy', 'Medium', 'Hard'] as const).map((diff) => (
                  <button
                    key={diff}
                    type="button"
                    onClick={() => setDifficulty(diff)}
                    className={`py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                      difficulty === diff
                        ? diff === 'Easy'
                          ? 'bg-emerald-950/50 text-emerald-400 border-emerald-500/40 shadow-sm'
                          : diff === 'Medium'
                          ? 'bg-amber-950/50 text-amber-400 border-amber-500/40 shadow-sm'
                          : 'bg-rose-950/50 text-rose-400 border-rose-500/40 shadow-sm'
                        : 'bg-slate-950 text-slate-450 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>

            {/* Topic Tag Selector */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Topic Tag</label>
              <input
                type="text"
                placeholder="e.g. Arrays"
                value={topicTag}
                onChange={(e) => setTopicTag(e.target.value)}
                list="topic-suggestions"
                className="w-full py-2 px-3 text-xs rounded-xl glass-input placeholder-slate-500 text-slate-200"
              />
              <datalist id="topic-suggestions">
                {suggestedTags.map((tag) => (
                  <option key={tag} value={tag} />
                ))}
              </datalist>
            </div>

            {/* Date Solved */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Date Solved</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full py-2 px-3 text-xs rounded-xl glass-input text-slate-200"
              />
            </div>

            {/* Problem URL Link */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Problem URL Link</label>
              <input
                type="text"
                placeholder="e.g. leetcode.com/problems/two-sum"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                className="w-full py-2 px-3 text-xs rounded-xl glass-input placeholder-slate-500 text-slate-200"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] text-white font-semibold rounded-xl text-xs shadow-lg shadow-indigo-550/10 transition-all flex items-center justify-center gap-1.5 pt-3"
            >
              <Plus className="h-4 w-4" />
              Log Solved Problem
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
