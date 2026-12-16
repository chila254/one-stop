"use client";

import Link from "next/link";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { formatPrice, getProductById, type Product } from "@/data/products";
import {
  KSH,
  basketTotals,
  defaultQuantity,
  quantityStep,
  quantityUnit,
  unitRange,
  type BasketLine,
  type QuoteDetails,
} from "@/lib/quote-options";

/*
  The quote basket: campaign and corporate buyers order a kit, not one
  product, so lines accumulate here (in localStorage, no account needed)
  until the quote form sends them as one WhatsApp message.

  The same store carries the quote-level details (county, deadline),
  because they are written by the quote form and read by the same form
  when the WhatsApp message is built.
*/

const STORAGE_KEY = "onestop-quote-basket-v1";

type BasketContextValue = {
  lines: BasketLine[];
  details: QuoteDetails;
  isOpen: boolean;
  openBasket: () => void;
  closeBasket: () => void;
  addProduct: (product: Product) => void;
  /** Adds a whole kit (e.g. every product in a portfolio job) in one update. */
  addKit: (products: Product[]) => void;
  updateLine: (productId: string, patch: Partial<BasketLine>) => void;
  removeLine: (productId: string) => void;
  clearBasket: () => void;
  setDetails: (patch: Partial<QuoteDetails>) => void;
};

const BasketContext = createContext<BasketContextValue | null>(null);

export function useQuoteBasket(): BasketContextValue {
  const value = useContext(BasketContext);
  if (value === null) {
    throw new Error("useQuoteBasket must be used inside <QuoteBasketProvider>");
  }
  return value;
}

function newLine(product: Product): BasketLine {
  return {
    productId: product.id,
    quantity: defaultQuantity(product),
    sizes: {},
    placements: [],
    colours: [],
    colourNote: "",
  };
}

type StoredBasket = {
  lines?: BasketLine[];
  details?: QuoteDetails;
};

function isStoredLine(value: unknown): value is BasketLine {
  if (typeof value !== "object" || value === null) return false;
  const line = value as Partial<BasketLine>;
  return (
    typeof line.productId === "string" &&
    getProductById(line.productId) !== undefined &&
    typeof line.quantity === "number" &&
    Number.isFinite(line.quantity)
  );
}

type BasketState = {
  lines: BasketLine[];
  details: QuoteDetails;
};

const EMPTY_STATE: BasketState = {
  lines: [],
  details: { county: "", deadline: "" },
};

/*
  The basket lives in a tiny external store read via
  useSyncExternalStore. That is the hydration-safe way to mirror
  localStorage: the server snapshot is always the empty basket, so the
  first client render matches it, then the real snapshot (loaded from
  localStorage) takes over — no setState-in-effect, no badge flicker
  mismatches, and other tabs stay in sync through the storage event.
*/
let basketState: BasketState = EMPTY_STATE;
let storeLoaded = false;
let saveTimer: number | null = null;
const listeners = new Set<() => void>();

function parseStoredBasket(raw: string | null): BasketState {
  if (raw === null) return EMPTY_STATE;
  try {
    const stored = JSON.parse(raw) as StoredBasket;
    return {
      lines: Array.isArray(stored.lines)
        ? stored.lines.filter(isStoredLine).map((line) => ({
            productId: line.productId,
            quantity: line.quantity,
            sizes: Array.isArray(line.sizes) ? {} : (line.sizes ?? {}),
            placements: Array.isArray(line.placements)
              ? line.placements
              : [],
            colours: Array.isArray(line.colours) ? line.colours : [],
            colourNote:
              typeof line.colourNote === "string" ? line.colourNote : "",
          }))
        : [],
      details: {
        county:
          typeof stored.details?.county === "string"
            ? stored.details.county
            : "",
        deadline:
          typeof stored.details?.deadline === "string"
            ? stored.details.deadline
            : "",
      },
    };
  } catch {
    return EMPTY_STATE;
  }
}

function ensureStoreLoaded() {
  if (storeLoaded || typeof window === "undefined") return;
  storeLoaded = true;
  try {
    basketState = parseStoredBasket(
      window.localStorage.getItem(STORAGE_KEY),
    );
  } catch {
    /* Blocked storage: the basket still works in-page. */
  }
}

function getBasketSnapshot(): BasketState {
  ensureStoreLoaded();
  return basketState;
}

function getServerBasketSnapshot(): BasketState {
  return EMPTY_STATE;
}

function subscribeBasket(onChange: () => void): () => void {
  listeners.add(onChange);
  function onStorage(event: StorageEvent) {
    if (event.key !== STORAGE_KEY) return;
    storeLoaded = true;
    basketState = parseStoredBasket(event.newValue);
    onChange();
  }
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}

function updateBasketState(updater: (state: BasketState) => BasketState) {
  ensureStoreLoaded();
  basketState = updater(basketState);
  listeners.forEach((listener) => listener());
  if (saveTimer !== null) window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(basketState));
    } catch {
      /* Private mode can block storage; the basket still works in-page. */
    }
  }, 150);
}

export function QuoteBasketProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const state = useSyncExternalStore(
    subscribeBasket,
    getBasketSnapshot,
    getServerBasketSnapshot,
  );
  const { lines, details } = state;
  const [isOpen, setIsOpen] = useState(false);

  function setLines(updater: (current: BasketLine[]) => BasketLine[]) {
    updateBasketState((current) => ({ ...current, lines: updater(current.lines) }));
  }

  function setDetailsState(
    updater: (current: QuoteDetails) => QuoteDetails,
  ) {
    updateBasketState((current) => ({
      ...current,
      details: updater(current.details),
    }));
  }

  const addProduct = useCallback((product: Product) => {
    setLines((current) => {
      const existing = current.find((line) => line.productId === product.id);
      if (existing === undefined) return [...current, newLine(product)];
      return current.map((line) =>
        line.productId === product.id
          ? { ...line, quantity: line.quantity + defaultQuantity(product) }
          : line,
      );
    });
    setIsOpen(true);
  }, []);

  const addKit = useCallback((kitProducts: Product[]) => {
    if (kitProducts.length === 0) return;
    setLines((current) => {
      const next = [...current];
      for (const product of kitProducts) {
        const index = next.findIndex((line) => line.productId === product.id);
        if (index === -1) {
          next.push(newLine(product));
        } else {
          next[index] = {
            ...next[index],
            quantity: next[index].quantity + defaultQuantity(product),
          };
        }
      }
      return next;
    });
    setIsOpen(true);
  }, []);

  const updateLine = useCallback(
    (productId: string, patch: Partial<BasketLine>) => {
      setLines((current) =>
        current.map((line) =>
          line.productId === productId ? { ...line, ...patch } : line,
        ),
      );
    },
    [],
  );

  const removeLine = useCallback((productId: string) => {
    setLines((current) =>
      current.filter((line) => line.productId !== productId),
    );
  }, []);

  const clearBasket = useCallback(() => setLines(() => []), []);

  const setDetails = useCallback((patch: Partial<QuoteDetails>) => {
    setDetailsState((current) => ({ ...current, ...patch }));
  }, []);

  const value = useMemo<BasketContextValue>(
    () => ({
      lines,
      details,
      isOpen,
      openBasket: () => setIsOpen(true),
      closeBasket: () => setIsOpen(false),
      addProduct,
      addKit,
      updateLine,
      removeLine,
      clearBasket,
      setDetails,
    }),
    [lines, details, isOpen, addProduct, addKit, updateLine, removeLine, clearBasket, setDetails],
  );

  return (
    <BasketContext.Provider value={value}>
      {children}
      <BasketDrawer />
    </BasketContext.Provider>
  );
}

export function QuoteBasketButton({ className = "" }: { className?: string }) {
  const { lines, openBasket } = useQuoteBasket();
  const count = lines.length;
  return (
    <button
      type="button"
      onClick={openBasket}
      aria-label={
        count > 0 ? `Open quote basket, ${count} item${count === 1 ? "" : "s"}` : "Open quote basket"
      }
      title="Quote basket"
      className={`relative flex size-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-white/50 hover:bg-white/5 hover:text-white ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 8h14l-1.2 12.2a1.8 1.8 0 0 1-1.8 1.6H8a1.8 1.8 0 0 1-1.8-1.6L5 8Z" />
        <path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10" />
      </svg>
      {count > 0 && (
        <span
          aria-hidden="true"
          className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-accent-500 text-[10px] font-bold text-brand-950"
        >
          {count}
        </span>
      )}
    </button>
  );
}

function BasketDrawer() {
  const { lines, isOpen, closeBasket, updateLine, removeLine } = useQuoteBasket();

  useEffect(() => {
    if (!isOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") closeBasket();
    }
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [isOpen, closeBasket]);

  const { low, high, pricedCount } = useMemo(
    () => basketTotals(lines),
    [lines],
  );

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quote basket"
      className="fixed inset-0 z-[70]"
    >
      <button
        type="button"
        aria-label="Close quote basket"
        onClick={closeBasket}
        className="absolute inset-0 bg-brand-950/60 backdrop-blur-sm"
      />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-card shadow-2xl">
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 className="text-lg font-bold tracking-tight text-heading">
            Quote basket
            {lines.length > 0 && (
              <span className="ml-2 text-sm font-medium text-ink-400">
                {lines.length} {lines.length === 1 ? "line" : "lines"}
              </span>
            )}
          </h2>
          <button
            type="button"
            onClick={closeBasket}
            aria-label="Close quote basket"
            className="flex size-10 items-center justify-center rounded-full border border-line text-heading transition-colors hover:border-brand-500"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {lines.length === 0 ? (
            <div>
              <p className="text-sm leading-relaxed text-ink-600">
                Nothing here yet. Add products from the catalogue — shirts,
                caps, uniforms, tote bags — and send them as one quote
                instead of five separate messages.
              </p>
              <Link
                href="/products"
                onClick={closeBasket}
                className="mt-5 inline-block rounded-full bg-brand-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
              >
                Browse the catalogue
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {lines.map((line) => {
                const product = getProductById(line.productId);
                if (product === undefined) return null;
                const range = unitRange(product);
                return (
                  <li key={line.productId} className="py-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold text-heading">
                          {product.name}
                        </p>
                        <p className="mt-0.5 text-xs text-ink-400">
                          {formatPrice(product)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeLine(line.productId)}
                        aria-label={`Remove ${product.name} from quote basket`}
                        className="text-xs font-medium text-ink-400 underline underline-offset-2 hover:text-heading"
                      >
                        Remove
                      </button>
                    </div>
                    <div className="mt-3 flex items-end gap-3">
                      <label className="block">
                        <span className="text-xs font-medium text-ink-600">
                          Quantity ({quantityUnit()})
                        </span>
                        <input
                          type="number"
                          min={product.minimumQuantity ?? 1}
                          step={quantityStep()}
                          value={line.quantity}
                          aria-label={`Quantity of ${product.name}`}
                          onChange={(event) => {
                            const next = Number(event.target.value);
                            updateLine(line.productId, {
                              quantity: Number.isFinite(next) ? next : 0,
                            });
                          }}
                          className="mt-1 w-32 rounded-xl border border-line bg-surface px-3 py-2 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
                        />
                      </label>
                      {range !== null && line.quantity > 0 && (
                        <p className="pb-2 text-xs font-medium text-ink-600">
                          {range[0] === range[1]
                            ? `${KSH(range[0] * line.quantity)} indicative`
                            : `${KSH(range[0] * line.quantity)} – ${KSH(range[1] * line.quantity)}`}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <div className="border-t border-line px-6 py-5">
            {pricedCount > 0 && (
              <div className="mb-4 rounded-2xl bg-brand-950 p-4 text-white">
                <p className="text-[11px] uppercase tracking-[0.16em] text-ink-100/60">
                  Indicative total, priced lines
                </p>
                <p className="mt-1 text-xl font-light tracking-tight">
                  {low === high ? KSH(low) : `${KSH(low)} – ${KSH(high)}`}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-100/70">
                  From catalogue prices before VAT and delivery. Quote-only
                  lines are confirmed in writing.
                </p>
              </div>
            )}
            <Link
              href="/quote"
              onClick={closeBasket}
              className="block w-full rounded-full bg-accent-500 px-6 py-3.5 text-center text-sm font-semibold text-brand-950 transition-colors hover:bg-accent-400"
            >
              Continue to quote
            </Link>
            <p className="mt-3 text-center text-xs leading-relaxed text-ink-400">
              Sizes, garment colours, print positions, delivery county and
              deadline are set on the quote page.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
