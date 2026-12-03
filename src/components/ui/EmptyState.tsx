import type { ReactNode } from 'react';
export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-line px-6 py-16 text-center">
      <h2 className="h-card">{title}</h2>
      {children && <div className="lead mx-auto mt-3">{children}</div>}
    </div>
  );
}
