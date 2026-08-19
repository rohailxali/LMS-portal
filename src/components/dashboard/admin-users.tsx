"use client";

import { useState, useMemo } from "react";
import {
  Search,
  Filter,
  MoreVertical,
  UserCheck,
  UserX,
  Trash2,
  Mail,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Download,
  UserPlus,
} from "lucide-react";
import { mockDb } from "@/lib/mock-data-store";
import { formatDate, getInitials } from "@/lib/utils";
import type { Role, UserStatus } from "@/types";

const PAGE_SIZE = 8;

export default function AdminUsersPage() {
  const allUsers = mockDb.getUsers();
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<Role | "ALL">("ALL");
  const [statusFilter, setStatusFilter] = useState<UserStatus | "ALL">("ALL");
  const [page, setPage] = useState(1);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return allUsers.filter((u) => {
      const matchesSearch =
        search === "" ||
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase());
      const matchesRole = roleFilter === "ALL" || u.role === roleFilter;
      const matchesStatus = statusFilter === "ALL" || u.status === statusFilter;
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [allUsers, search, roleFilter, statusFilter]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const roleColors: Record<Role, string> = {
    STUDENT: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    INSTRUCTOR: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
    ADMIN: "bg-red-500/10 text-red-600 dark:text-red-400",
  };

  const statusColors: Record<UserStatus, string> = {
    ACTIVE: "bg-emerald-500/10 text-emerald-600",
    SUSPENDED: "bg-red-500/10 text-red-600",
    PENDING: "bg-amber-500/10 text-amber-600",
  };

  const summaryStats = {
    total: allUsers.length,
    students: allUsers.filter((u) => u.role === "STUDENT").length,
    instructors: allUsers.filter((u) => u.role === "INSTRUCTOR").length,
    admins: allUsers.filter((u) => u.role === "ADMIN").length,
  };

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">User Management</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Manage student, instructor, and admin accounts.
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors">
          <UserPlus className="w-4 h-4" />
          Invite User
        </button>
      </div>

      {/* Summary Pills */}
      <div className="flex flex-wrap gap-3">
        {[
          { label: "All Users", value: summaryStats.total, active: roleFilter === "ALL", onClick: () => { setRoleFilter("ALL"); setPage(1); } },
          { label: "Students", value: summaryStats.students, active: roleFilter === "STUDENT", onClick: () => { setRoleFilter("STUDENT"); setPage(1); } },
          { label: "Instructors", value: summaryStats.instructors, active: roleFilter === "INSTRUCTOR", onClick: () => { setRoleFilter("INSTRUCTOR"); setPage(1); } },
          { label: "Admins", value: summaryStats.admins, active: roleFilter === "ADMIN", onClick: () => { setRoleFilter("ADMIN"); setPage(1); } },
        ].map((pill) => (
          <button
            key={pill.label}
            onClick={pill.onClick}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-all ${
              pill.active
                ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                : "bg-[var(--surface)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--accent)]/50"
            }`}
          >
            {pill.label}
            <span
              className={`text-xs px-1.5 py-0.5 rounded-full font-semibold ${
                pill.active ? "bg-white/20" : "bg-[var(--surface-hover)]"
              }`}
            >
              {pill.value}
            </span>
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
          <input
            type="text"
            placeholder="Search by name or email…"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30 focus:border-[var(--accent)]"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => { setStatusFilter(e.target.value as UserStatus | "ALL"); setPage(1); }}
          className="px-3 py-2.5 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-sm text-[var(--text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30"
        >
          <option value="ALL">All Statuses</option>
          <option value="ACTIVE">Active</option>
          <option value="SUSPENDED">Suspended</option>
          <option value="PENDING">Pending</option>
        </select>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-sm text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] transition-colors">
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>

      {/* Table */}
      <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface-hover)]">
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">User</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Role</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Status</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider hidden md:table-cell">Joined</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-[var(--text-muted)] text-sm">
                    No users match your filters.
                  </td>
                </tr>
              ) : (
                paginated.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-[var(--surface-hover)] transition-colors group"
                  >
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[var(--accent)] to-blue-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                          {getInitials(user.name)}
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-[var(--text-primary)] truncate">{user.name}</p>
                          <p className="text-xs text-[var(--text-muted)] truncate">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${roleColors[user.role]}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColors[user.status]}`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-[var(--text-muted)] text-xs hidden md:table-cell">
                      {formatDate(user.createdAt)}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          title="Email user"
                          className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-blue-500/10 text-[var(--text-muted)] hover:text-blue-500 transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" />
                        </button>
                        {user.status === "ACTIVE" ? (
                          <button
                            title="Suspend user"
                            className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-amber-500/10 text-[var(--text-muted)] hover:text-amber-500 transition-colors"
                          >
                            <UserX className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          <button
                            title="Activate user"
                            className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-emerald-500/10 text-[var(--text-muted)] hover:text-emerald-500 transition-colors"
                          >
                            <UserCheck className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button
                          title="Promote to Admin"
                          className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-red-500/10 text-[var(--text-muted)] hover:text-red-500 transition-colors"
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                        </button>
                        <button
                          title="Delete user"
                          className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-red-500/10 text-[var(--text-muted)] hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-[var(--border)] bg-[var(--surface-hover)]">
            <p className="text-xs text-[var(--text-muted)]">
              Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of{" "}
              {filtered.length} users
            </p>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="w-7 h-7 rounded-md flex items-center justify-center border border-[var(--border)] text-[var(--text-muted)] hover:bg-[var(--surface)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-7 h-7 rounded-md text-xs font-medium transition-colors ${
                    p === page
                      ? "bg-[var(--accent)] text-white"
                      : "border border-[var(--border)] text-[var(--text-muted)] hover:bg-[var(--surface)]"
                  }`}
                >
                  {p}
                </button>
              ))}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="w-7 h-7 rounded-md flex items-center justify-center border border-[var(--border)] text-[var(--text-muted)] hover:bg-[var(--surface)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
