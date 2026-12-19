"use client";

import { useActionState } from "react";
import ArtworkField from "@/components/admin/artwork-field";
import {
  saveCareersContentAction,
  type ActionState,
} from "@/lib/careers-actions";

type Props = {
  content: {
    intro: string;
    emptyTitle: string;
    emptyMessage: string;
    artworkUrl: string | null;
    artworkAlt: string | null;
  };
};

const inputClass =
  "mt-1.5 w-full rounded-lg border border-line bg-card px-3 py-2 text-sm text-ink-900 outline-none focus:border-brand-500";

export default function CareersContentForm({ content }: Props) {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(
    saveCareersContentAction,
    undefined,
  );

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label
          htmlFor="intro"
          className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-600"
        >
          Introduction
        </label>
        <textarea
          id="intro"
          name="intro"
          rows={3}
          defaultValue={content.intro}
          className={inputClass}
        />
        {state?.fieldErrors?.intro ? (
          <p className="mt-1 text-xs font-medium text-red-600">
            {state.fieldErrors.intro}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="emptyTitle"
          className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-600"
        >
          No-openings title
        </label>
        <input
          id="emptyTitle"
          name="emptyTitle"
          type="text"
          defaultValue={content.emptyTitle}
          className={inputClass}
        />
        {state?.fieldErrors?.emptyTitle ? (
          <p className="mt-1 text-xs font-medium text-red-600">
            {state.fieldErrors.emptyTitle}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="emptyMessage"
          className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-600"
        >
          No-openings message
        </label>
        <textarea
          id="emptyMessage"
          name="emptyMessage"
          rows={3}
          defaultValue={content.emptyMessage}
          className={inputClass}
        />
        {state?.fieldErrors?.emptyMessage ? (
          <p className="mt-1 text-xs font-medium text-red-600">
            {state.fieldErrors.emptyMessage}
          </p>
        ) : null}
      </div>

      <ArtworkField
        label="Careers header artwork"
        defaultValue={content.artworkUrl}
      />
      {state?.fieldErrors?.artworkUrl ? (
        <p className="text-xs font-medium text-red-600">
          {state.fieldErrors.artworkUrl}
        </p>
      ) : null}

      <div>
        <label
          htmlFor="content-artwork-alt"
          className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-600"
        >
          Artwork description (alt text)
        </label>
        <input
          id="content-artwork-alt"
          name="artworkAlt"
          type="text"
          defaultValue={content.artworkAlt ?? ""}
          placeholder="What the image shows"
          className={inputClass}
        />
      </div>

      {state?.error ? (
        <p role="alert" className="text-sm font-medium text-red-600">
          {state.error}
        </p>
      ) : null}
      {state?.success ? (
        <p
          role="status"
          className="rounded-lg border border-leaf-600/30 bg-leaf-100 px-3 py-2 text-sm font-medium text-leaf-900"
        >
          {state.success}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-accent-500 px-6 py-2.5 text-sm font-semibold text-brand-950 transition-colors hover:bg-accent-400 disabled:opacity-60"
      >
        {pending ? "Saving…" : "Save page content"}
      </button>
    </form>
  );
}
