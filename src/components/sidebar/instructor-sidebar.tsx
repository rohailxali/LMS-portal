"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  BookOpen, 
  PlusCircle, 
  ClipboardCheck, 
  FileCheck2, 
  CheckSquare, 
  Users, 
  BarChart3
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const instructorNavItems = [
  {
    title: "Overview",
    href: "/instructor/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "My Courses",
    href: "/instructor/courses",
    icon: BookOpen,
  },
  {
    title: "Submissions & Grading",
    href: "/instructor/submissions",
    icon: ClipboardCheck,
  },
  {
    title: "Assignments",
    href: "/instructor/assignments",
    icon: FileCheck2,
  },
  {
    title: "Quizzes",
    href: "/instructor/quizzes",
    icon: CheckSquare,
  },
];

export function InstructorSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 border-r border-border bg-card/40 hidden md:block min-h-[calc(100vh-4rem)] p-4">
      <div className="space-y-6">
        {/* Quick Action */}
        <div>
          <Link href="/instructor/courses/new">
            <Button variant="default" className="w-full justify-start gap-2 shadow-sm font-medium">
              <PlusCircle className="h-4 w-4" />
              Create New Course
            </Button>
          </Link>
        </div>

        <div>
          <p className="px-3 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            Instructor Studio
          </p>
          <nav className="space-y-1">
            {instructorNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || (item.href !== "/instructor/dashboard" && pathname.startsWith(item.href));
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

        <div className="rounded-2xl border border-border bg-muted/30 p-4 space-y-2">
          <p className="text-xs font-semibold text-foreground">Need Assistance?</p>
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            Check the Course Publishing Guide for high-impact syllabus tips and assessment rules.
          </p>
        </div>
      </div>
    </aside>
  );
}
