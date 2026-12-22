import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { logoutAction } from "@/lib/careers-actions";

export const instant = false;

export const metadata: Metadata = {
  title: "Admin | One Stop Garments",
  robots: { index: false, follow: false },
};

const nav = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/careers", label: "Careers" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/blog", label: "Blog" },
  { href: "/admin/inquiries", label: "Inquiries" },
  { href: "/admin/applications", label: "Applications" },
  { href: "/admin/settings", label: "Site settings" },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAdmin();

  return (
    <div className="min-h-screen bg-surface">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-6 sm:px-6 lg:flex-row">
        <aside className="w-full shrink-0 rounded-2xl border border-line bg-card p-4 lg:sticky lg:top-6 lg:w-64 lg:self-start">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-accent-600">
            Admin
          </p>
          <p className="mt-1 text-sm font-semibold text-heading">
            {session.username}
          </p>
          <nav className="mt-4 flex flex-col gap-1 text-sm">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 font-medium text-ink-600 transition-colors hover:bg-surface hover:text-heading"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/careers"
              target="_blank"
              className="rounded-lg px-3 py-2 font-medium text-ink-600 transition-colors hover:bg-surface hover:text-heading"
            >
              View careers ↗
            </Link>
            <Link
              href="/products"
              target="_blank"
              className="rounded-lg px-3 py-2 font-medium text-ink-600 transition-colors hover:bg-surface hover:text-heading"
            >
              View products ↗
            </Link>
          </nav>
          <form action={logoutAction} className="mt-4">
            <button
              type="submit"
              className="w-full rounded-full border border-line px-4 py-2 text-xs font-semibold text-ink-600 transition-colors hover:border-brand-500 hover:text-heading"
            >
              Sign out
            </button>
          </form>
        </aside>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}