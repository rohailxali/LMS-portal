# LearnFlow — Next-Generation Learning Management System

LearnFlow is a premium, production-grade SaaS Learning Management System built with Next.js 14, Tailwind CSS, and Prisma. It provides dedicated experiences for Students, Instructors, and Administrators, designed with a focus on exceptional UX/UI, modern aesthetics, and scalable architecture.

## 🚀 Features

### For Students
- **Dynamic Dashboard**: Personalized overview of learning progress, active courses, and upcoming deadlines.
- **Rich Course Catalog**: Browse, filter, and enroll in high-quality courses.
- **Immersive Learning Player**: Distraction-free video player with integrated curriculum navigation, lesson resources, and progress tracking.
- **Assignments & Quizzes**: Submit assignments, take timed quizzes, and receive grades/feedback.

### For Instructors
- **Instructor Dashboard**: Track enrollments, revenue, and student engagement across your courses.
- **Curriculum Builder**: Drag-and-drop style course management, module creation, and lesson uploading.
- **Grading Hub**: Review student submissions, assign scores, and provide detailed feedback.
- **Analytics**: Deep dive into course performance and student completion rates.

### For Administrators
- **Admin Portal**: Platform-wide metrics, user management, and course moderation.
- **Role Management**: Invite users, suspend accounts, or elevate privileges.
- **Category Taxonomy**: Manage the global course categorizations.
- **Audit Logging**: Comprehensive chronological record of all system events for security and compliance.

## 🛠️ Technology Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + Custom CSS Variables for Theming
- **Components**: [shadcn/ui](https://ui.shadcn.com/) (Radix UI primitives)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Charts**: [Recharts](https://recharts.org/)
- **Database/ORM**: [Prisma](https://www.prisma.io/) (PostgreSQL ready)
- **Authentication**: [NextAuth.js v4](https://next-auth.js.org/)
- **Language**: TypeScript

## 🎨 Design System

LearnFlow implements a custom, highly polished design system:
- **Tokens**: Semantic CSS variables (`--background`, `--surface`, `--accent`, etc.) supporting instant Dark/Light mode scaling.
- **Micro-interactions**: Hover states, smooth transitions, and subtle pulse animations for premium feel.
- **Components**: Reusable, highly typed React components (Cards, Badges, Buttons, Progress Bars, Empty States).

## 📦 Getting Started

### Prerequisites
- Node.js 18.x or later
- npm or pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/learnflow.git
   cd learnflow
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Copy `.env.example` to `.env` and fill in the required values (Database URL, NextAuth secret, etc.).

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🗄️ Database & Mock Data

Currently, the application runs on a robust **In-Memory Data Store** (`src/lib/mock-data-store.ts`) allowing you to test the full E2E flow (Auth -> Browse -> Enroll -> Learn -> Grade) without needing a database connection. 

The `prisma/schema.prisma` file contains the exact normalized relational schema used to transition this mock data to a live PostgreSQL (Neon) database.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
