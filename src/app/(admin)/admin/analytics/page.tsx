import type { Metadata } from "next";
import AdminAnalyticsPage from "@/components/dashboard/admin-analytics";

export const metadata: Metadata = {
  title: "Platform Analytics — Admin | LearnFlow",
  description: "Comprehensive platform growth and engagement metrics.",
};

export default function AnalyticsPage() {
  return <AdminAnalyticsPage />;
}
