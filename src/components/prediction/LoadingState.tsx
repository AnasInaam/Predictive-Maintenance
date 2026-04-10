export function LoadingState({ label }: { label?: string }) {
  return (
    <div className="rounded-3xl border border-teal-200 bg-teal-50 p-6 text-center">
      <div className="mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-4 border-teal-300 border-t-teal-700" />
      <p className="text-sm font-medium text-teal-900">{label ?? "Running model inference..."}</p>
      <p className="mt-1 text-xs text-teal-700">This usually takes under one second.</p>
    </div>
  );
}
