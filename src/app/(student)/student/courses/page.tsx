"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, CheckCircle2, TrendingUp, Compass } from "lucide-react";
import { CourseCard } from "@/components/course/course-card";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { mockDb } from "@/lib/mock-data-store";

export default function StudentCoursesPage() {
  const studentId = "user-student-1";
  const enrollments = mockDb.getEnrollmentsByStudent(studentId);
  const [filterTab, setFilterTab] = useState<"all" | "in_progress" | "completed">("all");

  const filteredEnrollments = enrollments.filter((e) => {
    if (filterTab === "in_progress") return e.status === "ACTIVE";
    if (filterTab === "completed") return e.status === "COMPLETED";
    return true;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            My Courses
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            Access your enrolled courses, resume video lessons, and track modular milestones.
          </p>
        </div>
        <Link href="/courses">
          <Button variant="default" size="sm" className="gap-2 shadow-brand font-medium">
            <Compass className="h-4 w-4" />
            Explore More Courses
          </Button>
        </Link>
      </div>

      {/* Tabs Filter */}
      <div className="flex items-center gap-2 border-b border-border/80 pb-3">
        <button
          onClick={() => setFilterTab("all")}
          className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
            filterTab === "all"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          All Enrolled ({enrollments.length})
        </button>
        <button
          onClick={() => setFilterTab("in_progress")}
          className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
            filterTab === "in_progress"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          In Progress ({enrollments.filter((e) => e.status === "ACTIVE").length})
        </button>
        <button
          onClick={() => setFilterTab("completed")}
          className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
            filterTab === "completed"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          Completed ({enrollments.filter((e) => e.status === "COMPLETED").length})
        </button>
      </div>

      {/* Grid of Course Cards */}
      {filteredEnrollments.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredEnrollments.map((enr) => {
            const course = enr.course;
            if (!course) return null;
            return (
              <CourseCard
                key={enr.id}
                course={course}
                variant="enrolled"
                progress={enr.progressPercentage || 0}
                completedLessons={enr.completedLessonsCount || 0}
                totalLessons={enr.totalLessonsCount || 6}
              />
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={BookOpen}
          title="No courses in this category"
          description="You don't have any courses matching this filter tab. Explore our catalog to start a new course."
          actionLabel="Explore Catalog"
          actionHref="/courses"
        />
      )}
    </div>
  );
}
