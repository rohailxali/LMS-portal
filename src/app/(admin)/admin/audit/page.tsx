import type { Metadata } from "next";
import AdminAuditPage from "@/components/dashboard/admin-audit";

export const metadata: Metadata = {
  title: "Audit Log — Admin | LearnFlow",
  description: "Review all platform activity and security events.",
};

export default function AuditPage() {
  return <AdminAuditPage />;
}
