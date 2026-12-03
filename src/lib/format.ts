export function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
export function formatYear(iso: string): string { return String(new Date(iso).getUTCFullYear()); }
export const compact = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '');
export const normalize = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
export const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(' ');
export const pluralize = (n: number, one: string, many = one + 's') => `${n} ${n === 1 ? one : many}`;
