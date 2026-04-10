"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-xl flex-col items-center justify-center px-6 text-center">
      <h1 className="text-3xl font-bold text-zinc-900">Something went wrong</h1>
      <p className="mt-3 text-zinc-600">
        An unexpected error happened while rendering this route. Please try again.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-5 rounded-xl bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-700"
      >
        Retry
      </button>
    </main>
  );
}
