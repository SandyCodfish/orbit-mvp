import { ComponentPropsWithoutRef } from 'react';

type Variant = 'primary' | 'primary-fill' | 'ghost' | 'danger';
const VARIANTS: Record<Variant, string> = {
  primary: 'bg-primary text-surface',
  'primary-fill': 'bg-primary-fill text-ink',
  ghost: 'bg-transparent text-ink',
  danger: 'bg-danger text-surface',
};

export function Button({
  variant = 'primary',
  full,
  className = '',
  children,
  ...rest
}: ComponentPropsWithoutRef<'button'> & { variant?: Variant; full?: boolean }) {
  return (
    <button
      className={`t-label uppercase border-[3px] border-ink shadow-block px-3 py-3 active:translate-y-[2px] active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed ${VARIANTS[variant]} ${full ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {String(children).toUpperCase()}
    </button>
  );
}
