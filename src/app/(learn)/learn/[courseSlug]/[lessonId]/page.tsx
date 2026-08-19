"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  CheckCircle2, 
  Circle, 
  ChevronLeft, 
  ChevronRight, 
  BookOpen, 
  Download, 
  FileText, 
  PlayCircle, 
  Sparkles, 
  Menu, 
  X, 
  Award, 
  ArrowLeft,
  Share2,
  ThumbsUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { mockDb } from "@/lib/mock-data-store";
import { formatDuration } from "@/lib/utils";

export default function CourseLearningPlayerPage() {
  const params = useParams();
  const router = useRouter();
  const courseSlug = params?.courseSlug as string;
  const lessonId = params?.lessonId as string;
  const studentId = "user-student-1";

  const course = mockDb.getCourseBySlug(courseSlug, studentId);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"content" | "resources" | "notes">("content");
  const [isCompleted, setIsCompleted] = useState(false);

  if (!course || !course.modules) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-muted-foreground">Course content not found.</p>
          <Link href="/courses">
            <Button>Return to Courses</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Find all lessons flat
  const allLessons = course.modules.flatMap((m) => m.lessons);
  const currentLessonIdx = allLessons.findIndex((l) => l.id === lessonId);
  const currentLesson = allLessons[currentLessonIdx] || allLessons[0];
  const prevLesson = currentLessonIdx > 0 ? allLessons[currentLessonIdx - 1] : null;
  const nextLesson = currentLessonIdx < allLessons.length - 1 ? allLessons[currentLessonIdx + 1] : null;

  const handleMarkComplete = () => {
    mockDb.markLessonComplete(studentId, course.id, currentLesson.id);
    setIsCompleted(true);

    if (nextLesson) {
      setTimeout(() => {
        router.push(`/learn/${course.slug}/${nextLesson.id}`);
        setIsCompleted(false);
      }, 500);
    } else {
      alert("Congratulations! You have completed all lessons in this course!");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Top Learning Bar */}
      <header className="sticky top-0 z-40 flex h-14 w-full items-center justify-between border-b border-border bg-card/90 px-4 sm:px-6 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <Link
            href="/student/courses"
            className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Back to Dashboard</span>
          </Link>
          <span className="text-muted-foreground/40 hidden sm:inline">|</span>
          <span className="font-semibold text-xs sm:text-sm text-foreground line-clamp-1 max-w-xs sm:max-w-md">
            {course.title}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Mobile Sidebar Toggle */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden text-xs gap-1.5"
          >
            <Menu className="h-4 w-4" />
            Curriculum
          </Button>

          {/* Progress metric */}
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-xs font-bold text-primary">{course.userProgress || 65}% Complete</span>
            <div className="w-24">
              <Progress value={course.userProgress || 65} className="h-2" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Learning Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Curriculum Sidebar (Desktop & Mobile Drawer) */}
        <aside
          className={`fixed inset-y-14 left-0 z-30 w-80 bg-card border-r border-border p-4 overflow-y-auto transition-transform duration-200 lg:static lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-border">
              <h3 className="font-bold text-xs uppercase tracking-wider text-muted-foreground">
                Course Syllabus
              </h3>
              <span className="text-xs font-semibold text-primary">
                {allLessons.length} Lessons
              </span>
            </div>

            <div className="space-y-4">
              {course.modules.map((mod, modIdx) => (
                <div key={mod.id} className="space-y-1.5">
                  <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                    Module {modIdx + 1}: {mod.title}
                  </p>
                  <div className="space-y-1">
                    {mod.lessons.map((l) => {
                      const isActive = l.id === currentLesson.id;
                      const isDone = mockDb.getLessonProgress(studentId, l.id)?.completed;

                      return (
                        <Link
                          key={l.id}
                          href={`/learn/${course.slug}/${l.id}`}
                          onClick={() => setSidebarOpen(false)}
                          className={`flex items-center justify-between p-2.5 rounded-xl text-xs transition-all ${
                            isActive
                              ? "bg-primary text-primary-foreground font-semibold shadow-sm"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          }`}
                        >
                          <div className="flex items-center gap-2.5 line-clamp-1">
                            {isDone ? (
                              <CheckCircle2 className={`h-4 w-4 shrink-0 ${isActive ? "text-white" : "text-emerald-500"}`} />
                            ) : (
                              <Circle className={`h-4 w-4 shrink-0 opacity-40`} />
                            )}
                            <span className="truncate">{l.title}</span>
                          </div>
                          <span className="text-[10px] opacity-70 shrink-0 ml-2">
                            {l.duration || 20}m
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Center Lesson Player & Notes */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8 max-w-4xl mx-auto space-y-8">
          {/* Lesson Title & Module context */}
          <div className="space-y-2">
            <span className="text-xs font-semibold text-primary uppercase tracking-wider">
              Lesson {currentLessonIdx + 1} of {allLessons.length}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              {currentLesson.title}
            </h1>
          </div>

          {/* Video Player Frame (if videoUrl is present) */}
          {currentLesson.videoUrl && (
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-elevation-3">
              <iframe
                src={currentLesson.videoUrl}
                title={currentLesson.title}
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}

          {/* Content Tabs */}
          <div className="flex items-center gap-2 border-b border-border pb-2 text-xs font-semibold">
            <button
              onClick={() => setActiveTab("content")}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                activeTab === "content" ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Lesson Notes & Code
            </button>
            <button
              onClick={() => setActiveTab("resources")}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                activeTab === "resources" ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Resources ({currentLesson.resourceUrl ? 1 : 0})
            </button>
          </div>

          {/* Tab 1: Lesson Rich Article / Code Content */}
          {activeTab === "content" && (
            <div className="prose-lms rounded-2xl border border-border/80 bg-card p-6 sm:p-8 shadow-sm space-y-4">
              {currentLesson.content ? (
                <div
                  dangerouslySetInnerHTML={{
                    __html: currentLesson.content
                      .replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold text-foreground mt-6 mb-3">$1</h2>')
                      .replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold text-foreground mt-4 mb-2">$1</h3>')
                      .replace(/\`\`\`tsx([\s\S]*?)\`\`\`/g, '<pre class="p-4 rounded-xl bg-slate-950 text-slate-100 font-mono text-xs overflow-x-auto my-4 border border-border/40"><code>$1</code></pre>')
                      .replace(/\`\`\`typescript([\s\S]*?)\`\`\`/g, '<pre class="p-4 rounded-xl bg-slate-950 text-slate-100 font-mono text-xs overflow-x-auto my-4 border border-border/40"><code>$1</code></pre>')
                      .replace(/\`\`\`([\s\S]*?)\`\`\`/g, '<pre class="p-4 rounded-xl bg-slate-950 text-slate-100 font-mono text-xs overflow-x-auto my-4 border border-border/40"><code>$1</code></pre>')
                      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-foreground">$1</strong>')
                      .replace(/\n\n/g, '<p class="text-sm text-muted-foreground leading-relaxed mb-4"></p>'),
                  }}
                />
              ) : (
                <p className="text-sm text-muted-foreground">
                  In this lesson, follow along with the video lecture and build the architectural components in your local repository.
                </p>
              )}
            </div>
          )}

          {/* Tab 2: Downloadable Resources */}
          {activeTab === "resources" && (
            <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm space-y-4">
              <h3 className="font-bold text-base text-foreground">Downloadable Materials</h3>
              {currentLesson.resourceUrl ? (
                <div className="flex items-center justify-between p-4 rounded-xl border border-border/80 bg-muted/20">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-semibold text-xs text-foreground">
                        {currentLesson.resourceName || "Architecture Specs & Slide Deck.pdf"}
                      </p>
                      <p className="text-[10px] text-muted-foreground">PDF Document • 4.2 MB</p>
                    </div>
                  </div>
                  <a href={currentLesson.resourceUrl} target="_blank" rel="noreferrer">
                    <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                      <Download className="h-3.5 w-3.5" />
                      Download
                    </Button>
                  </a>
                </div>
              ) : (
                <p className="text-xs text-muted-foreground">No supplementary downloads for this lesson.</p>
              )}
            </div>
          )}

          {/* Bottom Actions Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-border">
            <div className="flex items-center gap-2">
              {prevLesson ? (
                <Link href={`/learn/${course.slug}/${prevLesson.id}`}>
                  <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                    <ChevronLeft className="h-4 w-4" />
                    Previous Lesson
                  </Button>
                </Link>
              ) : (
                <div />
              )}
            </div>

            <div className="flex items-center gap-3">
              <Button
                onClick={handleMarkComplete}
                className="shadow-brand font-semibold text-xs sm:text-sm gap-2"
              >
                <CheckCircle2 className="h-4 w-4" />
                Mark as Complete {nextLesson && "& Next"}
              </Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
