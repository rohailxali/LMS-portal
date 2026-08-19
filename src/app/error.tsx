"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCcw, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Global Error Boundary caught:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--background)] p-6">
      <div className="max-w-md w-full bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-8 text-center shadow-xl">
        <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-6">
          <AlertTriangle className="w-8 h-8 text-red-500" />
        </div>
        
        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-3">
          Something went wrong
        </h1>
        
        <p className="text-[var(--text-secondary)] mb-8 text-sm">
          We experienced an unexpected error while processing your request. Our engineering team has been notified.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button 
            onClick={() => reset()} 
            variant="default"
            className="w-full sm:w-auto flex items-center gap-2"
          >
            <RefreshCcw className="w-4 h-4" />
            Try again
          </Button>
          
          <Button 
            asChild
            variant="outline"
            className="w-full sm:w-auto flex items-center gap-2"
          >
            <Link href="/">
              <Home className="w-4 h-4" />
              Return home
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
