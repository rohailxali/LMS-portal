"use client";

import { useState } from "react";
import { 
  ClipboardCheck, 
  CheckCircle2, 
  MessageSquare, 
  Clock, 
  X, 
  FileText, 
  ExternalLink, 
  Award,
  AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { mockDb } from "@/lib/mock-data-store";
import { formatDate } from "@/lib/utils";

export default function InstructorSubmissionsPage() {
  const instructorId = "user-instructor-1";
  const [submissions, setSubmissions] = useState(mockDb.getSubmissions());
  const [filterTab, setFilterTab] = useState<"all" | "pending" | "graded">("all");

  // Grading Modal State
  const [gradingSub, setGradingSub] = useState<any | null>(null);
  const [score, setScore] = useState(90);
  const [feedback, setFeedback] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredSubmissions = submissions.filter((s) => {
    if (filterTab === "pending") return s.status === "SUBMITTED";
    if (filterTab === "graded") return s.status === "GRADED";
    return true;
  });

  const handleGradeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gradingSub) return;
    setIsSubmitting(true);

    setTimeout(() => {
      mockDb.gradeAssignment(gradingSub.id, instructorId, Number(score), feedback);
      setSubmissions(mockDb.getSubmissions());
      setIsSubmitting(false);
      setGradingSub(null);
    }, 500);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            Submissions & Grading Hub
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            Review student project deliverables, assign scores, and deliver structured feedback.
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-border/80 pb-3">
        <button
          onClick={() => setFilterTab("all")}
          className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
            filterTab === "all"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          All Submissions ({submissions.length})
        </button>
        <button
          onClick={() => setFilterTab("pending")}
          className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
            filterTab === "pending"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          Pending Review ({submissions.filter((s) => s.status === "SUBMITTED").length})
        </button>
        <button
          onClick={() => setFilterTab("graded")}
          className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
            filterTab === "graded"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          Graded ({submissions.filter((s) => s.status === "GRADED").length})
        </button>
      </div>

      {/* Submissions List */}
      <div className="space-y-4">
        {filteredSubmissions.map((sub) => {
          const isGraded = sub.status === "GRADED";

          return (
            <div
              key={sub.id}
              className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm hover:shadow-elevation-2 transition-all space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Badge variant={isGraded ? "success" : "warning"}>
                      {sub.status}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      Submitted {formatDate(sub.submittedAt)}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-foreground">
                    {sub.assignment?.title || "Course Assignment"}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Student: <strong className="text-foreground">{sub.student?.name || "Student"}</strong> ({sub.student?.email})
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  {isGraded ? (
                    <div className="text-right space-y-1">
                      <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                        {sub.score} / 100
                      </span>
                      <div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setGradingSub(sub);
                            setScore(sub.score || 90);
                            setFeedback(sub.feedback || "");
                          }}
                          className="text-xs"
                        >
                          Edit Grade & Feedback
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Button
                      size="sm"
                      onClick={() => {
                        setGradingSub(sub);
                        setScore(90);
                        setFeedback("");
                      }}
                      className="shadow-brand font-semibold text-xs gap-1.5"
                    >
                      <ClipboardCheck className="h-4 w-4" />
                      Grade Submission
                    </Button>
                  )}
                </div>
              </div>

              {/* Submission Notes */}
              {sub.submissionText && (
                <div className="rounded-xl border border-border/60 bg-muted/20 p-4 text-xs space-y-1">
                  <span className="font-semibold text-foreground">Student Submission Notes:</span>
                  <p className="text-muted-foreground">{sub.submissionText}</p>
                  {sub.fileUrl && (
                    <a
                      href={sub.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-primary font-medium hover:underline pt-1"
                    >
                      <ExternalLink className="h-3.5 w-3.5" /> View Deliverable Artifact
                    </a>
                  )}
                </div>
              )}

              {/* Existing Feedback */}
              {isGraded && sub.feedback && (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 text-xs space-y-1">
                  <span className="font-semibold text-emerald-800 dark:text-emerald-300">
                    Recorded Instructor Feedback:
                  </span>
                  <p className="text-muted-foreground">{sub.feedback}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Grading Evaluation Modal */}
      {gradingSub && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="w-full max-w-xl rounded-2xl border border-border bg-card p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <div>
                <h3 className="font-bold text-lg text-foreground">Grade Student Deliverable</h3>
                <p className="text-xs text-muted-foreground">
                  {gradingSub.student?.name} • {gradingSub.assignment?.title}
                </p>
              </div>
              <button
                onClick={() => setGradingSub(null)}
                className="text-muted-foreground hover:text-foreground p-1"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleGradeSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Awarded Score (0 to 100) *</label>
                <Input
                  type="number"
                  min={0}
                  max={100}
                  required
                  value={score}
                  onChange={(e) => setScore(Number(e.target.value))}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Instructor Written Feedback *</label>
                <Textarea
                  rows={4}
                  required
                  placeholder="Provide constructive feedback highlighting architectural strengths and areas for optimization..."
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setGradingSub(null)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting} size="sm" className="shadow-brand font-semibold">
                  {isSubmitting ? "Saving Grade..." : "Publish Grade & Notify Student"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
