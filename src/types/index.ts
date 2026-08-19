export type Role = "STUDENT" | "INSTRUCTOR" | "ADMIN";
export type UserStatus = "ACTIVE" | "SUSPENDED" | "PENDING";
export type CourseStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";
export type CourseDifficulty = "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
export type EnrollmentStatus = "ACTIVE" | "COMPLETED" | "CANCELLED";
export type SubmissionStatus = "SUBMITTED" | "GRADED" | "LATE" | "RETURNED";
export type QuestionType = "SINGLE_CHOICE" | "MULTIPLE_CHOICE" | "TRUE_FALSE";
export type NotificationType = 
  | "ASSIGNMENT_GRADED"
  | "QUIZ_RESULT"
  | "COURSE_PUBLISHED"
  | "ENROLLMENT_CONFIRMED"
  | "SUBMISSION_RECEIVED"
  | "SYSTEM";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: UserStatus;
  image?: string | null;
  createdAt: string | Date;
  updatedAt?: string | Date;
  studentProfile?: StudentProfile | null;
  instructorProfile?: InstructorProfile | null;
}

export interface StudentProfile {
  id: string;
  userId: string;
  bio?: string | null;
  location?: string | null;
  education?: string | null;
  interests: string[];
  skills: string[];
  website?: string | null;
  linkedin?: string | null;
}

export interface InstructorProfile {
  id: string;
  userId: string;
  bio?: string | null;
  expertise: string[];
  qualifications?: string | null;
  experience?: number | null;
  website?: string | null;
  linkedin?: string | null;
  twitter?: string | null;
}

export interface CourseCategory {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  icon?: string | null;
  color?: string | null;
  isActive: boolean;
  courseCount?: number;
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  description?: string | null;
  content?: string | null;
  videoUrl?: string | null;
  resourceUrl?: string | null;
  resourceName?: string | null;
  duration?: number | null;
  position: number;
  isPublished: boolean;
  isFree?: boolean;
  isCompleted?: boolean;
}

export interface CourseModule {
  id: string;
  courseId: string;
  title: string;
  description?: string | null;
  position: number;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  instructorId: string;
  categoryId: string;
  title: string;
  slug: string;
  shortDescription?: string | null;
  description?: string | null;
  thumbnail?: string | null;
  difficulty: CourseDifficulty;
  duration?: number | null;
  language: string;
  status: CourseStatus;
  publishedAt?: string | Date | null;
  isPublic: boolean;
  requirements: string[];
  learningOutcomes: string[];
  tags: string[];
  createdAt: string | Date;
  updatedAt: string | Date;
  instructor?: User;
  category?: CourseCategory;
  modules?: CourseModule[];
  enrollmentsCount?: number;
  lessonsCount?: number;
  quizzes?: Quiz[];
  assignments?: Assignment[];
  isEnrolled?: boolean;
  userProgress?: number;
}

export interface Enrollment {
  id: string;
  studentId: string;
  courseId: string;
  status: EnrollmentStatus;
  enrolledAt: string | Date;
  completedAt?: string | Date | null;
  course?: Course;
  student?: User;
  progressPercentage?: number;
  completedLessonsCount?: number;
  totalLessonsCount?: number;
}

export interface LessonProgress {
  id: string;
  studentId: string;
  lessonId: string;
  completed: boolean;
  completedAt?: string | Date | null;
  lastViewedAt: string | Date;
  watchedPercentage: number;
}

export interface QuizOption {
  id: string;
  questionId: string;
  text: string;
  isCorrect?: boolean;
  position: number;
}

export interface QuizQuestion {
  id: string;
  quizId: string;
  question: string;
  type: QuestionType;
  points: number;
  position: number;
  options: QuizOption[];
}

export interface Quiz {
  id: string;
  courseId: string;
  title: string;
  description?: string | null;
  instructions?: string | null;
  timeLimit?: number | null; // minutes
  passingScore: number; // percentage
  attemptsAllowed: number;
  isPublished: boolean;
  questions?: QuizQuestion[];
  questionsCount?: number;
  totalPoints?: number;
  userAttempts?: QuizAttempt[];
  hasPassed?: boolean;
  highestScore?: number;
}

export interface QuizAnswer {
  id?: string;
  attemptId?: string;
  questionId: string;
  selectedOptionId?: string | null;
  answerText?: string | null;
  awardedPoints?: number;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  studentId: string;
  score?: number | null;
  percentage?: number | null;
  passed?: boolean | null;
  startedAt: string | Date;
  submittedAt?: string | Date | null;
  attemptNumber: number;
  quiz?: Quiz;
  answers?: QuizAnswer[];
}

export interface Assignment {
  id: string;
  courseId: string;
  title: string;
  description?: string | null;
  instructions?: string | null;
  dueDate?: string | Date | null;
  maxScore: number;
  allowedFileTypes: string[];
  maxFileSizeMb: number;
  isPublished: boolean;
  course?: Course;
  submissions?: AssignmentSubmission[];
  userSubmission?: AssignmentSubmission | null;
}

export interface AssignmentSubmission {
  id: string;
  assignmentId: string;
  studentId: string;
  submissionText?: string | null;
  fileUrl?: string | null;
  fileName?: string | null;
  submittedAt: string | Date;
  updatedAt: string | Date;
  score?: number | null;
  feedback?: string | null;
  status: SubmissionStatus;
  gradedAt?: string | Date | null;
  gradedById?: string | null;
  assignment?: Assignment;
  student?: User;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: NotificationType;
  read: boolean;
  link?: string | null;
  createdAt: string | Date;
}

export interface Certificate {
  id: string;
  enrollmentId: string;
  studentId: string;
  courseId: string;
  certificateUrl?: string | null;
  issuedAt: string | Date;
  course?: Course;
  student?: User;
}

export interface AuditLog {
  id: string;
  userId?: string | null;
  action: string;
  entity: string;
  entityId?: string | null;
  metadata?: any;
  ipAddress?: string | null;
  createdAt: string | Date;
  user?: User | null;
}

export interface DashboardStats {
  totalCourses?: number;
  inProgressCourses?: number;
  completedCourses?: number;
  pendingAssignments?: number;
  quizzesTaken?: number;
  averageScore?: number;
  totalHoursLearned?: number;
  totalStudents?: number;
  activeLearners?: number;
  totalInstructors?: number;
  totalUsers?: number;
  totalEnrollments?: number;
}
