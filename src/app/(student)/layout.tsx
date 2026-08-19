import { DashboardNavbar } from "@/components/navbar/dashboard-navbar";
import { StudentSidebar } from "@/components/sidebar/student-sidebar";

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <DashboardNavbar currentRole="STUDENT" />
      <div className="flex flex-1">
        <StudentSidebar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
