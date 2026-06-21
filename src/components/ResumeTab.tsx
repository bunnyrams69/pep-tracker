import React, { useState } from 'react';
import type { AppState, ResumeProject } from '../types/store';
import {
  FileText,
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  PlusCircle,
  MessageSquare,
  Link,
  Award
} from 'lucide-react';

interface ResumeTabProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export const ResumeTab: React.FC<ResumeTabProps> = ({ state, setState }) => {
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectNotes, setNewProjectNotes] = useState('');

  // Editing state for client projects
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');

  // General notes inputs
  const handleUpdateGeneralNotes = (
    field: 'addLinksNotes' | 'metricsNotes' | 'objectiveNotes',
    val: string
  ) => {
    setState((prev) => ({
      ...prev,
      resume: {
        ...prev.resume,
        [field]: val
      }
    }));
  };

  const handleToggleGeneral = (field: 'addLinksChecked' | 'metricsChecked' | 'objectiveChecked') => {
    setState((prev) => ({
      ...prev,
      resume: {
        ...prev.resume,
        [field]: !prev.resume[field]
      }
    }));
  };

  // Portfolio Project Actions
  const handleToggleProject = (id: string) => {
    setState((prev) => {
      const updated = prev.resume.clientProjects.map((p) => {
        if (p.id === id) {
          return { ...p, checked: !p.checked };
        }
        return p;
      });
      return {
        ...prev,
        resume: { ...prev.resume, clientProjects: updated }
      };
    });
  };

  const handleUpdateProjectNotes = (id: string, notes: string) => {
    setState((prev) => {
      const updated = prev.resume.clientProjects.map((p) => {
        if (p.id === id) {
          return { ...p, notes };
        }
        return p;
      });
      return {
        ...prev,
        resume: { ...prev.resume, clientProjects: updated }
      };
    });
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;

    const newProject: ResumeProject = {
      id: `proj_${Date.now()}`,
      name: newProjectName.trim(),
      checked: false,
      notes: newProjectNotes.trim()
    };

    setState((prev) => ({
      ...prev,
      resume: {
        ...prev.resume,
        clientProjects: [...prev.resume.clientProjects, newProject]
      }
    }));

    setNewProjectName('');
    setNewProjectNotes('');
  };

  const startEditProject = (p: ResumeProject) => {
    setEditingId(p.id);
    setEditingName(p.name);
  };

  const saveEditProject = (id: string) => {
    if (!editingName.trim()) return;

    setState((prev) => {
      const updated = prev.resume.clientProjects.map((p) => {
        if (p.id === id) {
          return { ...p, name: editingName.trim() };
        }
        return p;
      });
      return {
        ...prev,
        resume: { ...prev.resume, clientProjects: updated }
      };
    });

    setEditingId(null);
  };

  const handleDeleteProject = (id: string) => {
    setState((prev) => {
      const updated = prev.resume.clientProjects.filter((p) => p.id !== id);
      return {
        ...prev,
        resume: { ...prev.resume, clientProjects: updated }
      };
    });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl">
        <h2 className="text-2xl font-bold font-sans text-white tracking-tight flex items-center gap-2">
          <FileText className="h-6 w-6 text-indigo-400" />
          Resume Optimization & Client Portfolio
        </h2>
        <p className="text-slate-400 text-sm mt-1">
          Prepare a high-impact profile. Add metrics, code repositories, and verify execution details for automation projects.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Core Resume Checklists */}
        <div className="lg:col-span-2 space-y-6">
          {/* General Requirements */}
          <div className="glass-panel p-6 rounded-2xl space-y-6">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Award className="h-4.5 w-4.5 text-indigo-400" />
              General Requirements Optimization
            </h3>

            <div className="space-y-5">
              {/* Item 1: Links */}
              <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-850 space-y-3">
                <div className="flex items-start gap-3 justify-between">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={state.resume.addLinksChecked}
                      onChange={() => handleToggleGeneral('addLinksChecked')}
                      className="h-4 w-4 rounded border-slate-700 text-indigo-600 bg-slate-950 focus:ring-indigo-500 cursor-pointer mt-0.5"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-slate-200">GitHub & Live Demo Links</h4>
                      <p className="text-xs text-slate-400 mt-0.5">Embed clean working links to code files and deployment urls.</p>
                    </div>
                  </div>
                </div>
                <div className="pl-7 space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Task Notes / Repo URLs</label>
                  <textarea
                    value={state.resume.addLinksNotes}
                    onChange={(e) => handleUpdateGeneralNotes('addLinksNotes', e.target.value)}
                    placeholder="e.g. Add dashboard links for chatbot repo: github.com/username/chatbot..."
                    className="w-full h-16 py-1.5 px-3 text-xs rounded-lg glass-input placeholder-slate-600 text-slate-350 resize-none"
                  />
                </div>
              </div>

              {/* Item 2: Quantified Outcomes */}
              <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-850 space-y-3">
                <div className="flex items-start gap-3 justify-between">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={state.resume.metricsChecked}
                      onChange={() => handleToggleGeneral('metricsChecked')}
                      className="h-4 w-4 rounded border-slate-700 text-indigo-600 bg-slate-950 focus:ring-indigo-500 cursor-pointer mt-0.5"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-slate-200">Quantified Outcomes & Metrics</h4>
                      <p className="text-xs text-slate-400 mt-0.5">Use X-Y-Z formula. (e.g. reduced latency by 30% through caching).</p>
                    </div>
                  </div>
                </div>
                <div className="pl-7 space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Metrics Checklist Notes</label>
                  <textarea
                    value={state.resume.metricsNotes}
                    onChange={(e) => handleUpdateGeneralNotes('metricsNotes', e.target.value)}
                    placeholder="e.g. ChatGPT API calls, latency measurements, dataset size, streak target..."
                    className="w-full h-16 py-1.5 px-3 text-xs rounded-lg glass-input placeholder-slate-600 text-slate-350 resize-none"
                  />
                </div>
              </div>

              {/* Item 3: Career Objective */}
              <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-850 space-y-3">
                <div className="flex items-start gap-3 justify-between">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={state.resume.objectiveChecked}
                      onChange={() => handleToggleGeneral('objectiveChecked')}
                      className="h-4 w-4 rounded border-slate-700 text-indigo-600 bg-slate-950 focus:ring-indigo-500 cursor-pointer mt-0.5"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-slate-200">Rewrite Career Objective</h4>
                      <p className="text-xs text-slate-400 mt-0.5">Pivot objective toward specialized AI development and fullstack automation.</p>
                    </div>
                  </div>
                </div>
                <div className="pl-7 space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Draft / Notes</label>
                  <textarea
                    value={state.resume.objectiveNotes}
                    onChange={(e) => handleUpdateGeneralNotes('objectiveNotes', e.target.value)}
                    placeholder="e.g. Highly motivated CSE Student targeting core AI application development and automation pipelines..."
                    className="w-full h-16 py-1.5 px-3 text-xs rounded-lg glass-input placeholder-slate-600 text-slate-350 resize-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Client Projects / Portfolio */}
          <div className="glass-panel p-6 rounded-2xl space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Link className="h-4.5 w-4.5 text-indigo-400" />
              Client Work Portfolio List
            </h3>

            <div className="space-y-4">
              {state.resume.clientProjects.length === 0 ? (
                <p className="text-xs text-slate-500 italic p-6 text-center border border-dashed border-slate-800 rounded-2xl">
                  No projects added yet. Create projects on the right panel.
                </p>
              ) : (
                state.resume.clientProjects.map((p) => {
                  const isEditing = editingId === p.id;
                  return (
                    <div
                      key={p.id}
                      className="p-4 rounded-xl bg-slate-905/65 border border-slate-850 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <input
                            type="checkbox"
                            checked={p.checked}
                            onChange={() => handleToggleProject(p.id)}
                            className="h-4 w-4 rounded border-slate-700 text-indigo-600 bg-slate-950 focus:ring-indigo-500 cursor-pointer"
                          />
                          {isEditing ? (
                            <input
                              type="text"
                              value={editingName}
                              onChange={(e) => setEditingName(e.target.value)}
                              className="flex-1 py-0.5 px-2 text-xs bg-slate-950 border border-slate-700 rounded text-slate-200 focus:outline-none"
                            />
                          ) : (
                            <h4
                              className={`text-sm font-bold truncate ${
                                p.checked ? 'line-through text-slate-500' : 'text-slate-200'
                              }`}
                            >
                              {p.name}
                            </h4>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {isEditing ? (
                            <>
                              <button
                                onClick={() => saveEditProject(p.id)}
                                className="p-1 hover:bg-slate-800 text-emerald-400 rounded"
                              >
                                <Check className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => setEditingId(null)}
                                className="p-1 hover:bg-slate-800 text-slate-400 rounded"
                              >
                                <X className="h-4 w-4" />
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                onClick={() => startEditProject(p)}
                                className="p-1 text-slate-450 hover:text-slate-200 hover:bg-slate-800 rounded transition-colors"
                                title="Edit project title"
                              >
                                <Edit2 className="h-3.5 w-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteProject(p.id)}
                                className="p-1 text-slate-450 hover:text-red-400 hover:bg-red-950/20 rounded transition-colors"
                                title="Delete project"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Notes / Details for Project */}
                      <div className="pl-7 space-y-1">
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                          <MessageSquare className="h-3.5 w-3.5 text-indigo-400" />
                          <span>Implementation notes & tech details</span>
                        </div>
                        <textarea
                          value={p.notes}
                          onChange={(e) => handleUpdateProjectNotes(p.id, e.target.value)}
                          placeholder="e.g. Built a Kannada text-to-speech model using ESPnet/FastSpeech2, served using FastAPI with redis caching..."
                          className="w-full h-16 py-1.5 px-3 text-xs rounded-lg glass-input placeholder-slate-600 text-slate-350 resize-none"
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Add Project Card */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between">
          <form onSubmit={handleAddProject} className="space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2 pb-2 border-b border-slate-800">
              <PlusCircle className="h-5 w-5 text-indigo-400" />
              Add Client Project
            </h3>

            {/* Name */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Project Name / Client</label>
              <input
                type="text"
                required
                placeholder="e.g. Kannada TTS Pipeline"
                value={newProjectName}
                onChange={(e) => setNewProjectName(e.target.value)}
                className="w-full py-2 px-3 text-xs rounded-xl glass-input placeholder-slate-500 text-slate-200"
              />
            </div>

            {/* Initial Notes */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Implementation Details / Tech Stack</label>
              <textarea
                placeholder="e.g. Custom fine-tuning of GPT-4o-mini for personalized cold outreach campaigns..."
                value={newProjectNotes}
                onChange={(e) => setNewProjectNotes(e.target.value)}
                className="w-full h-32 py-2 px-3 text-xs rounded-xl glass-input placeholder-slate-500 text-slate-200 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] text-white font-semibold rounded-xl text-xs shadow-lg shadow-indigo-900/10 transition-all flex items-center justify-center gap-1.5 pt-3"
            >
              <Plus className="h-4 w-4" />
              Add Portfolio Entry
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
