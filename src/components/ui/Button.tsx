import { Link } from 'react-router-dom';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../lib/format';

type Variant = 'primary' | 'secondary' | 'ghost' | 'dark';
const styles: Record<Variant, string> = {
  primary: 'bg-accent text-ink hover:brightness-110',
  secondary: 'border border-snow/40 text-snow hover:bg-snow hover:text-ink',
  ghost: 'text-snow hover:text-accent px-0',
  dark: 'bg-paper-ink text-paper hover:bg-black',
};
const base = 'inline-flex items-center justify-center gap-2 rounded-full px-6 min-h-[48px] text-sm font-semibold uppercase tracking-[0.12em] transition-[background,color,filter,transform] duration-300 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none';

interface Common { variant?: Variant; className?: string; children: ReactNode }
export function ButtonLink({ to, variant = 'primary', className, children, ...rest }: Common & { to: string; onClick?: () => void; tabIndex?: number }) {
  return <Link to={to} className={cx(base, styles[variant], className)} {...rest}>{children}</Link>;
}
export function Button({ variant = 'primary', className, children, type = 'button', ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={cx(base, styles[variant], className)} {...rest}>{children}</button>;
}
