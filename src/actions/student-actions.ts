"use server";

import { mockDb } from "@/lib/mock-data-store";
import { revalidatePath } from "next/cache";

export async function enrollInCourse(studentId: string, courseId: string) {
  const enrollment = mockDb.enrollStudent(studentId, courseId);
  revalidatePath(`/courses/${courseId}`);
  revalidatePath(`/student/courses`);
  return enrollment;
}

export async function markLessonComplete(studentId: string, courseId: string, lessonId: string) {
  const progress = mockDb.markLessonComplete(studentId, courseId, lessonId);
  revalidatePath(`/learn`); // Or specific course path
  return progress;
}

export async function submitQuizAttempt(studentId: string, quizId: string, answers: any[]) {
  // Simple scoring logic for mock purposes
  const quiz = mockDb.getQuizById(quizId);
  if (!quiz) throw new Error("Quiz not found");
  
  // Create attempt
  const attempt = mockDb.submitQuizAttempt(quizId, studentId, answers);
  
  revalidatePath(`/student/quizzes`);
  return attempt;
}

export async function submitAssignment(studentId: string, assignmentId: string, text: string, fileUrl?: string) {
  const submission = mockDb.submitAssignment(assignmentId, studentId, text, fileUrl);
  
  revalidatePath(`/student/assignments`);
  return submission;
}
