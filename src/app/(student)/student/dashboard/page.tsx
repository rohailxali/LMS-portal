"use client";

import Link from "next/link";
import { 
  BookOpen, 
  Award, 
  FileText, 
  CheckSquare, 
  TrendingUp, 
  Clock, 
  ArrowRight, 
  PlayCircle, 
  Sparkles,
  CheckCircle2,
  Calendar,
  AlertCircle
} from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { mockDb } from "@/lib/mock-data-store";
import { formatDate } from "@/lib/utils";

export default function StudentDashboardPage() {
  const studentId = "user-student-1";
  const student = mockDb.getUserById(studentId);
  const enrollments = mockDb.getEnrollmentsByStudent(studentId);
  const assignments = mockDb.getAssignments();
  const quizzes = mockDb.getQuizzes();
  const submissions = mockDb.getSubmissionsByStudent(studentId);

  // Active in-progress course
  const activeEnrollment = enrollments.find((e) => e.status === "ACTIVE") || enrollments[0];
  const activeCourse = activeEnrollment?.course;

  const inProgressCount = enrollments.filter((e) => e.status === "ACTIVE").length;
  const completedCount = enrollments.filter((e) => e.status === "COMPLETED").length;
  const pendingAssignmentsCount = assignments.length - submissions.length;

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            Welcome back, {student?.name || "Alex"} 👋
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            Track your course progress, upcoming project deadlines, and quiz evaluations.
          </p>
        </div>
        <Link href="/courses">
          <Button variant="outline" size="sm" className="gap-1.5 self-start md:self-auto font-medium">
            <BookOpen className="h-4 w-4 text-blue-500" />
            Explore New Courses
          </Button>
        </Link>
      </div>

      {/* Top 4 Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Enrolled Courses"
          value={enrollments.length}
          description="Courses in your library"
          icon={BookOpen}
          colorScheme="blue"
        />
        <StatCard
          title="In Progress"
          value={inProgressCount}
          description="Currently active"
          icon={TrendingUp}
          colorScheme="indigo"
        />
        <StatCard
          title="Completed"
          value={completedCount}
          description="Certificates earned"
          icon={Award}
          colorScheme="emerald"
        />
        <StatCard
          title="Pending Tasks"
          value={Math.max(0, pendingAssignmentsCount)}
          description="Assignments & quizzes"
          icon={CheckSquare}
          colorScheme="amber"
        />
      </div>

      {/* Hero Continue Learning Card */}
      {activeCourse && (
        <div className="rounded-2xl border border-primary/20 bg-gradient-to-r from-blue-900/90 via-indigo-950/90 to-slate-900 text-white p-6 sm:p-8 shadow-elevation-3 relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold backdrop-blur-md">
                <PlayCircle className="h-3.5 w-3.5 text-blue-400" />
                <span>Resume Active Course</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
                {activeCourse.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 line-clamp-2">
                Module 1 • Next.js 14 App Router & Architecture Fundamentals
              </p>

              {/* Progress Bar inside banner */}
              <div className="space-y-1.5 pt-2">
                <div className="flex items-center justify-between text-xs text-slate-200">
                  <span>Overall Course Progress</span>
                  <span className="font-bold text-white">{activeEnrollment.progressPercentage || 65}%</span>
                </div>
                <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-400 to-indigo-300 transition-all duration-500"
                    style={{ width: `${activeEnrollment.progressPercentage || 65}%` }}
                  />
                </div>
              </div>
            </div>

            <Link href={`/learn/${activeCourse.slug}/les-1-1`} className="shrink-0">
              <Button size="lg" className="bg-white text-slate-950 hover:bg-slate-100 font-semibold shadow-lg gap-2">
                Resume Lesson
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      )}

      {/* 2-Column Split: Enrolled Courses & Upcoming Assessments */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: My Active Courses List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-foreground">My Courses</h3>
            <Link href="/student/courses" className="text-xs font-semibold text-primary hover:underline">
              View All ({enrollments.length}) →
            </Link>
          </div>

          <div className="space-y-3">
            {enrollments.map((enr) => {
              const course = enr.course;
              if (!course) return null;
              return (
                <div
                  key={enr.id}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-2xl border border-border/80 bg-card shadow-sm hover:shadow-elevation-2 transition-all gap-4"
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
                      <h4 className="text-sm font-bold text-foreground line-clamp-1">
                        {course.title}
                      </h4>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{course.category?.name || "General"}</span>
                        <span>•</span>
                        <span>{enr.completedLessonsCount || 0} / {enr.totalLessonsCount || 6} lessons</span>
                      </div>
                      <div className="w-44 pt-1">
                        <Progress value={enr.progressPercentage || 0} className="h-1.5" />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    {enr.status === "COMPLETED" ? (
                      <Badge variant="success" className="gap-1">
                        <CheckCircle2 className="h-3 w-3" /> Completed
                      </Badge>
                    ) : (
                      <Link href={`/learn/${course.slug}/les-1-1`}>
                        <Button variant="outline" size="sm" className="text-xs font-medium">
                          Continue
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Col: Upcoming Assessments & Activity */}
        <div className="space-y-6">
          {/* Upcoming Assessments */}
          <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-foreground">Assessments</h3>
              <Badge variant="info" className="text-[10px]">
                Active
              </Badge>
            </div>

            <div className="space-y-3 divide-y divide-border/60">
              {assignments.slice(0, 2).map((a) => (
                <div key={a.id} className="pt-3 first:pt-0 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-foreground line-clamp-1">{a.title}</span>
                    <span className="text-[10px] text-muted-foreground shrink-0">100 pts</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground line-clamp-1">{a.description}</p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[10px] text-amber-600 dark:text-amber-400 font-medium flex items-center gap-1">
                      <Clock className="h-3 w-3" /> Due Soon
                    </span>
                    <Link href="/student/assignments">
                      <Button variant="ghost" size="sm" className="h-7 text-xs text-primary px-2">
                        Submit →
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}

              {quizzes.slice(0, 1).map((q) => (
                <div key={q.id} className="pt-3 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-foreground line-clamp-1">{q.title}</span>
                    <Badge variant="purple" className="text-[10px] py-0">Quiz</Badge>
                  </div>
                  <p className="text-[11px] text-muted-foreground">Passing score: {q.passingScore}%</p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[10px] text-muted-foreground">15 mins limit</span>
                    <Link href="/student/quizzes">
                      <Button variant="ghost" size="sm" className="h-7 text-xs text-primary px-2">
                        Start Quiz →
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Verification Badge */}
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 space-y-2">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-emerald-600" />
              <span className="text-xs font-bold text-foreground">1 Verified Certificate</span>
            </div>
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              Design Systems & UI/UX Mastery completed. Your credential is ready to share.
            </p>
            <Link href="/student/progress" className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline inline-block pt-1">
              View Certificate →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
