"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  GraduationCap, 
  Sparkles, 
  ArrowRight, 
  Lock, 
  Mail, 
  UserCheck, 
  ShieldCheck, 
  CheckCircle2 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleCredentialsLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      // Route based on email domain or default to student
      if (email.includes("admin")) {
        router.push("/admin");
      } else if (email.includes("instructor")) {
        router.push("/instructor/dashboard");
      } else {
        router.push("/student/dashboard");
      }
    }, 600);
  };

  const handleQuickLogin = (role: "STUDENT" | "INSTRUCTOR" | "ADMIN") => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (role === "STUDENT") router.push("/student/dashboard");
      if (role === "INSTRUCTOR") router.push("/instructor/dashboard");
      if (role === "ADMIN") router.push("/admin");
    }, 400);
  };

  return (
    <div className="min-h-screen flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-blue-50/20 to-background dark:via-blue-950/10">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-3">
        {/* Brand Logo */}
        <Link href="/" className="inline-flex items-center gap-2.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-brand">
            <GraduationCap className="h-6 w-6" />
          </div>
          <span className="font-bold text-2xl tracking-tight text-foreground">LearnFlow</span>
        </Link>
        <h2 className="text-2xl font-bold tracking-tight text-foreground">
          Welcome back to LearnFlow
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground">
          Sign in to access your courses, progress analytics, and workspaces.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-card py-8 px-4 shadow-elevation-3 sm:rounded-2xl sm:px-10 border border-border space-y-6">
          {/* Quick Demo Logins Ribbon for Evaluators */}
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-primary flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" /> Instant Role Demo Login
              </span>
              <span className="text-[10px] text-muted-foreground">1-Click Access</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleQuickLogin("STUDENT")}
                className="rounded-lg bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:hover:bg-emerald-900/50 border border-emerald-200 dark:border-emerald-800 p-2 text-center transition-all group"
              >
                <span className="block text-xs font-bold text-emerald-700 dark:text-emerald-300">Student</span>
                <span className="block text-[10px] text-emerald-600/70 dark:text-emerald-400/70">Alex M.</span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin("INSTRUCTOR")}
                className="rounded-lg bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/50 dark:hover:bg-blue-900/50 border border-blue-200 dark:border-blue-800 p-2 text-center transition-all group"
              >
                <span className="block text-xs font-bold text-blue-700 dark:text-blue-300">Instructor</span>
                <span className="block text-[10px] text-blue-600/70 dark:text-blue-400/70">Dr. Sarah</span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin("ADMIN")}
                className="rounded-lg bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/50 dark:hover:bg-purple-900/50 border border-purple-200 dark:border-purple-800 p-2 text-center transition-all group"
              >
                <span className="block text-xs font-bold text-purple-700 dark:text-purple-300">Admin</span>
                <span className="block text-[10px] text-purple-600/70 dark:text-purple-400/70">Elena R.</span>
              </button>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="border-t border-border/80 w-full" />
            <span className="bg-card px-3 text-[11px] font-medium text-muted-foreground uppercase">
              Or sign in with email
            </span>
            <div className="border-t border-border/80 w-full" />
          </div>

          {/* Standard Form */}
          <form onSubmit={handleCredentialsLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-9 h-10"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Password</label>
                <span className="text-[11px] text-primary hover:underline cursor-pointer">
                  Forgot password?
                </span>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-9 h-10"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full font-semibold shadow-brand h-10 mt-2"
            >
              {isLoading ? "Signing in..." : "Sign In to Account"}
            </Button>
          </form>

          {/* Footer Note */}
          <div className="pt-2 text-center text-xs text-muted-foreground">
            Don't have an account?{" "}
            <Link href="/register" className="font-semibold text-primary hover:underline">
              Create an account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
