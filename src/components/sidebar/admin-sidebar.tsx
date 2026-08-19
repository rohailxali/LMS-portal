"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  ShieldCheck, 
  Users, 
  BookOpen, 
  Layers, 
  Activity, 
  CheckCircle2, 
  BarChart4,
  AlertTriangle
} from "lucide-react";
import { cn } from "@/lib/utils";

const adminNavItems = [
  {
    title: "System Overview",
    href: "/admin",
    icon: BarChart4,
  },
  {
    title: "User Management",
    href: "/admin/users",
    icon: Users,
  },
  {
    title: "Course Moderation",
    href: "/admin/courses",
    icon: BookOpen,
  },
  {
    title: "Categories",
    href: "/admin/categories",
    icon: Layers,
  },
  {
    title: "Audit & Activity",
    href: "/admin/activity",
    icon: Activity,
  },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 border-r border-border bg-card/40 hidden md:block min-h-[calc(100vh-4rem)] p-4">
      <div className="space-y-6">
        <div>
          <div className="flex items-center gap-2 px-3 mb-3 text-purple-600 dark:text-purple-400">
            <ShieldCheck className="h-4 w-4" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Admin Console
            </span>
          </div>
          <nav className="space-y-1">
            {adminNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150",
                    isActive
                      ? "bg-purple-600 text-white shadow-sm"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <Icon className={cn("h-4 w-4", isActive ? "text-white" : "text-muted-foreground")} />
                  {item.title}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="rounded-2xl border border-purple-500/20 bg-purple-500/5 p-4 space-y-2 text-xs">
          <div className="flex items-center gap-1.5 font-semibold text-foreground">
            <CheckCircle2 className="h-4 w-4 text-purple-500" />
            System Status
          </div>
          <p className="text-muted-foreground text-[11px]">
            PostgreSQL DB healthy. Rate limiters & RBAC active.
          </p>
        </div>
      </div>
    </aside>
  );
}
