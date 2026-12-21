"use client";

import { useTransition } from "react";
import { deleteProductAction } from "@/lib/products-actions";

export default function DeleteProductButton({ id, name }: { id: string; name: string }) {
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
        startTransition(() => {
          void deleteProductAction(id);
        });
      }}
      className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-red-600 transition-colors hover:border-red-400 disabled:opacity-60"
    >
      {pending ? "Deleting…" : "Delete"}
    </button>
  );
}