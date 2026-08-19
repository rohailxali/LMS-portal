"use client";

import Link from "next/link";
import { useState } from "react";
import { 
  GraduationCap, 
  Bell, 
  User as UserIcon, 
  LogOut, 
  BookOpen, 
  LayoutDashboard, 
  ShieldAlert, 
  Sparkles,
  CheckCircle2,
  ChevronDown,
  ArrowUpRight
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockDb } from "@/lib/mock-data-store";
import { getInitials } from "@/lib/utils";

interface DashboardNavbarProps {
  currentRole: "STUDENT" | "INSTRUCTOR" | "ADMIN";
  user?: {
    name: string;
    email: string;
    image?: string | null;
  };
}

export function DashboardNavbar({ currentRole, user }: DashboardNavbarProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const defaultUser = {
    name: currentRole === "STUDENT" ? "Alex Morgan" : currentRole === "INSTRUCTOR" ? "Dr. Sarah Jenkins" : "Elena Rostova",
    email: currentRole === "STUDENT" ? "student@learnflow.com" : currentRole === "INSTRUCTOR" ? "instructor@learnflow.com" : "admin@learnflow.com",
    image: currentRole === "STUDENT" 
      ? "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
      : currentRole === "INSTRUCTOR"
      ? "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80"
      : "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80"
  };

  const currentUser = user || defaultUser;
  const notifications = mockDb.getNotificationsByUserId("user-student-1");
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-border bg-background/95 px-4 sm:px-6 lg:px-8 backdrop-blur-sm">
      {/* Brand & Context */}
      <div className="flex items-center gap-4 sm:gap-6">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-brand transition-transform group-hover:scale-105">
            <GraduationCap className="h-5 w-5" />
          </div>
          <span className="font-bold text-lg hidden sm:inline-block">LearnFlow</span>
        </Link>

        {/* Role Badge Indicator */}
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground/40 hidden sm:inline">/</span>
          <Badge
            variant={
              currentRole === "ADMIN"
                ? "purple"
                : currentRole === "INSTRUCTOR"
                ? "info"
                : "success"
            }
            className="text-[11px] font-semibold tracking-wide uppercase px-2.5 py-0.5"
          >
            {currentRole} WORKSPACE
          </Badge>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Quick Role Switcher (For Demo & Fast Evaluation) */}
        <div className="hidden lg:flex items-center bg-muted/60 p-1 rounded-xl text-xs font-medium">
          <Link
            href="/student/dashboard"
            className={`px-2.5 py-1 rounded-lg transition-colors ${
              currentRole === "STUDENT" ? "bg-background text-foreground shadow-sm font-semibold" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Student
          </Link>
          <Link
            href="/instructor/dashboard"
            className={`px-2.5 py-1 rounded-lg transition-colors ${
              currentRole === "INSTRUCTOR" ? "bg-background text-foreground shadow-sm font-semibold" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Instructor
          </Link>
          <Link
            href="/admin"
            className={`px-2.5 py-1 rounded-lg transition-colors ${
              currentRole === "ADMIN" ? "bg-background text-foreground shadow-sm font-semibold" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Admin
          </Link>
        </div>

        {/* Explore Courses Link */}
        <Link href="/courses" className="hidden sm:inline-flex">
          <Button variant="ghost" size="sm" className="text-xs text-muted-foreground gap-1">
            <BookOpen className="h-3.5 w-3.5" />
            Catalog
          </Button>
        </Link>

        {/* Notification Bell */}
        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowUserMenu(false);
            }}
            className="relative h-9 w-9 text-muted-foreground hover:text-foreground"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
            )}
          </Button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl border border-border bg-card p-4 shadow-xl z-50 animate-fade-in">
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <h4 className="font-semibold text-sm">Notifications</h4>
                <span className="text-xs text-muted-foreground">{unreadCount} new</span>
              </div>
              <div className="divide-y divide-border/50 max-h-72 overflow-y-auto my-2">
                {notifications.map((n) => (
                  <div key={n.id} className="py-2.5 hover:bg-muted/40 px-2 rounded-lg transition-colors text-xs space-y-1">
                    <div className="flex items-center justify-between font-medium text-foreground">
                      <span>{n.title}</span>
                      {!n.read && <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />}
                    </div>
                    <p className="text-muted-foreground text-[11px] line-clamp-2">{n.message}</p>
                  </div>
                ))}
              </div>
              <div className="pt-2 border-t border-border text-center">
                <Link
                  href="/student/progress"
                  onClick={() => setShowNotifications(false)}
                  className="text-xs text-primary font-medium hover:underline inline-flex items-center gap-1"
                >
                  View Learning Activity <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* User Avatar Menu */}
        <div className="relative">
          <button
            onClick={() => {
              setShowUserMenu(!showUserMenu);
              setShowNotifications(false);
            }}
            className="flex items-center gap-2 p-1 rounded-full hover:ring-2 hover:ring-primary/20 transition-all"
          >
            <Avatar className="h-8 w-8">
              <AvatarImage src={currentUser.image || undefined} alt={currentUser.name} />
              <AvatarFallback>{getInitials(currentUser.name)}</AvatarFallback>
            </Avatar>
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground hidden sm:block" />
          </button>

          {/* User Menu Dropdown */}
          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-border bg-card p-2 shadow-xl z-50 animate-fade-in text-sm">
              <div className="px-3 py-2 border-b border-border mb-1">
                <p className="font-semibold text-foreground truncate">{currentUser.name}</p>
                <p className="text-xs text-muted-foreground truncate">{currentUser.email}</p>
              </div>
              <div className="space-y-0.5">
                <Link
                  href="/student/profile"
                  onClick={() => setShowUserMenu(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted text-xs font-medium text-foreground transition-colors"
                >
                  <UserIcon className="h-3.5 w-3.5 text-muted-foreground" />
                  My Profile
                </Link>
                <Link
                  href="/student/dashboard"
                  onClick={() => setShowUserMenu(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted text-xs font-medium text-foreground transition-colors"
                >
                  <LayoutDashboard className="h-3.5 w-3.5 text-muted-foreground" />
                  Student Dashboard
                </Link>
                <Link
                  href="/instructor/dashboard"
                  onClick={() => setShowUserMenu(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted text-xs font-medium text-foreground transition-colors"
                >
                  <BookOpen className="h-3.5 w-3.5 text-muted-foreground" />
                  Instructor Studio
                </Link>
                <Link
                  href="/admin"
                  onClick={() => setShowUserMenu(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted text-xs font-medium text-foreground transition-colors"
                >
                  <ShieldAlert className="h-3.5 w-3.5 text-muted-foreground" />
                  Admin Console
                </Link>
              </div>
              <div className="pt-1 mt-1 border-t border-border">
                <Link
                  href="/login"
                  onClick={() => setShowUserMenu(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-destructive/10 text-xs font-medium text-destructive transition-colors"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign Out
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
