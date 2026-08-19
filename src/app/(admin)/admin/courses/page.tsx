import type { Metadata } from "next";
import AdminCoursesPage from "@/components/dashboard/admin-courses";

export const metadata: Metadata = {
  title: "Course Moderation — Admin | LearnFlow",
  description: "Review, approve, or reject course submissions.",
};

export default function CoursesPage() {
  return <AdminCoursesPage />;
}
