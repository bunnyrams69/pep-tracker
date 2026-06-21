import { useState, useEffect } from 'react';
import { loadState, saveState, resetState, exportStateAsJSON } from './utils/storage';
import type { AppState } from './types/store';
import { Sidebar } from './components/Sidebar';
import { DashboardTab } from './components/DashboardTab';
import { PhasesTab } from './components/PhasesTab';
import { TopicsTab } from './components/TopicsTab';
import { LeetCodeTab } from './components/LeetCodeTab';
import { TimeLogTab } from './components/TimeLogTab';
import { ResumeTab } from './components/ResumeTab';
import { ApplicationsTab } from './components/ApplicationsTab';

function App() {
  const [state, setState] = useState<AppState>(() => loadState());
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Auto-save state when changed
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Overall Completion Percentage Calculation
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

  const handleReset = () => {
    if (window.confirm('Are you sure you want to RESET all data back to original defaults? This cannot be undone.')) {
      const reset = resetState();
      setState(reset);
      setActiveTab('dashboard');
    }
  };

  const handleExport = () => {
    exportStateAsJSON(state);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string) as AppState;
        // Verify key structural components
        if (parsed.phases && parsed.topics && parsed.leetcodeProblems && parsed.applications && parsed.resume) {
          setState(parsed);
          saveState(parsed);
          alert('Backup data successfully imported and applied!');
        } else {
          alert('Error: Invalid backup file structure!');
        }
      } catch (err) {
        alert('Error: Failed to parse the imported JSON file!');
      }
    };
    reader.readAsText(file);
    // Reset file input value
    e.target.value = '';
  };

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardTab state={state} setState={setState} />;
      case 'phases':
        return <PhasesTab state={state} setState={setState} />;
      case 'topics':
        return <TopicsTab state={state} setState={setState} />;
      case 'leetcode':
        return <LeetCodeTab state={state} setState={setState} />;
      case 'time_log':
        return <TimeLogTab state={state} setState={setState} />;
      case 'resume':
        return <ResumeTab state={state} setState={setState} />;
      case 'applications':
        return <ApplicationsTab state={state} setState={setState} />;
      default:
        return <DashboardTab state={state} setState={setState} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row text-slate-100">
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        overallProgress={overallProgress}
        onReset={handleReset}
        onExport={handleExport}
        onImport={handleImport}
      />

      {/* Main Content Workspace */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 xl:p-10 overflow-y-auto h-screen max-w-7xl mx-auto w-full">
        {renderActiveTab()}
      </main>
    </div>
  );
}

export default App;
