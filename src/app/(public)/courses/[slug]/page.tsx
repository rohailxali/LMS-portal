"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Clock, 
  BookOpen, 
  Users, 
  Award, 
  CheckCircle2, 
  ChevronDown, 
  ChevronRight, 
  PlayCircle, 
  FileText, 
  CheckSquare, 
  ShieldCheck, 
  Sparkles, 
  Globe, 
  ArrowRight,
  UserCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { mockDb } from "@/lib/mock-data-store";
import { formatDuration, getDifficultyColor } from "@/lib/utils";

export default function CourseDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;

  const currentStudentId = "user-student-1"; // Seed demo active student
  const course = mockDb.getCourseBySlug(slug, currentStudentId);

  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    "mod-1": true,
    "mod-2-1": true,
    "mod-3-1": true,
    "mod-4-1": true,
  });
  const [isEnrolling, setIsEnrolling] = useState(false);

  if (!course) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center container mx-auto px-4">
        <EmptyState
          icon={BookOpen}
          title="Course Not Found"
          description="The course you are looking for does not exist or may have been archived."
          actionLabel="Return to Catalog"
          actionHref="/courses"
        />
      </div>
    );
  }

  const toggleModule = (modId: string) => {
    setExpandedModules((prev) => ({
      ...prev,
      [modId]: !prev[modId],
    }));
  };

  const handleEnroll = () => {
    setIsEnrolling(true);
    setTimeout(() => {
      mockDb.enrollStudent(currentStudentId, course.id);
      setIsEnrolling(false);
      const firstLessonId = course.modules?.[0]?.lessons?.[0]?.id || "les-1-1";
      router.push(`/learn/${course.slug}/${firstLessonId}`);
    }, 600);
  };

  const totalLessons = course.modules?.reduce((acc, m) => acc + m.lessons.length, 0) || 0;
  const isEnrolled = course.isEnrolled;

  return (
    <div className="min-h-screen bg-background">
      {/* Course Header Banner */}
      <section className="border-b border-border bg-gradient-to-b from-blue-50/40 via-background to-background dark:from-blue-950/20 py-10 sm:py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Left 2 Cols: Main Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2">
                {course.category && (
                  <Badge variant="secondary" className="px-3 py-1 text-xs font-semibold">
                    {course.category.name}
                  </Badge>
                )}
                <span className={`rounded-full px-3 py-1 text-xs font-semibold border ${getDifficultyColor(course.difficulty)}`}>
                  {course.difficulty} Level
                </span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Globe className="h-3.5 w-3.5" />
                  {course.language}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground leading-[1.15]">
                {course.title}
              </h1>

              {/* Short Description */}
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                {course.shortDescription}
              </p>

              {/* Instructor snippet & metadata */}
              <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-border/60 text-sm">
                {course.instructor && (
                  <div className="flex items-center gap-3">
                    {course.instructor.image ? (
                      <img
                        src={course.instructor.image}
                        alt={course.instructor.name}
                        className="h-10 w-10 rounded-full object-cover ring-2 ring-primary/20"
                      />
                    ) : (
                      <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                        {course.instructor.name[0]}
                      </div>
                    )}
                    <div>
                      <p className="text-xs text-muted-foreground">Created by</p>
                      <p className="font-semibold text-foreground">{course.instructor.name}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-4 text-xs sm:text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-blue-500" />
                    {formatDuration(course.duration)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4 text-indigo-500" />
                    {totalLessons} Lessons
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-emerald-500" />
                    {course.enrollmentsCount} Learners
                  </span>
                </div>
              </div>
            </div>

            {/* Right Col: Sticky Enrollment Card */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 rounded-2xl border border-border/80 bg-card p-6 shadow-elevation-3 space-y-6">
                {/* Thumbnail Preview */}
                {course.thumbnail && (
                  <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-muted">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                {/* Primary CTA */}
                <div className="space-y-3">
                  {isEnrolled ? (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-foreground">Your Progress</span>
                        <span className="font-bold text-primary">{course.userProgress || 0}%</span>
                      </div>
                      <Link
                        href={`/learn/${course.slug}/${course.modules?.[0]?.lessons?.[0]?.id || "les-1-1"}`}
                        className="w-full block"
                      >
                        <Button size="lg" className="w-full font-semibold shadow-brand gap-2">
                          Continue Learning
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  ) : (
                    <Button
                      size="lg"
                      onClick={handleEnroll}
                      disabled={isEnrolling}
                      className="w-full font-semibold shadow-brand text-base py-6"
                    >
                      {isEnrolling ? "Enrolling..." : "Enroll in Course — Free"}
                    </Button>
                  )}
                  <p className="text-center text-[11px] text-muted-foreground">
                    Instant lifetime access • Free during platform preview
                  </p>
                </div>

                {/* What's included checklist */}
                <div className="space-y-3 pt-3 border-t border-border/60 text-xs">
                  <h4 className="font-semibold text-foreground">This course includes:</h4>
                  <ul className="space-y-2.5 text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-blue-500" />
                      <span>{totalLessons} on-demand interactive lessons</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckSquare className="h-4 w-4 text-indigo-500" />
                      <span>{course.quizzes?.length || 1} graded architecture quiz</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-purple-500" />
                      <span>{course.assignments?.length || 1} hands-on capstone project</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Award className="h-4 w-4 text-emerald-500" />
                      <span>Verifiable Certificate of Completion</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Details */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Left 2 Cols: Syllabus & Details */}
            <div className="lg:col-span-2 space-y-12">
              {/* Learning Outcomes */}
              {course.learningOutcomes && course.learningOutcomes.length > 0 && (
                <div className="rounded-2xl border border-border/80 bg-card p-6 sm:p-8 shadow-sm space-y-4">
                  <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    What you will learn
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {course.learningOutcomes.map((outcome, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{outcome}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Course Curriculum Modules Accordion */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-foreground">
                    Course Curriculum
                  </h3>
                  <span className="text-xs text-muted-foreground">
                    {course.modules?.length || 0} modules • {totalLessons} lessons • {formatDuration(course.duration)}
                  </span>
                </div>

                <div className="space-y-3">
                  {course.modules?.map((mod, modIdx) => {
                    const isExpanded = expandedModules[mod.id] ?? false;
                    return (
                      <div
                        key={mod.id}
                        className="rounded-2xl border border-border/80 bg-card overflow-hidden shadow-sm transition-all"
                      >
                        {/* Module Header */}
                        <button
                          onClick={() => toggleModule(mod.id)}
                          className="w-full flex items-center justify-between p-4 sm:p-5 text-left hover:bg-muted/30 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/10 text-primary text-xs font-bold">
                              {modIdx + 1}
                            </span>
                            <div>
                              <h4 className="font-semibold text-sm sm:text-base text-foreground">
                                {mod.title}
                              </h4>
                              {mod.description && (
                                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                                  {mod.description}
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground shrink-0">
                            <span>{mod.lessons.length} lessons</span>
                            {isExpanded ? (
                              <ChevronDown className="h-4 w-4" />
                            ) : (
                              <ChevronRight className="h-4 w-4" />
                            )}
                          </div>
                        </button>

                        {/* Module Lessons List */}
                        {isExpanded && (
                          <div className="divide-y divide-border/60 border-t border-border/60 bg-muted/10">
                            {mod.lessons.map((lesson) => (
                              <div
                                key={lesson.id}
                                className="flex items-center justify-between p-3.5 sm:px-6 text-xs sm:text-sm hover:bg-muted/30 transition-colors"
                              >
                                <div className="flex items-center gap-3">
                                  <PlayCircle className="h-4 w-4 text-muted-foreground" />
                                  <span className="font-medium text-foreground">{lesson.title}</span>
                                </div>
                                <div className="flex items-center gap-3 text-xs text-muted-foreground shrink-0">
                                  {lesson.isFree && (
                                    <Badge variant="success" className="text-[10px] px-2 py-0">
                                      Preview
                                    </Badge>
                                  )}
                                  <span>{lesson.duration || 15} min</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Requirements */}
              {course.requirements && course.requirements.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-foreground">Requirements</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {course.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Instructor Bio Card */}
              {course.instructor && (
                <div className="rounded-2xl border border-border/80 bg-card p-6 sm:p-8 shadow-sm space-y-4">
                  <h3 className="text-xl font-bold text-foreground">Your Instructor</h3>
                  <div className="flex items-start gap-4">
                    {course.instructor.image && (
                      <img
                        src={course.instructor.image}
                        alt={course.instructor.name}
                        className="h-16 w-16 rounded-2xl object-cover ring-2 ring-primary/20"
                      />
                    )}
                    <div className="space-y-1.5">
                      <h4 className="font-bold text-base text-foreground">{course.instructor.name}</h4>
                      <p className="text-xs font-medium text-primary">
                        {course.instructor.instructorProfile?.qualifications || "Principal Engineering Educator"}
                      </p>
                      <p className="text-xs text-muted-foreground leading-relaxed pt-1">
                        {course.instructor.instructorProfile?.bio ||
                          "Dedicated software architect and educator passionate about modern engineering practices."}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Empty right column for grid balancing */}
            <div className="hidden lg:block lg:col-span-1" />
          </div>
        </div>
      </section>
    </div>
  );
}
