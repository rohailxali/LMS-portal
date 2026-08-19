"use client";

import { useState, useMemo } from "react";
import {
  Search,
  CheckCircle2,
  XCircle,
  Eye,
  Flag,
  Clock,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Filter,
} from "lucide-react";
import { mockDb } from "@/lib/mock-data-store";
import { formatDate } from "@/lib/utils";
import type { CourseStatus } from "@/types";

const PAGE_SIZE = 8;

export default function AdminCoursesPage() {
  const allCourses = mockDb.getCourses();
  const allUsers = mockDb.getUsers();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<CourseStatus | "ALL">("ALL");
  const [page, setPage] = useState(1);

  const instructorMap = useMemo(() => {
    const map: Record<string, string> = {};
    allUsers.forEach((u) => { map[u.id] = u.name; });
    return map;
  }, [allUsers]);

  const filtered = useMemo(() => {
    return allCourses.filter((c) => {
      const matchesSearch =
        search === "" ||
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        (instructorMap[c.instructorId] ?? "").toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "ALL" || c.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [allCourses, search, statusFilter, instructorMap]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const statusConfig: Record<CourseStatus, { label: string; className: string; icon: React.ElementType }> = {
    PUBLISHED: { label: "Published", className: "bg-emerald-500/10 text-emerald-600", icon: CheckCircle2 },
    DRAFT: { label: "Draft", className: "bg-amber-500/10 text-amber-600", icon: Clock },
    ARCHIVED: { label: "Archived", className: "bg-gray-500/10 text-gray-500", icon: XCircle },
  };

  const summary = {
    total: allCourses.length,
    published: allCourses.filter((c) => c.status === "PUBLISHED").length,
    draft: allCourses.filter((c) => c.status === "DRAFT").length,
    archived: allCourses.filter((c) => c.status === "ARCHIVED").length,
  };

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Course Moderation</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Review, approve, archive, or flag courses for policy violations.
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total", value: summary.total, color: "text-[var(--text-primary)]", bg: "bg-[var(--surface-hover)]", filter: "ALL" },
          { label: "Published", value: summary.published, color: "text-emerald-600", bg: "bg-emerald-500/5", filter: "PUBLISHED" },
          { label: "Draft", value: summary.draft, color: "text-amber-600", bg: "bg-amber-500/5", filter: "DRAFT" },
          { label: "Archived", value: summary.archived, color: "text-gray-500", bg: "bg-gray-500/5", filter: "ARCHIVED" },
        ].map((item) => (
          <button
            key={item.label}
            onClick={() => { setStatusFilter(item.filter as CourseStatus | "ALL"); setPage(1); }}
            className={`p-4 rounded-xl border border-[var(--border)] text-left transition-all hover:shadow-sm ${item.bg} ${
              statusFilter === item.filter ? "ring-2 ring-[var(--accent)]/40" : ""
            }`}
          >
            <p className="text-2xl font-bold mb-0.5">{item.value}</p>
            <p className={`text-xs font-medium ${item.color}`}>{item.label}</p>
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
          <input
            type="text"
            placeholder="Search courses or instructors…"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30 focus:border-[var(--accent)]"
          />
        </div>
      </div>

      {/* Course Grid */}
      <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface-hover)]">
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Course</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider hidden sm:table-cell">Instructor</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Status</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider hidden md:table-cell">Students</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider hidden lg:table-cell">Created</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-[var(--text-muted)] text-sm">
                    No courses match your search.
                  </td>
                </tr>
              ) : (
                paginated.map((course) => {
                  const statusInfo = statusConfig[course.status];
                  return (
                    <tr key={course.id} className="hover:bg-[var(--surface-hover)] transition-colors group">
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--accent)]/20 to-blue-500/20 flex items-center justify-center flex-shrink-0">
                            <BookOpen className="w-4 h-4 text-[var(--accent)]" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium text-[var(--text-primary)] truncate max-w-[200px]">{course.title}</p>
                            <p className="text-xs text-[var(--text-muted)] capitalize">{course.difficulty.toLowerCase()} · {course.language}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-[var(--text-secondary)] hidden sm:table-cell">
                        {instructorMap[course.instructorId] || "—"}
                      </td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${statusInfo.className}`}>
                          <statusInfo.icon className="w-3 h-3" />
                          {statusInfo.label}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-[var(--text-muted)] text-xs hidden md:table-cell">
                        {course.enrollmentsCount ?? 0}
                      </td>
                      <td className="px-4 py-4 text-[var(--text-muted)] text-xs hidden lg:table-cell">
                        {formatDate(course.createdAt)}
                      </td>
                      <td className="px-4 py-4 text-right">
                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            title="Preview course"
                            className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-blue-500/10 text-[var(--text-muted)] hover:text-blue-500 transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          {course.status !== "PUBLISHED" && (
                            <button
                              title="Approve & publish"
                              className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-emerald-500/10 text-[var(--text-muted)] hover:text-emerald-500 transition-colors"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                          <button
                            title="Flag for review"
                            className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-amber-500/10 text-[var(--text-muted)] hover:text-amber-500 transition-colors"
                          >
                            <Flag className="w-3.5 h-3.5" />
                          </button>
                          <button
                            title="Archive course"
                            className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-red-500/10 text-[var(--text-muted)] hover:text-red-500 transition-colors"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-[var(--border)] bg-[var(--surface-hover)]">
            <p className="text-xs text-[var(--text-muted)]">
              {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
            </p>
            <div className="flex items-center gap-1">
              <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}
                className="w-7 h-7 rounded-md flex items-center justify-center border border-[var(--border)] text-[var(--text-muted)] hover:bg-[var(--surface)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button key={p} onClick={() => setPage(p)}
                  className={`w-7 h-7 rounded-md text-xs font-medium transition-colors ${p === page ? "bg-[var(--accent)] text-white" : "border border-[var(--border)] text-[var(--text-muted)] hover:bg-[var(--surface)]"}`}>
                  {p}
                </button>
              ))}
              <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                className="w-7 h-7 rounded-md flex items-center justify-center border border-[var(--border)] text-[var(--text-muted)] hover:bg-[var(--surface)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
