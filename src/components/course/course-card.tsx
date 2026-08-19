import Link from "next/link";
import Image from "next/image";
import { 
  Clock, 
  BookOpen, 
  Users, 
  Award, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  BarChart2
} from "lucide-react";
import { Course } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { formatDuration, getDifficultyColor } from "@/lib/utils";

interface CourseCardProps {
  course: Course;
  variant?: "public" | "enrolled" | "instructor";
  progress?: number;
  completedLessons?: number;
  totalLessons?: number;
}

export function CourseCard({
  course,
  variant = "public",
  progress = 0,
  completedLessons = 0,
  totalLessons = 0,
}: CourseCardProps) {
  const isEnrolled = variant === "enrolled" || course.isEnrolled;
  const currentProgress = progress || course.userProgress || 0;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm transition-all duration-300 hover:shadow-elevation-3 hover:-translate-y-1">
      {/* Thumbnail Container */}
      <Link href={isEnrolled ? `/student/courses` : `/courses/${course.slug}`} className="relative aspect-video w-full overflow-hidden bg-muted">
        {course.thumbnail ? (
          <img
            src={course.thumbnail}
            alt={course.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-tr from-blue-900/20 to-indigo-900/20 text-muted-foreground">
            <BookOpen className="h-10 w-10 text-primary/40" />
          </div>
        )}

        {/* Category & Difficulty Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
          {course.category && (
            <span className="rounded-full bg-background/90 backdrop-blur-md px-2.5 py-0.5 text-[11px] font-semibold text-foreground shadow-sm">
              {course.category.name}
            </span>
          )}
          <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold border ${getDifficultyColor(course.difficulty)} shadow-sm`}>
            {course.difficulty}
          </span>
        </div>

        {/* Status for Instructor */}
        {variant === "instructor" && (
          <div className="absolute top-3 right-3">
            <Badge variant={course.status === "PUBLISHED" ? "success" : "warning"}>
              {course.status}
            </Badge>
          </div>
        )}
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        {/* Title */}
        <Link href={isEnrolled ? `/student/courses` : `/courses/${course.slug}`}>
          <h3 className="font-semibold text-base text-foreground leading-snug line-clamp-2 transition-colors group-hover:text-primary">
            {course.title}
          </h3>
        </Link>

        {/* Short Description */}
        <p className="mt-2 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
          {course.shortDescription || "Master industry-standard skills with hands-on labs and assessments."}
        </p>

        {/* Instructor */}
        {course.instructor && (
          <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
            {course.instructor.image ? (
              <img
                src={course.instructor.image}
                alt={course.instructor.name}
                className="h-5 w-5 rounded-full object-cover"
              />
            ) : (
              <div className="h-5 w-5 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold">
                {course.instructor.name[0]}
              </div>
            )}
            <span className="truncate">{course.instructor.name}</span>
          </div>
        )}

        {/* Progress bar for enrolled student view */}
        {isEnrolled && (
          <div className="mt-4 pt-3 border-t border-border/60 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-foreground">Progress</span>
              <span className="font-bold text-primary">{currentProgress}%</span>
            </div>
            <Progress value={currentProgress} className="h-2" />
            <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-1">
              <span>{completedLessons} of {totalLessons || course.lessonsCount || 6} lessons completed</span>
              {currentProgress === 100 && (
                <span className="flex items-center gap-1 text-emerald-600 font-semibold">
                  <CheckCircle2 className="h-3 w-3" /> Completed
                </span>
              )}
            </div>
          </div>
        )}

        {/* Public metadata footer */}
        {!isEnrolled && (
          <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {formatDuration(course.duration)}
              </span>
              <span className="flex items-center gap-1">
                <BookOpen className="h-3.5 w-3.5" />
                {course.lessonsCount || 8} lessons
              </span>
            </div>
            {course.enrollmentsCount !== undefined && (
              <span className="flex items-center gap-1 text-[11px]">
                <Users className="h-3 w-3" />
                {course.enrollmentsCount} learners
              </span>
            )}
          </div>
        )}

        {/* Action Button */}
        <div className="mt-4 pt-2">
          {variant === "instructor" ? (
            <div className="grid grid-cols-2 gap-2">
              <Link href={`/instructor/courses/${course.id}/builder`} className="w-full">
                <Button variant="outline" size="sm" className="w-full text-xs font-medium">
                  Edit Builder
                </Button>
              </Link>
              <Link href={`/instructor/courses/${course.id}/students`} className="w-full">
                <Button variant="secondary" size="sm" className="w-full text-xs font-medium">
                  Learners
                </Button>
              </Link>
            </div>
          ) : isEnrolled ? (
            <Link href={`/learn/${course.slug}/${course.modules?.[0]?.lessons?.[0]?.id || "les-1-1"}`} className="w-full block">
              <Button variant="default" size="sm" className="w-full font-medium justify-center gap-1.5 shadow-sm">
                {currentProgress > 0 && currentProgress < 100 ? "Resume Learning" : currentProgress === 100 ? "Review Course" : "Start Learning"}
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          ) : (
            <Link href={`/courses/${course.slug}`} className="w-full block">
              <Button variant="outline" size="sm" className="w-full font-medium justify-center group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors">
                View Curriculum
                <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
