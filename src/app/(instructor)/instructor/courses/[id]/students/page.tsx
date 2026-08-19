"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { 
  Users, 
  ArrowLeft, 
  CheckCircle2, 
  Clock, 
  BookOpen, 
  Mail 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { mockDb } from "@/lib/mock-data-store";
import { formatDate, getInitials } from "@/lib/utils";

export default function CourseStudentsPage() {
  const params = useParams();
  const courseId = params?.id as string;
  const course = mockDb.getCourseById(courseId);

  // Mock enrollments in this course
  const student = mockDb.getUserById("user-student-1");
  const enrolledStudents = [
    {
      student,
      enrolledAt: new Date("2024-02-05T14:20:00Z"),
      progress: 65,
      completedLessons: 4,
      totalLessons: 6,
      status: "ACTIVE",
    },
    {
      student: {
        id: "user-student-2",
        name: "David Chen",
        email: "david.chen@example.com",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      },
      enrolledAt: new Date("2024-02-10T10:00:00Z"),
      progress: 100,
      completedLessons: 6,
      totalLessons: 6,
      status: "COMPLETED",
    },
    {
      student: {
        id: "user-student-3",
        name: "Sophia Martinez",
        email: "sophia.m@example.com",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
      },
      enrolledAt: new Date("2024-02-14T09:00:00Z"),
      progress: 33,
      completedLessons: 2,
      totalLessons: 6,
      status: "ACTIVE",
    },
  ];

  if (!course) {
    return (
      <div className="p-8 text-center">
        <p className="text-muted-foreground">Course not found.</p>
        <Link href="/instructor/courses">
          <Button className="mt-4">Back to Courses</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Link href="/instructor/courses" className="hover:text-foreground flex items-center gap-1">
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Courses
            </Link>
            <span>/</span>
            <span>Enrolled Students</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            {course.title} — Learners Roster
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Track individual student progress and completed assessments.
          </p>
        </div>
      </div>

      {/* Students Table */}
      <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-base text-foreground flex items-center gap-2">
            <Users className="h-4 w-4 text-primary" />
            Enrolled Cohort ({enrolledStudents.length} Students)
          </h3>
        </div>

        <div className="divide-y divide-border/60">
          {enrolledStudents.map((item, idx) => (
            <div
              key={idx}
              className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={item.student?.image || undefined} alt={item.student?.name || "Student"} />
                  <AvatarFallback>{getInitials(item.student?.name || "Student")}</AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-bold text-sm text-foreground">{item.student?.name}</h4>
                  <p className="text-xs text-muted-foreground">{item.student?.email}</p>
                  <p className="text-[10px] text-muted-foreground">
                    Enrolled: {formatDate(item.enrolledAt)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6 self-end sm:self-center">
                <div className="text-right space-y-1 w-36">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{item.completedLessons}/{item.totalLessons}</span>
                    <span className="font-bold text-primary">{item.progress}%</span>
                  </div>
                  <Progress value={item.progress} className="h-1.5" />
                </div>

                <Badge variant={item.status === "COMPLETED" ? "success" : "info"}>
                  {item.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
