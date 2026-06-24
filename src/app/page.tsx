"use client";

import { useState } from "react";
import { menu } from "@/data/menu";

export default function Home() {
  const [activeTab, setActiveTab] = useState(0);
  const section = menu[activeTab];

  return (
    <div className="flex flex-col flex-1 bg-stone-50 dark:bg-black">
      <header className="border-b border-stone-200 bg-white px-6 py-8 text-center dark:border-stone-800 dark:bg-black">
        <h1 className="text-3xl font-semibold tracking-tight text-stone-900 dark:text-stone-50">
          Shalom
        </h1>
        <p className="mt-1 text-sm uppercase tracking-widest text-stone-500">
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

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-8 sm:px-6">
        {section.subsections.map((sub) => (
          <section key={sub.title} className="mb-8">
            <h2 className="mb-3 text-lg font-semibold text-stone-800 dark:text-stone-100">
              {sub.title}
            </h2>
            <ul className="divide-y divide-stone-200 dark:divide-stone-800">
              {sub.items.map((item) => (
                <li
                  key={item.name}
                  className="flex items-baseline justify-between gap-4 py-2.5"
                >
                  <span className="text-stone-700 dark:text-stone-300">
                    {item.name}
                  </span>
                  <span className="whitespace-nowrap font-medium text-stone-900 dark:text-stone-50">
                    {item.price}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>

      <footer className="border-t border-stone-200 px-6 py-6 text-center text-xs text-stone-400 dark:border-stone-800">
        Shalom Café
      </footer>
    </div>
  );
}
