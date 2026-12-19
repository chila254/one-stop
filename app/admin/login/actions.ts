"use server";

import { redirect } from "next/navigation";
import { isAdminConfigured } from "@/lib/admin-session";
import { signInAdmin } from "@/lib/auth";

export type LoginState = { error?: string } | undefined;

export async function loginAction(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!isAdminConfigured()) {
    return {
      error:
        "Admin login is not set up. Add ADMIN_USERNAME and ADMIN_PASSWORD to the environment.",
    };
  }

  if (!username || !password) {
    return { error: "Enter your username and password." };
  }

  // A short pause makes repeated guessing slower.
  await new Promise((resolve) => setTimeout(resolve, 400));

  const ok = await signInAdmin(username, password);
  if (!ok) {
    return { error: "Wrong username or password." };
  }

  redirect("/admin");
}
