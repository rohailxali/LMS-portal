import Link from "next/link";
import { FileQuestion, Search, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--background)] p-6">
      <div className="max-w-md w-full text-center">
        <div className="relative w-24 h-24 mx-auto mb-8">
          <div className="absolute inset-0 bg-red-500/20 rounded-full animate-ping opacity-75" />
          <div className="relative w-full h-full bg-[var(--surface)] border-2 border-[var(--border)] rounded-full flex items-center justify-center shadow-lg">
            <FileQuestion className="w-10 h-10 text-[var(--text-muted)]" />
          </div>
        </div>
        
        <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-3">
          404
        </h1>
        
        <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-4">
          Page not found
        </h2>
        
        <p className="text-[var(--text-secondary)] mb-8 text-sm max-w-sm mx-auto">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button 
            asChild
            variant="default"
            className="w-full sm:w-auto flex items-center gap-2"
          >
            <Link href="/">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </Button>
          
          <Button 
            asChild
            variant="outline"
            className="w-full sm:w-auto flex items-center gap-2"
          >
            <Link href="/courses">
              <Search className="w-4 h-4" />
              Browse Courses
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
