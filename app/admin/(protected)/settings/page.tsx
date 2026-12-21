import { saveSiteContentAction } from "@/lib/site-content-actions";
import { getAdminSiteContent } from "@/lib/site-content";
import { defaultSiteContent } from "@/lib/site-content";

export const instant = false;

export default async function AdminSettingsPage() {
  let row;
  try {
    row = await getAdminSiteContent();
  } catch (error) {
    console.error(error);
    row = null;
  }

  const content = row
    ? {
        siteName: row.siteName,
        tagline: row.tagline,
        phone: row.phone,
        addressLines: row.addressLines,
        hours: row.hours,
        heroHeadline: row.heroHeadline,
        heroSubheadline: row.heroSubheadline,
      }
    : {
        siteName: defaultSiteContent.siteName,
        tagline: defaultSiteContent.tagline,
        phone: defaultSiteContent.phone,
        addressLines: defaultSiteContent.addressLines.join("\n"),
        hours: defaultSiteContent.hours,
        heroHeadline: defaultSiteContent.heroHeadline,
        heroSubheadline: defaultSiteContent.heroSubheadline,
      };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-light tracking-tight text-heading">
        Site settings
      </h1>
      <form action={saveSiteContentAction} className="space-y-5 rounded-2xl border border-line bg-card p-6">
        <label className="block">
          <span className="text-sm font-medium text-ink-600">Site name</span>
          <input
            name="siteName"
            defaultValue={content.siteName}
            required
            className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-ink-600">Tagline</span>
          <input
            name="tagline"
            defaultValue={content.tagline}
            required
            className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-ink-600">Phone</span>
          <input
            name="phone"
            defaultValue={content.phone}
            required
            className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-ink-600">Address lines (one per line)</span>
          <textarea
            name="addressLines"
            defaultValue={content.addressLines}
            required
            rows={3}
            className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-ink-600">Hours</span>
          <input
            name="hours"
            defaultValue={content.hours}
            required
            className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-ink-600">Hero headline</span>
          <input
            name="heroHeadline"
            defaultValue={content.heroHeadline}
            required
            className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-ink-600">Hero subheadline</span>
          <textarea
            name="heroSubheadline"
            defaultValue={content.heroSubheadline}
            required
            rows={3}
            className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
          />
        </label>
        <button
          type="submit"
          className="rounded-full bg-accent-500 px-6 py-2.5 text-sm font-semibold text-brand-950 transition-colors hover:bg-accent-400"
        >
          Save settings
        </button>
      </form>
    </div>
  );
}