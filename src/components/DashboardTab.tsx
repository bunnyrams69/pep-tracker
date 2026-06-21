import React, { useState } from 'react';
import type { AppState } from '../types/store';
import {
  Calendar,
  Flame,
  Award,
  Clock,
  BookCheck,
  CheckCircle,
  TrendingUp,
  AlertCircle
} from 'lucide-react';

interface DashboardTabProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export const DashboardTab: React.FC<DashboardTabProps> = ({ state, setState }) => {
  // 1. Calculate Countdown to Graduation
  const getDaysRemaining = (targetDateStr: string): number => {
    const target = new Date(targetDateStr);
    const today = new Date();
    // Reset hours to compare dates only
    target.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    const diffTime = target.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  const gradDays = getDaysRemaining(state.graduationDate);

  // 2. Identify Current Phase based on current date
  const todayStr = new Date().toISOString().split('T')[0];
  const getCurrentPhaseId = (): number => {
    for (const phase of state.phases) {
      if (todayStr <= phase.deadline) {
        return phase.id;
      }
    }
    return 4; // default to last phase if all deadlines passed
  };

  const currentPhaseId = getCurrentPhaseId();
  const currentPhase = state.phases.find((p) => p.id === currentPhaseId) || state.phases[0];

  // 3. Overall Completion Percentage
  // LeetCode Progress: cap at 100%
  const totalLeetCodeSolved = state.leetcodeProblems.length;
  const leetCodePercent = Math.min((totalLeetCodeSolved / state.leetcodeTarget) * 100, 100);

  // Subtopics Checked
  let totalSubtopics = 0;
  let checkedSubtopics = 0;
  state.topics.forEach((topic) => {
    topic.subtopics.forEach((st) => {
      totalSubtopics++;
      if (st.checked) checkedSubtopics++;
    });
  });
  const subtopicsPercent = totalSubtopics > 0 ? (checkedSubtopics / totalSubtopics) * 100 : 0;

  // Phase Deliverables Checked
  let totalPhaseItems = 0;
  let checkedPhaseItems = 0;
  state.phases.forEach((phase) => {
    phase.items.forEach((item) => {
      totalPhaseItems++;
      if (item.checked) checkedPhaseItems++;
    });
  });
  const phasesPercent = totalPhaseItems > 0 ? (checkedPhaseItems / totalPhaseItems) * 100 : 0;

  // Weighted overall progress
  // 30% DSA, 30% Topics, 40% Phase Checklist
  const overallProgress = leetCodePercent * 0.3 + subtopicsPercent * 0.3 + phasesPercent * 0.4;

  // 4. Daily Streak Logic
  const getTodayString = () => new Date().toISOString().split('T')[0];
  const getYesterdayString = () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return yesterday.toISOString().split('T')[0];
  };

  const today = getTodayString();
  const yesterday = getYesterdayString();

  const todayLog = state.dailyStudyLogs?.find((l) => l.date === today);
  const [studyFocus, setStudyFocus] = useState(todayLog?.focus || '');

  // Keep studyFocus in sync if state updates
  React.useEffect(() => {
    if (todayLog) {
      setStudyFocus(todayLog.focus);
    } else {
      setStudyFocus('');
    }
  }, [todayLog]);

  // Streak verification on render
  React.useEffect(() => {
    // If lastCheckInDate is not today and not yesterday, and dailyStreak > 0, reset streak to 0
    if (state.lastCheckInDate && state.lastCheckInDate !== today && state.lastCheckInDate !== yesterday) {
      if (state.dailyStreak > 0) {
        setState((prev) => ({
          ...prev,
          dailyStreak: 0
        }));
      }
    }
  }, [state.lastCheckInDate, state.dailyStreak, today, yesterday, setState]);

  const handleCheckIn = () => {
    setState((prev) => {
      const prevStreak = prev.dailyStreak;
      const prevCheckIn = prev.lastCheckInDate;
      const cleanLogs = prev.dailyStudyLogs || [];
      let newStreak = prevStreak;

      if (prevCheckIn === today) {
        // Already checked in today, update focus log
        const updatedLogs = cleanLogs.map((l) => {
          if (l.date === today) {
            return { ...l, focus: studyFocus.trim() || 'Checked In' };
          }
          return l;
        });
        return {
          ...prev,
          dailyStudyLogs: updatedLogs
        };
      } else if (prevCheckIn === yesterday) {
        // Checked in yesterday, extend streak
        newStreak = prevStreak + 1;
      } else {
        // Streak broken or first check-in
        newStreak = 1;
      }

      const newLog = {
        id: `log_${Date.now()}`,
        date: today,
        focus: studyFocus.trim() || 'Checked In'
      };

      return {
        ...prev,
        dailyStreak: newStreak,
        lastCheckInDate: today,
        dailyStudyLogs: [newLog, ...cleanLogs]
      };
    });
  };

  const hasCheckedInToday = state.lastCheckInDate === today;
  const recentLogs = (state.dailyStudyLogs || []).slice(0, 3);

  // 5. This Week's Logged Hours vs Target
  // We assume Sunday is the week ending date
  const getEndingSundayOfCurrentWeek = () => {
    const d = new Date();
    const day = d.getDay(); // 0 (Sun) to 6 (Sat)
    const diff = day === 0 ? 0 : 7 - day;
    const sunday = new Date(d);
    sunday.setDate(d.getDate() + diff);
    return sunday.toISOString().split('T')[0];
  };

  const currentWeekSunday = getEndingSundayOfCurrentWeek();
  const currentWeekLog = state.timeLogs.find((l) => l.weekEnding === currentWeekSunday) || {
    dsaHours: 0,
    projectHours: 0,
    freelanceHours: 0
  };

  const dsaTarget = 9; // 8-10 hours
  const projectTarget = 5.5; // 5-6 hours
  const freelanceTarget = 5; // remainder target

  const totalLoggedHours = currentWeekLog.dsaHours + currentWeekLog.projectHours + currentWeekLog.freelanceHours;
  const totalTargetHours = dsaTarget + projectTarget + freelanceTarget;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-panel p-6 rounded-2xl">
        <div>
          <h2 className="text-2xl font-bold font-sans text-white tracking-tight">Ganesh's Prep Workspace</h2>
          <p className="text-slate-400 text-sm mt-1">Sathyabama Institute of Science and Technology • Entering 3rd Year</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Plan Start</span>
            <span className="text-sm font-medium text-slate-200">{state.planStartDate}</span>
          </div>
          <div className="h-8 w-px bg-slate-800" />
          <div className="flex flex-col items-end">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Target Graduation</span>
            <span className="text-sm font-medium text-slate-200">April 2028</span>
          </div>
        </div>
      </div>

      {/* Grid of Main Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Countdown to Graduation */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 text-white group-hover:scale-110 transition-transform duration-350">
            <Calendar className="h-20 w-20" />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Graduation Countdown</span>
            <h3 className="text-4xl font-extrabold text-white mt-3 font-sans">{gradDays}</h3>
            <span className="text-xs text-indigo-400 mt-1 font-medium block">days remaining to April 2028</span>
          </div>
          <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
            <span>Current Date</span>
            <span className="font-semibold text-slate-300">{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
        </div>

        {/* Current Phase indicator */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 text-white group-hover:scale-110 transition-transform duration-350">
            <Award className="h-20 w-20" />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Active Phase</span>
            <h3 className="text-xl font-bold text-white mt-3 leading-tight">{currentPhase.title}</h3>
            <p className="text-xs text-slate-400 mt-1 line-clamp-1">{currentPhase.subtitle}</p>
          </div>
          <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-indigo-300">
            <span>Phase Deadline:</span>
            <span className="font-bold">{currentPhase.deadline}</span>
          </div>
        </div>

        {/* Daily Study Streak */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 text-white group-hover:scale-110 transition-transform duration-350">
            <Flame className="h-20 w-20" />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Study Streak</span>
            <div className="flex items-baseline gap-2 mt-2">
              <h3 className="text-4xl font-extrabold text-orange-400 font-sans">{state.dailyStreak}</h3>
              <span className="text-xs text-slate-400 font-medium">days</span>
            </div>
            
            {/* Study focus input */}
            <div className="mt-3">
              <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Today's Study Focus</label>
              <input
                type="text"
                placeholder="e.g. CS50P Python, 3 LeetCode Easy"
                value={studyFocus}
                onChange={(e) => setStudyFocus(e.target.value)}
                className="w-full py-1.5 px-2.5 text-[11px] rounded-lg glass-input placeholder-slate-600 text-slate-200 mt-1"
              />
            </div>
          </div>
          <div className="mt-3.5">
            <button
              onClick={handleCheckIn}
              className={`w-full py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all duration-200 ${
                hasCheckedInToday
                  ? 'bg-slate-900 hover:bg-slate-800 text-indigo-400 border border-indigo-500/20 active:scale-[0.98]'
                  : 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-slate-950 shadow-md shadow-orange-500/10 active:scale-95'
              }`}
            >
              <Flame className={`h-3.5 w-3.5 ${hasCheckedInToday ? 'text-indigo-450 fill-current' : 'text-slate-950 fill-current'}`} />
              {hasCheckedInToday ? 'Update Today\'s Focus' : 'Check In Today'}
            </button>

            {/* Recent logs */}
            {recentLogs.length > 0 && (
              <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-1.5">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">Recent Activity</span>
                <div className="space-y-1 max-h-20 overflow-y-auto pr-1">
                  {recentLogs.map((log) => (
                    <div key={log.id} className="flex justify-between items-start gap-2 text-[10px] text-slate-400 bg-slate-950/45 p-1 rounded border border-slate-900/60">
                      <span className="font-semibold text-indigo-400 shrink-0">{log.date.slice(5)}:</span>
                      <span className="break-all flex-1 line-clamp-1" title={log.focus}>{log.focus}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Weekly Log Summary */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 text-white group-hover:scale-110 transition-transform duration-350">
            <Clock className="h-20 w-20" />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Logged This Week</span>
            <h3 className="text-4xl font-extrabold text-white mt-3 font-sans">
              {totalLoggedHours.toFixed(1)} <span className="text-sm font-normal text-slate-400">/ {totalTargetHours}h</span>
            </h3>
            <div className="w-full bg-slate-900 rounded-full h-1.5 mt-2 border border-slate-800 overflow-hidden">
              <div
                className="bg-indigo-400 h-1.5 rounded-full transition-all duration-300"
                style={{ width: `${Math.min((totalLoggedHours / totalTargetHours) * 100, 100)}%` }}
              />
            </div>
          </div>
          <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
            <span>Week Ending Sunday:</span>
            <span className="font-semibold text-slate-300">{currentWeekSunday}</span>
          </div>
        </div>
      </div>

      {/* Progress Breakdown & Countdowns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Completion Breakdown */}
        <div className="glass-panel p-6 rounded-2xl lg:col-span-2 space-y-6">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <BookCheck className="h-5 w-5 text-indigo-400" />
            Weighted Completion Breakdown
          </h3>
          
          <div className="space-y-5">
            {/* Leetcode */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-slate-200">DSA LeetCode Target</span>
                  <span className="text-xs bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded">Weight: 30%</span>
                </div>
                <span className="text-sm font-medium text-slate-300">
                  {totalLeetCodeSolved} / {state.leetcodeTarget} ({Math.round(leetCodePercent)}%)
                </span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2.5 border border-slate-800 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2.5 rounded-full transition-all duration-500"
                  style={{ width: `${leetCodePercent}%` }}
                />
              </div>
            </div>

            {/* Topic checklist */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-slate-200">Topic Checklist Subtopics</span>
                  <span className="text-xs bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded">Weight: 30%</span>
                </div>
                <span className="text-sm font-medium text-slate-300">
                  {checkedSubtopics} / {totalSubtopics} ({Math.round(subtopicsPercent)}%)
                </span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2.5 border border-slate-800 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-purple-500 to-pink-500 h-2.5 rounded-full transition-all duration-500"
                  style={{ width: `${subtopicsPercent}%` }}
                />
              </div>
            </div>

            {/* Phase deliverables */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-slate-200">Phase Checklist Items</span>
                  <span className="text-xs bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded">Weight: 40%</span>
                </div>
                <span className="text-sm font-medium text-slate-300">
                  {checkedPhaseItems} / {totalPhaseItems} ({Math.round(phasesPercent)}%)
                </span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2.5 border border-slate-800 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-teal-500 to-emerald-500 h-2.5 rounded-full transition-all duration-500"
                  style={{ width: `${phasesPercent}%` }}
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/30 -mx-6 -mb-6 p-6 rounded-b-2xl">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-indigo-400 shrink-0" />
              <p className="text-xs text-slate-400">
                Formula: <code className="text-indigo-300 font-mono">(DSA % × 0.3) + (Topics % × 0.3) + (Phases % × 0.4)</code>
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400 font-semibold block uppercase tracking-wider">Weighted Score</span>
              <span className="text-2xl font-black text-white">{Math.round(overallProgress)}%</span>
            </div>
          </div>
        </div>

        {/* Phase Deadlines & Status */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-indigo-400" />
              Phase Countdown
            </h3>
            <div className="space-y-4">
              {state.phases.map((phase) => {
                const daysLeft = getDaysRemaining(phase.deadline);
                const isActive = phase.id === currentPhaseId;
                const isOverdue = daysLeft === 0 && todayStr > phase.deadline;

                return (
                  <div
                    key={phase.id}
                    className={`p-3.5 rounded-xl border flex items-center justify-between transition-all ${
                      isActive
                        ? 'bg-indigo-950/20 border-indigo-500/40 shadow-sm shadow-indigo-950'
                        : 'bg-slate-900/40 border-slate-800/80'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-slate-200">{phase.title}</span>
                        {isActive && (
                          <span className="text-[10px] bg-indigo-500/20 text-indigo-400 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">
                            Active
                          </span>
                        )}
                        {phase.completed && (
                          <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">
                            Done
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-slate-400">Deadline: {phase.deadline}</span>
                    </div>

                    <div className="text-right">
                      {phase.completed ? (
                        <span className="text-xs font-bold text-emerald-400">Complete!</span>
                      ) : isOverdue ? (
                        <span className="text-xs font-bold text-red-400 flex items-center gap-1">
                          <AlertCircle className="h-3 w-3" /> Overdue
                        </span>
                      ) : (
                        <span className="text-sm font-extrabold text-white">
                          {daysLeft} <span className="text-[10px] text-slate-400 font-normal">days left</span>
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
