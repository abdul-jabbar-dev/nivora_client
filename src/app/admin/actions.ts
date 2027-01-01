"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, SESSION_SECONDS, checkLogin, createSession } from "@/lib/adminSession";

export async function loginAdmin(prevState: any, formData: FormData) {
  const email = formData.get("email")?.toString();
  const password = formData.get("password")?.toString();

  if (!checkLogin(email, password, process.env)) {
    // Slows down password guessing.
    await new Promise((r) => setTimeout(r, 1000));
    return { error: "Invalid credentials" };
  }

  let session: string;
  try {
    session = createSession(process.env);
  } catch {
    return { error: "Admin login is not set up on the server (ADMIN_SECRET)." };
  }
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE, session, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_SECONDS,
    path: "/",
  });
  return { success: true };
}

export async function logoutAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE);
  redirect("/admin/login");
}
