import type { Metadata } from "next";
import AdminSidebar from "@/components/admin/admin-sidebar";
import { DashboardNavbar } from "@/components/navbar/dashboard-navbar";

export const metadata: Metadata = {
  title: "Admin Portal — LearnFlow",
  description: "Platform administration, user management, and moderation.",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-[var(--background)] overflow-hidden">
      <AdminSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardNavbar currentRole="ADMIN" />
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
