"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Users,
  BookOpen,
  TrendingUp,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Activity,
  BarChart3,
  Layers,
  Globe,
} from "lucide-react";
import { mockDb } from "@/lib/mock-data-store";
import { formatDate } from "@/lib/utils";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const enrollmentTrend = [
  { month: "Mar", enrollments: 88, revenue: 5200 },
  { month: "Apr", enrollments: 112, revenue: 7100 },
  { month: "May", enrollments: 145, revenue: 9400 },
  { month: "Jun", enrollments: 130, revenue: 8600 },
  { month: "Jul", enrollments: 178, revenue: 12300 },
  { month: "Aug", enrollments: 210, revenue: 15800 },
];

const categoryDistribution = [
  { name: "Programming", value: 42, color: "#3b82f6" },
  { name: "Design", value: 22, color: "#8b5cf6" },
  { name: "Business", value: 18, color: "#10b981" },
  { name: "Data Science", value: 12, color: "#f59e0b" },
  { name: "Other", value: 6, color: "#6b7280" },
];

const CUSTOM_TOOLTIP_STYLE = {
  backgroundColor: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: "8px",
  padding: "8px 12px",
  color: "var(--text-primary)",
  fontSize: "12px",
};

export default function AdminDashboard() {
  const allUsers = mockDb.getUsers();
  const allCourses = mockDb.getCourses();
  const allEnrollments = mockDb.getEnrollments();
  const auditLogs = mockDb.getAuditLogs().slice(0, 6);

  const stats = {
    totalUsers: allUsers.length,
    activeUsers: allUsers.filter((u) => u.status === "ACTIVE").length,
    totalCourses: allCourses.length,
    publishedCourses: allCourses.filter((c) => c.status === "PUBLISHED").length,
    totalEnrollments: allEnrollments.length,
    instructors: allUsers.filter((u) => u.role === "INSTRUCTOR").length,
    students: allUsers.filter((u) => u.role === "STUDENT").length,
  };

  const recentUsers = allUsers.slice(0, 5);

  const statCards = [
    {
      label: "Total Users",
      value: stats.totalUsers.toLocaleString(),
      change: "+12.4%",
      up: true,
      icon: Users,
      color: "blue",
      sub: `${stats.activeUsers} active`,
    },
    {
      label: "Total Courses",
      value: stats.totalCourses.toLocaleString(),
      change: "+8.2%",
      up: true,
      icon: BookOpen,
      color: "purple",
      sub: `${stats.publishedCourses} published`,
    },
    {
      label: "Total Enrollments",
      value: stats.totalEnrollments.toLocaleString(),
      change: "+18.7%",
      up: true,
      icon: TrendingUp,
      color: "green",
      sub: "This month",
    },
    {
      label: "Est. Revenue",
      value: "$47,280",
      change: "+24.1%",
      up: true,
      icon: DollarSign,
      color: "amber",
      sub: "vs last month",
    },
  ];

  const colorMap: Record<string, string> = {
    blue: "bg-blue-500/10 text-blue-500",
    purple: "bg-purple-500/10 text-purple-500",
    green: "bg-emerald-500/10 text-emerald-500",
    amber: "bg-amber-500/10 text-amber-500",
  };

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <ShieldCheck className="w-5 h-5 text-red-500" />
            <span className="text-xs font-semibold text-red-500 uppercase tracking-wider">
              Admin Portal
            </span>
          </div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Platform Overview</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Real-time metrics and platform health status.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              All Systems Operational
            </span>
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <div
            key={stat.label}
            className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-5 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-3">
              <p className="text-sm font-medium text-[var(--text-muted)]">{stat.label}</p>
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${colorMap[stat.color]}`}>
                <stat.icon className="w-4 h-4" />
              </div>
            </div>
            <p className="text-2xl font-bold text-[var(--text-primary)] mb-1">{stat.value}</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-[var(--text-muted)]">{stat.sub}</span>
              <span
                className={`flex items-center gap-0.5 text-xs font-medium ${
                  stat.up ? "text-emerald-500" : "text-red-500"
                }`}
              >
                {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Enrollment Trend */}
        <div className="lg:col-span-2 bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-sm font-semibold text-[var(--text-primary)]">Enrollment & Revenue Trend</h2>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">Last 6 months</p>
            </div>
            <div className="flex items-center gap-4 text-xs text-[var(--text-muted)]">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 rounded bg-blue-500 inline-block" />
                Enrollments
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 rounded bg-emerald-500 inline-block" />
                Revenue
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={enrollmentTrend} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="enrollGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={CUSTOM_TOOLTIP_STYLE} />
              <Area type="monotone" dataKey="enrollments" stroke="#3b82f6" strokeWidth={2} fill="url(#enrollGrad)" dot={false} />
              <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} fill="url(#revGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Category Distribution */}
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6">
          <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-1">Course Categories</h2>
          <p className="text-xs text-[var(--text-muted)] mb-4">Distribution by enrollment</p>
          <div className="flex justify-center mb-4">
            <ResponsiveContainer width="100%" height={140}>
              <PieChart>
                <Pie
                  data={categoryDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={65}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {categoryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={CUSTOM_TOOLTIP_STYLE} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2">
            {categoryDistribution.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-[var(--text-secondary)]">{item.name}</span>
                </div>
                <span className="font-semibold text-[var(--text-primary)]">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Users */}
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">Recent Users</h2>
            <Link
              href="/admin/users"
              className="text-xs text-[var(--accent)] hover:underline flex items-center gap-1"
            >
              View all <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentUsers.map((user) => (
              <div key={user.id} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--accent)] to-blue-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {user.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[var(--text-primary)] truncate">{user.name}</p>
                  <p className="text-xs text-[var(--text-muted)] truncate">{user.email}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      user.role === "ADMIN"
                        ? "bg-red-500/10 text-red-500"
                        : user.role === "INSTRUCTOR"
                        ? "bg-purple-500/10 text-purple-500"
                        : "bg-blue-500/10 text-blue-500"
                    }`}
                  >
                    {user.role}
                  </span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      user.status === "ACTIVE" ? "bg-emerald-500" : "bg-red-500"
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Audit Activity */}
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">Recent Activity</h2>
            <Link
              href="/admin/audit"
              className="text-xs text-[var(--accent)] hover:underline flex items-center gap-1"
            >
              View log <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {auditLogs.length > 0 ? (
              auditLogs.map((log) => (
                <div key={log.id} className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-[var(--surface-hover)] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Activity className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-[var(--text-primary)] truncate">
                      <span className="font-semibold">{log.action}</span>{" "}
                      <span className="text-[var(--text-muted)]">on {log.entity}</span>
                    </p>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5">
                      {formatDate(log.createdAt)}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              /* Fallback sample activity */
              [
                { icon: CheckCircle2, color: "text-emerald-500", action: "Course published", detail: "Full-Stack Next.js 14", time: "2 min ago" },
                { icon: Users, color: "text-blue-500", action: "New user registered", detail: "student@example.com", time: "14 min ago" },
                { icon: AlertTriangle, color: "text-amber-500", action: "Course flagged", detail: "Content review required", time: "1 hr ago" },
                { icon: Clock, color: "text-purple-500", action: "Enrollment spike", detail: "+45 in last hour", time: "2 hr ago" },
                { icon: Globe, color: "text-blue-400", action: "New country", detail: "Traffic from Germany", time: "3 hr ago" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-[var(--surface-hover)] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <item.icon className={`w-3.5 h-3.5 ${item.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-[var(--text-primary)]">
                      <span className="font-semibold">{item.action}</span>{" "}
                      <span className="text-[var(--text-muted)]">— {item.detail}</span>
                    </p>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5">{item.time}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6">
        <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Manage Users", href: "/admin/users", icon: Users, color: "text-blue-500 bg-blue-500/10" },
            { label: "Moderate Courses", href: "/admin/courses", icon: BookOpen, color: "text-purple-500 bg-purple-500/10" },
            { label: "Categories", href: "/admin/categories", icon: Layers, color: "text-emerald-500 bg-emerald-500/10" },
            { label: "Audit Log", href: "/admin/audit", icon: BarChart3, color: "text-amber-500 bg-amber-500/10" },
          ].map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="flex flex-col items-center gap-2.5 p-4 rounded-xl border border-[var(--border)] hover:bg-[var(--surface-hover)] hover:border-[var(--accent)]/30 transition-all group text-center"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${action.color} group-hover:scale-110 transition-transform`}>
                <action.icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">
                {action.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
