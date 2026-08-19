import type { Metadata } from "next";
import AdminDashboard from "@/components/dashboard/admin-dashboard";

export const metadata: Metadata = {
  title: "Admin Overview — LearnFlow",
  description: "Platform-wide metrics, health, and key performance indicators.",
};

export default function AdminPage() {
  return <AdminDashboard />;
}
