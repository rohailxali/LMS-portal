"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  PlusCircle, 
  BookOpen, 
  Users, 
  Eye, 
  Layers, 
  Trash2, 
  CheckCircle2, 
  Sparkles,
  Edit,
  Globe
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockDb } from "@/lib/mock-data-store";
import { formatDuration } from "@/lib/utils";

export default function InstructorCoursesPage() {
  const instructorId = "user-instructor-1";
  const [courses, setCourses] = useState(mockDb.getCourses().filter((c) => c.instructorId === instructorId));

  const togglePublish = (courseId: string, currentStatus: string) => {
    const nextStatus = currentStatus === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    mockDb.updateCourse(courseId, { status: nextStatus as any });
    setCourses(mockDb.getCourses().filter((c) => c.instructorId === instructorId));
  };

  const handleDelete = (courseId: string) => {
    if (confirm("Are you sure you want to delete this course?")) {
      mockDb.deleteCourse(courseId);
      setCourses(mockDb.getCourses().filter((c) => c.instructorId === instructorId));
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            Course Management
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            Create, edit modules, adjust publishing state, and monitor cohort enrollment numbers.
          </p>
        </div>
        <Link href="/instructor/courses/new">
          <Button size="sm" className="shadow-brand gap-2 font-medium">
            <PlusCircle className="h-4 w-4" />
            New Course
          </Button>
        </Link>
      </div>

      {/* Courses List */}
      <div className="space-y-4">
        {courses.map((course) => (
          <div
            key={course.id}
            className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm hover:shadow-elevation-2 transition-all space-y-4"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-4">
                {course.thumbnail ? (
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="h-20 w-32 rounded-xl object-cover shrink-0"
                  />
                ) : (
                  <div className="h-20 w-32 rounded-xl bg-muted flex items-center justify-center shrink-0">
                    <BookOpen className="h-8 w-8 text-muted-foreground" />
                  </div>
                )}
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={course.status === "PUBLISHED" ? "success" : "warning"}>
                      {course.status}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{course.category?.name}</span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">{course.difficulty}</span>
                  </div>

                  <h3 className="text-lg font-bold text-foreground line-clamp-1">{course.title}</h3>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{course.modules?.length || 0} Modules</span>
                    <span>•</span>
                    <span>{formatDuration(course.duration)}</span>
                    <span>•</span>
                    <span>{course.enrollmentsCount || 0} Enrolled Learners</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2 self-end lg:self-center">
                <Button
                  variant={course.status === "PUBLISHED" ? "outline" : "default"}
                  size="sm"
                  onClick={() => togglePublish(course.id, course.status)}
                  className="text-xs font-semibold"
                >
                  {course.status === "PUBLISHED" ? "Unpublish (Draft)" : "Publish Course"}
                </Button>

                <Link href={`/instructor/courses/${course.id}/builder`}>
                  <Button variant="secondary" size="sm" className="text-xs font-medium gap-1.5">
                    <Layers className="h-3.5 w-3.5" />
                    Builder
                  </Button>
                </Link>

                <Link href={`/instructor/courses/${course.id}/students`}>
                  <Button variant="outline" size="sm" className="text-xs font-medium gap-1.5">
                    <Users className="h-3.5 w-3.5" />
                    Learners
                  </Button>
                </Link>

                <Link href={`/courses/${course.slug}`} target="_blank">
                  <Button variant="ghost" size="sm" className="text-xs font-medium gap-1">
                    <Eye className="h-3.5 w-3.5" />
                    Preview
                  </Button>
                </Link>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDelete(course.id)}
                  className="h-8 w-8 text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
