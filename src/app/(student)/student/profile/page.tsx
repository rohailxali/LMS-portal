"use client";

import { useState } from "react";
import { 
  User, 
  Mail, 
  MapPin, 
  GraduationCap, 
  Globe, 
  Linkedin, 
  CheckCircle2, 
  Sparkles,
  Camera
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { mockDb } from "@/lib/mock-data-store";
import { getInitials } from "@/lib/utils";

export default function StudentProfilePage() {
  const studentId = "user-student-1";
  const student = mockDb.getUserById(studentId);

  const [name, setName] = useState(student?.name || "Alex Morgan");
  const [bio, setBio] = useState(student?.studentProfile?.bio || "Aspiring full-stack engineer passionate about modern React, Next.js, and cloud systems.");
  const [location, setLocation] = useState(student?.studentProfile?.location || "San Francisco, CA");
  const [education, setEducation] = useState(student?.studentProfile?.education || "B.S. in Computer Science (In Progress)");
  const [website, setWebsite] = useState(student?.studentProfile?.website || "https://alexmorgan.dev");
  const [skills, setSkills] = useState((student?.studentProfile?.skills || ["React", "TypeScript", "Next.js", "Prisma"]).join(", "));
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Header */}
      <div className="border-b border-border pb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
          Student Profile Settings
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">
          Manage your public avatar, academic background, and technical competencies.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Avatar Section */}
        <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm flex flex-col sm:flex-row items-center gap-6">
          <div className="relative">
            <Avatar className="h-24 w-24 ring-4 ring-primary/20">
              <AvatarImage src={student?.image || undefined} alt={name} />
              <AvatarFallback className="text-xl">{getInitials(name)}</AvatarFallback>
            </Avatar>
            <div className="absolute bottom-0 right-0 p-1.5 rounded-full bg-primary text-white shadow-md cursor-pointer hover:bg-primary/90">
              <Camera className="h-4 w-4" />
            </div>
          </div>
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-bold text-lg text-foreground">{name}</h3>
            <p className="text-xs text-muted-foreground">{student?.email}</p>
            <p className="text-[11px] text-primary font-semibold">Student Account • Active</p>
          </div>
        </div>

        {/* Form Fields */}
        <div className="rounded-2xl border border-border/80 bg-card p-6 sm:p-8 shadow-sm space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Full Name</label>
              <Input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Location</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground">Bio / Learning Objective</label>
            <Textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell instructors about your learning goals..."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Education / Degree</label>
              <div className="relative">
                <GraduationCap className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Portfolio / Website</label>
              <div className="relative">
                <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  type="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground">Skills (Comma-separated)</label>
            <Input
              type="text"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              placeholder="e.g. React, TypeScript, Next.js, Prisma"
            />
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-border">
            {isSaved ? (
              <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                <CheckCircle2 className="h-4 w-4" /> Profile changes saved successfully!
              </span>
            ) : (
              <div />
            )}
            <Button type="submit" className="shadow-brand font-semibold">
              Save Profile Changes
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
