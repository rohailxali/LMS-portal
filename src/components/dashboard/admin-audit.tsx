"use client";

import { useState, useMemo } from "react";
import {
  Search,
  Filter,
  Download,
  Activity,
  User as UserIcon,
  BookOpen,
  Shield,
  LogIn,
  ChevronLeft,
  ChevronRight,
  Clock,
} from "lucide-react";
import { mockDb } from "@/lib/mock-data-store";
import { formatDate } from "@/lib/utils";

const PAGE_SIZE = 10;

const SAMPLE_LOGS = [
  { id: "log-1", action: "USER_LOGIN", entity: "User", entityId: "user-student-1", ipAddress: "192.168.1.10", createdAt: new Date("2024-08-19T18:45:00Z"), userId: "user-student-1" },
  { id: "log-2", action: "COURSE_PUBLISHED", entity: "Course", entityId: "course-1", ipAddress: "192.168.1.22", createdAt: new Date("2024-08-19T17:30:00Z"), userId: "user-instructor-1" },
  { id: "log-3", action: "ENROLLMENT_CREATED", entity: "Enrollment", entityId: "enroll-1", ipAddress: "10.0.0.5", createdAt: new Date("2024-08-19T16:15:00Z"), userId: "user-student-1" },
  { id: "log-4", action: "USER_SUSPENDED", entity: "User", entityId: "user-admin-1", ipAddress: "10.0.0.1", createdAt: new Date("2024-08-19T15:00:00Z"), userId: "user-admin-1" },
  { id: "log-5", action: "ASSIGNMENT_GRADED", entity: "AssignmentSubmission", entityId: "sub-1", ipAddress: "10.0.0.22", createdAt: new Date("2024-08-19T13:45:00Z"), userId: "user-instructor-1" },
  { id: "log-6", action: "QUIZ_SUBMITTED", entity: "QuizAttempt", entityId: "attempt-1", ipAddress: "192.168.1.10", createdAt: new Date("2024-08-19T12:30:00Z"), userId: "user-student-1" },
  { id: "log-7", action: "COURSE_ARCHIVED", entity: "Course", entityId: "course-2", ipAddress: "10.0.0.1", createdAt: new Date("2024-08-19T11:00:00Z"), userId: "user-admin-1" },
  { id: "log-8", action: "USER_REGISTERED", entity: "User", entityId: "user-student-1", ipAddress: "203.0.113.42", createdAt: new Date("2024-08-19T09:15:00Z"), userId: "user-student-1" },
  { id: "log-9", action: "CATEGORY_CREATED", entity: "Category", entityId: "cat-new", ipAddress: "10.0.0.1", createdAt: new Date("2024-08-18T21:00:00Z"), userId: "user-admin-1" },
  { id: "log-10", action: "SUBMISSION_RECEIVED", entity: "AssignmentSubmission", entityId: "sub-2", ipAddress: "192.168.2.55", createdAt: new Date("2024-08-18T18:30:00Z"), userId: "user-student-1" },
  { id: "log-11", action: "INSTRUCTOR_APPROVED", entity: "User", entityId: "user-instructor-2", ipAddress: "10.0.0.1", createdAt: new Date("2024-08-18T14:00:00Z"), userId: "user-admin-1" },
  { id: "log-12", action: "USER_LOGIN", entity: "User", entityId: "user-instructor-2", ipAddress: "172.16.0.3", createdAt: new Date("2024-08-18T11:45:00Z"), userId: "user-instructor-2" },
];

const ACTION_ICONS: Record<string, { icon: React.ElementType; color: string }> = {
  USER_LOGIN: { icon: LogIn, color: "text-blue-500 bg-blue-500/10" },
  USER_REGISTERED: { icon: UserIcon, color: "text-emerald-500 bg-emerald-500/10" },
  USER_SUSPENDED: { icon: Shield, color: "text-red-500 bg-red-500/10" },
  COURSE_PUBLISHED: { icon: BookOpen, color: "text-purple-500 bg-purple-500/10" },
  COURSE_ARCHIVED: { icon: BookOpen, color: "text-gray-500 bg-gray-500/10" },
  ENROLLMENT_CREATED: { icon: Activity, color: "text-teal-500 bg-teal-500/10" },
  ASSIGNMENT_GRADED: { icon: Activity, color: "text-amber-500 bg-amber-500/10" },
  QUIZ_SUBMITTED: { icon: Activity, color: "text-indigo-500 bg-indigo-500/10" },
  SUBMISSION_RECEIVED: { icon: Activity, color: "text-orange-500 bg-orange-500/10" },
  INSTRUCTOR_APPROVED: { icon: Shield, color: "text-emerald-500 bg-emerald-500/10" },
  CATEGORY_CREATED: { icon: Activity, color: "text-pink-500 bg-pink-500/10" },
};

export default function AdminAuditPage() {
  const allUsers = mockDb.getUsers();
  const dbLogs = mockDb.getAuditLogs();
  const logs = dbLogs.length > 0 ? dbLogs : SAMPLE_LOGS;

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const userMap = useMemo(() => {
    const map: Record<string, string> = {};
    allUsers.forEach((u) => { map[u.id] = u.name; });
    return map;
  }, [allUsers]);

  const filtered = useMemo(() => {
    if (!search) return logs;
    return logs.filter(
      (l) =>
        l.action.toLowerCase().includes(search.toLowerCase()) ||
        l.entity.toLowerCase().includes(search.toLowerCase()) ||
        (l.userId && (userMap[l.userId] ?? "").toLowerCase().includes(search.toLowerCase()))
    );
  }, [logs, search, userMap]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const getActionConfig = (action: string) => {
    return ACTION_ICONS[action] || { icon: Activity, color: "text-[var(--text-muted)] bg-[var(--surface-hover)]" };
  };

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Audit Log</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            A chronological record of all platform activity and security events.
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-sm text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] transition-colors">
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Events", value: logs.length },
          { label: "Today", value: logs.filter((l) => new Date(l.createdAt).toDateString() === new Date().toDateString()).length },
          { label: "Unique Actors", value: new Set(logs.map((l) => l.userId).filter(Boolean)).size },
        ].map((stat) => (
          <div key={stat.label} className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-[var(--text-primary)]">{stat.value}</p>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
        <input
          type="text"
          placeholder="Search by action, entity, or user…"
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30 focus:border-[var(--accent)]"
        />
      </div>

      {/* Log Table */}
      <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface-hover)]">
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Event</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider hidden sm:table-cell">Entity</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider hidden md:table-cell">Actor</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider hidden lg:table-cell">IP Address</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-[var(--text-muted)] text-sm">
                    No events found.
                  </td>
                </tr>
              ) : (
                paginated.map((log) => {
                  const config = getActionConfig(log.action);
                  return (
                    <tr key={log.id} className="hover:bg-[var(--surface-hover)] transition-colors">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${config.color}`}>
                            <config.icon className="w-3.5 h-3.5" />
                          </div>
                          <span className="font-mono text-xs font-medium text-[var(--text-primary)]">
                            {log.action}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-[var(--text-secondary)] text-xs hidden sm:table-cell">
                        {log.entity}
                        {log.entityId && (
                          <span className="ml-1 text-[var(--text-muted)] font-mono">#{log.entityId.slice(-6)}</span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-[var(--text-secondary)] text-xs hidden md:table-cell">
                        {log.userId ? userMap[log.userId] || log.userId : "System"}
                      </td>
                      <td className="px-4 py-3.5 text-[var(--text-muted)] font-mono text-xs hidden lg:table-cell">
                        {log.ipAddress || "—"}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <div className="flex items-center justify-end gap-1 text-xs text-[var(--text-muted)]">
                          <Clock className="w-3 h-3" />
                          {formatDate(log.createdAt)}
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
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map((p) => (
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
