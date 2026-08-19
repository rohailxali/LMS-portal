"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  Search, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  GraduationCap, 
  Layers, 
  BookOpen, 
  TrendingUp, 
  Award, 
  ShieldCheck, 
  Users, 
  BarChart3, 
  Code2, 
  Palette, 
  BrainCircuit, 
  Briefcase,
  Star,
  PlayCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CourseCard } from "@/components/course/course-card";
import { mockDb } from "@/lib/mock-data-store";

export default function LandingPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const courses = mockDb.getPublishedCourses();
  const categories = mockDb.getCategories();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/courses?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push("/courses");
    }
  };

  const categoryIcons: Record<string, any> = {
    programming: Code2,
    design: Palette,
    "data-ai": BrainCircuit,
    business: Briefcase,
    marketing: TrendingUp,
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* ============================================================ */}
      {/* 1. HERO SECTION                                               */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28 border-b border-border/40 bg-gradient-to-b from-background via-blue-50/20 to-background dark:via-blue-950/10">
        {/* Subtle radial background decorative element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center space-y-6 max-w-4xl mx-auto">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/80 dark:border-blue-900/60 dark:bg-blue-950/40 px-4 py-1.5 text-xs font-semibold text-blue-700 dark:text-blue-300 shadow-sm animate-fade-in">
              <Sparkles className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              <span>Next-Generation Enterprise Learning Management</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]">
              Learn with purpose.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
                Track your progress.
              </span>{" "}
              Build your future.
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              A comprehensive educational platform designed for modern learners, instructors, and universities. Master industry-ready engineering, design, and business skills with structured assessments.
            </p>

            {/* Interactive Search Bar */}
            <form
              onSubmit={handleSearch}
              className="w-full max-w-2xl relative flex items-center shadow-elevation-3 rounded-2xl bg-card border border-border/80 p-1.5 focus-within:ring-2 focus-within:ring-primary focus-within:border-primary transition-all duration-200"
            >
              <div className="pl-4 pr-2 text-muted-foreground">
                <Search className="h-5 w-5" />
              </div>
              <input
                type="text"
                placeholder="Search courses, frameworks, design systems, data science..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent px-2 py-2.5 text-sm sm:text-base text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
              />
              <Button type="submit" size="default" className="shadow-brand shrink-0 font-medium px-5">
                Explore
              </Button>
            </form>

            {/* Popular Topics Quick Tags */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs text-muted-foreground">
              <span className="font-semibold text-foreground/80">Trending:</span>
              {["Next.js 14", "Figma Design Systems", "Python & AI", "Agile Leadership"].map((tag) => (
                <Link
                  key={tag}
                  href={`/courses?search=${encodeURIComponent(tag)}`}
                  className="rounded-full bg-muted/70 hover:bg-muted px-3 py-1 text-foreground/80 hover:text-foreground transition-colors border border-border/50"
                >
                  {tag}
                </Link>
              ))}
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3.5 pt-4">
              <Link href="/courses">
                <Button size="lg" className="shadow-brand font-semibold px-7 gap-2">
                  Browse All Courses
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" size="lg" className="font-semibold px-6">
                  Preview Demo Workspaces
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. STATS RIBBON                                               */}
      {/* ============================================================ */}
      <section className="border-b border-border bg-card/50 py-10">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4 text-center">
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">15,000+</div>
              <p className="text-xs sm:text-sm text-muted-foreground font-medium">Active Global Learners</p>
            </div>
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-blue-600 dark:text-blue-400 tracking-tight">98.4%</div>
              <p className="text-xs sm:text-sm text-muted-foreground font-medium">Assessment Pass Rate</p>
            </div>
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">120+</div>
              <p className="text-xs sm:text-sm text-muted-foreground font-medium">Hands-On Labs & Quizzes</p>
            </div>
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-indigo-600 dark:text-indigo-400 tracking-tight">4.9 / 5</div>
              <p className="text-xs sm:text-sm text-muted-foreground font-medium">Average Student Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. FEATURED COURSES                                           */}
      {/* ============================================================ */}
      <section className="py-16 md:py-24 border-b border-border">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="space-y-2 max-w-xl">
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400 tracking-wider uppercase">
                Curated Learning Paths
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Featured Industry Courses
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                Instructor-led courses designed with real-world projects, quizzes, and verifiable progress milestones.
              </p>
            </div>
            <Link href="/courses">
              <Button variant="outline" className="gap-2 font-medium">
                View Full Catalog
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.slice(0, 3).map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. BROWSE BY CATEGORY                                         */}
      {/* ============================================================ */}
      <section id="categories" className="py-16 md:py-24 border-b border-border bg-muted/20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 tracking-wider uppercase">
              Curriculum Diversity
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Explore by Discipline
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Choose from high-demand specializations mapped to contemporary industry standards.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {categories.map((category) => {
              const Icon = categoryIcons[category.slug] || Code2;
              return (
                <Link
                  key={category.id}
                  href={`/courses?category=${category.slug}`}
                  className="group relative flex flex-col rounded-2xl border border-border/80 bg-card p-6 shadow-sm transition-all duration-300 hover:shadow-elevation-3 hover:-translate-y-1 hover:border-primary/50"
                >
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl mb-4 transition-transform group-hover:scale-110"
                    style={{ backgroundColor: `${category.color || "#3b82f6"}15`, color: category.color || "#3b82f6" }}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-base text-foreground mb-1 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed flex-1">
                    {category.description}
                  </p>
                  <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-primary">
                    <span>{category.courseCount || 2} Courses</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. WHY LEARN WITH US                                          */}
      {/* ============================================================ */}
      <section className="py-16 md:py-24 border-b border-border">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 tracking-wider uppercase">
              The LearnFlow Advantage
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Engineered for Real Competence
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Unlike static video libraries, LearnFlow combines rigorous assessment integrity, atomic progress persistence, and instructor evaluation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-2xl border border-border/80 bg-card p-8 shadow-sm space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600">
                <BookOpen className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Structured Curriculum</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Step-by-step modular lessons with interactive code snippets, architectural diagrams, downloadable resources, and video lectures.
              </p>
            </div>

            <div className="rounded-2xl border border-border/80 bg-card p-8 shadow-sm space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600">
                <TrendingUp className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Measurable Progress</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Progress computed dynamically from completed lessons, passed quizzes, and graded assignments. Never arbitrary fake percentages.
              </p>
            </div>

            <div className="rounded-2xl border border-border/80 bg-card p-8 shadow-sm space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-600">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Server-Scored Assessments</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Strict server-side quiz grading protects answer keys and prevents manipulation. Assignment submissions support file uploads and instructor feedback.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 6. HOW IT WORKS                                               */}
      {/* ============================================================ */}
      <section id="how-it-works" className="py-16 md:py-24 border-b border-border bg-muted/20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-purple-600 dark:text-purple-400 tracking-wider uppercase">
              Learning Lifecycle
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              How LearnFlow Works
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              From discovery to certification in four continuous stages.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {[
              {
                step: "01",
                title: "Discover & Enroll",
                desc: "Search topics, inspect syllabus breakdowns, and enroll in top-tier courses with 1 click.",
              },
              {
                step: "02",
                title: "Engage with Content",
                desc: "Watch lessons, study code architectures, and download supplementary project resources.",
              },
              {
                step: "03",
                title: "Pass Assessments",
                desc: "Demonstrate mastery through timed quizzes and real assignment project uploads.",
              },
              {
                step: "04",
                title: "Track & Certify",
                desc: "Monitor your learning analytics and earn verifiable course completion credentials.",
              },
            ].map((item, idx) => (
              <div key={item.step} className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm space-y-3 relative">
                <span className="text-4xl font-extrabold text-primary/20">{item.step}</span>
                <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 7. INSTRUCTOR CTA                                             */}
      {/* ============================================================ */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-950 to-slate-900 p-8 sm:p-12 lg:p-16 text-white shadow-2xl">
            <div className="relative z-10 max-w-2xl space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                <GraduationCap className="h-4 w-4" />
                <span>Teach on LearnFlow</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Share your expertise. Empower thousands of students worldwide.
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Build modular courses, publish quizzes, grade student assignments with rich feedback, and monitor real-time cohort analytics in the Instructor Studio.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link href="/instructor/dashboard">
                  <Button size="lg" className="bg-white text-slate-950 hover:bg-slate-100 font-semibold shadow-lg">
                    Access Instructor Studio
                  </Button>
                </Link>
                <Link href="/login">
                  <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 font-semibold">
                    Explore Demo Credentials
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
