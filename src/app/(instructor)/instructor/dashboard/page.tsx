"use client";

import Link from "next/link";
import { 
  BookOpen, 
  Users, 
  ClipboardCheck, 
  TrendingUp, 
  PlusCircle, 
  ArrowRight, 
  Star,
  CheckCircle2,
  Clock,
  ExternalLink
} from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockDb } from "@/lib/mock-data-store";
import { formatDate } from "@/lib/utils";

export default function InstructorDashboardPage() {
  const instructorId = "user-instructor-1";
  const instructor = mockDb.getUserById(instructorId);
  const courses = mockDb.getCourses().filter((c) => c.instructorId === instructorId);
  const submissions = mockDb.getSubmissions();
  const pendingSubmissions = submissions.filter((s) => s.status === "SUBMITTED");

  const totalEnrollments = courses.reduce((acc, c) => acc + (c.enrollmentsCount || 0), 0);

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            Instructor Studio
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            Manage your courses, build interactive curriculums, and grade student capstones.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/instructor/courses/new">
            <Button variant="default" size="sm" className="gap-2 shadow-brand font-medium">
              <PlusCircle className="h-4 w-4" />
              Create New Course
            </Button>
          </Link>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Active Courses"
          value={courses.length}
          description="Published & in draft"
          icon={BookOpen}
          colorScheme="blue"
        />
        <StatCard
          title="Total Students"
          value={totalEnrollments.toLocaleString()}
          description="Enrolled across courses"
          icon={Users}
          colorScheme="indigo"
          trend={{ value: "14%", isPositive: true }}
        />
        <StatCard
          title="Pending Submissions"
          value={pendingSubmissions.length}
          description="Require grading"
          icon={ClipboardCheck}
          colorScheme="amber"
        />
        <StatCard
          title="Avg. Student Score"
          value="94.2%"
          description="Across all assessments"
          icon={TrendingUp}
          colorScheme="emerald"
        />
      </div>

      {/* Course Performance Table */}
      <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-foreground">Course Performance</h3>
            <p className="text-xs text-muted-foreground">Monitor cohort engagement and curriculum status.</p>
          </div>
          <Link href="/instructor/courses" className="text-xs font-semibold text-primary hover:underline">
            Manage All Courses →
          </Link>
        </div>

        <div className="divide-y divide-border/60">
          {courses.map((course) => (
            <div
              key={course.id}
              className="py-4 first:pt-0 last:pb-0 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                {course.thumbnail ? (
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="h-14 w-20 rounded-xl object-cover shrink-0"
                  />
                ) : (
                  <div className="h-14 w-20 rounded-xl bg-muted flex items-center justify-center shrink-0">
                    <BookOpen className="h-6 w-6 text-muted-foreground" />
                  </div>
                )}
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-sm text-foreground line-clamp-1">
                      {course.title}
                    </h4>
                    <Badge variant={course.status === "PUBLISHED" ? "success" : "warning"}>
                      {course.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{course.category?.name}</span>
                    <span>•</span>
                    <span>{course.enrollmentsCount} Students</span>
                    <span>•</span>
                    <span>{course.modules?.length || 0} Modules</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end md:self-center">
                <Link href={`/instructor/courses/${course.id}/builder`}>
                  <Button variant="outline" size="sm" className="text-xs font-medium">
                    Curriculum Builder
                  </Button>
                </Link>
                <Link href={`/instructor/courses/${course.id}/students`}>
                  <Button variant="secondary" size="sm" className="text-xs font-medium">
                    View Learners
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Submissions to Grade */}
      <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-foreground">Recent Submissions</h3>
            <p className="text-xs text-muted-foreground">Student deliverables awaiting evaluation.</p>
          </div>
          <Link href="/instructor/submissions">
            <Button variant="ghost" size="sm" className="text-xs text-primary font-semibold">
              Open Grading Hub →
            </Button>
          </Link>
        </div>

        <div className="space-y-3">
          {submissions.map((sub) => (
            <div
              key={sub.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-border/60 bg-muted/20 gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-foreground">
                    {sub.student?.name || "Student"}
                  </span>
                  <Badge variant={sub.status === "GRADED" ? "success" : "warning"}>
                    {sub.status}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  Assignment: <strong className="text-foreground">{sub.assignment?.title}</strong>
                </p>
                <p className="text-[11px] text-muted-foreground">
                  Submitted: {formatDate(sub.submittedAt)}
                </p>
              </div>

              <div className="flex items-center gap-3">
                {sub.status === "GRADED" ? (
                  <span className="text-sm font-extrabold text-emerald-600">
                    Graded: {sub.score}/100
                  </span>
                ) : (
                  <Link href="/instructor/submissions">
                    <Button size="sm" className="shadow-brand text-xs font-semibold">
                      Grade Submission
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
