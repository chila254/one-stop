import type { Metadata } from "next";
import LoginForm from "./login-form";

export const metadata: Metadata = {
  title: "Admin sign in | One Stop Garments",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-surface px-5 py-16">
      <div className="w-full max-w-sm">
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent-600">
          One Stop Garments
        </p>
        <h1 className="mt-3 text-3xl font-light tracking-tight text-heading">
          Admin{" "}
          <em className="font-serif italic text-brand-600">sign in.</em>
        </h1>
        <p className="mt-2 text-sm text-ink-600">
          Only the site admin can open this area.
        </p>
        <div className="mt-8 rounded-2xl border border-line bg-card p-6">
          <LoginForm />
        </div>
      </div>
    </section>
  );
}
