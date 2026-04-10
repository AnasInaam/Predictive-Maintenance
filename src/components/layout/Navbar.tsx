"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { Activity, MoonStar, Sun } from "lucide-react";

const THEME_CHANGE_EVENT = "predictive-theme-change";

function readThemePreference() {
  if (typeof window === "undefined") {
    return false;
  }

  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return savedTheme ? savedTheme === "dark" : prefersDark;
}

function subscribeToThemePreference(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const notify = () => onStoreChange();

  mediaQuery.addEventListener("change", notify);
  window.addEventListener(THEME_CHANGE_EVENT, notify);

  return () => {
    mediaQuery.removeEventListener("change", notify);
    window.removeEventListener(THEME_CHANGE_EVENT, notify);
  };
}

export function Navbar() {
  const pathname = usePathname();
  const dark = useSyncExternalStore(subscribeToThemePreference, readThemePreference, () => false);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  function toggleTheme() {
    const next = !dark;
    localStorage.setItem("theme", next ? "dark" : "light");
    document.documentElement.dataset.theme = next ? "dark" : "light";
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/95 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="inline-flex items-center gap-2 text-zinc-950">
          <Activity className="h-5 w-5 text-teal-700" />
          <span className="text-sm font-bold tracking-wide sm:text-base">Predictive Maintenance</span>
        </Link>

        <nav className="flex flex-wrap items-center justify-end gap-2 text-sm font-semibold text-zinc-800 sm:gap-3">
          <Link
            href="/models"
            className={`rounded-lg px-2.5 py-1.5 transition ${
              pathname === "/models"
                ? "bg-teal-100 text-teal-900"
                : "text-zinc-800 hover:bg-zinc-100 hover:text-zinc-950"
            }`}
          >
            Models
          </Link>
          <Link
            href="/predict/dataset1"
            className={`rounded-lg px-2.5 py-1.5 transition ${
              pathname === "/predict/dataset1"
                ? "bg-teal-100 text-teal-900"
                : "text-zinc-800 hover:bg-zinc-100 hover:text-zinc-950"
            }`}
          >
            Dataset 1
          </Link>
          <Link
            href="/predict/dataset2"
            className={`rounded-lg px-2.5 py-1.5 transition ${
              pathname === "/predict/dataset2"
                ? "bg-teal-100 text-teal-900"
                : "text-zinc-800 hover:bg-zinc-100 hover:text-zinc-950"
            }`}
          >
            Dataset 2
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-800 transition hover:bg-zinc-100"
            aria-label="Toggle theme"
          >
            {dark ? <Sun className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
          </button>
        </nav>
      </div>
    </header>
  );
}
