"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  FolderOpen,
  ScrollText,
  ShieldCheck,
  TrendingUp,
  Settings,
  Bell,
  ChevronRight,
} from "lucide-react";

const navItems = [
  {
    label: "Overview",
    href: "/admin",
    icon: LayoutDashboard,
    exact: true,
  },
  {
    label: "User Management",
    href: "/admin/users",
    icon: Users,
  },
  {
    label: "Course Moderation",
    href: "/admin/courses",
    icon: BookOpen,
  },
  {
    label: "Categories",
    href: "/admin/categories",
    icon: FolderOpen,
  },
  {
    label: "Audit Log",
    href: "/admin/audit",
    icon: ScrollText,
  },
  {
    label: "Analytics",
    href: "/admin/analytics",
    icon: TrendingUp,
  },
  {
    label: "Notifications",
    href: "/admin/notifications",
    icon: Bell,
  },
  {
    label: "Platform Settings",
    href: "/admin/settings",
    icon: Settings,
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  const isActive = (href: string, exact?: boolean) => {
    if (exact) return pathname === href;
    return pathname.startsWith(href);
  };

  return (
    <aside className="w-64 border-r border-[var(--border)] bg-[var(--surface)] flex flex-col flex-shrink-0">
      {/* Logo */}
      <div className="h-16 flex items-center gap-3 px-6 border-b border-[var(--border)]">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center shadow-lg">
          <ShieldCheck className="w-4 h-4 text-white" />
        </div>
        <div>
          <p className="text-sm font-bold text-[var(--text-primary)]">Admin Portal</p>
          <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-widest">LearnFlow</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const active = isActive(item.href, item.exact);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group ${
                active
                  ? "bg-red-500/10 text-red-600 dark:text-red-400"
                  : "text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
              }`}
            >
              <item.icon className={`w-4 h-4 flex-shrink-0 ${active ? "text-red-500" : ""}`} />
              <span className="flex-1">{item.label}</span>
              {active && <ChevronRight className="w-3 h-3 text-red-500" />}
            </Link>
          );
        })}
      </nav>

      {/* Admin Badge */}
      <div className="p-4 border-t border-[var(--border)]">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-red-500/5 border border-red-500/20">
          <ShieldCheck className="w-4 h-4 text-red-500 flex-shrink-0" />
          <div className="min-w-0">
            <p className="text-xs font-semibold text-red-600 dark:text-red-400">Super Admin</p>
            <p className="text-[10px] text-[var(--text-muted)] truncate">Full platform access</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
