import { createHash, createHmac, timingSafeEqual } from "node:crypto";

/*
  Signed admin session helpers.

  Kept free of Next.js imports so both proxy.ts and server code can use it.
  The cookie holds a small payload and an HMAC-SHA256 signature. Anyone can
  read it, but nobody can change it without AUTH_SECRET.
*/

export const ADMIN_COOKIE_NAME = "osg_admin_session";
export const ADMIN_SESSION_SECONDS = 60 * 60 * 8; // 8 hours

export type AdminSession = {
  username: string;
  expiresAt: number;
};

/** The signing secret. Falls back to the admin password if AUTH_SECRET is unset. */
export function getAuthSecret(): string | null {
  const secret = process.env.AUTH_SECRET || process.env.ADMIN_PASSWORD;
  return secret && secret.length > 0 ? secret : null;
}

export function isAdminConfigured(): boolean {
  const hasPrimary = Boolean(
    process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD,
  );
  const hasSecondary = Boolean(
    process.env.ADMIN_USERNAME_2 && process.env.ADMIN_PASSWORD_2,
  );
  return (hasPrimary || hasSecondary) && Boolean(getAuthSecret());
}

function sign(value: string, secret: string): string {
  return createHmac("sha256", secret).update(value).digest("base64url");
}

function safeEqual(a: string, b: string): boolean {
  // Hash first so the comparison always has the same length.
  const left = createHash("sha256").update(a).digest();
  const right = createHash("sha256").update(b).digest();
  return timingSafeEqual(left, right);
}

/** Checks a submitted username and password against the env values. */
export function checkAdminCredentials(username: string, password: string): boolean {
  const primaryUser = process.env.ADMIN_USERNAME;
  const primaryPassword = process.env.ADMIN_PASSWORD;
  if (primaryUser && primaryPassword) {
    if (
      safeEqual(username, primaryUser) &&
      safeEqual(password, primaryPassword)
    ) {
      return true;
    }
  }

  const secondaryUser = process.env.ADMIN_USERNAME_2;
  const secondaryPassword = process.env.ADMIN_PASSWORD_2;
  if (secondaryUser && secondaryPassword) {
    if (
      safeEqual(username, secondaryUser) &&
      safeEqual(password, secondaryPassword)
    ) {
      return true;
    }
  }

  return false;
}

/** Creates a signed cookie value for a successful login. */
export function createSessionToken(
  username: string,
  nowMs: number = Date.now(),
): string {
  const secret = getAuthSecret();
  if (!secret) {
    throw new Error("AUTH_SECRET or ADMIN_PASSWORD must be set.");
  }
  const payload: AdminSession = {
    username,
    expiresAt: Math.floor(nowMs / 1000) + ADMIN_SESSION_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url",
  );
  return `${encoded}.${sign(encoded, secret)}`;
}

/** Returns the session if the token is genuine and has not expired. */
export function verifySessionToken(
  token: string | undefined | null,
  nowMs: number = Date.now(),
): AdminSession | null {
  const secret = getAuthSecret();
  if (!secret || !token) {
    return null;
  }

  const parts = token.split(".");
  if (parts.length !== 2) {
    return null;
  }
  const [encoded, signature] = parts;
  if (!safeEqual(signature, sign(encoded, secret))) {
    return null;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8"),
    ) as Partial<AdminSession>;
    if (
      typeof payload.username !== "string" ||
      typeof payload.expiresAt !== "number"
    ) {
      return null;
    }
    if (payload.expiresAt * 1000 <= nowMs) {
      return null;
    }
    return { username: payload.username, expiresAt: payload.expiresAt };
  } catch {
    return null;
  }
}
