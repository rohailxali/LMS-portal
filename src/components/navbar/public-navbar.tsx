"use client";

import Link from "next/link";
import { useState } from "react";
import { 
  GraduationCap, 
  Search, 
  Menu, 
  X, 
  Sparkles, 
  BookOpen, 
  Layers, 
  Compass, 
  User as UserIcon,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function PublicNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-brand transition-transform duration-200 group-hover:scale-105">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-tight tracking-tight text-foreground flex items-center gap-1">
                LearnFlow
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse" />
              </span>
              <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                Enterprise LMS
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link
              href="/courses"
              className="text-muted-foreground transition-colors hover:text-foreground flex items-center gap-1.5"
            >
              <Compass className="h-4 w-4 text-blue-500" />
              Explore Courses
            </Link>
            <Link
              href="/#categories"
              className="text-muted-foreground transition-colors hover:text-foreground flex items-center gap-1.5"
            >
              <Layers className="h-4 w-4 text-indigo-500" />
              Categories
            </Link>
            <Link
              href="/#how-it-works"
              className="text-muted-foreground transition-colors hover:text-foreground flex items-center gap-1.5"
            >
              <BookOpen className="h-4 w-4 text-purple-500" />
              How It Works
            </Link>
          </nav>
        </div>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost" size="sm" className="font-medium text-muted-foreground hover:text-foreground">
              Sign In
            </Button>
          </Link>
          <Link href="/register">
            <Button variant="default" size="sm" className="font-medium shadow-brand">
              Get Started
              <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-border bg-background p-4 space-y-3 animate-fade-in">
          <nav className="flex flex-col space-y-2 text-sm font-medium">
            <Link
              href="/courses"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted"
            >
              <Compass className="h-4 w-4 text-blue-500" />
              Explore Courses
            </Link>
            <Link
              href="/#categories"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted"
            >
              <Layers className="h-4 w-4 text-indigo-500" />
              Categories
            </Link>
            <Link
              href="/#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted"
            >
              <BookOpen className="h-4 w-4 text-purple-500" />
              How It Works
            </Link>
          </nav>
          <div className="pt-2 border-t border-border flex flex-col gap-2">
            <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="outline" className="w-full justify-center">
                Sign In
              </Button>
            </Link>
            <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="default" className="w-full justify-center">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
