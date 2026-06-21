import React, { useState } from 'react';
import type { AppState, PhaseItem } from '../types/store';
import {
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  FolderOpen
} from 'lucide-react';

interface PhasesTabProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export const PhasesTab: React.FC<PhasesTabProps> = ({ state, setState }) => {
  const [newItemsText, setNewItemsText] = useState<Record<number, string>>({});
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [editingItemText, setEditingItemText] = useState<string>('');

  // Toggle item check status
  const handleToggleItem = (phaseId: number, itemId: string) => {
    setState((prev) => {
      const updatedPhases = prev.phases.map((p) => {
        if (p.id === phaseId) {
          const updatedItems = p.items.map((item) => {
            if (item.id === itemId) {
              return { ...item, checked: !item.checked };
            }
            return item;
          });
          // Phase auto-marks complete when all items are checked
          const allChecked = updatedItems.length > 0 && updatedItems.every((item) => item.checked);
          return { ...p, items: updatedItems, completed: allChecked };
        }
        return p;
      });
      return { ...prev, phases: updatedPhases };
    });
  };

  // Add new item to a phase
  const handleAddItem = (phaseId: number) => {
    const text = newItemsText[phaseId]?.trim();
    if (!text) return;

    setState((prev) => {
      const updatedPhases = prev.phases.map((p) => {
        if (p.id === phaseId) {
          const newItem: PhaseItem = {
            id: `item_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            text,
            checked: false
          };
          const updatedItems = [...p.items, newItem];
          return { ...p, items: updatedItems, completed: false }; // set completed false since new item is unchecked
        }
        return p;
      });
      return { ...prev, phases: updatedPhases };
    });

    setNewItemsText((prev) => ({ ...prev, [phaseId]: '' }));
  };

  // Delete item from a phase
  const handleDeleteItem = (phaseId: number, itemId: string) => {
    setState((prev) => {
      const updatedPhases = prev.phases.map((p) => {
        if (p.id === phaseId) {
          const updatedItems = p.items.filter((item) => item.id !== itemId);
          const allChecked = updatedItems.length > 0 && updatedItems.every((item) => item.checked);
          return { ...p, items: updatedItems, completed: allChecked };
        }
        return p;
      });
      return { ...prev, phases: updatedPhases };
    });
  };

  // Start editing item text
  const startEditing = (itemId: string, text: string) => {
    setEditingItemId(itemId);
    setEditingItemText(text);
  };

  // Save edited item
  const handleSaveEdit = (phaseId: number, itemId: string) => {
    const trimmed = editingItemText.trim();
    if (!trimmed) return;

    setState((prev) => {
      const updatedPhases = prev.phases.map((p) => {
        if (p.id === phaseId) {
          const updatedItems = p.items.map((item) => {
            if (item.id === itemId) {
              return { ...item, text: trimmed };
            }
            return item;
          });
          return { ...p, items: updatedItems };
        }
        return p;
      });
      return { ...prev, phases: updatedPhases };
    });

    setEditingItemId(null);
    setEditingItemText('');
  };

  // Cancel edit
  const cancelEditing = () => {
    setEditingItemId(null);
    setEditingItemText('');
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Tab Header */}
      <div className="glass-panel p-6 rounded-2xl">
        <h2 className="text-2xl font-bold font-sans text-white tracking-tight flex items-center gap-2">
          <FolderOpen className="h-6 w-6 text-indigo-400" />
          24-Month Roadmap Checklist
        </h2>
        <p className="text-slate-400 text-sm mt-1">
          Track deliverables across 4 key preparation milestones. Phases auto-complete when all items are checked.
        </p>
      </div>

      {/* Grid of Phases */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {state.phases.map((phase) => {
          const completedCount = phase.items.filter((item) => item.checked).length;
          const totalCount = phase.items.length;
          const progressPercent = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

          return (
            <div
              key={phase.id}
              className={`glass-panel p-6 rounded-2xl flex flex-col justify-between border-t-2 relative overflow-hidden ${
                phase.completed
                  ? 'border-t-emerald-500 bg-emerald-950/5'
                  : 'border-t-indigo-500'
              }`}
            >
              <div>
                {/* Phase Header */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      {phase.title}
                      {phase.completed && (
                        <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                          Complete
                        </span>
                      )}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">{phase.subtitle}</p>
                    <p className="text-[11px] text-indigo-400 font-semibold mt-1">Deadline: {phase.deadline}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-sm font-bold text-white">
                      {completedCount} <span className="text-xs text-slate-400 font-normal">/ {totalCount}</span>
                    </span>
                    <span className="text-xs text-indigo-400 block font-medium mt-0.5">{Math.round(progressPercent)}%</span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-900 rounded-full h-1.5 mt-3 border border-slate-800/80 overflow-hidden">
                  <div
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      phase.completed ? 'bg-emerald-500' : 'bg-indigo-500'
                    }`}
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                {/* Checklist items */}
                <div className="mt-6 space-y-3">
                  {phase.items.length === 0 ? (
                    <p className="text-xs text-slate-500 italic p-3 text-center border border-dashed border-slate-800 rounded-xl">
                      No items in this phase yet. Add some below!
                    </p>
                  ) : (
                    phase.items.map((item) => {
                      const isEditing = editingItemId === item.id;
                      return (
                        <div
                          key={item.id}
                          className={`flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-800/60 transition-all ${
                            item.checked ? 'bg-slate-900/25 border-emerald-950/30' : 'bg-slate-900/50'
                          }`}
                        >
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <input
                              type="checkbox"
                              checked={item.checked}
                              onChange={() => handleToggleItem(phase.id, item.id)}
                              className="h-4 w-4 rounded border-slate-700 text-indigo-600 bg-slate-950 focus:ring-indigo-500 focus:ring-offset-slate-950 cursor-pointer"
                            />
                            {isEditing ? (
                              <input
                                type="text"
                                value={editingItemText}
                                onChange={(e) => setEditingItemText(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') handleSaveEdit(phase.id, item.id);
                                  if (e.key === 'Escape') cancelEditing();
                                }}
                                className="flex-1 py-0.5 px-2 text-sm bg-slate-950 border border-slate-700 rounded text-slate-100 focus:outline-none focus:border-indigo-500"
                                autoFocus
                              />
                            ) : (
                              <span
                                className={`text-sm select-none break-all ${
                                  item.checked ? 'line-through text-slate-500' : 'text-slate-200'
                                }`}
                              >
                                {item.text}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            {isEditing ? (
                              <>
                                <button
                                  onClick={() => handleSaveEdit(phase.id, item.id)}
                                  className="p-1 hover:bg-slate-800 text-emerald-400 rounded-lg"
                                >
                                  <Check className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={cancelEditing}
                                  className="p-1 hover:bg-slate-800 text-slate-400 rounded-lg"
                                >
                                  <X className="h-4 w-4" />
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  onClick={() => startEditing(item.id, item.text)}
                                  className="p-1.5 hover:bg-slate-800/80 text-slate-400 hover:text-slate-200 rounded-lg transition-colors"
                                  title="Edit item"
                                >
                                  <Edit2 className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteItem(phase.id, item.id)}
                                  className="p-1.5 hover:bg-red-950/40 text-slate-400 hover:text-red-400 rounded-lg transition-colors"
                                  title="Delete item"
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

              {/* Add checklist item form */}
              <div className="mt-6 pt-4 border-t border-slate-800/80">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add new task..."
                    value={newItemsText[phase.id] || ''}
                    onChange={(e) =>
                      setNewItemsText((prev) => ({ ...prev, [phase.id]: e.target.value }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleAddItem(phase.id);
                    }}
                    className="flex-1 py-2 px-3 text-xs rounded-xl glass-input placeholder-slate-500 text-slate-200"
                  />
                  <button
                    onClick={() => handleAddItem(phase.id)}
                    className="p-2 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white rounded-xl shadow-md transition-all flex items-center justify-center shrink-0"
                    title="Add item"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
