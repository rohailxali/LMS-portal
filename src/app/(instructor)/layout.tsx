import { DashboardNavbar } from "@/components/navbar/dashboard-navbar";
import { InstructorSidebar } from "@/components/sidebar/instructor-sidebar";

export default function InstructorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <DashboardNavbar currentRole="INSTRUCTOR" />
      <div className="flex flex-1">
        <InstructorSidebar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
