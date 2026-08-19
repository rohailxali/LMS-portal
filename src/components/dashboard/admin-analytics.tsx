"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  Legend,
} from "recharts";
import { TrendingUp, Users, BookOpen, Clock, Award, Globe } from "lucide-react";

const TOOLTIP_STYLE = {
  backgroundColor: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: "8px",
  padding: "8px 12px",
  color: "var(--text-primary)",
  fontSize: "12px",
};

const monthlyGrowth = [
  { month: "Jan", users: 120, enrollments: 340, completions: 45 },
  { month: "Feb", users: 145, enrollments: 390, completions: 60 },
  { month: "Mar", users: 180, enrollments: 450, completions: 78 },
  { month: "Apr", users: 210, enrollments: 520, completions: 95 },
  { month: "May", users: 265, enrollments: 680, completions: 130 },
  { month: "Jun", users: 310, enrollments: 820, completions: 175 },
  { month: "Jul", users: 380, enrollments: 970, completions: 210 },
  { month: "Aug", users: 440, enrollments: 1140, completions: 260 },
];

const topCourses = [
  { title: "Full-Stack Next.js 14", enrollments: 312, completionRate: 78 },
  { title: "Product Design Fundamentals", enrollments: 248, completionRate: 65 },
  { title: "Data Science Bootcamp", enrollments: 195, completionRate: 52 },
  { title: "Advanced TypeScript", enrollments: 167, completionRate: 71 },
  { title: "Cloud Architecture AWS", enrollments: 143, completionRate: 44 },
];

const geoData = [
  { country: "United States", users: 1240, pct: 38 },
  { country: "United Kingdom", users: 520, pct: 16 },
  { country: "Germany", users: 380, pct: 12 },
  { country: "Canada", users: 290, pct: 9 },
  { country: "Australia", users: 220, pct: 7 },
  { country: "Other", users: 590, pct: 18 },
];

const deviceData = [
  { name: "Desktop", value: 58 },
  { name: "Mobile", value: 32 },
  { name: "Tablet", value: 10 },
];

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">Platform Analytics</h1>
        <p className="text-sm text-[var(--text-muted)] mt-1">
          Growth trends, engagement metrics, and content performance.
        </p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Monthly Active Users", value: "4,320", change: "+18.4%", icon: Users, color: "text-blue-500 bg-blue-500/10" },
          { label: "Avg. Completion Rate", value: "67.3%", change: "+4.2%", icon: Award, color: "text-emerald-500 bg-emerald-500/10" },
          { label: "Avg. Session Duration", value: "38 min", change: "+11.7%", icon: Clock, color: "text-purple-500 bg-purple-500/10" },
          { label: "New Courses (Month)", value: "14", change: "+6", icon: BookOpen, color: "text-amber-500 bg-amber-500/10" },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-5">
            <div className="flex items-start justify-between mb-3">
              <p className="text-xs font-medium text-[var(--text-muted)]">{kpi.label}</p>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${kpi.color}`}>
                <kpi.icon className="w-4 h-4" />
              </div>
            </div>
            <p className="text-2xl font-bold text-[var(--text-primary)]">{kpi.value}</p>
            <p className="text-xs text-emerald-500 font-medium mt-1">{kpi.change} vs last month</p>
          </div>
        ))}
      </div>

      {/* Main Growth Chart */}
      <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">Platform Growth</h2>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">Users, enrollments, and completions over time</p>
          </div>
          <div className="flex items-center gap-4 text-xs text-[var(--text-muted)]">
            <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 rounded bg-blue-500 inline-block" />Users</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 rounded bg-purple-500 inline-block" />Enrollments</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 rounded bg-emerald-500 inline-block" />Completions</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={monthlyGrowth} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="usersGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="enrollGrad2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.1} />
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="complGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Area type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={2} fill="url(#usersGrad)" dot={false} />
            <Area type="monotone" dataKey="enrollments" stroke="#8b5cf6" strokeWidth={2} fill="url(#enrollGrad2)" dot={false} />
            <Area type="monotone" dataKey="completions" stroke="#10b981" strokeWidth={2} fill="url(#complGrad)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Courses */}
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6">
          <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-5">Top Performing Courses</h2>
          <div className="space-y-4">
            {topCourses.map((course, i) => (
              <div key={course.title}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-xs font-bold text-[var(--text-muted)] w-4 flex-shrink-0">#{i + 1}</span>
                    <span className="text-sm text-[var(--text-primary)] truncate font-medium">{course.title}</span>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0 ml-2">
                    <span className="text-xs text-[var(--text-muted)]">{course.enrollments} enrolled</span>
                    <span className="text-xs font-semibold text-emerald-500">{course.completionRate}%</span>
                  </div>
                </div>
                <div className="w-full bg-[var(--surface-hover)] rounded-full h-1.5">
                  <div
                    className="h-1.5 rounded-full bg-gradient-to-r from-[var(--accent)] to-blue-500 transition-all"
                    style={{ width: `${course.completionRate}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Geographic Distribution */}
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <Globe className="w-4 h-4 text-[var(--text-muted)]" />
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">Geographic Distribution</h2>
          </div>
          <div className="space-y-3">
            {geoData.map((geo) => (
              <div key={geo.country}>
                <div className="flex items-center justify-between mb-1.5 text-xs">
                  <span className="text-[var(--text-primary)] font-medium">{geo.country}</span>
                  <span className="text-[var(--text-muted)]">{geo.users.toLocaleString()} users · {geo.pct}%</span>
                </div>
                <div className="w-full bg-[var(--surface-hover)] rounded-full h-1.5">
                  <div
                    className="h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all"
                    style={{ width: `${geo.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
