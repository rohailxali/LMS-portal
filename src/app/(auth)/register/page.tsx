"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  GraduationCap, 
  Lock, 
  Mail, 
  User, 
  CheckCircle2, 
  Sparkles,
  BookOpen,
  School
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState<"STUDENT" | "INSTRUCTOR">("STUDENT");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (role === "INSTRUCTOR") {
        router.push("/instructor/dashboard");
      } else {
        router.push("/student/dashboard");
      }
    }, 600);
  };

  return (
    <div className="min-h-screen flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-blue-50/20 to-background dark:via-blue-950/10">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-3">
        <Link href="/" className="inline-flex items-center gap-2.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-brand">
            <GraduationCap className="h-6 w-6" />
          </div>
          <span className="font-bold text-2xl tracking-tight text-foreground">LearnFlow</span>
        </Link>
        <h2 className="text-2xl font-bold tracking-tight text-foreground">
          Create your LearnFlow Account
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground">
          Join thousands of students and instructors mastering cutting-edge skills.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-card py-8 px-4 shadow-elevation-3 sm:rounded-2xl sm:px-10 border border-border space-y-6">
          {/* Account Role Selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-foreground">Select Account Type</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole("STUDENT")}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all text-center ${
                  role === "STUDENT"
                    ? "border-primary bg-primary/5 ring-1 ring-primary text-foreground"
                    : "border-border hover:bg-muted/50 text-muted-foreground"
                }`}
              >
                <BookOpen className={`h-5 w-5 mb-1.5 ${role === "STUDENT" ? "text-primary" : "text-muted-foreground"}`} />
                <span className="text-xs font-bold">Student</span>
                <span className="text-[10px] text-muted-foreground">Learn & Complete Labs</span>
              </button>

              <button
                type="button"
                onClick={() => setRole("INSTRUCTOR")}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all text-center ${
                  role === "INSTRUCTOR"
                    ? "border-primary bg-primary/5 ring-1 ring-primary text-foreground"
                    : "border-border hover:bg-muted/50 text-muted-foreground"
                }`}
              >
                <School className={`h-5 w-5 mb-1.5 ${role === "INSTRUCTOR" ? "text-primary" : "text-muted-foreground"}`} />
                <span className="text-xs font-bold">Instructor</span>
                <span className="text-[10px] text-muted-foreground">Build & Teach Courses</span>
              </button>
            </div>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  required
                  placeholder="e.g. Alex Morgan"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pl-9 h-10"
                />
              </div>
            </div>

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
              <label className="text-xs font-semibold text-foreground">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  type="password"
                  required
                  placeholder="At least 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-9 h-10"
                />
              </div>
            </div>

            <div className="flex items-start gap-2 pt-1 text-xs text-muted-foreground">
              <input type="checkbox" required className="mt-0.5 rounded border-border" />
              <span>
                I agree to the LearnFlow Terms of Service and Privacy Policy.
              </span>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full font-semibold shadow-brand h-10 mt-2"
            >
              {isLoading ? "Creating Account..." : "Create Account & Get Started"}
            </Button>
          </form>

          <div className="pt-2 text-center text-xs text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-primary hover:underline">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
