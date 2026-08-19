"use client";

import { useState } from "react";
import { 
  CheckSquare, 
  Clock, 
  Award, 
  AlertCircle, 
  CheckCircle2, 
  XCircle, 
  ArrowRight,
  RotateCcw,
  Sparkles,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockDb } from "@/lib/mock-data-store";
import { Quiz, QuizAttempt } from "@/types";

export default function StudentQuizzesPage() {
  const studentId = "user-student-1";
  const quizzes = mockDb.getQuizzes();
  const [attempts, setAttempts] = useState<QuizAttempt[]>(mockDb.getQuizAttemptsByStudent(studentId));

  // Active Quiz Modal state
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [quizResult, setQuizResult] = useState<QuizAttempt | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const startQuiz = (quiz: Quiz) => {
    setActiveQuiz(quiz);
    setCurrentQuestionIdx(0);
    setSelectedAnswers({});
    setQuizResult(null);
  };

  const handleSelectOption = (questionId: string, optionId: string) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }));
  };

  const handleSubmitQuiz = () => {
    if (!activeQuiz) return;
    setIsSubmitting(true);

    const answersArray = Object.entries(selectedAnswers).map(([questionId, selectedOptionId]) => ({
      questionId,
      selectedOptionId,
    }));

    setTimeout(() => {
      const attempt = mockDb.submitQuizAttempt(activeQuiz.id, studentId, answersArray);
      setQuizResult(attempt);
      setAttempts(mockDb.getQuizAttemptsByStudent(studentId));
      setIsSubmitting(false);
    }, 600);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-border pb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
          Course Quizzes & Assessments
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">
          Demonstrate conceptual mastery with timed, server-scored architecture quizzes.
        </p>
      </div>

      {/* Quizzes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {quizzes.map((quiz) => {
          const quizAttempts = attempts.filter((a) => a.quizId === quiz.id);
          const hasPassed = quizAttempts.some((a) => a.passed);
          const highestPercentage = quizAttempts.length > 0
            ? Math.max(...quizAttempts.map((a) => a.percentage || 0))
            : null;

          return (
            <div
              key={quiz.id}
              className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm hover:shadow-elevation-2 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant={hasPassed ? "success" : quizAttempts.length > 0 ? "warning" : "purple"}>
                    {hasPassed ? "PASSED" : quizAttempts.length > 0 ? "INCOMPLETE" : "NOT STARTED"}
                  </Badge>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {quiz.timeLimit || 15} mins
                  </span>
                </div>

                <h3 className="text-lg font-bold text-foreground leading-snug">{quiz.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                  {quiz.description}
                </p>

                <div className="pt-2 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
                  <span>Passing Score: <strong className="text-foreground">{quiz.passingScore}%</strong></span>
                  <span>{quiz.questions?.length || 4} Questions</span>
                  <span>Attempts: <strong className="text-foreground">{quizAttempts.length}</strong> / {quiz.attemptsAllowed}</span>
                </div>

                {highestPercentage !== null && (
                  <div className="rounded-xl bg-muted/40 p-2.5 flex items-center justify-between text-xs">
                    <span className="font-semibold text-muted-foreground">Your Highest Score:</span>
                    <span className={`font-extrabold ${highestPercentage >= quiz.passingScore ? "text-emerald-600" : "text-rose-600"}`}>
                      {highestPercentage}%
                    </span>
                  </div>
                )}
              </div>

              <div className="pt-2">
                <Button
                  onClick={() => startQuiz(quiz)}
                  className="w-full font-semibold shadow-brand gap-2"
                >
                  <CheckSquare className="h-4 w-4" />
                  {quizAttempts.length > 0 ? "Retake Quiz" : "Start Quiz Assessment"}
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Quiz Assessment Modal */}
      {activeQuiz && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="w-full max-w-2xl rounded-2xl border border-border bg-card p-6 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <div>
                <h3 className="font-bold text-lg text-foreground">{activeQuiz.title}</h3>
                <p className="text-xs text-muted-foreground">
                  Passing Score: {activeQuiz.passingScore}% • {activeQuiz.timeLimit || 15} minutes
                </p>
              </div>
              <button
                onClick={() => setActiveQuiz(null)}
                className="text-muted-foreground hover:text-foreground p-1"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Quiz Results Screen */}
            {quizResult ? (
              <div className="text-center py-6 space-y-5 animate-fade-in">
                <div
                  className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${
                    quizResult.passed
                      ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400"
                      : "bg-rose-100 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400"
                  }`}
                >
                  {quizResult.passed ? <CheckCircle2 className="h-8 w-8" /> : <XCircle className="h-8 w-8" />}
                </div>

                <div className="space-y-1">
                  <h4 className="text-2xl font-black text-foreground">
                    {quizResult.passed ? "Assessment Passed! 🎉" : "Assessment Not Passed"}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    You scored <strong className="text-foreground text-sm font-bold">{quizResult.percentage}%</strong> ({quizResult.score} points).
                  </p>
                </div>

                <div className="flex justify-center gap-3 pt-4">
                  <Button
                    variant="outline"
                    onClick={() => startQuiz(activeQuiz)}
                    className="gap-1.5"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Try Again
                  </Button>
                  <Button
                    onClick={() => setActiveQuiz(null)}
                    className="shadow-brand"
                  >
                    Return to Quizzes
                  </Button>
                </div>
              </div>
            ) : (
              /* Question Answering View */
              activeQuiz.questions && (
                <div className="space-y-6">
                  {/* Progress header */}
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>
                      Question <strong>{currentQuestionIdx + 1}</strong> of {activeQuiz.questions.length}
                    </span>
                    <span>{activeQuiz.questions[currentQuestionIdx].points} points</span>
                  </div>

                  {/* Question Title */}
                  <div className="p-4 rounded-xl bg-muted/30 border border-border/60">
                    <h4 className="font-semibold text-base text-foreground leading-relaxed">
                      {activeQuiz.questions[currentQuestionIdx].question}
                    </h4>
                  </div>

                  {/* Options List */}
                  <div className="space-y-2.5">
                    {activeQuiz.questions[currentQuestionIdx].options.map((option) => {
                      const qId = activeQuiz.questions![currentQuestionIdx].id;
                      const isSelected = selectedAnswers[qId] === option.id;

                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => handleSelectOption(qId, option.id)}
                          className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between ${
                            isSelected
                              ? "border-primary bg-primary/10 ring-1 ring-primary text-foreground font-semibold"
                              : "border-border/80 hover:bg-muted/40 text-muted-foreground"
                          }`}
                        >
                          <span className="text-sm">{option.text}</span>
                          <span
                            className={`flex h-5 w-5 rounded-full border items-center justify-center ${
                              isSelected ? "border-primary bg-primary text-white" : "border-border"
                            }`}
                          >
                            {isSelected && <span className="h-2 w-2 rounded-full bg-white" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Bottom Navigation */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={currentQuestionIdx === 0}
                      onClick={() => setCurrentQuestionIdx((p) => p - 1)}
                    >
                      Previous
                    </Button>

                    {currentQuestionIdx < activeQuiz.questions.length - 1 ? (
                      <Button
                        size="sm"
                        onClick={() => setCurrentQuestionIdx((p) => p + 1)}
                        className="gap-1.5"
                      >
                        Next Question
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        disabled={isSubmitting}
                        onClick={handleSubmitQuiz}
                        className="shadow-brand font-semibold"
                      >
                        {isSubmitting ? "Scoring Quiz..." : "Submit Quiz Assessment"}
                      </Button>
                    )}
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}
