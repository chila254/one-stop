"use client";

import Link from "next/link";
import { useActionState } from "react";
import ArtworkField from "@/components/admin/artwork-field";
import {
  createOpeningAction,
  updateOpeningAction,
  type ActionState,
} from "@/lib/careers-actions";

export type OpeningFormValues = {
  id?: string;
  title?: string;
  employmentType?: string;
  location?: string;
  description?: string;
  artworkUrl?: string | null;
  artworkAlt?: string | null;
  sortOrder?: number;
  published?: boolean;
};

type Props = {
  mode: "create" | "edit";
  opening?: OpeningFormValues;
};

const inputClass =
  "mt-1.5 w-full rounded-lg border border-line bg-card px-3 py-2 text-sm text-ink-900 outline-none focus:border-brand-500";
const labelClass =
  "text-xs font-semibold uppercase tracking-[0.14em] text-ink-600";

export default function OpeningForm({ mode, opening = {} }: Props) {
  const action = mode === "create" ? createOpeningAction : updateOpeningAction;
  const [state, formAction, pending] = useActionState<ActionState, FormData>(
    action,
    undefined,
  );

  return (
    <form action={formAction} className="space-y-5">
      {opening.id ? <input type="hidden" name="id" value={opening.id} /> : null}

      <div>
        <label htmlFor="title" className={labelClass}>
          Job title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          required
          defaultValue={opening.title ?? ""}
          placeholder="e.g. Tailors & seamstresses"
          className={inputClass}
        />
        {state?.fieldErrors?.title ? (
          <p className="mt-1 text-xs font-medium text-red-600">
            {state.fieldErrors.title}
          </p>
        ) : null}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="employmentType" className={labelClass}>
            Employment type
          </label>
          <input
            id="employmentType"
            name="employmentType"
            type="text"
            defaultValue={opening.employmentType ?? "Full-time"}
            placeholder="Full-time"
            className={inputClass}
          />
          {state?.fieldErrors?.employmentType ? (
            <p className="mt-1 text-xs font-medium text-red-600">
              {state.fieldErrors.employmentType}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="location" className={labelClass}>
            Location
          </label>
          <input
            id="location"
            name="location"
            type="text"
            defaultValue={opening.location ?? "Nairobi workshop"}
            placeholder="Nairobi workshop"
            className={inputClass}
          />
          {state?.fieldErrors?.location ? (
            <p className="mt-1 text-xs font-medium text-red-600">
              {state.fieldErrors.location}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor="description" className={labelClass}>
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={5}
          required
          defaultValue={opening.description ?? ""}
          placeholder="What the person will do and what experience helps."
          className={inputClass}
        />
        {state?.fieldErrors?.description ? (
          <p className="mt-1 text-xs font-medium text-red-600">
            {state.fieldErrors.description}
          </p>
        ) : null}
      </div>

      <ArtworkField
        label="Role artwork (optional)"
        defaultValue={opening.artworkUrl ?? ""}
      />
      {state?.fieldErrors?.artworkUrl ? (
        <p className="text-xs font-medium text-red-600">
          {state.fieldErrors.artworkUrl}
        </p>
      ) : null}

      <div>
        <label htmlFor="opening-artwork-alt" className={labelClass}>
          Artwork description (alt text)
        </label>
        <input
          id="opening-artwork-alt"
          name="artworkAlt"
          type="text"
          defaultValue={opening.artworkAlt ?? ""}
          placeholder="What the image shows"
          className={inputClass}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="sortOrder" className={labelClass}>
            Display order
          </label>
          <input
            id="sortOrder"
            name="sortOrder"
            type="number"
            step="1"
            defaultValue={opening.sortOrder ?? 0}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-ink-600/80">
            Lower numbers show first.
          </p>
          {state?.fieldErrors?.sortOrder ? (
            <p className="mt-1 text-xs font-medium text-red-600">
              {state.fieldErrors.sortOrder}
            </p>
          ) : null}
        </div>

        <div className="flex items-start gap-3 pt-6">
          <input
            id="published"
            name="published"
            type="checkbox"
            defaultChecked={opening.published ?? true}
            className="mt-0.5 h-4 w-4 accent-accent-500"
          />
          <label htmlFor="published" className="text-sm text-ink-900">
            Show this role on the public careers page
          </label>
        </div>
      </div>

      {state?.error ? (
        <p role="alert" className="text-sm font-medium text-red-600">
          {state.error}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-accent-500 px-6 py-2.5 text-sm font-semibold text-brand-950 transition-colors hover:bg-accent-400 disabled:opacity-60"
        >
          {pending
            ? "Saving…"
            : mode === "create"
              ? "Add opening"
              : "Save changes"}
        </button>
        <Link
          href="/admin"
          className="rounded-full border border-line px-6 py-2.5 text-sm font-semibold text-heading transition-colors hover:border-brand-500"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
