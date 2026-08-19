"use server";

import { mockDb } from "@/lib/mock-data-store";
import { revalidatePath } from "next/cache";

export async function enrollInCourse(studentId: string, courseId: string) {
  const enrollment = mockDb.enrollUser(studentId, courseId);
  revalidatePath(`/courses/${courseId}`);
  revalidatePath(`/student/courses`);
  return enrollment;
}

export async function markLessonComplete(studentId: string, lessonId: string) {
  const progress = mockDb.updateLessonProgress(studentId, lessonId, 100);
  revalidatePath(`/learn`); // Or specific course path
  return progress;
}

export async function submitQuizAttempt(studentId: string, quizId: string, answers: any[]) {
  // Simple scoring logic for mock purposes
  const quiz = mockDb.getQuizById(quizId);
  if (!quiz) throw new Error("Quiz not found");
  
  // Create attempt
  const attempt = mockDb.submitQuizAttempt(quizId, studentId, {
    answers,
    attemptNumber: 1, // simplify for now
  });
  
  revalidatePath(`/student/quizzes`);
  return attempt;
}

export async function submitAssignment(studentId: string, assignmentId: string, text: string, fileUrl?: string) {
  const submission = mockDb.submitAssignment(assignmentId, studentId, {
    submissionText: text,
    fileUrl: fileUrl,
  });
  
  revalidatePath(`/student/assignments`);
  return submission;
}
