"use client";

import { useState } from "react";
import {
  Plus,
  Edit2,
  Trash2,
  FolderOpen,
  ToggleLeft,
  ToggleRight,
  Hash,
} from "lucide-react";
import { mockDb } from "@/lib/mock-data-store";

export default function AdminCategoriesPage() {
  const categories = mockDb.getCategories();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showNew, setShowNew] = useState(false);

  const iconColors = [
    "#3b82f6", "#8b5cf6", "#10b981", "#f59e0b",
    "#ef4444", "#06b6d4", "#ec4899", "#f97316",
  ];

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Category Management</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Define and organize the taxonomy of courses on the platform.
          </p>
        </div>
        <button
          onClick={() => setShowNew(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Category
        </button>
      </div>

      {/* New Category Form */}
      {showNew && (
        <div className="bg-[var(--surface)] border border-[var(--accent)]/40 rounded-xl p-6 shadow-lg">
          <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Create New Category</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Name</label>
              <input
                type="text"
                placeholder="e.g. Data Science"
                className="w-full px-3 py-2.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Slug</label>
              <input
                type="text"
                placeholder="e.g. data-science"
                className="w-full px-3 py-2.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Description</label>
              <textarea
                rows={2}
                placeholder="Brief description…"
                className="w-full px-3 py-2.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30 resize-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Color</label>
              <div className="flex gap-2">
                {iconColors.map((color) => (
                  <button
                    key={color}
                    className="w-7 h-7 rounded-full border-2 border-white shadow transition-transform hover:scale-110"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="flex items-center justify-end gap-3 mt-4">
            <button
              onClick={() => setShowNew(false)}
              className="px-4 py-2 rounded-lg text-sm text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] transition-colors"
            >
              Cancel
            </button>
            <button className="px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors">
              Create Category
            </button>
          </div>
        </div>
      )}

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-5 hover:shadow-md transition-all group"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${cat.color}20` }}
                >
                  <FolderOpen className="w-5 h-5" style={{ color: cat.color || "var(--accent)" }} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">{cat.name}</h3>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Hash className="w-3 h-3 text-[var(--text-muted)]" />
                    <span className="text-xs text-[var(--text-muted)]">{cat.slug}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-blue-500/10 text-[var(--text-muted)] hover:text-blue-500 transition-colors">
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-red-500/10 text-[var(--text-muted)] hover:text-red-500 transition-colors">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <p className="text-xs text-[var(--text-muted)] mb-3 line-clamp-2">
              {cat.description || "No description."}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: `${cat.color}15`, color: cat.color || "var(--accent)" }}
                >
                  {cat.courseCount ?? 0} courses
                </span>
              </div>
              <button className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors">
                {cat.isActive ? (
                  <>
                    <ToggleRight className="w-4 h-4 text-emerald-500" />
                    <span className="text-emerald-600 font-medium">Active</span>
                  </>
                ) : (
                  <>
                    <ToggleLeft className="w-4 h-4" />
                    <span>Inactive</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
