export function LoadingSpinner({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12 text-ink-soft">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-tan border-t-brand" />
      {label && <p className="text-sm">{label}</p>}
    </div>
  );
}
