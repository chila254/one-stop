"use client";

import { useEffect, useRef, useState } from "react";
import { useQuoteBasket } from "@/components/quote-basket";
import type { Product } from "@/data/products";

/*
  "Add to quote" for a product card. Clicking adds the line at its
  minimum quantity and opens the basket drawer so the buyer sees it land;
  quantities are adjusted there or on the quote page.
*/
export default function AddToQuoteButton({ product }: { product: Product }) {
  const { addProduct, lines } = useQuoteBasket();
  const [justAdded, setJustAdded] = useState(false);
  const timer = useRef<number | null>(null);

  const inBasket = lines.some((line) => line.productId === product.id);

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  return (
    <button
      type="button"
      aria-label={`Add ${product.name} to quote basket`}
      onClick={() => {
        addProduct(product);
        setJustAdded(true);
        if (timer.current !== null) window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setJustAdded(false), 2000);
      }}
      className={`rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-200 ${
        justAdded
          ? "bg-leaf-600 text-white shadow-sm"
           : inBasket
            ? "border border-brand-700/30 bg-brand-900/5 text-brand-800 hover:bg-brand-900 hover:text-white"
            : "border border-brand-950/15 bg-brand-950 text-white hover:bg-brand-800"
      }`}
    >
      {justAdded ? "Added ✓" : inBasket ? "In basket +" : "+ Quote"}
    </button>
  );
}
