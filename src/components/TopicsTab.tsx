import React, { useState } from 'react';
import type { AppState, SubTopic, Resource } from '../types/store';
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  Link,
  ListTodo,
  BookOpen
} from 'lucide-react';

interface TopicsTabProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export const TopicsTab: React.FC<TopicsTabProps> = ({ state, setState }) => {
  const [expandedTopicId, setExpandedTopicId] = useState<string | null>('t_python');
  
  // State for adding subtopics
  const [newSubtopicTexts, setNewSubtopicTexts] = useState<Record<string, string>>({});
  
  // State for adding resources
  const [newResourceNames, setNewResourceNames] = useState<Record<string, string>>({});
  const [newResourceUrls, setNewResourceUrls] = useState<Record<string, string>>({});

  // State for editing subtopics
  const [editingSubtopicId, setEditingSubtopicId] = useState<string | null>(null);
  const [editingSubtopicText, setEditingSubtopicText] = useState<string>('');

  // State for editing resources
  const [editingResourceId, setEditingResourceId] = useState<string | null>(null);
  const [editingResourceName, setEditingResourceName] = useState<string>('');
  const [editingResourceUrl, setEditingResourceUrl] = useState<string>('');

  const toggleExpand = (id: string) => {
    setExpandedTopicId(expandedTopicId === id ? null : id);
  };

  // Subtopic Actions
  const handleToggleSubtopic = (topicId: string, subtopicId: string) => {
    setState((prev) => {
      const updatedTopics = prev.topics.map((t) => {
        if (t.id === topicId) {
          const updatedSubtopics = t.subtopics.map((st) => {
            if (st.id === subtopicId) {
              return { ...st, checked: !st.checked };
            }
            return st;
          });
          return { ...t, subtopics: updatedSubtopics };
        }
        return t;
      });
      return { ...prev, topics: updatedTopics };
    });
  };

  const handleAddSubtopic = (topicId: string) => {
    const text = newSubtopicTexts[topicId]?.trim();
    if (!text) return;

    setState((prev) => {
      const updatedTopics = prev.topics.map((t) => {
        if (t.id === topicId) {
          const newSt: SubTopic = {
            id: `sub_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
            name: text,
            checked: false
          };
          return { ...t, subtopics: [...t.subtopics, newSt] };
        }
        return t;
      });
      return { ...prev, topics: updatedTopics };
    });

    setNewSubtopicTexts((prev) => ({ ...prev, [topicId]: '' }));
  };

  const handleStartEditSubtopic = (subtopicId: string, name: string) => {
    setEditingSubtopicId(subtopicId);
    setEditingSubtopicText(name);
  };

  const handleSaveEditSubtopic = (topicId: string, subtopicId: string) => {
    const trimmed = editingSubtopicText.trim();
    if (!trimmed) return;

    setState((prev) => {
      const updatedTopics = prev.topics.map((t) => {
        if (t.id === topicId) {
          const updatedSt = t.subtopics.map((st) => {
            if (st.id === subtopicId) {
              return { ...st, name: trimmed };
            }
            return st;
          });
          return { ...t, subtopics: updatedSt };
        }
        return t;
      });
      return { ...prev, topics: updatedTopics };
    });

    setEditingSubtopicId(null);
    setEditingSubtopicText('');
  };

  const handleDeleteSubtopic = (topicId: string, subtopicId: string) => {
    setState((prev) => {
      const updatedTopics = prev.topics.map((t) => {
        if (t.id === topicId) {
          return {
            ...t,
            subtopics: t.subtopics.filter((st) => st.id !== subtopicId)
          };
        }
        return t;
      });
      return { ...prev, topics: updatedTopics };
    });
  };

  // Resource Actions
  const handleAddResource = (topicId: string) => {
    const name = newResourceNames[topicId]?.trim();
    let url = newResourceUrls[topicId]?.trim();
    if (!name || !url) return;

    // basic url formatting helper
    if (!/^https?:\/\//i.test(url)) {
      url = 'https://' + url;
    }

    setState((prev) => {
      const updatedTopics = prev.topics.map((t) => {
        if (t.id === topicId) {
          const newRes: Resource = {
            id: `res_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
            name,
            url
          };
          return { ...t, resources: [...t.resources, newRes] };
        }
        return t;
      });
      return { ...prev, topics: updatedTopics };
    });

    setNewResourceNames((prev) => ({ ...prev, [topicId]: '' }));
    setNewResourceUrls((prev) => ({ ...prev, [topicId]: '' }));
  };

  const handleStartEditResource = (resourceId: string, name: string, url: string) => {
    setEditingResourceId(resourceId);
    setEditingResourceName(name);
    setEditingResourceUrl(url);
  };

  const handleSaveEditResource = (topicId: string, resourceId: string) => {
    const trimmedName = editingResourceName.trim();
    let trimmedUrl = editingResourceUrl.trim();
    if (!trimmedName || !trimmedUrl) return;

    if (!/^https?:\/\//i.test(trimmedUrl)) {
      trimmedUrl = 'https://' + trimmedUrl;
    }

    setState((prev) => {
      const updatedTopics = prev.topics.map((t) => {
        if (t.id === topicId) {
          const updatedRes = t.resources.map((r) => {
            if (r.id === resourceId) {
              return { ...r, name: trimmedName, url: trimmedUrl };
            }
            return r;
          });
          return { ...t, resources: updatedRes };
        }
        return t;
      });
      return { ...prev, topics: updatedTopics };
    });

    setEditingResourceId(null);
    setEditingResourceName('');
    setEditingResourceUrl('');
  };

  const handleDeleteResource = (topicId: string, resourceId: string) => {
    setState((prev) => {
      const updatedTopics = prev.topics.map((t) => {
        if (t.id === topicId) {
          return {
            ...t,
            resources: t.resources.filter((r) => r.id !== resourceId)
          };
        }
        return t;
      });
      return { ...prev, topics: updatedTopics };
    });
  };

  // Calculations
  let totalSubtopics = 0;
  let checkedSubtopics = 0;
  state.topics.forEach((t) => {
    t.subtopics.forEach((st) => {
      totalSubtopics++;
      if (st.checked) checkedSubtopics++;
    });
  });
  const overallTopicProgressPercent = totalSubtopics > 0 ? (checkedSubtopics / totalSubtopics) * 100 : 0;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Header */}
      <div className="glass-panel p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-left w-full md:w-auto">
          <h2 className="text-2xl font-bold font-sans text-white tracking-tight flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-indigo-400" />
            CS & AI Core Topic Checklist
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Master these 10 essential fields. Click any topic to manage its subtopics and reference websites.
          </p>
        </div>

        {/* Overall Progress Block */}
        <div className="w-full md:w-80 shrink-0 bg-slate-900/50 p-4 rounded-xl border border-slate-800">
          <div className="flex justify-between items-center mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
            <span>Overall Topic progress</span>
            <span className="text-indigo-400 font-bold">{Math.round(overallTopicProgressPercent)}%</span>
          </div>
          <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
            <div
              className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${overallTopicProgressPercent}%` }}
            />
          </div>
          <span className="text-[10px] text-slate-500 mt-1 block text-right font-medium">
            {checkedSubtopics} of {totalSubtopics} subtopics complete
          </span>
        </div>
      </div>

      {/* Accordion List */}
      <div className="space-y-4">
        {state.topics.map((topic) => {
          const checkedCount = topic.subtopics.filter((st) => st.checked).length;
          const totalCount = topic.subtopics.length;
          const topicProgressPercent = totalCount > 0 ? (checkedCount / totalCount) * 100 : 0;
          const isExpanded = expandedTopicId === topic.id;

          return (
            <div
              key={topic.id}
              className={`glass-panel rounded-2xl overflow-hidden border transition-all duration-200 ${
                isExpanded ? 'border-indigo-500/30 shadow-lg' : 'border-slate-850 hover:border-slate-800'
              }`}
            >
              {/* Accordion Trigger */}
              <button
                onClick={() => toggleExpand(topic.id)}
                className="w-full p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-800/25 transition-colors text-left"
              >
                {/* Topic Basic Info */}
                <div className="flex items-center gap-4 flex-1">
                  <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800/80 text-indigo-400 shrink-0">
                    <ListTodo className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white font-sans">{topic.name}</h3>
                    <p className="text-xs text-slate-400 font-medium">
                      {checkedCount} / {totalCount} subtopics checked • {topic.resources.length} resources
                    </p>
                  </div>
                </div>

                {/* Per-Topic Progress Bar & Arrow */}
                <div className="flex items-center gap-6 shrink-0 w-full md:w-auto">
                  <div className="w-full md:w-44 bg-slate-950/80 p-2.5 rounded-xl border border-slate-800/60">
                    <div className="flex justify-between items-center mb-1 text-[10px] font-bold text-slate-400">
                      <span>Progress</span>
                      <span className="text-indigo-400">{Math.round(topicProgressPercent)}%</span>
                    </div>
                    <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-indigo-500 to-indigo-400 h-1.5 rounded-full transition-all duration-300"
                        style={{ width: `${topicProgressPercent}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-slate-400 hover:text-slate-200 hidden md:block">
                    {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </div>
                </div>
              </button>

              {/* Accordion Content Panel */}
              {isExpanded && (
                <div className="border-t border-slate-800/80 p-6 bg-slate-900/10 grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Left Column: Subtopic Checklist */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-white flex items-center gap-2">
                        <Check className="h-4 w-4 text-emerald-400" />
                        Subtopics Checklist
                      </h4>
                      <span className="text-xs text-slate-500 font-medium">{checkedCount}/{totalCount} Completed</span>
                    </div>

                    <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                      {topic.subtopics.length === 0 ? (
                        <p className="text-xs text-slate-500 italic p-3 text-center border border-dashed border-slate-800 rounded-xl">
                          No subtopics in this topic yet.
                        </p>
                      ) : (
                        topic.subtopics.map((sub) => {
                          const isSubEditing = editingSubtopicId === sub.id;
                          return (
                            <div
                              key={sub.id}
                              className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-slate-950/45 border border-slate-900 hover:border-slate-800/80 transition-colors"
                            >
                              <div className="flex items-center gap-2.5 flex-1 min-w-0">
                                <input
                                  type="checkbox"
                                  checked={sub.checked}
                                  onChange={() => handleToggleSubtopic(topic.id, sub.id)}
                                  className="h-3.5 w-3.5 rounded border-slate-700 text-indigo-600 bg-slate-950 focus:ring-indigo-500 cursor-pointer"
                                />
                                {isSubEditing ? (
                                  <input
                                    type="text"
                                    value={editingSubtopicText}
                                    onChange={(e) => setEditingSubtopicText(e.target.value)}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter') handleSaveEditSubtopic(topic.id, sub.id);
                                      if (e.key === 'Escape') setEditingSubtopicId(null);
                                    }}
                                    className="flex-1 py-0.5 px-2 text-xs bg-slate-950 border border-slate-700 rounded text-slate-200 focus:outline-none focus:border-indigo-500"
                                    autoFocus
                                  />
                                ) : (
                                  <span
                                    className={`text-xs select-none break-all ${
                                      sub.checked ? 'line-through text-slate-500' : 'text-slate-350'
                                    }`}
                                  >
                                    {sub.name}
                                  </span>
                                )}
                              </div>

                              <div className="flex items-center gap-1 shrink-0">
                                {isSubEditing ? (
                                  <>
                                    <button
                                      onClick={() => handleSaveEditSubtopic(topic.id, sub.id)}
                                      className="p-1 text-emerald-400 hover:bg-slate-800 rounded"
                                    >
                                      <Check className="h-3.5 w-3.5" />
                                    </button>
                                    <button
                                      onClick={() => setEditingSubtopicId(null)}
                                      className="p-1 text-slate-400 hover:bg-slate-800 rounded"
                                    >
                                      <X className="h-3.5 w-3.5" />
                                    </button>
                                  </>
                                ) : (
                                  <>
                                    <button
                                      onClick={() => handleStartEditSubtopic(sub.id, sub.name)}
                                      className="p-1 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded transition-colors"
                                      title="Edit subtopic"
                                    >
                                      <Edit2 className="h-3 w-3" />
                                    </button>
                                    <button
                                      onClick={() => handleDeleteSubtopic(topic.id, sub.id)}
                                      className="p-1 text-slate-400 hover:text-red-400 hover:bg-red-950/20 rounded transition-colors"
                                      title="Delete subtopic"
                                    >
                                      <Trash2 className="h-3 w-3" />
                                    </button>
                                  </>
                                )}
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>

                    {/* Add Subtopic Form */}
                    <div className="flex gap-2 pt-2 border-t border-slate-900">
                      <input
                        type="text"
                        placeholder="Add subtopic name..."
                        value={newSubtopicTexts[topic.id] || ''}
                        onChange={(e) =>
                          setNewSubtopicTexts((prev) => ({ ...prev, [topic.id]: e.target.value }))
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleAddSubtopic(topic.id);
                        }}
                        className="flex-1 py-1.5 px-3 text-xs rounded-lg glass-input placeholder-slate-500 text-slate-200"
                      />
                      <button
                        onClick={() => handleAddSubtopic(topic.id)}
                        className="py-1.5 px-3 text-xs bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-200 font-semibold rounded-lg flex items-center gap-1 shrink-0 border border-slate-700 transition-all"
                      >
                        <Plus className="h-3.5 w-3.5" /> Add
                      </button>
                    </div>
                  </div>

                  {/* Right Column: Resource Links list */}
                  <div className="space-y-4 flex flex-col justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white flex items-center gap-2 mb-4">
                        <Link className="h-4 w-4 text-indigo-400" />
                        Reference Resources & Portals
                      </h4>

                      <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                        {topic.resources.length === 0 ? (
                          <p className="text-xs text-slate-500 italic p-3 text-center border border-dashed border-slate-800 rounded-xl">
                            No resources linked yet.
                          </p>
                        ) : (
                          topic.resources.map((res) => {
                            const isResEditing = editingResourceId === res.id;
                            return (
                              <div
                                key={res.id}
                                className="p-3 rounded-lg bg-slate-950/45 border border-slate-900 hover:border-slate-800/80 transition-colors flex items-center justify-between gap-3"
                              >
                                {isResEditing ? (
                                  <div className="flex-1 space-y-2">
                                    <input
                                      type="text"
                                      value={editingResourceName}
                                      onChange={(e) => setEditingResourceName(e.target.value)}
                                      placeholder="Name"
                                      className="w-full py-1 px-2 text-xs bg-slate-950 border border-slate-700 rounded text-slate-200 focus:outline-none focus:border-indigo-500"
                                    />
                                    <input
                                      type="text"
                                      value={editingResourceUrl}
                                      onChange={(e) => setEditingResourceUrl(e.target.value)}
                                      placeholder="URL"
                                      className="w-full py-1 px-2 text-xs bg-slate-950 border border-slate-700 rounded text-slate-200 focus:outline-none focus:border-indigo-500"
                                    />
                                  </div>
                                ) : (
                                  <div className="min-w-0 flex-1">
                                    <a
                                      href={res.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-xs font-bold text-indigo-300 hover:text-indigo-200 flex items-center gap-1 hover:underline truncate"
                                    >
                                      {res.name}
                                      <ExternalLink className="h-3 w-3 shrink-0 opacity-80" />
                                    </a>
                                    <span className="text-[10px] text-slate-500 block truncate">{res.url}</span>
                                  </div>
                                )}

                                <div className="flex items-center gap-1 shrink-0">
                                  {isResEditing ? (
                                    <>
                                      <button
                                        onClick={() => handleSaveEditResource(topic.id, res.id)}
                                        className="p-1 text-emerald-400 hover:bg-slate-800 rounded"
                                      >
                                        <Check className="h-3.5 w-3.5" />
                                      </button>
                                      <button
                                        onClick={() => setEditingResourceId(null)}
                                        className="p-1 text-slate-400 hover:bg-slate-800 rounded"
                                      >
                                        <X className="h-3.5 w-3.5" />
                                      </button>
                                    </>
                                  ) : (
                                    <>
                                      <button
                                        onClick={() => handleStartEditResource(res.id, res.name, res.url)}
                                        className="p-1 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded transition-colors"
                                        title="Edit resource"
                                      >
                                        <Edit2 className="h-3 w-3" />
                                      </button>
                                      <button
                                        onClick={() => handleDeleteResource(topic.id, res.id)}
                                        className="p-1 text-slate-400 hover:text-red-400 hover:bg-red-950/20 rounded transition-colors"
                                        title="Delete resource"
                                      >
                                        <Trash2 className="h-3 w-3" />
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

                    {/* Add Resource Form */}
                    <div className="pt-4 border-t border-slate-900 space-y-2">
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Add Reference Resource</span>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          placeholder="Website/Portal Name (e.g. NeetCode)"
                          value={newResourceNames[topic.id] || ''}
                          onChange={(e) =>
                            setNewResourceNames((prev) => ({ ...prev, [topic.id]: e.target.value }))
                          }
                          className="flex-1 py-1.5 px-3 text-xs rounded-lg glass-input placeholder-slate-500 text-slate-200"
                        />
                        <input
                          type="text"
                          placeholder="URL (e.g. neetcode.io)"
                          value={newResourceUrls[topic.id] || ''}
                          onChange={(e) =>
                            setNewResourceUrls((prev) => ({ ...prev, [topic.id]: e.target.value }))
                          }
                          className="flex-1 py-1.5 px-3 text-xs rounded-lg glass-input placeholder-slate-500 text-slate-200"
                        />
                        <button
                          onClick={() => handleAddResource(topic.id)}
                          className="py-1.5 px-3 text-xs bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-semibold rounded-lg flex items-center justify-center gap-1 shrink-0 shadow-md shadow-indigo-900/10 transition-all"
                        >
                          <Plus className="h-3.5 w-3.5" /> Link
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
