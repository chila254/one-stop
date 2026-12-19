import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE_NAME,
  ADMIN_SESSION_SECONDS,
  checkAdminCredentials,
  createSessionToken,
  verifySessionToken,
  type AdminSession,
} from "@/lib/admin-session";

/* Server-side admin session helpers used by pages, actions and routes. */

export async function getAdminSession(): Promise<AdminSession | null> {
  const token = (await cookies()).get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

/** Sends a visitor to the login page when they are not signed in. */
export async function requireAdmin(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  return session;
}

export { checkAdminCredentials };

/** Checks the password and sets the signed session cookie. */
export async function signInAdmin(username: string, password: string) {
  if (!checkAdminCredentials(username, password)) {
    return false;
  }
  const token = createSessionToken(username);
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: ADMIN_SESSION_SECONDS,
  });
  return true;
}

export async function signOutAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE_NAME);
}
