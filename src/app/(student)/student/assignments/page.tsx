"use client";

import { useState } from "react";
import { 
  FileText, 
  Clock, 
  CheckCircle2, 
  UploadCloud, 
  FileCheck2, 
  MessageSquare, 
  AlertCircle,
  X,
  ExternalLink
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { mockDb } from "@/lib/mock-data-store";
import { formatDate } from "@/lib/utils";

export default function StudentAssignmentsPage() {
  const studentId = "user-student-1";
  const assignments = mockDb.getAssignments();
  const [submissions, setSubmissions] = useState(mockDb.getSubmissionsByStudent(studentId));

  // Modal State
  const [activeAssignment, setActiveAssignment] = useState<any | null>(null);
  const [submissionText, setSubmissionText] = useState("");
  const [fileUrl, setFileUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [viewFeedbackSub, setViewFeedbackSub] = useState<any | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeAssignment) return;
    setIsSubmitting(true);

    setTimeout(() => {
      mockDb.submitAssignment(
        activeAssignment.id,
        studentId,
        submissionText,
        fileUrl || "https://utfs.io/f/sample-capstone-code.zip",
        "capstone-submission.zip"
      );
      setSubmissions(mockDb.getSubmissionsByStudent(studentId));
      setIsSubmitting(false);
      setActiveAssignment(null);
      setSubmissionText("");
      setFileUrl("");
    }, 600);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-border pb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
          Assignments & Capstones
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">
          Complete project-based assignments, upload your deliverables, and receive instructor evaluations.
        </p>
      </div>

      {/* Assignment List */}
      <div className="space-y-4">
        {assignments.map((assignment) => {
          const submission = submissions.find((s) => s.assignmentId === assignment.id);
          const isGraded = submission?.status === "GRADED";
          const isSubmitted = submission?.status === "SUBMITTED" || isGraded;

          return (
            <div
              key={assignment.id}
              className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm hover:shadow-elevation-2 transition-all space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={isGraded ? "success" : isSubmitted ? "info" : "warning"}>
                      {isGraded ? "GRADED" : isSubmitted ? "SUBMITTED" : "PENDING SUBMISSION"}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      Max Score: <strong>{assignment.maxScore} pts</strong>
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-foreground">{assignment.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{assignment.description}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {isGraded ? (
                    <div className="text-right space-y-1">
                      <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
                        {submission.score} / {assignment.maxScore}
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setViewFeedbackSub(submission)}
                        className="text-xs gap-1.5"
                      >
                        <MessageSquare className="h-3.5 w-3.5" />
                        View Feedback
                      </Button>
                    </div>
                  ) : isSubmitted ? (
                    <div className="text-right space-y-1">
                      <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Awaiting Grading
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setActiveAssignment(assignment);
                          setSubmissionText(submission.submissionText || "");
                          setFileUrl(submission.fileUrl || "");
                        }}
                        className="text-xs"
                      >
                        Edit Submission
                      </Button>
                    </div>
                  ) : (
                    <Button
                      variant="default"
                      size="sm"
                      onClick={() => {
                        setActiveAssignment(assignment);
                        setSubmissionText("");
                        setFileUrl("");
                      }}
                      className="shadow-brand font-medium gap-1.5"
                    >
                      <UploadCloud className="h-4 w-4" />
                      Submit Assignment
                    </Button>
                  )}
                </div>
              </div>

              {/* Instructions Preview */}
              {assignment.instructions && (
                <div className="rounded-xl border border-border/60 bg-muted/20 p-4 text-xs space-y-1.5 text-muted-foreground">
                  <p className="font-semibold text-foreground">Instructions:</p>
                  <div className="whitespace-pre-line">{assignment.instructions}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Submit Assignment Modal */}
      {activeAssignment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="w-full max-w-xl rounded-2xl border border-border bg-card p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <div>
                <h3 className="font-bold text-lg text-foreground">Submit Deliverable</h3>
                <p className="text-xs text-muted-foreground">{activeAssignment.title}</p>
              </div>
              <button
                onClick={() => setActiveAssignment(null)}
                className="text-muted-foreground hover:text-foreground p-1"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Submission Notes / Summary</label>
                <Textarea
                  required
                  rows={4}
                  placeholder="Describe your implementation, architecture decisions, and testing notes..."
                  value={submissionText}
                  onChange={(e) => setSubmissionText(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Project Repository / Storage URL (or zip link)
                </label>
                <Input
                  type="text"
                  placeholder="https://github.com/username/project or https://utfs.io/..."
                  value={fileUrl}
                  onChange={(e) => setFileUrl(e.target.value)}
                />
              </div>

              <div className="rounded-xl border border-dashed border-border/80 bg-muted/20 p-4 text-center text-xs text-muted-foreground">
                <UploadCloud className="mx-auto h-6 w-6 text-primary mb-1" />
                <span>Upload attachment (Simulated storage with Vercel Uploadthing)</span>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveAssignment(null)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting} size="sm" className="shadow-brand font-semibold">
                  {isSubmitting ? "Submitting..." : "Confirm Submission"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Feedback Modal */}
      {viewFeedbackSub && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                <h3 className="font-bold text-lg text-foreground">Instructor Evaluation</h3>
              </div>
              <button
                onClick={() => setViewFeedbackSub(null)}
                className="text-muted-foreground hover:text-foreground p-1"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
                <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">Grade Awarded</span>
                <span className="text-2xl font-black text-emerald-700 dark:text-emerald-300">
                  {viewFeedbackSub.score} / 100
                </span>
              </div>

              <div className="space-y-1.5">
                <h4 className="text-xs font-semibold text-foreground">Instructor Feedback:</h4>
                <p className="text-xs sm:text-sm text-muted-foreground bg-muted/30 p-4 rounded-xl border border-border/60 leading-relaxed">
                  {viewFeedbackSub.feedback || "Good submission."}
                </p>
              </div>

              {viewFeedbackSub.submissionText && (
                <div className="space-y-1.5">
                  <h4 className="text-xs font-semibold text-muted-foreground">Your Submitted Notes:</h4>
                  <p className="text-xs text-muted-foreground bg-muted/10 p-3 rounded-lg border border-border/40">
                    {viewFeedbackSub.submissionText}
                  </p>
                </div>
              )}
            </div>

            <div className="flex justify-end pt-2">
              <Button size="sm" onClick={() => setViewFeedbackSub(null)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
