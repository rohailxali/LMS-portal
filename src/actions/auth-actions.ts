"use server";

import { mockDb } from "@/lib/mock-data-store";
import { revalidatePath } from "next/cache";

export async function loginUser(email: string) {
  // In a real app, this would verify password hash with Prisma
  // Here, we'll just check if the user exists by email
  const user = mockDb.getUsers().find(u => u.email === email);
  if (!user) {
    throw new Error("Invalid credentials");
  }
  
  if (user.status !== "ACTIVE") {
    throw new Error("Account is not active");
  }
  
  return user;
}

export async function registerUser(data: { name: string, email: string, role: "STUDENT" | "INSTRUCTOR" }) {
  const existing = mockDb.getUsers().find(u => u.email === data.email);
  if (existing) {
    throw new Error("Email already registered");
  }
  
  const newUser = mockDb.createUser({
    id: `user-${Date.now()}`,
    name: data.name,
    email: data.email,
    role: data.role,
    status: "ACTIVE",
    image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.email}`,
    createdAt: new Date(),
  });
  
  return newUser;
}
