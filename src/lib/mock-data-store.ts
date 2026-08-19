import { 
  User, 
  CourseCategory, 
  Course, 
  Enrollment, 
  LessonProgress, 
  Quiz, 
  QuizAttempt, 
  Assignment, 
  AssignmentSubmission, 
  Notification,
  AuditLog
} from "@/types";

export const SEED_USERS: User[] = [
  {
    id: "user-student-1",
    name: "Alex Morgan",
    email: "student@learnflow.com",
    role: "STUDENT",
    status: "ACTIVE",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    createdAt: new Date("2024-01-15T09:00:00Z"),
    studentProfile: {
      id: "sp-1",
      userId: "user-student-1",
      bio: "Aspiring full-stack engineer passionate about modern React, Next.js, and cloud systems.",
      location: "San Francisco, CA",
      education: "B.S. in Computer Science (In Progress)",
      interests: ["Web Development", "AI/ML", "Cloud Architecture", "UI Design"],
      skills: ["JavaScript", "TypeScript", "React", "HTML/CSS", "Git"],
      website: "https://alexmorgan.dev",
      linkedin: "https://linkedin.com/in/alexmorgan",
    },
  },
  {
    id: "user-instructor-1",
    name: "Dr. Sarah Jenkins",
    email: "instructor@learnflow.com",
    role: "INSTRUCTOR",
    status: "ACTIVE",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    createdAt: new Date("2023-11-01T10:00:00Z"),
    instructorProfile: {
      id: "ip-1",
      userId: "user-instructor-1",
      bio: "Principal Engineer and Educator with 12+ years of experience leading engineering teams at tech unicorns.",
      expertise: ["Full-Stack Engineering", "Distributed Systems", "TypeScript", "Next.js"],
      qualifications: "Ph.D. in Software Systems, Stanford University",
      experience: 12,
      website: "https://sarahjenkins.io",
      linkedin: "https://linkedin.com/in/sarahjenkins-tech",
      twitter: "@sarah_dev",
    },
  },
  {
    id: "user-instructor-2",
    name: "Marcus Vance",
    email: "marcus@learnflow.com",
    role: "INSTRUCTOR",
    status: "ACTIVE",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    createdAt: new Date("2023-12-10T14:30:00Z"),
    instructorProfile: {
      id: "ip-2",
      userId: "user-instructor-2",
      bio: "Staff Product Designer & UX Researcher. Former design lead at Stripe and Figma community advocate.",
      expertise: ["Design Systems", "Figma", "Interaction Design", "User Research"],
      qualifications: "M.Des in Human-Computer Interaction",
      experience: 9,
      website: "https://marcusvance.design",
    },
  },
  {
    id: "user-admin-1",
    name: "Elena Rostova",
    email: "admin@learnflow.com",
    role: "ADMIN",
    status: "ACTIVE",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    createdAt: new Date("2023-01-01T08:00:00Z"),
  },
];

export const SEED_CATEGORIES: CourseCategory[] = [
  {
    id: "cat-programming",
    name: "Programming & Tech",
    slug: "programming",
    description: "Master modern software engineering, web frameworks, algorithms, and system design.",
    icon: "Code2",
    color: "#3b82f6",
    isActive: true,
    courseCount: 4,
  },
  {
    id: "cat-design",
    name: "UI/UX & Product Design",
    slug: "design",
    description: "Design intuitive, visually stunning interfaces and user experiences with industry tools.",
    icon: "Palette",
    color: "#8b5cf6",
    isActive: true,
    courseCount: 2,
  },
  {
    id: "cat-data-ai",
    name: "Data Science & AI",
    slug: "data-ai",
    description: "Learn Python, data pipelines, predictive modeling, machine learning, and LLM applications.",
    icon: "BrainCircuit",
    color: "#ec4899",
    isActive: true,
    courseCount: 2,
  },
  {
    id: "cat-business",
    name: "Business & Management",
    slug: "business",
    description: "Develop strategic thinking, project management leadership, and commercial acumen.",
    icon: "Briefcase",
    color: "#10b981",
    isActive: true,
    courseCount: 2,
  },
  {
    id: "cat-marketing",
    name: "Digital Marketing",
    slug: "marketing",
    description: "Drive growth with SEO, performance advertising, content strategy, and analytics.",
    icon: "TrendingUp",
    color: "#f59e0b",
    isActive: true,
    courseCount: 1,
  },
];

export const SEED_COURSES: Course[] = [
  {
    id: "course-1",
    instructorId: "user-instructor-1",
    categoryId: "cat-programming",
    title: "Full-Stack Web Engineering with Next.js 14 & TypeScript",
    slug: "full-stack-web-engineering-nextjs-typescript",
    shortDescription: "Build production-grade, scalable web applications with Server Actions, Prisma ORM, and modern Tailwind CSS architecture.",
    description: `### Course Overview
Welcome to the definitive guide on building high-performance, modern full-stack web applications. This course takes you from foundational Next.js concepts to enterprise-grade production architectures.

You will learn how to architect complex SaaS platforms, implement robust role-based authentication, integrate database persistence with Prisma, manage scalable state, and deploy securely to cloud infrastructure.

### What You Will Build
- Complete Production SaaS Application
- Real-time Analytics Dashboard
- Role-based Access Management System
- Fully automated CI/CD pipeline with automated testing`,
    thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80",
    difficulty: "INTERMEDIATE",
    duration: 540, // 9 hours
    language: "English",
    status: "PUBLISHED",
    publishedAt: new Date("2024-02-01T10:00:00Z"),
    isPublic: true,
    requirements: [
      "Basic understanding of JavaScript and HTML/CSS",
      "Familiarity with React components and props",
      "Node.js installed on your computer",
    ],
    learningOutcomes: [
      "Master Next.js 14 App Router, Server Components & Server Actions",
      "Implement secure authentication and fine-grained authorization",
      "Design normalized relational database schemas with Prisma",
      "Build ultra-fast, accessible UI components with Tailwind CSS",
      "Deploy and monitor production web apps on Vercel with zero downtime",
    ],
    tags: ["Next.js", "TypeScript", "React", "Prisma", "PostgreSQL", "Full-Stack"],
    createdAt: new Date("2024-01-20T12:00:00Z"),
    updatedAt: new Date("2024-02-15T15:00:00Z"),
    enrollmentsCount: 1420,
    lessonsCount: 12,
    modules: [
      {
        id: "mod-1",
        courseId: "course-1",
        title: "Module 1: Architecture & Next.js 14 App Router Fundamentals",
        description: "Understanding Server Components, Client Boundaries, and Layout Hierarchies.",
        position: 1,
        lessons: [
          {
            id: "les-1-1",
            moduleId: "mod-1",
            title: "1.1 Introduction to Next.js App Router & Server Components",
            description: "Learn why Server Components revolutionize web architecture and data fetching.",
            content: `## Next.js App Router Architecture

The Next.js App Router introduces a paradigm shift in full-stack React development. By running components on the server by default, we achieve:

1. **Zero Client-Side JavaScript for Static UI**: Server components do not send their bundle to the client, resulting in instant load times.
2. **Direct Backend Access**: You can query databases directly inside your async components without creating boilerplate API routes.
3. **Automatic Streaming & Suspense**: Critical UI is displayed instantly while slower data-driven sections stream in seamlessly.

\`\`\`tsx
// Example Server Component fetching data directly
export default async function CourseList() {
  const courses = await db.course.findMany({
    where: { status: 'PUBLISHED' }
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {courses.map(course => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}
\`\`\`

### Key Architectural Guidelines
- Keep data fetching on the server.
- Push client boundaries (\`'use client'\`) down to the smallest interactive leaves.
- Use Server Actions for mutations with automatic cache revalidation.`,
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
            resourceUrl: "https://nextjs.org/docs",
            resourceName: "Next.js App Router Architecture CheatSheet.pdf",
            duration: 25,
            position: 1,
            isPublished: true,
            isFree: true,
          },
          {
            id: "les-1-2",
            moduleId: "mod-1",
            title: "1.2 Routing Conventions, Parallel Routes & Intercepting Modals",
            description: "Deep dive into dynamic segment matching, catch-all routes, and route groups.",
            content: `## Advanced Routing & Layout Composition

Next.js provides a sophisticated file-system routing model:

### Route Groups
Using parenthesis such as \`(public)\`, \`(student)\`, and \`(instructor)\` allows you to organize route logic without impacting URL pathnames.

### Nested Layouts & Template Isolation
Layouts preserve component state across navigations, avoiding expensive unmount/remount cycles.

\`\`\`
src/app/
├── (public)/
│   ├── layout.tsx
│   ├── page.tsx
│   └── courses/
├── (student)/
│   ├── layout.tsx
│   └── student/
└── (instructor)/
    ├── layout.tsx
    └── instructor/
\`\`\`

### Best Practices
- Never duplicate global layout wrappers.
- Use \`loading.tsx\` and \`error.tsx\` alongside nested route segments for resilient UX.`,
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
            duration: 35,
            position: 2,
            isPublished: true,
            isFree: false,
          },
          {
            id: "les-1-3",
            moduleId: "mod-1",
            title: "1.3 Data Fetching, Caching Strategies & Revalidation",
            description: "How to configure fetch caching, tag revalidation, and on-demand cache purges.",
            content: `## Data Fetching & Cache Control

Next.js extends the native \`fetch\` API with sophisticated caching primitives.

### Cache Strategies:
- **Force Cache (SSG)**: \`fetch(url, { cache: 'force-cache' })\`
- **Revalidate Time-Based (ISR)**: \`fetch(url, { next: { revalidate: 3600 } })\`
- **On-Demand Tag Revalidation**: \`revalidateTag('course-details')\`

Always use structured cache tags to keep your data fresh without hammering the database.`,
            duration: 40,
            position: 3,
            isPublished: true,
            isFree: false,
          },
        ],
      },
      {
        id: "mod-2",
        courseId: "course-1",
        title: "Module 2: Database Modeling with PostgreSQL & Prisma",
        description: "Schema design, relational indexes, cascade behaviors, and safe migrations.",
        position: 2,
        lessons: [
          {
            id: "les-2-1",
            moduleId: "mod-2",
            title: "2.1 Relational Schema Design & Index Optimization",
            description: "Designing high-concurrency relational data models for SaaS platforms.",
            content: `## Database Schema Architecture

When designing an LMS database, strict data integrity is essential:

1. **Unique Multi-Column Constraints**: An enrollment record must enforce \`@@unique([studentId, courseId])\` to prevent duplicate registrations.
2. **Index Optimization**: Add indexes to frequently filtered columns such as \`status\`, \`categoryId\`, \`instructorId\`, and \`slug\`.
3. **Cascading Deletes vs Soft Deletes**: Use cascading deletes on child relations (such as lesson progress on enrollment delete) and audit logs for sensitive events.`,
            duration: 45,
            position: 1,
            isPublished: true,
          },
          {
            id: "les-2-2",
            moduleId: "mod-2",
            title: "2.2 Server Actions, Transactions & Mutation Security",
            description: "Executing atomic mutations safely using Prisma transactions and Server Actions.",
            content: `## Atomic Transactions with Server Actions

When a student submits an assessment or enrolls in a course, multiple tables must be updated simultaneously:

\`\`\`typescript
export async function enrollInCourse(courseId: string) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");

  return await db.$transaction(async (tx) => {
    // 1. Create Enrollment
    const enrollment = await tx.enrollment.create({
      data: {
        studentId: session.user.id,
        courseId,
      }
    });

    // 2. Initialize progress records
    // ...
    return enrollment;
  });
}
\`\`\``,
            duration: 50,
            position: 2,
            isPublished: true,
          },
        ],
      },
      {
        id: "mod-3",
        courseId: "course-1",
        title: "Module 3: Authentication, RBAC & Application Security",
        description: "Implementing role-based security, session guards, and CSRF protection.",
        position: 3,
        lessons: [
          {
            id: "les-3-1",
            moduleId: "mod-3",
            title: "3.1 Role-Based Access Control (RBAC) & Middleware Protection",
            description: "Securing student, instructor, and admin routes with high-speed Edge Middleware.",
            content: `## Implementing Role-Based Security

Security in modern web applications requires defense-in-depth:

1. **Edge Middleware Verification**: Quickly reject unauthenticated or under-privileged requests before page rendering begins.
2. **Server-Side Data Checks**: Never trust client claims. Always re-verify session permissions inside Server Actions and Route Handlers.
3. **Assessment Integrity**: Never send quiz answer keys or confidential grading data to student clients.`,
            duration: 45,
            position: 1,
            isPublished: true,
          },
        ],
      },
    ],
  },
  {
    id: "course-2",
    instructorId: "user-instructor-2",
    categoryId: "cat-design",
    title: "Design Systems & UI/UX Mastery with Figma",
    slug: "design-systems-ui-ux-mastery-figma",
    shortDescription: "Create scalable, token-driven design systems, accessible components, and high-fidelity prototypes in Figma.",
    description: `### Master Modern Product Design
Learn how senior product designers create cohesive, scalable design systems used by engineering teams worldwide. From foundational typography and color tokens to auto-layout, component variants, and interactive prototyping.

### Key Highlights
- Complete Design Token Architecture
- Advanced Auto-layout & Component Variants
- WCAG 2.1 AAA Accessibility Guidelines
- Seamless Developer Handoff Protocols`,
    thumbnail: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&auto=format&fit=crop&q=80",
    difficulty: "BEGINNER",
    duration: 360, // 6 hours
    language: "English",
    status: "PUBLISHED",
    publishedAt: new Date("2024-01-10T09:00:00Z"),
    isPublic: true,
    requirements: ["Free Figma account", "No prior design experience necessary"],
    learningOutcomes: [
      "Build modular design systems with variables and semantic tokens",
      "Master Figma Auto-layout and complex responsive components",
      "Apply accessibility principles to color contrast and typography",
      "Conduct actionable user testing and usability audits",
    ],
    tags: ["Figma", "UI/UX", "Design Systems", "Product Design"],
    createdAt: new Date("2024-01-05T08:00:00Z"),
    updatedAt: new Date("2024-01-28T10:00:00Z"),
    enrollmentsCount: 980,
    lessonsCount: 8,
    modules: [
      {
        id: "mod-2-1",
        courseId: "course-2",
        title: "Module 1: Foundations of Visual Design & Design Tokens",
        description: "Color theory, typographic hierarchy, and tokenization in modern design tools.",
        position: 1,
        lessons: [
          {
            id: "les-2-1-1",
            moduleId: "mod-2-1",
            title: "1.1 Design Tokens: Primitive vs Semantic Variables",
            description: "Structure design tokens for effortless dark mode and brand theming.",
            content: `## The Power of Semantic Design Tokens

Design tokens are the visual atoms of your product. By separating primitive values (e.g. \`blue-500: #3b82f6\`) from semantic intentions (e.g. \`color-primary-action: var(--blue-500)\`), you can swap themes and maintain consistency effortlessly.`,
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
            duration: 30,
            position: 1,
            isPublished: true,
            isFree: true,
          },
          {
            id: "les-2-1-2",
            moduleId: "mod-2-1",
            title: "1.2 Building Responsive Cards with Auto-Layout 5.0",
            description: "Learn auto-layout nesting, min/max constraints, and wrapping.",
            content: `## Figma Auto-Layout Mastery

Auto-layout allows your UI to adapt to content changes and responsive viewport sizes just like CSS Flexbox and Grid.`,
            duration: 40,
            position: 2,
            isPublished: true,
          },
        ],
      },
    ],
  },
  {
    id: "course-3",
    instructorId: "user-instructor-1",
    categoryId: "cat-data-ai",
    title: "Python for Data Science & Applied Machine Learning",
    slug: "python-data-science-applied-machine-learning",
    shortDescription: "Analyze real-world datasets with Pandas, NumPy, Scikit-Learn, and build predictive machine learning models from scratch.",
    description: `### Comprehensive Data Science Bootcamp
Step into the world of Data Science and Artificial Intelligence. Learn how to clean and analyze messy data, visualize trends with Seaborn/Plotly, and train classification, regression, and clustering algorithms.`,
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80",
    difficulty: "INTERMEDIATE",
    duration: 480, // 8 hours
    language: "English",
    status: "PUBLISHED",
    publishedAt: new Date("2024-02-10T11:00:00Z"),
    isPublic: true,
    requirements: ["Basic Python syntax knowledge", "Familiarity with high school mathematics"],
    learningOutcomes: [
      "Manipulate multi-gigabyte datasets with Pandas and NumPy",
      "Construct interactive data visualizations and exploratory dashboards",
      "Train, validate, and tune machine learning models with Scikit-Learn",
      "Deploy ML models as REST APIs using FastAPI and Docker",
    ],
    tags: ["Python", "Data Science", "Machine Learning", "Pandas", "Scikit-Learn"],
    createdAt: new Date("2024-01-15T10:00:00Z"),
    updatedAt: new Date("2024-02-12T14:00:00Z"),
    enrollmentsCount: 1150,
    lessonsCount: 10,
    modules: [
      {
        id: "mod-3-1",
        courseId: "course-3",
        title: "Module 1: Data Wrangling with Pandas & NumPy",
        description: "Data frames, indexing, missing data handling, and aggregation operations.",
        position: 1,
        lessons: [
          {
            id: "les-3-1-1",
            moduleId: "mod-3-1",
            title: "1.1 Vectorized Computation & Array Broadcasting",
            description: "High-speed numerical processing using NumPy arrays.",
            content: `## NumPy Vectorization vs Python Loops

Vectorized operations in NumPy execute in pre-compiled C code, executing up to 100x faster than traditional Python \`for\` loops.`,
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
            duration: 35,
            position: 1,
            isPublished: true,
            isFree: true,
          },
        ],
      },
    ],
  },
  {
    id: "course-4",
    instructorId: "user-instructor-2",
    categoryId: "cat-business",
    title: "Agile Product Management & Strategic Leadership",
    slug: "agile-product-management-strategic-leadership",
    shortDescription: "Lead cross-functional teams, define high-impact product roadmaps, and execute data-driven customer discovery sprints.",
    description: `### Become an Elite Product Leader
Learn the frameworks used by top Silicon Valley product managers to discover customer pain points, prioritize backlogs using RICE/Kano models, and align engineering and business stakeholders.`,
    thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&auto=format&fit=crop&q=80",
    difficulty: "BEGINNER",
    duration: 300, // 5 hours
    language: "English",
    status: "PUBLISHED",
    publishedAt: new Date("2024-01-25T14:00:00Z"),
    isPublic: true,
    requirements: ["No prerequisites required"],
    learningOutcomes: [
      "Craft winning product strategies and OKRs",
      "Run effective user interview sprints and synthesis sessions",
      "Prioritize features using quantitative scoring models",
      "Facilitate high-velocity agile scrum ceremonies",
    ],
    tags: ["Product Management", "Agile", "Scrum", "Strategy", "Leadership"],
    createdAt: new Date("2024-01-02T10:00:00Z"),
    updatedAt: new Date("2024-01-26T16:00:00Z"),
    enrollmentsCount: 820,
    lessonsCount: 6,
    modules: [
      {
        id: "mod-4-1",
        courseId: "course-4",
        title: "Module 1: Product Strategy & Opportunity Discovery",
        description: "Problem-space discovery, competitive landscapes, and value proposition design.",
        position: 1,
        lessons: [
          {
            id: "les-4-1-1",
            moduleId: "mod-4-1",
            title: "1.1 The Product Opportunity Solution Tree",
            description: "How to connect business outcomes to customer opportunities and experiments.",
            content: `## The Continuous Discovery Framework

Product success is not about shipping features; it is about driving measurable customer outcomes. Learn how to map customer opportunities to testable product bets.`,
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
            duration: 30,
            position: 1,
            isPublished: true,
            isFree: true,
          },
        ],
      },
    ],
  },
];

export const SEED_ENROLLMENTS: Enrollment[] = [
  {
    id: "enr-1",
    studentId: "user-student-1",
    courseId: "course-1",
    status: "ACTIVE",
    enrolledAt: new Date("2024-02-05T14:20:00Z"),
    progressPercentage: 65,
    completedLessonsCount: 4,
    totalLessonsCount: 6,
  },
  {
    id: "enr-2",
    studentId: "user-student-1",
    courseId: "course-2",
    status: "COMPLETED",
    enrolledAt: new Date("2024-01-12T10:00:00Z"),
    completedAt: new Date("2024-01-30T18:00:00Z"),
    progressPercentage: 100,
    completedLessonsCount: 2,
    totalLessonsCount: 2,
  },
  {
    id: "enr-3",
    studentId: "user-student-1",
    courseId: "course-3",
    status: "ACTIVE",
    enrolledAt: new Date("2024-02-14T09:15:00Z"),
    progressPercentage: 20,
    completedLessonsCount: 1,
    totalLessonsCount: 5,
  },
];

export const SEED_PROGRESS: LessonProgress[] = [
  {
    id: "prog-1",
    studentId: "user-student-1",
    lessonId: "les-1-1",
    completed: true,
    completedAt: new Date("2024-02-05T15:00:00Z"),
    lastViewedAt: new Date("2024-02-05T15:00:00Z"),
    watchedPercentage: 100,
  },
  {
    id: "prog-2",
    studentId: "user-student-1",
    lessonId: "les-1-2",
    completed: true,
    completedAt: new Date("2024-02-06T11:30:00Z"),
    lastViewedAt: new Date("2024-02-06T11:30:00Z"),
    watchedPercentage: 100,
  },
  {
    id: "prog-3",
    studentId: "user-student-1",
    lessonId: "les-2-1-1",
    completed: true,
    completedAt: new Date("2024-01-15T16:00:00Z"),
    lastViewedAt: new Date("2024-01-15T16:00:00Z"),
    watchedPercentage: 100,
  },
  {
    id: "prog-4",
    studentId: "user-student-1",
    lessonId: "les-2-1-2",
    completed: true,
    completedAt: new Date("2024-01-30T17:45:00Z"),
    lastViewedAt: new Date("2024-01-30T17:45:00Z"),
    watchedPercentage: 100,
  },
];

export const SEED_QUIZZES: Quiz[] = [
  {
    id: "quiz-1",
    courseId: "course-1",
    title: "Next.js 14 App Router & Architecture Assessment",
    description: "Test your understanding of Server Components, data fetching paradigms, and route composition.",
    instructions: "Answer all 5 questions. You have 15 minutes. A score of 70% or higher is required to pass.",
    timeLimit: 15,
    passingScore: 70,
    attemptsAllowed: 3,
    isPublished: true,
    questionsCount: 4,
    totalPoints: 40,
    questions: [
      {
        id: "q-1-1",
        quizId: "quiz-1",
        question: "By default in the Next.js 14 App Router, what type of component is a standard file inside the app directory?",
        type: "SINGLE_CHOICE",
        points: 10,
        position: 1,
        options: [
          { id: "opt-1-1", questionId: "q-1-1", text: "React Server Component (RSC)", isCorrect: true, position: 1 },
          { id: "opt-1-2", questionId: "q-1-1", text: "React Client Component", isCorrect: false, position: 2 },
          { id: "opt-1-3", questionId: "q-1-1", text: "Static HTML Template", isCorrect: false, position: 3 },
          { id: "opt-1-4", questionId: "q-1-1", text: "Edge API Worker", isCorrect: false, position: 4 },
        ],
      },
      {
        id: "q-1-2",
        quizId: "quiz-1",
        question: "Which directive must be added at the top of a file to declare a Client Component?",
        type: "SINGLE_CHOICE",
        points: 10,
        position: 2,
        options: [
          { id: "opt-2-1", questionId: "q-1-2", text: "'use client'", isCorrect: true, position: 1 },
          { id: "opt-2-2", questionId: "q-1-2", text: "'use browser'", isCorrect: false, position: 2 },
          { id: "opt-2-3", questionId: "q-1-2", text: "'client-side'", isCorrect: false, position: 3 },
          { id: "opt-2-4", questionId: "q-1-2", text: "'enable hooks'", isCorrect: false, position: 4 },
        ],
      },
      {
        id: "q-1-3",
        quizId: "quiz-1",
        question: "Can React Server Components directly access database connections via ORMs like Prisma?",
        type: "TRUE_FALSE",
        points: 10,
        position: 3,
        options: [
          { id: "opt-3-1", questionId: "q-1-3", text: "True - Server Components execute on the server and can directly query databases.", isCorrect: true, position: 1 },
          { id: "opt-3-2", questionId: "q-1-3", text: "False - You must always create an API route first.", isCorrect: false, position: 2 },
        ],
      },
      {
        id: "q-1-4",
        quizId: "quiz-1",
        question: "What is the primary benefit of Next.js Server Actions?",
        type: "SINGLE_CHOICE",
        points: 10,
        position: 4,
        options: [
          { id: "opt-4-1", questionId: "q-1-4", text: "Allows writing asynchronous server functions callable directly from UI forms with automatic cache revalidation", isCorrect: true, position: 1 },
          { id: "opt-4-2", questionId: "q-1-4", text: "Accelerates CSS compilation speed", isCorrect: false, position: 2 },
          { id: "opt-4-3", questionId: "q-1-4", text: "Replaces JavaScript with WebAssembly", isCorrect: false, position: 3 },
          { id: "opt-4-4", questionId: "q-1-4", text: "Encrypts HTML sent to the browser", isCorrect: false, position: 4 },
        ],
      },
    ],
  },
  {
    id: "quiz-2",
    courseId: "course-2",
    title: "Design Tokens & WCAG Accessibility Assessment",
    description: "Evaluate your knowledge on color contrast ratios, semantic design tokens, and modular auto-layout systems.",
    instructions: "Answer all questions. 70% passing score.",
    timeLimit: 10,
    passingScore: 70,
    attemptsAllowed: 3,
    isPublished: true,
    questionsCount: 2,
    totalPoints: 20,
    questions: [
      {
        id: "q-2-1",
        quizId: "quiz-2",
        question: "What is the minimum WCAG 2.1 AA contrast ratio required for normal body text against its background?",
        type: "SINGLE_CHOICE",
        points: 10,
        position: 1,
        options: [
          { id: "opt-21-1", questionId: "q-2-1", text: "4.5:1", isCorrect: true, position: 1 },
          { id: "opt-21-2", questionId: "q-2-1", text: "3.0:1", isCorrect: false, position: 2 },
          { id: "opt-21-3", questionId: "q-2-1", text: "7.0:1", isCorrect: false, position: 3 },
          { id: "opt-21-4", questionId: "q-2-1", text: "2.0:1", isCorrect: false, position: 4 },
        ],
      },
      {
        id: "q-2-2",
        quizId: "quiz-2",
        question: "Which token naming tier connects raw color primitives to their contextual UI usage?",
        type: "SINGLE_CHOICE",
        points: 10,
        position: 2,
        options: [
          { id: "opt-22-1", questionId: "q-2-2", text: "Semantic Tokens (e.g. text-brand-primary)", isCorrect: true, position: 1 },
          { id: "opt-22-2", questionId: "q-2-2", text: "Global Hardcoded Hex Codes", isCorrect: false, position: 2 },
          { id: "opt-22-3", questionId: "q-2-2", text: "Component Style Overrides", isCorrect: false, position: 3 },
        ],
      },
    ],
  },
];

export const SEED_ASSIGNMENTS: Assignment[] = [
  {
    id: "assign-1",
    courseId: "course-1",
    title: "Capstone Project: Production SaaS LMS Architecture",
    description: "Design and implement a complete full-stack web application with role-based auth, course discovery, and assessment scoring.",
    instructions: `### Submission Guidelines
1. Provide a public GitHub repository link or deploy URL.
2. Ensure you include a clean schema file, seed script, and README.
3. Write a brief 2-paragraph architectural summary explaining how you implemented role security and cache revalidation.`,
    dueDate: new Date("2025-12-31T23:59:59Z"),
    maxScore: 100,
    allowedFileTypes: ["pdf", "zip", "md", "txt"],
    maxFileSizeMb: 10,
    isPublished: true,
  },
  {
    id: "assign-2",
    courseId: "course-2",
    title: "Accessible Design System Component Library",
    description: "Construct a complete Figma design library featuring at least 8 fully responsive, token-driven components.",
    instructions: "Submit your Figma community file link or PDF design spec showing auto-layout hierarchy and color contrast verification tokens.",
    dueDate: new Date("2025-11-30T23:59:59Z"),
    maxScore: 100,
    allowedFileTypes: ["pdf", "fig", "png"],
    maxFileSizeMb: 20,
    isPublished: true,
  },
];

export const SEED_SUBMISSIONS: AssignmentSubmission[] = [
  {
    id: "sub-1",
    assignmentId: "assign-1",
    studentId: "user-student-1",
    submissionText: "Here is my full implementation with Next.js 14 App Router and Prisma. Live URL: https://learnflow-lms.vercel.app | GitHub: https://github.com/alexmorgan/learnflow-lms",
    fileUrl: "https://utfs.io/f/sample-architecture-spec.pdf",
    fileName: "architecture-spec-alex-morgan.pdf",
    submittedAt: new Date("2024-02-18T14:30:00Z"),
    updatedAt: new Date("2024-02-18T14:30:00Z"),
    score: 95,
    feedback: "Outstanding work Alex! Your role-based middleware architecture and database normalization are top-tier. Keep up the high standards.",
    status: "GRADED",
    gradedAt: new Date("2024-02-19T10:00:00Z"),
    gradedById: "user-instructor-1",
  },
];

export const SEED_NOTIFICATIONS: Notification[] = [
  {
    id: "notif-1",
    userId: "user-student-1",
    title: "Assignment Graded: Capstone Project",
    message: "Dr. Sarah Jenkins graded your submission for 'Capstone Project: Production SaaS LMS Architecture'. Score: 95/100.",
    type: "ASSIGNMENT_GRADED",
    read: false,
    link: "/student/assignments",
    createdAt: new Date("2024-02-19T10:00:00Z"),
  },
  {
    id: "notif-2",
    userId: "user-student-1",
    title: "New Course Available: Python for Data Science",
    message: "Explore our latest course on Data Science and Applied Machine Learning.",
    type: "COURSE_PUBLISHED",
    read: true,
    link: "/courses/python-data-science-applied-machine-learning",
    createdAt: new Date("2024-02-10T11:00:00Z"),
  },
];

export const SEED_AUDIT_LOGS: AuditLog[] = [
  {
    id: "audit-1",
    userId: "user-admin-1",
    action: "COURSE_PUBLISHED",
    entity: "Course",
    entityId: "course-1",
    metadata: { title: "Full-Stack Web Engineering with Next.js 14 & TypeScript" },
    ipAddress: "192.168.1.1",
    createdAt: new Date("2024-02-01T10:00:00Z"),
  },
  {
    id: "audit-2",
    userId: "user-instructor-1",
    action: "ASSIGNMENT_GRADED",
    entity: "AssignmentSubmission",
    entityId: "sub-1",
    metadata: { student: "Alex Morgan", score: 95 },
    ipAddress: "192.168.1.45",
    createdAt: new Date("2024-02-19T10:00:00Z"),
  },
];

// In-Memory dynamic store with helper functions for live mutations
class LMSDataStore {
  private users: User[] = [...SEED_USERS];
  private categories: CourseCategory[] = [...SEED_CATEGORIES];
  private courses: Course[] = [...SEED_COURSES];
  private enrollments: Enrollment[] = [...SEED_ENROLLMENTS];
  private progress: LessonProgress[] = [...SEED_PROGRESS];
  private quizzes: Quiz[] = [...SEED_QUIZZES];
  private quizAttempts: QuizAttempt[] = [];
  private assignments: Assignment[] = [...SEED_ASSIGNMENTS];
  private submissions: AssignmentSubmission[] = [...SEED_SUBMISSIONS];
  private notifications: Notification[] = [...SEED_NOTIFICATIONS];
  private auditLogs: AuditLog[] = [...SEED_AUDIT_LOGS];

  getAuditLogs() { return this.auditLogs; }

  // Users
  getUsers() { return this.users; }
  getUserById(id: string) { return this.users.find(u => u.id === id); }
  getUserByEmail(email: string) { return this.users.find(u => u.email.toLowerCase() === email.toLowerCase()); }
  createUser(user: User) { this.users.push(user); return user; }
  updateUserStatus(id: string, status: User["status"]) {
    const user = this.getUserById(id);
    if (user) user.status = status;
    return user;
  }
  updateUserRole(id: string, role: User["role"]) {
    const user = this.getUserById(id);
    if (user) user.role = role;
    return user;
  }

  // Categories
  getCategories() { return this.categories; }
  getCategoryBySlug(slug: string) { return this.categories.find(c => c.slug === slug); }
  createCategory(category: CourseCategory) { this.categories.push(category); return category; }
  deleteCategory(id: string) { this.categories = this.categories.filter(c => c.id !== id); }

  // Courses
  getCourses() {
    return this.courses.map(course => {
      const instructor = this.getUserById(course.instructorId);
      const category = this.categories.find(c => c.id === course.categoryId);
      const enrollmentsCount = this.enrollments.filter(e => e.courseId === course.id).length + (course.enrollmentsCount || 0);
      return {
        ...course,
        instructor,
        category,
        enrollmentsCount,
      };
    });
  }

  getPublishedCourses() {
    return this.getCourses().filter(c => c.status === "PUBLISHED");
  }

  getCourseBySlug(slug: string, currentUserId?: string) {
    const course = this.courses.find(c => c.slug === slug);
    if (!course) return null;
    const instructor = this.getUserById(course.instructorId);
    const category = this.categories.find(c => c.id === course.categoryId);
    const quizzes = this.quizzes.filter(q => q.courseId === course.id);
    const assignments = this.assignments.filter(a => a.courseId === course.id);
    
    let isEnrolled = false;
    let userProgress = 0;

    if (currentUserId) {
      const enrollment = this.enrollments.find(e => e.studentId === currentUserId && e.courseId === course.id);
      if (enrollment) {
        isEnrolled = true;
        userProgress = enrollment.progressPercentage || 0;
      }
    }

    return {
      ...course,
      instructor,
      category,
      quizzes,
      assignments,
      isEnrolled,
      userProgress,
    };
  }

  getCourseById(id: string) {
    const course = this.courses.find(c => c.id === id);
    if (!course) return null;
    const instructor = this.getUserById(course.instructorId);
    const category = this.categories.find(c => c.id === course.categoryId);
    const quizzes = this.quizzes.filter(q => q.courseId === course.id);
    const assignments = this.assignments.filter(a => a.courseId === course.id);
    return {
      ...course,
      instructor,
      category,
      quizzes,
      assignments,
    };
  }

  createCourse(course: Course) {
    this.courses.push(course);
    return course;
  }

  updateCourse(id: string, updates: Partial<Course>) {
    const idx = this.courses.findIndex(c => c.id === id);
    if (idx !== -1) {
      this.courses[idx] = { ...this.courses[idx], ...updates, updatedAt: new Date() };
      return this.courses[idx];
    }
    return null;
  }

  deleteCourse(id: string) {
    this.courses = this.courses.filter(c => c.id !== id);
  }

  createCourseModule(courseId: string, data: any) {
    return { id: `mod-${Date.now()}`, courseId, ...data, lessons: [] };
  }

  createLesson(moduleId: string, data: any) {
    return { id: `les-${Date.now()}`, moduleId, ...data };
  }

  // Enrollments
  getEnrollments() { return this.enrollments; }
  getEnrollmentsByStudent(studentId: string) {
    return this.enrollments
      .filter(e => e.studentId === studentId)
      .map(enrollment => {
        const course = this.getCourseById(enrollment.courseId);
        return {
          ...enrollment,
          course,
        };
      });
  }

  enrollStudent(studentId: string, courseId: string) {
    const existing = this.enrollments.find(e => e.studentId === studentId && e.courseId === courseId);
    if (existing) return existing;

    const newEnrollment: Enrollment = {
      id: `enr-${Date.now()}`,
      studentId,
      courseId,
      status: "ACTIVE",
      enrolledAt: new Date(),
      progressPercentage: 0,
      completedLessonsCount: 0,
      totalLessonsCount: 6,
    };
    this.enrollments.push(newEnrollment);

    this.createNotification({
      id: `notif-${Date.now()}`,
      userId: studentId,
      title: "Enrollment Confirmed",
      message: "You have successfully enrolled in the course. Start learning today!",
      type: "ENROLLMENT_CONFIRMED",
      read: false,
      link: `/student/courses`,
      createdAt: new Date(),
    });

    return newEnrollment;
  }

  // Progress
  getLessonProgress(studentId: string, lessonId: string) {
    return this.progress.find(p => p.studentId === studentId && p.lessonId === lessonId);
  }

  markLessonComplete(studentId: string, courseId: string, lessonId: string) {
    let prog = this.progress.find(p => p.studentId === studentId && p.lessonId === lessonId);
    if (prog) {
      prog.completed = true;
      prog.completedAt = new Date();
    } else {
      prog = {
        id: `prog-${Date.now()}`,
        studentId,
        lessonId,
        completed: true,
        completedAt: new Date(),
        lastViewedAt: new Date(),
        watchedPercentage: 100,
      };
      this.progress.push(prog);
    }

    // Update enrollment progress
    const enrollment = this.enrollments.find(e => e.studentId === studentId && e.courseId === courseId);
    const course = this.getCourseById(courseId);
    if (enrollment && course?.modules) {
      const allLessons = course.modules.flatMap(m => m.lessons);
      const totalLessons = allLessons.length;
      const completedCount = allLessons.filter(l => 
        this.progress.some(p => p.studentId === studentId && p.lessonId === l.id && p.completed)
      ).length;
      
      enrollment.completedLessonsCount = completedCount;
      enrollment.totalLessonsCount = totalLessons;
      enrollment.progressPercentage = Math.round((completedCount / totalLessons) * 100);

      if (enrollment.progressPercentage === 100) {
        enrollment.status = "COMPLETED";
        enrollment.completedAt = new Date();
      }
    }

    return prog;
  }

  // Quizzes
  getQuizzes() { return this.quizzes; }
  getQuizById(id: string) { return this.quizzes.find(q => q.id === id); }
  
  createQuiz(quiz: Quiz) {
    this.quizzes.push(quiz);
    return quiz;
  }

  submitQuizAttempt(quizId: string, studentId: string, answers: { questionId: string; selectedOptionId: string }[]) {
    const quiz = this.getQuizById(quizId);
    if (!quiz || !quiz.questions) throw new Error("Quiz not found");

    let totalPoints = 0;
    let earnedPoints = 0;

    const evaluatedAnswers = quiz.questions.map(q => {
      totalPoints += q.points;
      const studentAnswer = answers.find(a => a.questionId === q.id);
      const correctOption = q.options.find(opt => opt.isCorrect);
      const isCorrect = studentAnswer && correctOption && studentAnswer.selectedOptionId === correctOption.id;
      const awardedPoints = isCorrect ? q.points : 0;
      earnedPoints += awardedPoints;

      return {
        questionId: q.id,
        selectedOptionId: studentAnswer?.selectedOptionId || null,
        awardedPoints,
      };
    });

    const percentage = Math.round((earnedPoints / (totalPoints || 1)) * 100);
    const passed = percentage >= quiz.passingScore;

    const attempt: QuizAttempt = {
      id: `attempt-${Date.now()}`,
      quizId,
      studentId,
      score: earnedPoints,
      percentage,
      passed,
      startedAt: new Date(Date.now() - 1000 * 60 * 5),
      submittedAt: new Date(),
      attemptNumber: this.quizAttempts.filter(a => a.quizId === quizId && a.studentId === studentId).length + 1,
      answers: evaluatedAnswers,
    };

    this.quizAttempts.push(attempt);

    this.createNotification({
      id: `notif-${Date.now()}`,
      userId: studentId,
      title: `Quiz Result: ${quiz.title}`,
      message: `You scored ${percentage}% on ${quiz.title}. Status: ${passed ? "PASSED" : "FAILED"}.`,
      type: "QUIZ_RESULT",
      read: false,
      link: "/student/quizzes",
      createdAt: new Date(),
    });

    return attempt;
  }

  getQuizAttemptsByStudent(studentId: string) {
    return this.quizAttempts
      .filter(a => a.studentId === studentId)
      .map(attempt => ({
        ...attempt,
        quiz: this.getQuizById(attempt.quizId),
      }));
  }

  // Assignments
  getAssignments() { return this.assignments; }
  getAssignmentById(id: string) { return this.assignments.find(a => a.id === id); }
  
  createAssignment(assignment: Assignment) {
    this.assignments.push(assignment);
    return assignment;
  }

  submitAssignment(assignmentId: string, studentId: string, text: string, fileUrl?: string, fileName?: string) {
    const existing = this.submissions.find(s => s.assignmentId === assignmentId && s.studentId === studentId);
    if (existing) {
      existing.submissionText = text;
      if (fileUrl) existing.fileUrl = fileUrl;
      if (fileName) existing.fileName = fileName;
      existing.updatedAt = new Date();
      existing.status = "SUBMITTED";
      return existing;
    }

    const submission: AssignmentSubmission = {
      id: `sub-${Date.now()}`,
      assignmentId,
      studentId,
      submissionText: text,
      fileUrl,
      fileName,
      submittedAt: new Date(),
      updatedAt: new Date(),
      status: "SUBMITTED",
    };
    this.submissions.push(submission);
    return submission;
  }

  gradeAssignment(submissionId: string, instructorId: string, score: number, feedback: string) {
    const submission = this.submissions.find(s => s.id === submissionId);
    if (!submission) throw new Error("Submission not found");

    submission.score = score;
    submission.feedback = feedback;
    submission.status = "GRADED";
    submission.gradedAt = new Date();
    submission.gradedById = instructorId;

    const assignment = this.getAssignmentById(submission.assignmentId);

    this.createNotification({
      id: `notif-${Date.now()}`,
      userId: submission.studentId,
      title: `Assignment Graded: ${assignment?.title || "Assignment"}`,
      message: `Your instructor graded your submission with score ${score}/100. Check feedback.`,
      type: "ASSIGNMENT_GRADED",
      read: false,
      link: "/student/assignments",
      createdAt: new Date(),
    });

    return submission;
  }

  getSubmissions() {
    return this.submissions.map(sub => {
      const assignment = this.getAssignmentById(sub.assignmentId);
      const student = this.getUserById(sub.studentId);
      return {
        ...sub,
        assignment,
        student,
      };
    });
  }

  getSubmissionsByStudent(studentId: string) {
    return this.getSubmissions().filter(s => s.studentId === studentId);
  }

  // Notifications
  getNotificationsByUserId(userId: string) {
    return this.notifications
      .filter(n => n.userId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  createNotification(notif: Notification) {
    this.notifications.push(notif);
    return notif;
  }

  markNotificationAsRead(id: string) {
    const n = this.notifications.find(item => item.id === id);
    if (n) n.read = true;
    return n;
  }

  // Audit Logs
  getAuditLogs() {
    return this.auditLogs
      .map(log => ({
        ...log,
        user: log.userId ? this.getUserById(log.userId) : null,
      }))
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  createAuditLog(log: Omit<AuditLog, "id" | "createdAt">) {
    const newLog: AuditLog = {
      ...log,
      id: `audit-${Date.now()}`,
      createdAt: new Date(),
    };
    this.auditLogs.push(newLog);
    return newLog;
  }
}

export const mockDb = new LMSDataStore();
