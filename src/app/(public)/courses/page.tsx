"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { 
  Search, 
  SlidersHorizontal, 
  X, 
  BookOpen, 
  Sparkles,
  Filter
} from "lucide-react";
import { CourseCard } from "@/components/course/course-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/empty-state";
import { mockDb } from "@/lib/mock-data-store";

function CourseCatalogContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const initialSearch = searchParams.get("search") || "";

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"popular" | "newest" | "duration">("popular");

  const categories = mockDb.getCategories();
  const allCourses = mockDb.getPublishedCourses();

  const filteredCourses = useMemo(() => {
    return allCourses
      .filter((course) => {
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchesTitle = course.title.toLowerCase().includes(q);
          const matchesDesc = course.shortDescription?.toLowerCase().includes(q) || false;
          const matchesTags = course.tags?.some(tag => tag.toLowerCase().includes(q)) || false;
          const matchesInstructor = course.instructor?.name.toLowerCase().includes(q) || false;
          if (!matchesTitle && !matchesDesc && !matchesTags && !matchesInstructor) return false;
        }
        if (selectedCategory !== "all") {
          if (course.category?.slug !== selectedCategory && course.categoryId !== selectedCategory) {
            return false;
          }
        }
        if (selectedDifficulty !== "all") {
          if (course.difficulty.toUpperCase() !== selectedDifficulty.toUpperCase()) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "popular") return (b.enrollmentsCount || 0) - (a.enrollmentsCount || 0);
        if (sortBy === "newest") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        if (sortBy === "duration") return (b.duration || 0) - (a.duration || 0);
        return 0;
      });
  }, [allCourses, searchQuery, selectedCategory, selectedDifficulty, sortBy]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedDifficulty("all");
    setSortBy("popular");
  };

  const hasActiveFilters = searchQuery !== "" || selectedCategory !== "all" || selectedDifficulty !== "all";

  return (
    <div className="min-h-screen bg-background py-10 sm:py-14">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 dark:border-blue-900/50 dark:bg-blue-950/40 px-3.5 py-1 text-xs font-semibold text-blue-700 dark:text-blue-300">
            <Sparkles className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
            <span>Discover Knowledge</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Explore All Courses
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Browse our comprehensive collection of industry-grade courses. Master web development, Figma design systems, AI engineering, and product leadership.
          </p>
        </div>

        <div className="rounded-2xl border border-border/80 bg-card p-4 sm:p-6 shadow-sm space-y-5">
          <div className="relative flex items-center">
            <Search className="absolute left-3.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by course title, instructor, keywords, or topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-11 text-sm bg-muted/40 rounded-xl"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 text-muted-foreground hover:text-foreground p-1"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-border/50">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-medium transition-all ${
                selectedCategory === "all"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-medium transition-all ${
                  selectedCategory === cat.slug
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-border/50 text-xs">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-muted-foreground">Difficulty:</span>
              {["all", "BEGINNER", "INTERMEDIATE", "ADVANCED"].map((diff) => (
                <button
                  key={diff}
                  onClick={() => setSelectedDifficulty(diff)}
                  className={`rounded-lg px-2.5 py-1 capitalize transition-colors ${
                    selectedDifficulty === diff
                      ? "bg-foreground text-background font-semibold"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {diff.toLowerCase()}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="font-semibold text-muted-foreground">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "popular" | "newest" | "duration")}
                className="h-8 rounded-lg border border-input bg-background px-2.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="popular">Most Popular</option>
                <option value="newest">Newest First</option>
                <option value="duration">Longest Duration</option>
              </select>
              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="text-xs text-muted-foreground hover:text-foreground h-8 px-2"
                >
                  Reset
                </Button>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground px-1">
          <span>
            Showing <strong className="text-foreground font-semibold">{filteredCourses.length}</strong> {filteredCourses.length === 1 ? "course" : "courses"}
          </span>
        </div>

        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={BookOpen}
            title="No matching courses found"
            description="We couldn't find any courses matching your search criteria. Try refining keywords or clearing category filters."
            actionLabel="Clear Filters"
            onAction={clearFilters}
          />
        )}
      </div>
    </div>
  );
}

// Skeleton for Suspense fallback
function CourseCatalogSkeleton() {
  return (
    <div className="min-h-screen bg-background py-10 sm:py-14">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-3 max-w-3xl">
          <div className="h-6 w-40 rounded-full bg-muted animate-pulse" />
          <div className="h-10 w-72 rounded bg-muted animate-pulse" />
          <div className="h-5 w-full rounded bg-muted animate-pulse" />
        </div>
        <div className="rounded-2xl border border-border/80 bg-card p-6 h-40 animate-pulse" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="rounded-xl border border-border bg-card h-72 animate-pulse" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function CourseCatalogPage() {
  return (
    <Suspense fallback={<CourseCatalogSkeleton />}>
      <CourseCatalogContent />
    </Suspense>
  );
}
