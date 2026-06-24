"use client";

import { useMemo, useState } from "react";
import { menu, orderablePrice } from "@/data/menu";

type CartEntry = {
  key: string;
  name: string;
  price: number;
  qty: number;
};

function itemKey(subTitle: string, name: string, size?: string) {
  return size ? `${subTitle}::${name}::${size}` : `${subTitle}::${name}`;
}

function Stepper({
  qty,
  label,
  onChange,
}: {
  qty: number;
  label: string;
  onChange: (qty: number) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        aria-label={`Decrease ${label}`}
        onClick={() => onChange(qty - 1)}
        disabled={qty === 0}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-stone-300 text-lg text-stone-600 disabled:opacity-30 dark:border-stone-700 dark:text-stone-300"
      >
        −
      </button>
      <span className="w-5 shrink-0 text-center text-sm tabular-nums text-stone-900 dark:text-stone-50">
        {qty}
      </span>
      <button
        type="button"
        aria-label={`Increase ${label}`}
        onClick={() => onChange(qty + 1)}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-stone-300 text-lg text-stone-600 dark:border-stone-700 dark:text-stone-300"
      >
        +
      </button>
    </div>
  );
}

export default function Home() {
  const [activeTab, setActiveTab] = useState(0);
  const [cart, setCart] = useState<Record<string, CartEntry>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const section = menu[activeTab];

  const setQty = (key: string, name: string, price: number, qty: number) => {
    setCart((prev) => {
      const next = { ...prev };
      if (qty <= 0) {
        delete next[key];
      } else {
        next[key] = { key, name, price, qty };
      }
      return next;
    });
  };

  const entries = useMemo(() => Object.values(cart), [cart]);
  const totalCount = entries.reduce((sum, e) => sum + e.qty, 0);
  const totalPrice = entries.reduce((sum, e) => sum + e.qty * e.price, 0);

  return (
    <div className="flex flex-col flex-1 bg-stone-50 dark:bg-black">
      <header className="border-b border-stone-200 bg-white px-6 py-6 text-center dark:border-stone-800 dark:bg-black sm:py-8">
        <h1 className="text-2xl font-semibold tracking-tight text-stone-900 dark:text-stone-50 sm:text-3xl">
          Shalom
        </h1>
        <p className="mt-1 text-xs uppercase tracking-widest text-stone-500 sm:text-sm">
          Menu
        </p>
      </header>

      <nav className="sticky top-0 z-10 flex border-b border-stone-200 bg-white/90 backdrop-blur dark:border-stone-800 dark:bg-black/90">
        {menu.map((s, i) => (
          <button
            key={s.title}
            onClick={() => setActiveTab(i)}
            className={`flex-1 px-4 py-3 text-sm font-medium transition-colors sm:text-base ${
              activeTab === i
                ? "border-b-2 border-stone-900 text-stone-900 dark:border-stone-50 dark:text-stone-50"
                : "text-stone-400 hover:text-stone-600 dark:hover:text-stone-300"
            }`}
          >
            {s.title}
          </button>
        ))}
      </nav>

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-6 sm:px-6 sm:py-8" style={{ paddingBottom: "calc(7rem + env(safe-area-inset-bottom))" }}>
        {section.subsections.map((sub) => (
          <section key={sub.title} className="mb-8">
            <h2 className="mb-3 text-lg font-semibold text-stone-800 dark:text-stone-100">
              {sub.title}
            </h2>
            <ul className="divide-y divide-stone-200 dark:divide-stone-800">
              {sub.items.map((item) => {
                if (item.sizes) {
                  return (
                    <li key={item.name} className="py-2.5">
                      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <span className="text-stone-700 dark:text-stone-300">
                          {item.name}
                        </span>
                        <span className="whitespace-nowrap text-sm text-stone-400">
                          {item.price}
                        </span>
                      </div>
                      <div className="flex flex-col gap-2">
                        {item.sizes.map((size) => {
                          const key = itemKey(
                            sub.title,
                            item.name,
                            size.label
                          );
                          const qty = cart[key]?.qty ?? 0;
                          const label = `${item.name} (${size.label})`;
                          return (
                            <div
                              key={size.label}
                              className="flex items-center justify-between gap-3 pl-2"
                            >
                              <span className="text-sm text-stone-500 dark:text-stone-400">
                                {size.label} · {size.price}
                              </span>
                              <Stepper
                                qty={qty}
                                label={label}
                                onChange={(next) =>
                                  setQty(key, label, size.price, next)
                                }
                              />
                            </div>
                          );
                        })}
                      </div>
                    </li>
                  );
                }

                const price = orderablePrice(item.price);
                const key = itemKey(sub.title, item.name);
                const qty = cart[key]?.qty ?? 0;

                return (
                  <li
                    key={item.name}
                    className="flex items-center justify-between gap-3 py-2.5"
                  >
                    <span className="min-w-0 flex-1 text-stone-700 dark:text-stone-300">
                      {item.name}
                    </span>
                    <div className="flex shrink-0 items-center gap-3">
                      <span className="whitespace-nowrap font-medium text-stone-900 dark:text-stone-50">
                        {item.price}
                      </span>
                      {price !== null && (
                        <Stepper
                          qty={qty}
                          label={item.name}
                          onChange={(next) =>
                            setQty(key, item.name, price, next)
                          }
                        />
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </main>

      <footer className="border-t border-stone-200 px-6 py-6 text-center text-xs text-stone-400 dark:border-stone-800">
        Shalom Café
      </footer>

      {totalCount > 0 && cartOpen && (
        <button
          type="button"
          aria-label="Close order"
          onClick={() => setCartOpen(false)}
          className="fixed inset-0 z-10 bg-black/40 backdrop-blur-sm"
        />
      )}

      {totalCount > 0 && (
        <div
          className="fixed inset-x-0 bottom-0 z-20"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          {cartOpen && (
            <div
              className="mx-auto flex w-full max-w-2xl flex-col rounded-t-2xl bg-white px-3 pt-3 dark:bg-stone-950 sm:px-6"
              style={{
                maxHeight:
                  "calc(100dvh - 5.5rem - env(safe-area-inset-bottom))",
              }}
            >
              <ul className="flex-1 divide-y divide-stone-200 overflow-y-auto dark:divide-stone-800">
                {entries.map((e) => (
                  <li
                    key={e.key}
                    className="flex items-center justify-between gap-2 py-2 text-sm"
                  >
                    <span className="min-w-0 flex-1 truncate text-stone-700 dark:text-stone-300">
                      {e.name}
                    </span>
                    <Stepper
                      qty={e.qty}
                      label={e.name}
                      onChange={(next) => setQty(e.key, e.name, e.price, next)}
                    />
                    <span className="w-9 shrink-0 text-right font-medium text-stone-900 dark:text-stone-50">
                      {e.qty * e.price}
                    </span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => setCart({})}
                className="mb-3 mt-1 shrink-0 py-1 text-xs font-medium text-stone-400 underline"
              >
                Clear order
              </button>
            </div>
          )}
          <button
            type="button"
            onClick={() => setCartOpen((v) => !v)}
            className="flex w-full items-center justify-between border-t border-stone-200 bg-white px-4 py-4 dark:border-stone-800 dark:bg-stone-950 sm:px-6"
          >
            <span className="mx-auto flex w-full max-w-2xl items-center justify-between">
              <span className="text-sm font-medium text-stone-600 dark:text-stone-300">
                {totalCount} item{totalCount !== 1 ? "s" : ""} · {cartOpen ? "Hide" : "View"} order
              </span>
              <span className="text-lg font-semibold text-stone-900 dark:text-stone-50">
                {totalPrice}
              </span>
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
