import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-xl flex-col items-center justify-center px-6 text-center">
      <h1 className="text-3xl font-bold text-zinc-900">Route not found</h1>
      <p className="mt-3 text-zinc-600">The page you requested does not exist.</p>
      <Link
        href="/"
        className="mt-5 rounded-xl bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-700"
      >
        Return Home
      </Link>
    </main>
  );
}
