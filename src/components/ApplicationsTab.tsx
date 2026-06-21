import React, { useState } from 'react';
import type { AppState, Application } from '../types/store';
import {
  Briefcase,
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  Search,
  Filter,
  PlusCircle
} from 'lucide-react';

interface ApplicationsTabProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export const ApplicationsTab: React.FC<ApplicationsTabProps> = ({ state, setState }) => {
  // Add Application form state
  const [company, setCompany] = useState('');
  const [category, setCategory] = useState('AI/Automation');
  const [status, setStatus] = useState<Application['status']>('Wishlist');
  const [dateApplied, setDateApplied] = useState('');
  const [notes, setNotes] = useState('');

  // Filtering states
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Row Editing state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editCompany, setEditCompany] = useState('');
  const [editCategory, setEditCategory] = useState('');
  const [editStatus, setEditStatus] = useState<Application['status']>('Wishlist');
  const [editDateApplied, setEditDateApplied] = useState('');
  const [editNotes, setEditNotes] = useState('');

  const categories = ['MAANG', 'AI/Automation', 'Service-Based', 'Core CSE', 'Other'];
  const statuses: Application['status'][] = ['Wishlist', 'Applied', 'OA', 'Interview', 'Offer', 'Rejected'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim()) return;

    const newApp: Application = {
      id: `app_${Date.now()}`,
      company: company.trim(),
      category,
      status,
      dateApplied: status === 'Wishlist' ? '' : dateApplied,
      notes: notes.trim()
    };

    setState((prev) => ({
      ...prev,
      applications: [newApp, ...prev.applications]
    }));

    // Reset Form
    setCompany('');
    setCategory('AI/Automation');
    setStatus('Wishlist');
    setDateApplied('');
    setNotes('');
  };

  const startEdit = (app: Application) => {
    setEditingId(app.id);
    setEditCompany(app.company);
    setEditCategory(app.category);
    setEditStatus(app.status);
    setEditDateApplied(app.dateApplied);
    setEditNotes(app.notes);
  };

  const saveEdit = (id: string) => {
    if (!editCompany.trim()) return;

    setState((prev) => {
      const updated = prev.applications.map((app) => {
        if (app.id === id) {
          return {
            ...app,
            company: editCompany.trim(),
            category: editCategory,
            status: editStatus,
            dateApplied: editStatus === 'Wishlist' ? '' : editDateApplied,
            notes: editNotes.trim()
          };
        }
        return app;
      });
      return { ...prev, applications: updated };
    });

    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    setState((prev) => ({
      ...prev,
      applications: prev.applications.filter((app) => app.id !== id)
    }));
  };

  // Filter & Search application logs
  const filteredApps = state.applications.filter((app) => {
    const matchesSearch = app.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.notes.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || app.status === statusFilter;
    const matchesCategory = categoryFilter === 'All' || app.category === categoryFilter;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl">
        <h2 className="text-2xl font-bold font-sans text-white tracking-tight flex items-center gap-2">
          <Briefcase className="h-6 w-6 text-indigo-400" />
          Application & Internship Funnel
        </h2>
        <p className="text-slate-400 text-sm mt-1">
          Monitor your off-campus outreach, referrals, and assessment milestones. Pre-seeded with 17 targets.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        {/* Left 3 Columns: Table & Filters */}
        <div className="xl:col-span-3 space-y-6">
          {/* Filters Bar */}
          <div className="glass-panel p-4 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative w-full md:w-72 shrink-0">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search company or notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs rounded-lg glass-input placeholder-slate-500 text-slate-200"
              />
            </div>

            {/* Filter Dropdowns */}
            <div className="flex items-center gap-3 w-full md:w-auto justify-end">
              <div className="flex items-center gap-1 text-xs text-slate-400">
                <Filter className="h-3.5 w-3.5" />
                <span>Status:</span>
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="py-1.5 px-3 text-xs bg-slate-900 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500"
              >
                <option value="All">All Statuses</option>
                {statuses.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>

              <div className="flex items-center gap-1 text-xs text-slate-400 ml-2">
                <Filter className="h-3.5 w-3.5" />
                <span>Category:</span>
              </div>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="py-1.5 px-3 text-xs bg-slate-900 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500"
              >
                <option value="All">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Table Panel */}
          <div className="glass-panel rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-900/80 border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider">
                    <th className="p-4">Company</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Date Applied</th>
                    <th className="p-4">Notes</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {filteredApps.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-slate-500 italic">
                        No matching applications found. Adjust filters or log a target on the right.
                      </td>
                    </tr>
                  ) : (
                    filteredApps.map((app) => {
                      const isEditing = editingId === app.id;
                      const statusBadge =
                        app.status === 'Offer'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25'
                          : app.status === 'Rejected'
                          ? 'bg-rose-500/10 text-rose-400 border-rose-500/25'
                          : app.status === 'Interview'
                          ? 'bg-purple-500/10 text-purple-400 border-purple-500/25'
                          : app.status === 'OA'
                          ? 'bg-amber-500/10 text-amber-400 border-amber-500/25'
                          : app.status === 'Applied'
                          ? 'bg-blue-500/10 text-blue-400 border-blue-500/25'
                          : 'bg-slate-800/40 text-slate-400 border-slate-850';

                      return (
                        <tr
                          key={app.id}
                          className={`hover:bg-slate-900/30 transition-colors ${
                            isEditing ? 'bg-slate-900/50' : ''
                          }`}
                        >
                          {/* Company */}
                          <td className="p-4 font-bold text-slate-200">
                            {isEditing ? (
                              <input
                                type="text"
                                value={editCompany}
                                onChange={(e) => setEditCompany(e.target.value)}
                                className="w-full py-1 px-2 bg-slate-950 border border-slate-700 rounded text-slate-200"
                              />
                            ) : (
                              app.company
                            )}
                          </td>

                          {/* Category */}
                          <td className="p-4 text-slate-450">
                            {isEditing ? (
                              <select
                                value={editCategory}
                                onChange={(e) => setEditCategory(e.target.value)}
                                className="w-full py-1 px-2 bg-slate-950 border border-slate-700 rounded text-slate-200"
                              >
                                {categories.map((c) => (
                                  <option key={c} value={c}>
                                    {c}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              app.category
                            )}
                          </td>

                          {/* Status */}
                          <td className="p-4">
                            {isEditing ? (
                              <select
                                value={editStatus}
                                onChange={(e) => setEditStatus(e.target.value as any)}
                                className="w-full py-1 px-2 bg-slate-950 border border-slate-700 rounded text-slate-200"
                              >
                                {statuses.map((s) => (
                                  <option key={s} value={s}>
                                    {s}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              <span className={`px-2 py-0.5 rounded border text-[10px] font-bold uppercase tracking-wider ${statusBadge}`}>
                                {app.status}
                              </span>
                            )}
                          </td>

                          {/* Date Applied */}
                          <td className="p-4 text-slate-400">
                            {isEditing ? (
                              <input
                                type="date"
                                value={editDateApplied}
                                disabled={editStatus === 'Wishlist'}
                                onChange={(e) => setEditDateApplied(e.target.value)}
                                className="w-full py-1 px-2 bg-slate-950 border border-slate-700 rounded text-slate-200 disabled:opacity-50"
                              />
                            ) : app.status === 'Wishlist' ? (
                              <span className="text-slate-600 italic">Not Applied</span>
                            ) : (
                              app.dateApplied || 'Unknown'
                            )}
                          </td>

                          {/* Notes */}
                          <td className="p-4 max-w-xs truncate text-slate-350" title={app.notes}>
                            {isEditing ? (
                              <input
                                type="text"
                                value={editNotes}
                                onChange={(e) => setEditNotes(e.target.value)}
                                className="w-full py-1 px-2 bg-slate-950 border border-slate-700 rounded text-slate-200"
                              />
                            ) : (
                              app.notes || <span className="text-slate-650 italic">None</span>
                            )}
                          </td>

                          {/* Actions */}
                          <td className="p-4 text-right">
                            <div className="flex items-center gap-1 justify-end">
                              {isEditing ? (
                                <>
                                  <button
                                    onClick={() => saveEdit(app.id)}
                                    className="p-1 hover:bg-slate-800 text-emerald-400 rounded"
                                  >
                                    <Check className="h-4.5 w-4.5" />
                                  </button>
                                  <button
                                    onClick={() => setEditingId(null)}
                                    className="p-1 hover:bg-slate-800 text-slate-450 rounded"
                                  >
                                    <X className="h-4.5 w-4.5" />
                                  </button>
                                </>
                              ) : (
                                <>
                                  <button
                                    onClick={() => startEdit(app)}
                                    className="p-1.5 text-slate-450 hover:text-slate-250 hover:bg-slate-800 rounded transition-colors"
                                    title="Edit application"
                                  >
                                    <Edit2 className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    onClick={() => handleDelete(app.id)}
                                    className="p-1.5 text-slate-450 hover:text-red-400 hover:bg-red-955/20 rounded transition-colors"
                                    title="Delete application"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Add Application Card */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between">
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2 pb-2 border-b border-slate-800">
              <PlusCircle className="h-5 w-5 text-indigo-400" />
              Add Target Company
            </h3>

            {/* Company Name */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Company Name</label>
              <input
                type="text"
                required
                placeholder="e.g. NVIDIA India"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full py-2 px-3 text-xs rounded-xl glass-input placeholder-slate-500 text-slate-200"
              />
            </div>

            {/* Category */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full py-2 px-3 text-xs bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-indigo-500"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Status */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Funnel Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full py-2 px-3 text-xs bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-indigo-500"
              >
                {statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {/* Date Applied (Conditional) */}
            {status !== 'Wishlist' && (
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Date Applied</label>
                <input
                  type="date"
                  required
                  value={dateApplied}
                  onChange={(e) => setDateApplied(e.target.value)}
                  className="w-full py-2 px-3 text-xs rounded-xl glass-input text-slate-200"
                />
              </div>
            )}

            {/* Notes */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Outreach Notes / Referrals</label>
              <textarea
                placeholder="e.g. Reached out to Senior Architect on LinkedIn on June 20th. Waiting for reply..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full h-24 py-2 px-3 text-xs rounded-xl glass-input placeholder-slate-500 text-slate-200 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] text-white font-semibold rounded-xl text-xs shadow-lg shadow-indigo-900/10 transition-all flex items-center justify-center gap-1.5 pt-3"
            >
              <Plus className="h-4 w-4" />
              Save Funnel Entry
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
