import Link from "next/link";
import { getPrisma } from "@/lib/prisma";

export const instant = false;

export default async function AdminDashboardPage() {
  let counts = {
    roles: 0,
    products: 0,
    inquiries: 0,
    newInquiries: 0,
    posts: 0,
    applications: 0,
    newApplications: 0,
  };
  let dbError = false;
  try {
    const prisma = getPrisma();
    const [
      roles,
      products,
      inquiries,
      newInquiries,
      posts,
      applications,
      newApplications,
    ] = await Promise.all([
      prisma.careerOpening.count(),
      prisma.product.count(),
      prisma.inquiry.count(),
      prisma.inquiry.count({ where: { status: "new" } }),
      prisma.blogPost.count(),
      prisma.jobApplication.count(),
      prisma.jobApplication.count({ where: { status: "new" } }),
    ]);
    counts = {
      roles,
      products,
      inquiries,
      newInquiries,
      posts,
      applications,
      newApplications,
    };
  } catch (error) {
    console.error("Could not load dashboard counts:", error);
    dbError = true;
  }

  const cards = [
    { label: "Career openings", value: counts.roles, href: "/admin/careers" },
    { label: "Products", value: counts.products, href: "/admin/products" },
    { label: "Inquiries", value: counts.inquiries, href: "/admin/inquiries" },
    { label: "New inquiries", value: counts.newInquiries, href: "/admin/inquiries" },
    { label: "Blog posts", value: counts.posts, href: "/admin/blog" },
    { label: "Applications", value: counts.applications, href: "/admin/applications" },
    { label: "New applications", value: counts.newApplications, href: "/admin/applications" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-light tracking-tight text-heading">Dashboard</h1>
        <p className="mt-2 text-sm text-ink-600">
          Manage careers, products, inquiries and site content.
        </p>
      </div>

      {dbError && (
        <div className="rounded-2xl border border-line bg-card p-6 text-sm text-ink-600">
          The database could not be reached. Check DATABASE_URL and migrations.
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="rounded-2xl border border-line bg-card p-5 transition-colors hover:border-brand-500"
          >
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink-400">
              {card.label}
            </p>
            <p className="mt-2 text-3xl font-light text-heading">{card.value}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/admin/careers"
          className="rounded-2xl border border-line bg-card p-5 transition-colors hover:border-brand-500"
        >
          <h2 className="text-lg font-semibold text-heading">Careers</h2>
          <p className="mt-1 text-sm text-ink-600">
            Edit page text, add or edit job openings.
          </p>
        </Link>
        <Link
          href="/admin/products"
          className="rounded-2xl border border-line bg-card p-5 transition-colors hover:border-brand-500"
        >
          <h2 className="text-lg font-semibold text-heading">Products</h2>
          <p className="mt-1 text-sm text-ink-600">
            Add, edit, publish or remove catalogue products.
          </p>
        </Link>
        <Link
          href="/admin/inquiries"
          className="rounded-2xl border border-line bg-card p-5 transition-colors hover:border-brand-500"
        >
          <h2 className="text-lg font-semibold text-heading">Inquiries</h2>
          <p className="mt-1 text-sm text-ink-600">
            Review quote requests sent from the website.
          </p>
        </Link>
        <Link
          href="/admin/applications"
          className="rounded-2xl border border-line bg-card p-5 transition-colors hover:border-brand-500"
        >
          <h2 className="text-lg font-semibold text-heading">Applications</h2>
          <p className="mt-1 text-sm text-ink-600">
            Review job applications sent from the careers page.
          </p>
        </Link>
        <Link
          href="/admin/blog"
          className="rounded-2xl border border-line bg-card p-5 transition-colors hover:border-brand-500"
        >
          <h2 className="text-lg font-semibold text-heading">Blog</h2>
          <p className="mt-1 text-sm text-ink-600">
            Write and publish news posts.
          </p>
        </Link>
        <Link
          href="/admin/settings"
          className="rounded-2xl border border-line bg-card p-5 transition-colors hover:border-brand-500"
        >
          <h2 className="text-lg font-semibold text-heading">Site settings</h2>
          <p className="mt-1 text-sm text-ink-600">
            Edit hero text, contact details and hours.
          </p>
        </Link>
      </div>
    </div>
  );
}