"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  BookOpen, 
  Image, 
  ListOrdered, 
  Layers
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { mockDb } from "@/lib/mock-data-store";
import { slugify } from "@/lib/utils";

export default function NewCourseWizardPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [title, setTitle] = useState("");
  const [categoryId, setCategoryId] = useState("cat-programming");
  const [difficulty, setDifficulty] = useState<"BEGINNER" | "INTERMEDIATE" | "ADVANCED">("BEGINNER");
  const [duration, setDuration] = useState(300);
  const [shortDescription, setShortDescription] = useState("");
  const [description, setDescription] = useState("");
  const [thumbnail, setThumbnail] = useState("https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80");
  const [outcomes, setOutcomes] = useState("Build production web apps, Master state management, Deploy securely");
  const [requirements, setRequirements] = useState("Basic JavaScript, Laptop with Node.js installed");

  const categories = mockDb.getCategories();

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const slug = slugify(title || "new-course-" + Date.now());
    const newCourse = mockDb.createCourse({
      id: `course-${Date.now()}`,
      instructorId: "user-instructor-1",
      categoryId,
      title,
      slug,
      shortDescription,
      description,
      thumbnail,
      difficulty,
      duration: Number(duration),
      language: "English",
      status: "DRAFT",
      isPublic: true,
      learningOutcomes: outcomes.split(",").map((s) => s.trim()),
      requirements: requirements.split(",").map((s) => s.trim()),
      tags: [title.split(" ")[0] || "Tech", "Course"],
      createdAt: new Date(),
      updatedAt: new Date(),
      modules: [
        {
          id: `mod-${Date.now()}`,
          courseId: `course-${Date.now()}`,
          title: "Module 1: Getting Started & Foundations",
          description: "Introduction and foundational principles.",
          position: 1,
          lessons: [
            {
              id: `les-${Date.now()}`,
              moduleId: `mod-${Date.now()}`,
              title: "1.1 Welcome to the Course",
              description: "Orientation and environment setup.",
              content: "Welcome to this new course! Follow along with the lessons to master this subject.",
              duration: 15,
              position: 1,
              isPublished: true,
              isFree: true,
            },
          ],
        },
      ],
    });

    setTimeout(() => {
      setIsSubmitting(false);
      router.push(`/instructor/courses/${newCourse.id}/builder`);
    }, 600);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 py-4">
      {/* Top Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Link href="/instructor/courses" className="hover:text-foreground">
          Courses
        </Link>
        <span>/</span>
        <span className="text-foreground font-medium">New Course Wizard</span>
      </div>

      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
          Create a New Course
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground">
          Follow our 3-step structured creation flow. You can save as draft anytime.
        </p>
      </div>

      {/* Stepper Progress Indicator */}
      <div className="grid grid-cols-3 gap-2 border-b border-border pb-4">
        {[
          { num: 1, label: "Course Information" },
          { num: 2, label: "Description & Media" },
          { num: 3, label: "Outcomes & Publish" },
        ].map((s) => (
          <div
            key={s.num}
            className={`flex items-center gap-2 p-2 rounded-xl text-xs font-semibold ${
              step === s.num
                ? "bg-primary/10 text-primary border border-primary/20"
                : step > s.num
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-muted-foreground"
            }`}
          >
            <span
              className={`flex h-6 w-6 rounded-full items-center justify-center text-xs font-bold ${
                step === s.num
                  ? "bg-primary text-white"
                  : step > s.num
                  ? "bg-emerald-600 text-white"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {step > s.num ? "✓" : s.num}
            </span>
            <span className="hidden sm:inline">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Wizard Form */}
      <div className="rounded-2xl border border-border/80 bg-card p-6 sm:p-8 shadow-sm space-y-6">
        {/* Step 1 */}
        {step === 1 && (
          <div className="space-y-5 animate-fade-in">
            <h3 className="font-bold text-lg text-foreground">1. Basic Information</h3>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Course Title *</label>
              <Input
                type="text"
                required
                placeholder="e.g. Enterprise Cloud Architecture with Kubernetes"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Category *</label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full h-10 rounded-lg border border-input bg-background px-3 text-sm"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Difficulty Level *</label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as any)}
                  className="w-full h-10 rounded-lg border border-input bg-background px-3 text-sm"
                >
                  <option value="BEGINNER">Beginner</option>
                  <option value="INTERMEDIATE">Intermediate</option>
                  <option value="ADVANCED">Advanced</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Estimated Total Duration (Minutes)</label>
              <Input
                type="number"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
              />
            </div>

            <div className="flex justify-end pt-4 border-t border-border">
              <Button
                disabled={!title.trim()}
                onClick={() => setStep(2)}
                className="gap-2 shadow-brand font-semibold"
              >
                Next Step: Media & Overview
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="space-y-5 animate-fade-in">
            <h3 className="font-bold text-lg text-foreground">2. Course Description & Media</h3>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Short Description (Catalog Preview)</label>
              <Input
                type="text"
                placeholder="1-2 sentences summarizing the core value proposition..."
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Full Syllabus Overview</label>
              <Textarea
                rows={4}
                placeholder="Comprehensive description of topics, frameworks, and architecture..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Course Cover Thumbnail URL</label>
              <Input
                type="url"
                value={thumbnail}
                onChange={(e) => setThumbnail(e.target.value)}
              />
              {thumbnail && (
                <div className="mt-2 aspect-video max-w-sm rounded-xl overflow-hidden border border-border">
                  <img src={thumbnail} alt="Preview" className="h-full w-full object-cover" />
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border">
              <Button variant="ghost" size="sm" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button onClick={() => setStep(3)} className="gap-2 shadow-brand font-semibold">
                Next Step: Outcomes
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className="space-y-5 animate-fade-in">
            <h3 className="font-bold text-lg text-foreground">3. Learning Outcomes & Requirements</h3>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">
                Learning Outcomes (Comma-separated)
              </label>
              <Textarea
                rows={3}
                value={outcomes}
                onChange={(e) => setOutcomes(e.target.value)}
                placeholder="e.g. Master App Router, Design Prisma schemas, Deploy to Vercel"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">
                Course Prerequisites / Requirements (Comma-separated)
              </label>
              <Input
                type="text"
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                placeholder="e.g. Basic JavaScript, Git, Laptop with Node.js"
              />
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 space-y-2 text-xs">
              <p className="font-bold text-foreground">What happens next?</p>
              <p className="text-muted-foreground leading-relaxed">
                Clicking <strong>Save & Open Curriculum Builder</strong> will create the course draft and allow you to add custom modules, lessons, quizzes, and project assignments.
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border">
              <Button variant="ghost" size="sm" onClick={() => setStep(2)}>
                Back
              </Button>
              <Button
                onClick={handleFinish}
                disabled={isSubmitting}
                className="shadow-brand font-semibold gap-2"
              >
                <Sparkles className="h-4 w-4" />
                {isSubmitting ? "Creating Course Draft..." : "Save & Open Curriculum Builder"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
