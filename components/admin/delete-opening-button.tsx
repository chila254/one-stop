"use client";

import { deleteOpeningAction } from "@/lib/careers-actions";

export default function DeleteOpeningButton({
  id,
  title,
}: {
  id: string;
  title: string;
}) {
  return (
    <form
      action={deleteOpeningAction}
      onSubmit={(event) => {
        if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="rounded-full border border-line px-4 py-1.5 text-xs font-semibold text-ink-600 transition-colors hover:border-red-400 hover:text-red-600"
      >
        Delete
      </button>
    </form>
  );
}
