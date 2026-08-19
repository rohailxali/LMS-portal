"use client";

import { 
  Award, 
  Clock, 
  CheckCircle2, 
  TrendingUp, 
  BookOpen, 
  Calendar, 
  Download, 
  ShieldCheck, 
  Sparkles,
  ExternalLink
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/dashboard/stat-card";
import { mockDb } from "@/lib/mock-data-store";
import { formatDate } from "@/lib/utils";

export default function StudentProgressPage() {
  const studentId = "user-student-1";
  const student = mockDb.getUserById(studentId);
  const enrollments = mockDb.getEnrollmentsByStudent(studentId);
  const submissions = mockDb.getSubmissionsByStudent(studentId);
  const attempts = mockDb.getQuizAttemptsByStudent(studentId);

  const completedCourses = enrollments.filter((e) => e.status === "COMPLETED");
  const inProgressCourses = enrollments.filter((e) => e.status === "ACTIVE");

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-border pb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
          Learning Analytics & Credentials
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">
          Detailed breakdown of your modular mastery, completed hours, and verified course certificates.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Hours Learned"
          value="18.5 hrs"
          description="Total active study time"
          icon={Clock}
          colorScheme="blue"
        />
        <StatCard
          title="Average Quiz Score"
          value="92%"
          description="Across all attempts"
          icon={TrendingUp}
          colorScheme="emerald"
        />
        <StatCard
          title="Completed Modules"
          value="7 Modules"
          description="12 interactive lessons"
          icon={BookOpen}
          colorScheme="indigo"
        />
        <StatCard
          title="Credentials Earned"
          value={completedCourses.length}
          description="Verified certificates"
          icon={Award}
          colorScheme="purple"
        />
      </div>

      {/* Verified Certificates Showcase */}
      <div className="rounded-2xl border border-primary/20 bg-card p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold text-primary flex items-center gap-1.5 uppercase tracking-wider">
              <ShieldCheck className="h-4 w-4" /> Verifiable Credentials
            </span>
            <h2 className="text-xl font-bold text-foreground">Course Completion Certificates</h2>
            <p className="text-xs text-muted-foreground">
              Official certificates awarded upon satisfying 100% of required lessons and passing all assessments.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {completedCourses.map((enr) => {
            const course = enr.course;
            if (!course) return null;
            return (
              <div
                key={enr.id}
                className="rounded-2xl border-2 border-primary/30 bg-gradient-to-br from-card via-blue-50/20 to-card dark:via-blue-950/20 p-6 shadow-elevation-2 space-y-4 relative overflow-hidden"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-brand">
                      <Award className="h-6 w-6" />
                    </div>
                    <div>
                      <Badge variant="success" className="text-[10px] mb-1">
                        VERIFIED CREDENTIAL
                      </Badge>
                      <h3 className="text-base font-bold text-foreground line-clamp-1">{course.title}</h3>
                    </div>
                  </div>
                </div>

                <div className="text-xs text-muted-foreground space-y-1 pt-2 border-t border-border/60">
                  <p>Recipient: <strong className="text-foreground">{student?.name || "Alex Morgan"}</strong></p>
                  <p>Issued: <strong className="text-foreground">{formatDate(enr.completedAt || new Date())}</strong></p>
                  <p>Instructor: <strong className="text-foreground">{course.instructor?.name}</strong></p>
                  <p className="text-[10px] text-muted-foreground/80 font-mono pt-1">ID: LF-CERT-{course.id.toUpperCase()}-2024</p>
                </div>

                <div className="pt-2 flex items-center gap-3">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => alert(`Certificate verification link: https://learnflow.com/verify/LF-CERT-${course.id.toUpperCase()}-2024`)}
                    className="w-full text-xs font-semibold gap-1.5"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Verify Certificate
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detailed Course-by-Course Progress */}
      <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm space-y-4">
        <h3 className="text-lg font-bold text-foreground">Course Completion Breakdown</h3>

        <div className="divide-y divide-border/60">
          {enrollments.map((enr) => {
            const course = enr.course;
            if (!course) return null;
            const pct = enr.progressPercentage || 0;

            return (
              <div key={enr.id} className="py-4 first:pt-0 last:pb-0 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="font-semibold text-sm text-foreground">{course.title}</h4>
                    <p className="text-xs text-muted-foreground">
                      {enr.completedLessonsCount || 0} of {enr.totalLessonsCount || 6} lessons completed
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-primary">{pct}%</span>
                    <Badge variant={enr.status === "COMPLETED" ? "success" : "info"}>
                      {enr.status}
                    </Badge>
                  </div>
                </div>
                <Progress value={pct} className="h-2" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
