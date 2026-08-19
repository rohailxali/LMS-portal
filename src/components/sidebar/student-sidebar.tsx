"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  BookOpen, 
  FileText, 
  CheckSquare, 
  TrendingUp, 
  User, 
  Compass,
  GraduationCap
} from "lucide-react";
import { cn } from "@/lib/utils";

const studentNavItems = [
  {
    title: "Dashboard",
    href: "/student/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "My Courses",
    href: "/student/courses",
    icon: BookOpen,
  },
  {
    title: "Assignments",
    href: "/student/assignments",
    icon: FileText,
  },
  {
    title: "Quizzes",
    href: "/student/quizzes",
    icon: CheckSquare,
  },
  {
    title: "Progress & Metrics",
    href: "/student/progress",
    icon: TrendingUp,
  },
  {
    title: "Student Profile",
    href: "/student/profile",
    icon: User,
  },
];

export function StudentSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 border-r border-border bg-card/40 hidden md:block min-h-[calc(100vh-4rem)] p-4">
      <div className="space-y-6">
        <div>
          <p className="px-3 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            Learning Portal
          </p>
          <nav className="space-y-1">
            {studentNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || (item.href !== "/student/dashboard" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <Icon className={cn("h-4 w-4", isActive ? "text-primary-foreground" : "text-muted-foreground")} />
                  {item.title}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 border-t border-border">
          <p className="px-3 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            Discover
          </p>
          <Link
            href="/courses"
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-all duration-150"
          >
            <Compass className="h-4 w-4 text-blue-500" />
            Browse Catalog
          </Link>
        </div>

        {/* Learning streak card */}
        <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4 space-y-2">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-semibold text-foreground">5-Day Learning Streak</span>
          </div>
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            You are 65% through Next.js 14 Web Engineering! Keep up the momentum.
          </p>
          <Link
            href="/student/courses"
            className="text-xs font-semibold text-primary hover:underline inline-block pt-1"
          >
            Resume Learning →
          </Link>
        </div>
      </div>
    </aside>
  );
}
