import { ComponentPropsWithoutRef } from 'react';

type ChipVariant = 'default' | 'fill' | 'accent' | 'secondary' | 'danger';
const VARIANTS: Record<ChipVariant, string> = {
  default: 'bg-surface text-ink',
  fill: 'bg-primary-fill text-ink',
  accent: 'bg-accent text-ink',
  secondary: 'bg-secondary-fill text-ink',
  danger: 'bg-danger text-surface',
};

export function Chip({
  variant = 'default',
  className = '',
  children,
  ...rest
}: ComponentPropsWithoutRef<'span'> & { variant?: ChipVariant }) {
  return (
    <span
      className={`inline-flex items-center gap-1 border-2 border-ink px-[9px] py-[3px] t-label leading-none ${VARIANTS[variant]} ${className}`}
      {...rest}
    >
      {children}
    </span>
  );
}
