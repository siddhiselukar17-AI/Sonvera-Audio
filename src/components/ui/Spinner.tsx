export function Spinner({ label = 'Loading' }: { label?: string }) {
  return (
    <div role="status" aria-live="polite" className="flex flex-col items-center gap-4 text-mist">
      <svg width="40" height="40" viewBox="0 0 40 40" className="animate-spin" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="4" /><path d="M20 4a16 16 0 0 1 16 16" fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" /></svg>
      <span className="text-sm">{label}…</span>
    </div>
  );
}
