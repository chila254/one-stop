import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { logoutAction } from "@/lib/careers-actions";

export const instant = false;

export const metadata: Metadata = {
  title: "Careers admin | One Stop Garments",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAdmin();

  return (
    <div className="min-h-screen bg-surface">
      <header className="border-b border-line bg-card">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-6">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-accent-600">
              Admin
            </p>
            <p className="text-sm font-semibold text-heading">
              Careers · {session.username}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <Link
              href="/admin"
              className="font-semibold text-heading underline decoration-accent-500 underline-offset-4"
            >
              Openings
            </Link>
            <Link
              href="/careers"
              target="_blank"
              className="font-semibold text-ink-600 transition-colors hover:text-heading"
            >
              View public page ↗
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="rounded-full border border-line px-4 py-1.5 text-xs font-semibold text-ink-600 transition-colors hover:border-brand-500 hover:text-heading"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-6">{children}</div>
    </div>
  );
}
