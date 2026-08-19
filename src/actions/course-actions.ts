"use server";

import { mockDb } from "@/lib/mock-data-store";
import { revalidatePath } from "next/cache";

export async function createCourse(data: { instructorId: string, categoryId: string, title: string, description?: string, difficulty: any, language: string }) {
  const course = mockDb.createCourse({
    instructorId: data.instructorId,
    categoryId: data.categoryId,
    title: data.title,
    description: data.description,
    difficulty: data.difficulty,
    language: data.language,
  });
  
  revalidatePath("/instructor/courses");
  return course;
}

export async function updateCourseStatus(courseId: string, status: "DRAFT" | "PUBLISHED" | "ARCHIVED") {
  const updated = mockDb.updateCourse(courseId, { status });
  revalidatePath(`/admin/courses`);
  revalidatePath(`/instructor/courses`);
  return updated;
}

export async function createModule(courseId: string, title: string, description?: string) {
  const course = mockDb.getCourseById(courseId);
  if (!course) throw new Error("Course not found");
  
  const position = (course.modules?.length || 0) + 1;
  const newModule = mockDb.createCourseModule(courseId, {
    title,
    description,
    position,
  });
  
  revalidatePath(`/instructor/courses/${courseId}/builder`);
  return newModule;
}

export async function createLesson(moduleId: string, title: string, content?: string, videoUrl?: string) {
  const lesson = mockDb.createLesson(moduleId, {
    title,
    content,
    videoUrl,
    position: 999, // In real app, calculate actual position
    isPublished: true,
  });
  
  revalidatePath(`/instructor/courses`); // Revalidate relevant paths
  return lesson;
}
