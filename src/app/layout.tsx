import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "LearnFlow — Enterprise Learning Management System",
  description: "Modern, production-grade LMS platform for students, instructors, and educational institutions. Complete curriculum management, assessments, and progress tracking.",
  keywords: ["LMS", "Learning Management System", "Online Courses", "Next.js LMS", "Education Platform", "Assessments", "Certificates"],
  openGraph: {
    title: "LearnFlow LMS — Modern Education Platform",
    description: "Empowering learners, instructors, and institutions worldwide with structured curriculum and measurable progress tracking.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans bg-background text-foreground antialiased min-h-screen flex flex-col`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
