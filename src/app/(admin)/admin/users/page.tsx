import type { Metadata } from "next";
import AdminUsersPage from "@/components/dashboard/admin-users";

export const metadata: Metadata = {
  title: "User Management — Admin | LearnFlow",
  description: "Manage students, instructors, and platform users.",
};

export default function UsersPage() {
  return <AdminUsersPage />;
}
