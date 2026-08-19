import type { Metadata } from "next";
import AdminCategoriesPage from "@/components/dashboard/admin-categories";

export const metadata: Metadata = {
  title: "Category Management — Admin | LearnFlow",
  description: "Manage course categories and taxonomy.",
};

export default function CategoriesPage() {
  return <AdminCategoriesPage />;
}
