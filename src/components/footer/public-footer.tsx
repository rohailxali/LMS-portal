import Link from "next/link";
import { GraduationCap, Github, Twitter, Linkedin, Heart, Shield, Award, Sparkles } from "lucide-react";

export function PublicFooter() {
  return (
    <footer className="border-t border-border bg-card/60 backdrop-blur-sm">
      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-brand">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="font-bold text-lg text-foreground">LearnFlow</span>
            </Link>
            <p className="max-w-sm text-sm text-muted-foreground leading-relaxed">
              Empowering learners, instructors, and educational institutions worldwide with next-generation curriculum architecture, measurable progress analytics, and seamless assessment workflows.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-muted-foreground hover:text-foreground cursor-pointer transition-colors">
                <Twitter className="h-4 w-4" />
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-muted-foreground hover:text-foreground cursor-pointer transition-colors">
                <Linkedin className="h-4 w-4" />
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-muted-foreground hover:text-foreground cursor-pointer transition-colors">
                <Github className="h-4 w-4" />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground tracking-wider uppercase">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/courses" className="hover:text-foreground transition-colors">Course Catalog</Link></li>
              <li><Link href="/#categories" className="hover:text-foreground transition-colors">Categories</Link></li>
              <li><Link href="/student/dashboard" className="hover:text-foreground transition-colors">Student Portal</Link></li>
              <li><Link href="/instructor/dashboard" className="hover:text-foreground transition-colors">Instructor Hub</Link></li>
              <li><Link href="/admin" className="hover:text-foreground transition-colors">Admin Operations</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground tracking-wider uppercase">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/courses" className="hover:text-foreground transition-colors">Documentation</Link></li>
              <li><Link href="/login" className="hover:text-foreground transition-colors">Demo Credentials</Link></li>
              <li><span className="text-muted-foreground/60 cursor-not-allowed">API Reference</span></li>
              <li><span className="text-muted-foreground/60 cursor-not-allowed">Release Notes</span></li>
            </ul>
          </div>

          {/* Legal & Trust */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground tracking-wider uppercase">Trust & Security</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-1.5"><Shield className="h-3.5 w-3.5 text-blue-500" /> RBAC Server Guards</li>
              <li className="flex items-center gap-1.5"><Award className="h-3.5 w-3.5 text-indigo-500" /> Verified Assessment Engine</li>
              <li className="flex items-center gap-1.5"><Sparkles className="h-3.5 w-3.5 text-emerald-500" /> 100% Vercel Ready</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} LearnFlow LMS. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:underline cursor-pointer">Privacy Policy</span>
            <span className="hover:underline cursor-pointer">Terms of Service</span>
            <span className="hover:underline cursor-pointer">Accessibility Statement</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
