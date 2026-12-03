import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';

interface Wrap { label: string; error?: string; hint?: string; id: string; children: (a: { id: string; 'aria-invalid': boolean; 'aria-describedby'?: string }) => ReactNode }
function Wrap({ label, error, hint, id, children }: Wrap) {
  const descId = error ? `${id}-err` : hint ? `${id}-hint` : undefined;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">{label}</label>
      {children({ id, 'aria-invalid': !!error, 'aria-describedby': descId })}
      {error ? <p id={`${id}-err`} role="alert" className="mt-1.5 text-sm text-[#ff8a8a]">{error}</p> : hint ? <p id={`${id}-hint`} className="mt-1.5 text-sm text-mist">{hint}</p> : null}
    </div>
  );
}
type Base = { label: string; error?: string; hint?: string };
export function TextField({ label, error, hint, ...rest }: Base & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return <Wrap label={label} error={error} hint={hint} id={id}>{(a) => <input className="field" {...a} {...rest} />}</Wrap>;
}
export function TextArea({ label, error, hint, ...rest }: Base & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return <Wrap label={label} error={error} hint={hint} id={id}>{(a) => <textarea className="field min-h-[160px] resize-y" {...a} {...rest} />}</Wrap>;
}
export function SelectField({ label, error, hint, children, ...rest }: Base & SelectHTMLAttributes<HTMLSelectElement>) {
  const id = useId();
  return <Wrap label={label} error={error} hint={hint} id={id}>{(a) => <select className="field" {...a} {...rest}>{children}</select>}</Wrap>;
}
export function CheckField({ label, error, ...rest }: { label: ReactNode; error?: string } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-sm">
        <input id={id} type="checkbox" aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} className="mt-0.5 h-6 w-6 shrink-0 accent-[var(--accent)]" {...rest} />
        <span>{label}</span>
      </label>
      {error && <p id={`${id}-err`} role="alert" className="mt-1.5 text-sm text-[#ff8a8a]">{error}</p>}
    </div>
  );
}
