"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { 
  Plus, 
  Layers, 
  BookOpen, 
  PlayCircle, 
  FileText, 
  CheckSquare, 
  Trash2, 
  CheckCircle2, 
  Sparkles, 
  X,
  Eye,
  ArrowLeft
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { mockDb } from "@/lib/mock-data-store";

export default function CourseCurriculumBuilderPage() {
  const params = useParams();
  const courseId = params?.id as string;
  const course = mockDb.getCourseById(courseId);

  const [modules, setModules] = useState(course?.modules || []);
  const [courseStatus, setCourseStatus] = useState(course?.status || "DRAFT");

  // Modals
  const [addModuleOpen, setAddModuleOpen] = useState(false);
  const [moduleTitle, setModuleTitle] = useState("");
  const [moduleDesc, setModuleDesc] = useState("");

  const [addLessonOpen, setAddLessonOpen] = useState(false);
  const [targetModuleId, setTargetModuleId] = useState<string | null>(null);
  const [lessonTitle, setLessonTitle] = useState("");
  const [lessonDuration, setLessonDuration] = useState(20);
  const [lessonVideo, setLessonVideo] = useState("");
  const [lessonContent, setLessonContent] = useState("");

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

  const handleAddModule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!moduleTitle.trim()) return;

    const newMod = {
      id: `mod-${Date.now()}`,
      courseId: course.id,
      title: moduleTitle,
      description: moduleDesc,
      position: modules.length + 1,
      lessons: [],
    };

    const updated = [...modules, newMod];
    setModules(updated);
    mockDb.updateCourse(course.id, { modules: updated });
    setAddModuleOpen(false);
    setModuleTitle("");
    setModuleDesc("");
  };

  const handleAddLesson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetModuleId || !lessonTitle.trim()) return;

    const updated = modules.map((m) => {
      if (m.id === targetModuleId) {
        const newLesson = {
          id: `les-${Date.now()}`,
          moduleId: m.id,
          title: lessonTitle,
          description: "Hands-on lesson content.",
          content: lessonContent || "Follow along with the lesson instructions.",
          videoUrl: lessonVideo || null,
          duration: Number(lessonDuration),
          position: m.lessons.length + 1,
          isPublished: true,
        };
        return {
          ...m,
          lessons: [...m.lessons, newLesson],
        };
      }
      return m;
    });

    setModules(updated);
    mockDb.updateCourse(course.id, { modules: updated });
    setAddLessonOpen(false);
    setLessonTitle("");
    setLessonDuration(20);
    setLessonVideo("");
    setLessonContent("");
  };

  const toggleCourseStatus = () => {
    const nextStatus = courseStatus === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    setCourseStatus(nextStatus as any);
    mockDb.updateCourse(course.id, { status: nextStatus as any });
  };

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
            <span>Curriculum Builder</span>
          </div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              {course.title}
            </h1>
            <Badge variant={courseStatus === "PUBLISHED" ? "success" : "warning"}>
              {courseStatus}
            </Badge>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link href={`/courses/${course.slug}`} target="_blank">
            <Button variant="outline" size="sm" className="gap-1.5 text-xs">
              <Eye className="h-3.5 w-3.5" />
              Preview Public Page
            </Button>
          </Link>
          <Button
            size="sm"
            onClick={toggleCourseStatus}
            className={courseStatus === "PUBLISHED" ? "bg-amber-600 hover:bg-amber-700" : "shadow-brand font-semibold"}
          >
            {courseStatus === "PUBLISHED" ? "Unpublish to Draft" : "Publish Course Live"}
          </Button>
        </div>
      </div>

      {/* Curriculum Manager */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            <Layers className="h-5 w-5 text-primary" />
            Modules & Lessons ({modules.length} Modules)
          </h2>
          <Button
            size="sm"
            onClick={() => setAddModuleOpen(true)}
            className="shadow-brand gap-1.5 text-xs"
          >
            <Plus className="h-4 w-4" />
            Add Module
          </Button>
        </div>

        {/* Modules List */}
        <div className="space-y-6">
          {modules.map((mod, modIdx) => (
            <div
              key={mod.id}
              className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm space-y-4"
            >
              <div className="flex items-center justify-between border-b border-border/60 pb-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">
                    {modIdx + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-base text-foreground">{mod.title}</h3>
                    {mod.description && (
                      <p className="text-xs text-muted-foreground">{mod.description}</p>
                    )}
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setTargetModuleId(mod.id);
                    setAddLessonOpen(true);
                  }}
                  className="text-xs gap-1"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Lesson
                </Button>
              </div>

              {/* Lessons in Module */}
              <div className="space-y-2">
                {mod.lessons.map((lesson, lIdx) => (
                  <div
                    key={lesson.id}
                    className="flex items-center justify-between p-3 rounded-xl border border-border/60 bg-muted/20 text-xs sm:text-sm hover:bg-muted/40 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <PlayCircle className="h-4 w-4 text-primary shrink-0" />
                      <span className="font-medium text-foreground">{lesson.title}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span>{lesson.duration || 15} min</span>
                      {lesson.videoUrl && (
                        <Badge variant="info" className="text-[10px] py-0">
                          Video
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}

                {mod.lessons.length === 0 && (
                  <p className="text-xs text-muted-foreground italic p-2">
                    No lessons in this module yet. Click "+ Add Lesson" to create one.
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Module Modal */}
      {addModuleOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-border">
              <h3 className="font-bold text-base text-foreground">Add New Curriculum Module</h3>
              <button onClick={() => setAddModuleOpen(false)} className="p-1 text-muted-foreground">
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAddModule} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Module Title *</label>
                <Input
                  required
                  placeholder="e.g. Module 2: Authentication & RBAC"
                  value={moduleTitle}
                  onChange={(e) => setModuleTitle(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Module Objective / Summary</label>
                <Input
                  placeholder="e.g. Understand session guards, JWTs, and middleware."
                  value={moduleDesc}
                  onChange={(e) => setModuleDesc(e.target.value)}
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="ghost" size="sm" onClick={() => setAddModuleOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" size="sm" className="shadow-brand font-semibold">
                  Add Module
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Lesson Modal */}
      {addLessonOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-border">
              <h3 className="font-bold text-base text-foreground">Add Lesson</h3>
              <button onClick={() => setAddLessonOpen(false)} className="p-1 text-muted-foreground">
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAddLesson} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Lesson Title *</label>
                <Input
                  required
                  placeholder="e.g. 2.1 Implementing Route Guards"
                  value={lessonTitle}
                  onChange={(e) => setLessonTitle(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Duration (Minutes)</label>
                  <Input
                    type="number"
                    value={lessonDuration}
                    onChange={(e) => setLessonDuration(Number(e.target.value))}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Video URL (Optional)</label>
                  <Input
                    type="url"
                    placeholder="https://www.youtube.com/embed/..."
                    value={lessonVideo}
                    onChange={(e) => setLessonVideo(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Lesson Content / Notes (Markdown/Text)</label>
                <Textarea
                  rows={4}
                  placeholder="Detailed lesson explanation, code snippets, and instructions..."
                  value={lessonContent}
                  onChange={(e) => setLessonContent(e.target.value)}
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="ghost" size="sm" onClick={() => setAddLessonOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" size="sm" className="shadow-brand font-semibold">
                  Add Lesson to Module
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
